"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore } from "react";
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

type GraphSnapshot = { nodes: Node[]; edges: Edge[] };

type GraphState = {
  nodes: Node[];
  edges: Edge[];
  undoStack: GraphSnapshot[];
  redoStack: GraphSnapshot[];
  isDirty: boolean;
};

type GraphAction =
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "PUSH_HISTORY" }
  | { type: "APPLY_NODE_CHANGES"; changes: NodeChange[]; recordHistory: boolean }
  | { type: "APPLY_EDGE_CHANGES"; changes: EdgeChange[]; recordHistory: boolean }
  | { type: "CONNECT"; connection: Connection }
  | { type: "ADD_NODE"; node: Node }
  | { type: "UPDATE_NODE"; id: string; data: Partial<CanvasNode["data"]>; recordHistory: boolean }
  | { type: "DELETE_NODE"; id: string };

function graphReducer(state: GraphState, action: GraphAction): GraphState {
  switch (action.type) {
    case "UNDO": {
      if (state.undoStack.length === 0) return state;
      const previous = state.undoStack[state.undoStack.length - 1];
      return {
        nodes: previous.nodes,
        edges: previous.edges,
        undoStack: state.undoStack.slice(0, -1),
        redoStack: [...state.redoStack, { nodes: state.nodes, edges: state.edges }],
        isDirty: true,
      };
    }
    case "REDO": {
      if (state.redoStack.length === 0) return state;
      const next = state.redoStack[state.redoStack.length - 1];
      return {
        nodes: next.nodes,
        edges: next.edges,
        undoStack: [...state.undoStack, { nodes: state.nodes, edges: state.edges }],
        redoStack: state.redoStack.slice(0, -1),
        isDirty: true,
      };
    }
    case "PUSH_HISTORY":
      return {
        ...state,
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
      };
    case "APPLY_NODE_CHANGES": {
      const nextNodes = applyNodeChanges(action.changes, state.nodes);
      if (!action.recordHistory) {
        return { ...state, nodes: nextNodes };
      }
      return {
        nodes: nextNodes,
        edges: state.edges,
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
        isDirty: true,
      };
    }
    case "APPLY_EDGE_CHANGES": {
      const nextEdges = applyEdgeChanges(action.changes, state.edges);
      if (!action.recordHistory) {
        return { ...state, edges: nextEdges };
      }
      return {
        nodes: state.nodes,
        edges: nextEdges,
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
        isDirty: true,
      };
    }
    case "CONNECT":
      return {
        nodes: state.nodes,
        edges: addEdge(
          { ...action.connection, style: { stroke: "#262626", strokeWidth: 1.5 } },
          state.edges
        ),
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
        isDirty: true,
      };
    case "ADD_NODE":
      return {
        nodes: [...state.nodes, action.node],
        edges: state.edges,
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
        isDirty: true,
      };
    case "UPDATE_NODE": {
      const nextNodes = state.nodes.map((n) =>
        n.id === action.id ? { ...n, data: { ...n.data, ...action.data } } : n
      );
      if (!action.recordHistory) {
        return { ...state, nodes: nextNodes, isDirty: true };
      }
      return {
        nodes: nextNodes,
        edges: state.edges,
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
        isDirty: true,
      };
    }
    case "DELETE_NODE":
      return {
        nodes: state.nodes.filter((n) => n.id !== action.id),
        edges: state.edges.filter((e) => e.source !== action.id && e.target !== action.id),
        undoStack: [...state.undoStack.slice(-19), { nodes: state.nodes, edges: state.edges }],
        redoStack: [],
        isDirty: true,
      };
  }
}

