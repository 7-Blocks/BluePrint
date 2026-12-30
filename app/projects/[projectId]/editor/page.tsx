"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {
  ReactFlow, Background, MiniMap, Controls, BackgroundVariant,
  addEdge, applyNodeChanges, applyEdgeChanges,
  type Node, type Edge, type Connection, type NodeChange, type EdgeChange,
  useReactFlow, ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useAppStore } from "@/store";
import { NODE_TYPES } from "@/components/editor/nodes/canvas-nodes";
import { LeftPanel } from "@/components/editor/panels/left-panel";
import { RightPanel } from "@/components/editor/panels/right-panel";
import { EditorToolbar } from "@/components/editor/toolbar/editor-toolbar";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import type { CanvasNode, CanvasEdge, NodeType, Project, ProjectType } from "@/types";
import { generateId } from "@/lib/utils";
import { toast } from "sonner";
import { useCollaboration } from "@/lib/collab/use-collaboration";
import { LiveCursors } from "@/components/editor/live-cursors";
import { projectsApi, invitationsApi, membersApi, type ApiProject, type ApiMember, type ApiInvitation } from "@/lib/api/client";

function toFlowNodes(nodes: CanvasNode[]): Node[] {
  return nodes.map((n) => ({
    id: n.id,
    type: n.type,
    position: n.position,
    data: n.data as Record<string, unknown>,
  }));
}

function toFlowEdges(edges: CanvasEdge[]): Edge[] {
  return edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    style: { stroke: "#262626", strokeWidth: 1.5 },
    labelStyle: { fill: "#555", fontSize: 11 },
  }));
}

function fromFlowNode(n: Node): CanvasNode {
  return {
    id: n.id,
    type: n.type as NodeType,
    position: n.position,
    data: n.data as CanvasNode["data"],
  };
}

function fromFlowEdge(e: Edge): CanvasEdge {
  return {
    id: e.id,
    source: e.source,
    target: e.target,
    label: typeof e.label === "string" ? e.label : undefined,
  };
}

function fromApiProject(project: ApiProject): Project {
  return {
    id: project.id,
    name: project.name,
    description: project.description,
    type: project.projectType as ProjectType,
    status: project.status as Project["status"],
    version: "v1.0",
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    ownerId: project.ownerId,
    shareId: project.shareId,
    nodes: project.nodes.map((node) => ({
      id: node.id,
      type: node.nodeType as NodeType,
      position: { x: node.positionX, y: node.positionY },
      data: node.nodeData as CanvasNode["data"],
    })),
    edges: project.edges.map((edge) => ({
      id: edge.id,
      source: edge.sourceNodeId,
      target: edge.targetNodeId,
      label: typeof edge.edgeData.label === "string" ? edge.edgeData.label : undefined,
    })),
    comments: [],
    versions: [],
  };
}

