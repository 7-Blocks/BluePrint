"use client";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import * as Y from "yjs";
import { HocuspocusProvider } from "@hocuspocus/provider";
import { IndexeddbPersistence } from "y-indexeddb";
import type { Node, Edge } from "@xyflow/react";
import type { CanvasNode, CanvasEdge } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { getVisibleEdges } from "./visible-edges";

export type CollabUser = {
  id: string;
  name: string;
  color: string;
  avatarUrl?: string;
  cursor?: { x: number; y: number };
  selectedNodeId?: string;
  role?: string;
};

export type SaveStatus = "saved" | "saving" | "unsaved" | "error" | "connecting" | "reconnecting" | "syncing";

const COLORS = ["#f97316", "#3b82f6", "#a855f7", "#22c55e", "#ec4899", "#eab308", "#06b6d4", "#ef4444"];

function colorForUser(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) hash = userId.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

function nodeToYMap(n: Node): Record<string, unknown> {
  return { id: n.id, type: n.type, position: n.position, data: n.data };
}

function edgeToYMap(e: Edge): Record<string, unknown> {
  return { id: e.id, source: e.source, target: e.target, label: e.label };
}

export function yMapToNode(obj: Record<string, unknown>): Node {
  return {
    id: obj.id as string,
    type: obj.type as string,
    position: obj.position as { x: number; y: number },
    data: obj.data as Record<string, unknown>,
  };
}

export function yMapToEdge(obj: Record<string, unknown>): Edge {
  return {
    id: obj.id as string,
    source: obj.source as string,
    target: obj.target as string,
    label: obj.label as string | undefined,
    style: { stroke: "#262626", strokeWidth: 1.5 },
    labelStyle: { fill: "#555", fontSize: 11 },
  };
}

