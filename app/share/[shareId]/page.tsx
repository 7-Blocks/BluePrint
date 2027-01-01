"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ReactFlow,
  Background,
  MiniMap,
  Controls,
  BackgroundVariant,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type Connection,
  type NodeChange,
  type EdgeChange,
  useReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { getProjectByShareId } from "@/lib/storage";
import { SAMPLE_PROJECTS } from "@/lib/mock-data/projects";
import { NODE_TYPES } from "@/components/editor/nodes/canvas-nodes";
import { LeftPanel } from "@/components/editor/panels/left-panel";
import { RightPanel } from "@/components/editor/panels/right-panel";
import { EditorToolbar } from "@/components/editor/toolbar/editor-toolbar";
import { generateId } from "@/lib/utils";
import type { CanvasNode, CanvasEdge, NodeType, Project } from "@/types";

const emptySubscribe = () => () => {};

const NODE_MINIMAP_COLORS: Record<string, string> = {
  "user-role": "#4ade80",
  page: "#a78bfa",
  feature: "#60a5fa",
  workflow: "#e879f9",
  integration: "#fb923c",
};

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
  }));
}

function SharedEditorContent({ project }: { project: Project }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [nodes, setNodes] = useState<Node[]>(() => toFlowNodes(project.nodes));
  const [edges, setEdges] = useState<Edge[]>(() => toFlowEdges(project.edges));
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<{ nodes: Node[]; edges: Edge[] }[]>([]);
  const [redoStack, setRedoStack] = useState<{ nodes: Node[]; edges: Edge[] }[]>([]);

  const pushHistory = useCallback(() => {
    setUndoStack((prev) => [...prev.slice(-19), { nodes, edges }]);
    setRedoStack([]);
  }, [nodes, edges]);

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setRedoStack((r) => [...r, { nodes, edges }]);
      setNodes(last.nodes);
      setEdges(last.edges);
      return prev.slice(0, -1);
    });
  }, [nodes, edges]);

  const handleRedo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const next = prev[prev.length - 1];
      setUndoStack((u) => [...u, { nodes, edges }]);
      setNodes(next.nodes);
      setEdges(next.edges);
      return prev.slice(0, -1);
    });
  }, [nodes, edges]);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  const onConnect = useCallback(
    (connection: Connection) => {
      pushHistory();
      setEdges((eds) =>
        addEdge(
          { ...connection, style: { stroke: "#262626", strokeWidth: 1.5 } },
          eds
        )
      );
    },
    [pushHistory]
  );

  const handleAddNode = useCallback(
    (type: NodeType, label: string, desc: string) => {
      pushHistory();
      const id = generateId();
      const newNode: Node = {
        id,
        type,
        position: { x: 250 + Math.random() * 120, y: 180 + Math.random() * 120 },
        data: {
          title: label,
          description: desc,
          status: "draft",
        },
      };
      setNodes((nds) => [...nds, newNode]);
      setSelectedNodeId(id);
    },
    [pushHistory]
  );

  const handleUpdateNode = useCallback(
    (id: string, data: Partial<CanvasNode["data"]>) => {
      pushHistory();
      setNodes((nds) =>
        nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...data } } : n))
      );
    },
    [pushHistory]
  );

  const handleDeleteNode = useCallback(
    (id: string) => {
      pushHistory();
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
      setSelectedNodeId((curr) => (curr === id ? null : curr));
    },
    [pushHistory]
  );

  const selectedCanvasNode: CanvasNode | null = useMemo(() => {
    if (!selectedNodeId) return null;
    const found = nodes.find((n) => n.id === selectedNodeId);
    if (!found) return null;
    return {
      id: found.id,
      type: (found.type as NodeType) ?? "page",
      position: found.position,
      data: found.data as CanvasNode["data"],
    };
  }, [nodes, selectedNodeId]);

  const handleShare = useCallback(() => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      toast.success("Demo link copied to clipboard");
    }
  }, []);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-canvas text-ink">
      <EditorToolbar
        projectId={project.id}
        projectName={project.name}
        saveStatus="saved"
        canUndo={undoStack.length > 0}
        canRedo={redoStack.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onZoomIn={() => zoomIn()}
        onZoomOut={() => zoomOut()}
        onFitView={() => fitView({ padding: 0.2 })}
        onShare={handleShare}
        participants={[]}
        connected={true}
        showConnectionStatus={false}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <LeftPanel onAddNode={handleAddNode} />

        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onPaneClick={() => setSelectedNodeId(null)}
            fitView
            className="bg-canvas"
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              color="#262626"
            />
            <Controls />
            <MiniMap
              nodeColor={(n) => NODE_MINIMAP_COLORS[n.type ?? ""] ?? "#1c1c1c"}
              maskColor="rgba(9, 9, 9, 0.7)"
              className="!bg-surface-1 !border-hairline"
            />
          </ReactFlow>
        </div>

        <RightPanel
          node={selectedCanvasNode}
          onUpdate={handleUpdateNode}
          onDelete={handleDeleteNode}
          onClose={() => setSelectedNodeId(null)}
        />
      </div>
    </div>
  );
}

export default function SharePage() {
  const params = useParams();
  const shareId = params.shareId as string;
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const project = isClient
    ? getProjectByShareId(shareId) ?? null
    : SAMPLE_PROJECTS.find((p) => p.shareId === shareId) ?? null;

  if (!project) {
    if (!isClient) {
      return <div className="min-h-screen bg-canvas" aria-busy="true" />;
    }
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-[16px] font-medium text-ink mb-2">Project not found</p>
          <p className="text-[14px] text-ink-muted mb-6">
            This link may have expired or been removed.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 font-medium transition-all duration-150 select-none rounded-full bg-surface-1 text-ink hover:bg-surface-2 border border-hairline active:scale-[0.98] text-[13px] px-3 py-1.5 h-8"
          >
            <ArrowLeft size={14} /> Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ReactFlowProvider>
      <SharedEditorContent project={project} />
    </ReactFlowProvider>
  );
}