function SharedEditorContent({ project }: { project: Project }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [state, dispatch] = useReducer(graphReducer, project, (p) => ({
    nodes: toFlowNodes(p.nodes),
    edges: toFlowEdges(p.edges),
    undoStack: [],
    redoStack: [],
    isDirty: false,
  }));
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const updateHistoryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nodeRemoveBatchRef = useRef(false);

  const resetPropertyEditGroup = useCallback(() => {
    if (updateHistoryTimerRef.current) {
      clearTimeout(updateHistoryTimerRef.current);
      updateHistoryTimerRef.current = null;
    }
  }, []);

  const handleUndo = useCallback(() => {
    resetPropertyEditGroup();
    dispatch({ type: "UNDO" });
  }, [resetPropertyEditGroup]);

  const handleRedo = useCallback(() => {
    resetPropertyEditGroup();
    dispatch({ type: "REDO" });
  }, [resetPropertyEditGroup]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const mod = event.ctrlKey || event.metaKey;
      if (!mod) return;

      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        handleUndo();
      } else if (
        event.key.toLowerCase() === "y" ||
        (event.key.toLowerCase() === "z" && event.shiftKey)
      ) {
        event.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleUndo, handleRedo]);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      const hasRemove = changes.some((c) => c.type === "remove");
      if (hasRemove) {
        resetPropertyEditGroup();
        if (!nodeRemoveBatchRef.current) {
          nodeRemoveBatchRef.current = true;
          dispatch({ type: "PUSH_HISTORY" });
          queueMicrotask(() => {
            nodeRemoveBatchRef.current = false;
          });
        }
      }
      dispatch({ type: "APPLY_NODE_CHANGES", changes, recordHistory: false });
    },
    [resetPropertyEditGroup]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const hasRemove = changes.some((c) => c.type === "remove");
      if (hasRemove) {
        resetPropertyEditGroup();
      }
      const shouldRecord = hasRemove && !nodeRemoveBatchRef.current;
      dispatch({ type: "APPLY_EDGE_CHANGES", changes, recordHistory: shouldRecord });
    },
    [resetPropertyEditGroup]
  );

  const onNodeDragStart = useCallback(() => {
    resetPropertyEditGroup();
    dispatch({ type: "PUSH_HISTORY" });
  }, [resetPropertyEditGroup]);

  const onConnect = useCallback(
    (connection: Connection) => {
      resetPropertyEditGroup();
      dispatch({ type: "CONNECT", connection });
    },
    [resetPropertyEditGroup]
  );

  const handleAddNode = useCallback(
    (type: NodeType, label: string, desc: string) => {
      resetPropertyEditGroup();
      const id = generateId();
      const newNode: Node = {
        id,
        type,
        position: { x: 250 + Math.random() * 120, y: 180 + Math.random() * 120 },
        data: {
          label,
          description: desc,
          status: "draft",
        },
      };
      dispatch({ type: "ADD_NODE", node: newNode });
      setSelectedNodeId(id);
    },
    [resetPropertyEditGroup]
  );

  const handleUpdateNode = useCallback(
    (id: string, data: Partial<CanvasNode["data"]>) => {
      const shouldRecordNow = updateHistoryTimerRef.current === null;
      if (updateHistoryTimerRef.current) {
        clearTimeout(updateHistoryTimerRef.current);
      }
      updateHistoryTimerRef.current = setTimeout(() => {
        updateHistoryTimerRef.current = null;
      }, 400);

      dispatch({ type: "UPDATE_NODE", id, data, recordHistory: shouldRecordNow });
    },
    []
  );

  const handleDeleteNode = useCallback(
    (id: string) => {
      resetPropertyEditGroup();
      dispatch({ type: "DELETE_NODE", id });
      setSelectedNodeId((curr) => (curr === id ? null : curr));
    },
    [resetPropertyEditGroup]
  );

  const selectedCanvasNode: CanvasNode | null = useMemo(() => {
    if (!selectedNodeId) return null;
    const found = state.nodes.find((n) => n.id === selectedNodeId);
    if (!found) return null;
    return {
      id: found.id,
      type: (found.type as NodeType) ?? "page",
      position: found.position,
      data: found.data as CanvasNode["data"],
    };
  }, [state.nodes, selectedNodeId]);

  const handleShare = useCallback(async () => {
    if (typeof window === "undefined" || !navigator.clipboard?.writeText) {
      toast.error("Clipboard is unavailable. Copy the URL from your address bar.");
      return;
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Demo link copied to clipboard");
    } catch {
      toast.error("Failed to copy link. Please copy it from your address bar.");
    }
  }, []);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-canvas text-ink">
      <EditorToolbar
        projectId={project.id}
        projectName={project.name}
        saveStatus={state.isDirty ? "unsaved" : "saved"}
        canUndo={state.undoStack.length > 0}
        canRedo={state.redoStack.length > 0}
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
        <div className="hidden lg:flex">
          <LeftPanel onAddNode={handleAddNode} />
        </div>

        <div className="flex-1 min-w-0 relative">
          <ReactFlow
            nodes={state.nodes}
            edges={state.edges}
            nodeTypes={NODE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeDragStart={onNodeDragStart}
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
              color="#1a1a1a"
            />
            <Controls />
            <MiniMap
              nodeColor={(n) => NODE_MINIMAP_COLORS[n.type ?? ""] ?? "#1c1c1c"}
              maskColor="rgba(9, 9, 9, 0.7)"
              className="hidden sm:block"
            />
          </ReactFlow>
        </div>

        <div className="hidden lg:flex">
          <RightPanel
            node={selectedCanvasNode}
            onUpdate={handleUpdateNode}
            onDelete={handleDeleteNode}
            onClose={() => setSelectedNodeId(null)}
          />
        </div>
      </div>
    </div>
  );
}

export default function SharePage() {
  const params = useParams();
  const shareId = params.shareId as string;
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!isClient) {
    return <div className="min-h-screen bg-canvas" aria-busy="true" />;
  }

  const project =
    getProjectByShareId(shareId) ??
    SAMPLE_PROJECTS.find((p) => p.shareId === shareId) ??
    null;

  if (!project) {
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