export function useCollaboration(projectId: string) {
  const ydocRef = useRef<Y.Doc | null>(null);
  const providerRef = useRef<HocuspocusProvider | null>(null);
  const idbRef = useRef<IndexeddbPersistence | null>(null);
  const hasSyncedRef = useRef(false);
  const pendingSnapshotRef = useRef<{ nodes: CanvasNode[]; edges: CanvasEdge[] } | null>(null);

  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [graphProjectId, setGraphProjectId] = useState<string | null>(null);
  const visibleEdges = useMemo(() => getVisibleEdges(nodes, edges), [nodes, edges]);
  const graphReady = Boolean(projectId) && graphProjectId === projectId;
  const [awareness, setAwareness] = useState<CollabUser[]>([]);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("connecting");
  const [connected, setConnected] = useState(false);
  const [currentUser, setCurrentUser] = useState<CollabUser | null>(null);
  const [role, setRole] = useState<string>("viewer");

  useEffect(() => {
    if (!projectId) return;

    let active = true;
    const ydoc = new Y.Doc();
    ydocRef.current = ydoc;
    hasSyncedRef.current = false;
    pendingSnapshotRef.current = null;

    // Offline persistence via IndexedDB
    const idb = new IndexeddbPersistence(`blueprint-${projectId}`, ydoc);
    idbRef.current = idb;

    idb.on("synced", () => {
      if (!active) return;
      const nodesMap = ydoc.getMap<Record<string, unknown>>("nodes");
      const edgesMap = ydoc.getMap<Record<string, unknown>>("edges");
      if (nodesMap.size > 0) {
        setNodes(Array.from(nodesMap.values()).map(yMapToNode));
        setEdges(Array.from(edgesMap.values()).map(yMapToEdge));
        setGraphProjectId(projectId);
      }
    });

    // Get Supabase session token for auth
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      const token = session?.access_token;
      if (!token) {
        setSaveStatus("error");
        return;
      }

      const provider = new HocuspocusProvider({
        url: process.env.NEXT_PUBLIC_COLLAB_URL ?? "ws://localhost:1234",
        name: projectId,
        document: ydoc,
        token,
        onConnect() {
          setConnected(true);
          setSaveStatus("syncing");
        },
        onDisconnect() {
          setConnected(false);
          setSaveStatus("reconnecting");
        },
        onSynced() {
          if (!active) return;
          hasSyncedRef.current = true;
          const pending = pendingSnapshotRef.current;
          if (pending) {
            const nodeMap = ydoc.getMap<Record<string, unknown>>("nodes");
            const edgeMap = ydoc.getMap<Record<string, unknown>>("edges");
            if (nodeMap.size === 0 && edgeMap.size === 0) {
              ydoc.transact(() => {
                pending.nodes.forEach((node) => nodeMap.set(node.id, { id: node.id, type: node.type, position: node.position, data: node.data }));
                pending.edges.forEach((edge) => edgeMap.set(edge.id, { id: edge.id, source: edge.source, target: edge.target, label: edge.label }));
              });
            }
            pendingSnapshotRef.current = null;
          }
          setSaveStatus(providerRef.current?.unsyncedChanges ? "saving" : "saved");
          const nodesMap = ydoc.getMap<Record<string, unknown>>("nodes");
          const edgesMap = ydoc.getMap<Record<string, unknown>>("edges");
          setNodes(Array.from(nodesMap.values()).map(yMapToNode));
          setEdges(Array.from(edgesMap.values()).map(yMapToEdge));
          setGraphProjectId(projectId);
        },
        onAuthenticationFailed() {
          setSaveStatus("error");
        },
      });

      providerRef.current = provider;
      provider.on("unsyncedChanges", ({ number }: { number: number }) => {
        setSaveStatus(number > 0 ? "saving" : "syncing");
      });
      provider.on("stateless", ({ payload }: { payload: string }) => {
        try {
          if ((JSON.parse(payload) as { type?: string }).type === "durable-save" && provider.unsyncedChanges === 0) {
            setSaveStatus("saved");
          }
        } catch {
          // Ignore unrelated stateless messages.
        }
      });

      // Set local awareness state
      supabase.auth.getUser().then(async ({ data: { user: supaUser } }) => {
        if (!supaUser) return;
        const res = await fetch("/api/auth/me");
        if (!res.ok) return;
        const { user: dbUser } = await res.json();
        let myRole = "viewer";
        const projectResponse = await fetch(`/api/projects/${projectId}`);
        if (projectResponse.ok) {
          const { project } = await projectResponse.json();
          const member = project.members?.find((item: { userId: string }) => item.userId === dbUser.id);
          myRole = project.ownerId === dbUser.id ? "owner" : member?.role ?? "viewer";
          setRole(myRole);
        }
        const me: CollabUser = {
          id: dbUser.id,
          name: dbUser.fullName,
          color: colorForUser(dbUser.id),
          avatarUrl: dbUser.avatarUrl,
          role: myRole,
        };
        setCurrentUser(me);
        provider.setAwarenessField("user", me);
      });

      // Listen to awareness changes
      provider.on("awarenessChange", () => {
        const states = provider.awareness?.getStates();
        if (!states) return;
        const users: CollabUser[] = [];
        states.forEach((state: { user?: CollabUser }) => {
          if (state.user) users.push(state.user as CollabUser);
        });
        setAwareness(users);
      });

      // Observe Yjs map changes → update React state
      const nodesMap = ydoc.getMap<Record<string, unknown>>("nodes");
      const edgesMap = ydoc.getMap<Record<string, unknown>>("edges");

      const onNodesChange = () => {
        if (!active) return;
        setNodes(Array.from(nodesMap.values()).map(yMapToNode));
        if (providerRef.current?.unsyncedChanges) setSaveStatus("saving");
      };

      const onEdgesChange = () => {
        if (!active) return;
        setEdges(Array.from(edgesMap.values()).map(yMapToEdge));
        if (providerRef.current?.unsyncedChanges) setSaveStatus("saving");
      };
      nodesMap.observe(onNodesChange);
      edgesMap.observe(onEdgesChange);
    });

    return () => {
      active = false;
      setGraphProjectId(null);
      providerRef.current?.destroy();
      idbRef.current?.destroy();
      ydocRef.current?.destroy();
    };
  }, [projectId]);

  // Mutation helpers — all go through Yjs
  const addNode = useCallback((node: Node) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return;
    ydoc.transact(() => {
      ydoc.getMap<Record<string, unknown>>("nodes").set(node.id, nodeToYMap(node));
    });
  }, []);

  const updateNode = useCallback((id: string, data: Partial<Node>) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return;
    const nodesMap = ydoc.getMap<Record<string, unknown>>("nodes");
    const existing = nodesMap.get(id);
    if (!existing) return;
    ydoc.transact(() => {
      nodesMap.set(id, { ...existing, ...data, data: { ...(existing.data as Record<string, unknown>), ...(data.data ?? {}) } });
    });
  }, []);

  const deleteNode = useCallback((id: string) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return;
    ydoc.transact(() => {
      ydoc.getMap("nodes").delete(id);
      const edgesMap = ydoc.getMap<Record<string, unknown>>("edges");
      edgesMap.forEach((edge, key) => {
        const e = edge as { source: string; target: string };
        if (e.source === id || e.target === id) edgesMap.delete(key);
      });
    });
  }, []);

  const addEdge = useCallback((edge: Edge) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return;
    ydoc.transact(() => {
      ydoc.getMap<Record<string, unknown>>("edges").set(edge.id, edgeToYMap(edge));
    });
  }, []);

  const deleteEdge = useCallback((id: string) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return;
    ydoc.transact(() => {
      ydoc.getMap("edges").delete(id);
    });
  }, []);

  const updateNodePosition = useCallback((id: string, position: { x: number; y: number }) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return;
    const nodesMap = ydoc.getMap<Record<string, unknown>>("nodes");
    const existing = nodesMap.get(id);
    if (!existing) return;
    ydoc.transact(() => {
      nodesMap.set(id, { ...existing, position });
    });
  }, []);

  const setCursor = useCallback((cursor: { x: number; y: number } | null) => {
    providerRef.current?.setAwarenessField("cursor", cursor);
  }, []);

  const setSelectedNode = useCallback((nodeId: string | null) => {
    providerRef.current?.setAwarenessField("selectedNodeId", nodeId);
  }, []);

  const syncNode = useCallback((node: Node) => addNode(node), [addNode]);

  const initFromSnapshot = useCallback((snapshotNodes: CanvasNode[], snapshotEdges: CanvasEdge[]) => {
    const ydoc = ydocRef.current;
    if (!ydoc) return false;
    const nodesMap = ydoc.getMap<Record<string, unknown>>("nodes");
    const edgesMap = ydoc.getMap<Record<string, unknown>>("edges");
    if (!hasSyncedRef.current) {
      pendingSnapshotRef.current = { nodes: snapshotNodes, edges: snapshotEdges };
      return nodesMap.size === 0 && edgesMap.size === 0;
    }
    if (nodesMap.size || edgesMap.size) return false;
    ydoc.transact(() => {
      snapshotNodes.forEach((n) => nodesMap.set(n.id, { id: n.id, type: n.type, position: n.position, data: n.data }));
      snapshotEdges.forEach((e) => edgesMap.set(e.id, { id: e.id, source: e.source, target: e.target, label: e.label }));
    });
    return false;
  }, []);

  return {
    nodes, edges: visibleEdges, graphReady, awareness, saveStatus, connected, currentUser, role,
    addNode, updateNode, deleteNode, addEdge, deleteEdge,
    updateNodePosition, syncNode, setCursor, setSelectedNode, initFromSnapshot,
  };
}