function EditorCanvas() {
  const params = useParams();
  const projectId = params.projectId as string;
  const { updateProject, selectedNodeId, setSelectedNode, setSaveStatus, undoStack, redoStack, pushUndo, undo, redo, initAuth, loadProjects } = useAppStore();
  const [project, setProject] = useState<Project | null>(null);
  const { zoomIn, zoomOut, fitView, screenToFlowPosition, flowToScreenPosition } = useReactFlow();
  const collab = useCollaboration(projectId);
  const canEditGraph = ["owner", "admin", "developer", "designer"].includes(collab.role);

  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [shareModal, setShareModal] = useState(false);
  const [members, setMembers] = useState<ApiMember[]>([]);
  const [invitations, setInvitations] = useState<ApiInvitation[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("developer");
  const [inviteUrl, setInviteUrl] = useState("");
  const [inviteLoading, setInviteLoading] = useState(false);
  const [firstVisit, setFirstVisit] = useState(true);
  const cursorFrame = useRef<number | null>(null);
  const pendingCursor = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    initAuth();
    loadProjects();
    projectsApi.get(projectId).then(({ project: data }) => {
      if (cancelled) return;
      const loaded = fromApiProject(data);
      setProject(loaded);
      collab.initFromSnapshot(loaded.nodes, loaded.edges);
      setNodes(toFlowNodes(loaded.nodes));
      setEdges(toFlowEdges(loaded.edges));
    }).catch((error: unknown) => {
      if (!cancelled) toast.error(error instanceof Error ? error.message : "Could not load project");
    });
    return () => { cancelled = true; };
  }, [projectId, initAuth, loadProjects, collab.initFromSnapshot]);

  useEffect(() => () => {
    if (cursorFrame.current !== null) cancelAnimationFrame(cursorFrame.current);
  }, []);

  useEffect(() => {
    if (collab.nodes.length || collab.edges.length) {
      const frame = requestAnimationFrame(() => {
        setNodes(collab.nodes);
        setEdges(collab.edges);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [collab.nodes, collab.edges]);

  const scheduleSave = useCallback((newNodes: Node[], newEdges: Edge[]) => {
    setSaveStatus("unsaved");
    updateProject(projectId, { nodes: newNodes.map(fromFlowNode), edges: newEdges.map(fromFlowEdge) });
  }, [projectId, updateProject, setSaveStatus]);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    if (!canEditGraph) return;
    setNodes((nds) => {
      const updated = applyNodeChanges(changes, nds);
      for (const change of changes) {
        if (change.type === "remove") collab.deleteNode(change.id);
        if (change.type === "add") collab.addNode(change.item);
        if (change.type === "position") {
          const changedNode = updated.find((node) => node.id === change.id);
          if (changedNode) collab.updateNodePosition(change.id, changedNode.position);
        }
      }
      scheduleSave(updated, edges);
      return updated;
    });
  }, [edges, scheduleSave, canEditGraph, collab.deleteNode, collab.updateNodePosition, collab.addNode]);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    if (!canEditGraph) return;
    for (const change of changes) if (change.type === "remove") collab.deleteEdge(change.id);
    setEdges((eds) => {
      const updated = applyEdgeChanges(changes, eds);
      scheduleSave(nodes, updated);
      return updated;
    });
  }, [nodes, scheduleSave, canEditGraph, collab.deleteEdge]);

  const onConnect = useCallback((connection: Connection) => {
    if (!canEditGraph) return;
    pushUndo(nodes.map(fromFlowNode), edges.map(fromFlowEdge));
    setEdges((eds) => {
      const updated = addEdge({ ...connection, id: `e-${generateId()}`, style: { stroke: "#262626", strokeWidth: 1.5 } }, eds);
      collab.addEdge(updated[updated.length - 1]);
      scheduleSave(nodes, updated);
      return updated;
    });
  }, [nodes, edges, pushUndo, scheduleSave, canEditGraph, collab.addEdge]);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node.id);
    collab.setSelectedNode(node.id);
    setFirstVisit(false);
  }, [setSelectedNode, collab.setSelectedNode]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    collab.setSelectedNode(null);
  }, [setSelectedNode, collab.setSelectedNode]);

  const handleAddNode = useCallback((type: NodeType, label: string, desc: string) => {
    if (!canEditGraph) return;
    pushUndo(nodes.map(fromFlowNode), edges.map(fromFlowEdge));
    const newNode: Node = {
      id: `${type}-${generateId()}`,
      type,
      position: { x: 200 + Math.random() * 200, y: 200 + Math.random() * 200 },
      data: { label, description: desc } as Record<string, unknown>,
    };
    collab.addNode(newNode);
    setNodes((nds) => {
      const updated = [...nds, newNode];
      scheduleSave(updated, edges);
      return updated;
    });
    setSelectedNode(newNode.id);
    toast.success(`Added ${label}`);
  }, [nodes, edges, pushUndo, scheduleSave, setSelectedNode, canEditGraph, collab.addNode]);

  const handleUpdateNode = useCallback((id: string, data: Partial<CanvasNode["data"]>) => {
    if (!canEditGraph) return;
    setNodes((nds) => {
      const updated = nds.map((n) => n.id === id ? { ...n, data: { ...n.data, ...data } as Record<string, unknown> } : n);
      const changed = updated.find((n) => n.id === id);
      if (changed) collab.updateNode(id, { data: changed.data });
      scheduleSave(updated, edges);
      return updated;
    });
  }, [edges, scheduleSave, canEditGraph, collab.updateNode]);

  const handleDeleteNode = useCallback((id: string) => {
    if (!canEditGraph) return;
    collab.deleteNode(id);
    pushUndo(nodes.map(fromFlowNode), edges.map(fromFlowEdge));
    setNodes((nds) => {
      const updated = nds.filter((n) => n.id !== id);
      const updatedEdges = edges.filter((e) => e.source !== id && e.target !== id);
      scheduleSave(updated, updatedEdges);
      setEdges(updatedEdges);
      return updated;
    });
    setSelectedNode(null);
    toast.success("Block deleted");
  }, [nodes, edges, pushUndo, scheduleSave, setSelectedNode, canEditGraph, collab.deleteNode]);

  const openShare = async () => {
    setShareModal(true);
    try {
      const memberResponse = await membersApi.list(projectId);
      setMembers(memberResponse.members);
      if (["owner", "admin"].includes(collab.role)) {
        const invitationResponse = await invitationsApi.list(projectId);
        setInvitations(invitationResponse.invitations);
      } else {
        setInvitations([]);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load project access");
    }
  };

  const sendInvitation = async () => {
    setInviteLoading(true);
    try {
      const result = await invitationsApi.send(projectId, inviteEmail, inviteRole);
      setInviteUrl(result.inviteUrl);
      setInvitations((current) => [result.invitation, ...current.filter((item) => item.id !== result.invitation.id)]);
      setInviteEmail("");
      toast.success(result.emailSent ? "Invitation email sent" : "Invitation link created — copy and send it yourself");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not invite collaborator");
    } finally {
      setInviteLoading(false);
    }
  };

  const handleUndo = useCallback(() => {
    undo(projectId);
    const p = useAppStore.getState().projects.find((p) => p.id === projectId);
    if (p) { setNodes(toFlowNodes(p.nodes)); setEdges(toFlowEdges(p.edges)); }
  }, [undo, projectId]);

  const handleRedo = useCallback(() => {
    redo(projectId);
    const p = useAppStore.getState().projects.find((p) => p.id === projectId);
    if (p) { setNodes(toFlowNodes(p.nodes)); setEdges(toFlowEdges(p.edges)); }
  }, [redo, projectId]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedCanvasNode: CanvasNode | null = selectedNode ? fromFlowNode(selectedNode) : null;

  if (!project) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-[#555]">Project not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#090909] overflow-hidden">
      <EditorToolbar
        projectId={projectId}
        projectName={project.name}
        saveStatus={collab.saveStatus}
        canUndo={undoStack.length > 0}
        canRedo={redoStack.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onZoomIn={() => zoomIn({ duration: 200 })}
        onZoomOut={() => zoomOut({ duration: 200 })}
        onFitView={() => fitView({ padding: 0.1 })}
        onShare={openShare}
        participants={collab.awareness}
        currentUserId={collab.currentUser?.id}
        connected={collab.connected}
      />

      <div className="flex flex-1 overflow-hidden">
        <LeftPanel onAddNode={handleAddNode} />

        <div className="flex-1 relative" onPointerMove={(event) => {
          pendingCursor.current = screenToFlowPosition({ x: event.clientX, y: event.clientY });
          if (cursorFrame.current === null) cursorFrame.current = requestAnimationFrame(() => {
            collab.setCursor(pendingCursor.current);
            cursorFrame.current = null;
          });
        }} onPointerLeave={() => {
          if (cursorFrame.current !== null) {
            cancelAnimationFrame(cursorFrame.current);
            cursorFrame.current = null;
          }
          pendingCursor.current = null;
          collab.setCursor(null);
        }}>
          {firstVisit && nodes.length > 0 && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-[#141414] border border-[#262626] rounded-full px-4 py-2 pointer-events-none">
              <span className="text-[12px] text-[#999]">Click a block to select · Drag to move · Connect handles to link</span>
            </div>
          )}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-[15px] font-medium text-[#333] mb-2">Canvas is empty</p>
                <p className="text-[13px] text-[#262626]">Add blocks from the left panel to get started</p>
              </div>
            </div>
          )}
          <ReactFlow
            nodes={nodes.map((node) => {
              const selectedBy = collab.awareness.find((user) => user.id !== collab.currentUser?.id && user.selectedNodeId === node.id);
              return selectedBy ? { ...node, style: { ...node.style, outline: `2px solid ${selectedBy.color}`, outlineOffset: 2 } } : node;
            })}
            edges={edges}
            nodeTypes={NODE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            fitView
            fitViewOptions={{ padding: 0.15 }}
            minZoom={0.1}
            maxZoom={2}
            deleteKeyCode="Delete"
            multiSelectionKeyCode="Shift"
            nodesDraggable={canEditGraph}
            nodesConnectable={canEditGraph}
            edgesReconnectable={canEditGraph}
            style={{ background: "#090909" }}
          >
            <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#1a1a1a" />
            <MiniMap
              nodeColor={(n) => {
                const colors: Record<string, string> = { page: "#6a4cf5", feature: "#0099ff", "user-role": "#22c55e", integration: "#ff7a3d", workflow: "#d44df0" };
                return colors[n.type || "page"] || "#555";
              }}
              maskColor="rgba(9,9,9,0.7)"
            />
            <Controls showInteractive={false} />
          </ReactFlow>
          <LiveCursors users={collab.awareness.map((user) => user.cursor
            ? { ...user, cursor: flowToScreenPosition(user.cursor) }
            : user)} currentUserId={collab.currentUser?.id} />
        </div>

        <RightPanel
          node={selectedCanvasNode}
          onUpdate={handleUpdateNode}
          onDelete={handleDeleteNode}
          onClose={() => setSelectedNode(null)}
        />
      </div>

      <Modal open={shareModal} onClose={() => setShareModal(false)} title="Share project" size="md">
        <div className="space-y-5">
          {["owner", "admin"].includes(collab.role) && <div>
            <p className="mb-2 text-sm font-medium text-white">Invite by email</p>
            <div className="flex gap-2">
              <input value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} type="email" placeholder="teammate@company.com" className="min-w-0 flex-1 rounded-lg border border-[#262626] bg-[#1c1c1c] px-3 py-2 text-sm text-white placeholder:text-[#555]" />
              <select value={inviteRole} onChange={(event) => setInviteRole(event.target.value)} className="rounded-lg border border-[#262626] bg-[#1c1c1c] px-2 text-sm text-white">
                {["admin", "developer", "designer", "client", "viewer"].map((role) => <option key={role} value={role}>{role}</option>)}
              </select>
              <Button variant="primary" size="sm" loading={inviteLoading} disabled={!inviteEmail.includes("@")} onClick={sendInvitation}>Invite</Button>
            </div>
            {inviteUrl && <div className="mt-2 flex gap-2"><input readOnly value={inviteUrl} className="min-w-0 flex-1 rounded-lg border border-[#262626] bg-[#1c1c1c] px-3 py-2 text-xs text-[#999]" /><Button variant="secondary" size="sm" onClick={() => { navigator.clipboard.writeText(inviteUrl); toast.success("Invitation link copied"); }}>Copy link</Button></div>}
            <p className="mt-2 text-xs text-[#666]">Copy the generated link and send it to the invitee.</p>
          </div>}
          <div>
            <p className="mb-2 text-sm font-medium text-white">Project members</p>
            <div className="max-h-40 space-y-1 overflow-y-auto rounded-lg border border-[#222] p-2">
              {members.length ? members.map((member) => <div key={member.id} className="flex items-center justify-between py-1.5 text-xs"><span className="text-[#bbb]">{member.user.fullName} <span className="text-[#666]">({member.user.email})</span></span><span className="rounded bg-[#202020] px-2 py-1 text-[#999]">{member.role}</span></div>) : <p className="py-2 text-xs text-[#666]">No other members yet.</p>}
            </div>
          </div>
          {!!invitations.length && <div>
            <p className="mb-2 text-sm font-medium text-white">Pending invitations</p>
            <div className="space-y-2">{invitations.map((invitation) => <div key={invitation.id} className="flex items-center justify-between text-xs"><span className="text-[#aaa]">{invitation.invitedEmail} · {invitation.role}</span><button className="text-red-400 hover:text-red-300" onClick={async () => { await invitationsApi.revoke(invitation.id); setInvitations((current) => current.filter((item) => item.id !== invitation.id)); }}>Revoke</button></div>)}</div>
          </div>}
          <Button variant="secondary" size="sm" className="w-full" onClick={() => setShareModal(false)}>Done</Button>
        </div>
      </Modal>
    </div>
  );
}

export default function EditorPage() {
  return (
    <ReactFlowProvider>
      <EditorCanvas />
    </ReactFlowProvider>
  );
}
