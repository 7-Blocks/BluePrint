"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ReactFlow,
  Background,
  Controls,
  MarkerType,
  addEdge,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Play,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Trophy,
  Timer,
} from "lucide-react";
import { ScopeNode, type ScopeNodeType } from "./ScopeNode";

type GameState = "idle" | "playing" | "completed";

const VALID_CONNECTIONS = new Set([
  "home->login",
  "login->dashboard",
  "dashboard->profile",
  "dashboard->settings",
]);

const BASE_NODES: Omit<ScopeNodeType, "data">[] = [
  { id: "home", type: "scopeNode", position: { x: 20, y: 140 } },
  { id: "login", type: "scopeNode", position: { x: 230, y: 140 } },
  { id: "dashboard", type: "scopeNode", position: { x: 440, y: 140 } },
  { id: "profile", type: "scopeNode", position: { x: 660, y: 55 } },
  { id: "settings", type: "scopeNode", position: { x: 660, y: 225 } },
];

const NODE_META: Record<
  string,
  { label: string; description: string; icon: ScopeNodeType["data"]["icon"] }
> = {
  home: { label: "Home", description: "Main landing page", icon: "home" },
  login: { label: "Login", description: "User authentication", icon: "login" },
  dashboard: {
    label: "Dashboard",
    description: "Main interface",
    icon: "dashboard",
  },
  profile: { label: "Profile", description: "User profile", icon: "profile" },
  settings: {
    label: "Settings",
    description: "App preferences",
    icon: "settings",
  },
};

function makeInitialNodes(isPlaying: boolean, connectedIds: Set<string>): ScopeNodeType[] {
  return BASE_NODES.map((n) => ({
    ...n,
    data: {
      ...NODE_META[n.id],
      isPlaying,
      isConnected: connectedIds.has(n.id),
    },
  }));
}

export function ScopeBuilderGame({ isStandalone = false }: { isStandalone?: boolean }) {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [score, setScore] = useState(0);
  const [invalidCount, setInvalidCount] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState<ScopeNodeType>(
    makeInitialNodes(false, new Set())
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const nodeTypes = useMemo(() => ({ scopeNode: ScopeNode }), []);

  const totalRequired = VALID_CONNECTIONS.size;
  const correctCount = edges.length;
  const remaining = totalRequired - correctCount;
  const progress = Math.round((correctCount / totalRequired) * 100);

  // Timer starts only when playing
  useEffect(() => {
    if (gameState !== "playing") return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [gameState]);

  // Sync node visual states when playing/connected changes
  useEffect(() => {
    const connectedIds = new Set<string>();
    edges.forEach((e) => {
      connectedIds.add(e.source);
      connectedIds.add(e.target);
    });
    setNodes((current) =>
      current.map((node) => ({
        ...node,
        data: {
          ...node.data,
          isPlaying: gameState === "playing",
          isConnected: connectedIds.has(node.id),
        },
      }))
    );
  }, [edges, gameState, setNodes]);

  const showFeedback = useCallback((type: "success" | "error", text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 2200);
  }, []);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (gameState !== "playing") {
        showFeedback("error", "Click 'Start Building' first!");
        return;
      }
      if (!connection.source || !connection.target) return;

      const key = `${connection.source}->${connection.target}`;

      // Block duplicates
      const duplicate = edges.some(
        (e) => e.source === connection.source && e.target === connection.target
      );
      if (duplicate) {
        showFeedback("error", "Connection already exists.");
        return;
      }

      // Check valid flow
      if (!VALID_CONNECTIONS.has(key)) {
        setInvalidCount((c) => c + 1);
        setScore((s) => Math.max(0, s - 10));
        showFeedback("error", "Out of scope! Try: Home → Login → Dashboard → Profile / Settings");
        return;
      }

      const newEdge: Edge = {
        ...connection,
        id: `edge-${key}`,
        animated: true,
        style: { stroke: "#22c55e", strokeWidth: 2.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: "#22c55e" },
      };

      setEdges((eds) => {
        const updated = addEdge(newEdge, eds);
        if (updated.length === totalRequired) {
          setGameState("completed");
        }
        return updated;
      });
      setScore((s) => s + 100);
      showFeedback("success", "Valid connection added! +100 pts");
    },
    [edges, gameState, setEdges, showFeedback, totalRequired]
  );

  const handleStart = () => {
    setGameState("playing");
    setFeedback(null);
  };

  const handleRestart = () => {
    setEdges([]);
    setNodes(makeInitialNodes(true, new Set()));
    setSeconds(0);
    setScore(0);
    setInvalidCount(0);
    setGameState("playing");
    setFeedback(null);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center gap-5 px-4 py-8 text-zinc-100">
      {/* Header */}
      <header className="text-center">
        <h1 className="text-6xl font-bold tracking-tight text-white sm:text-7xl">
          {isStandalone ? "Scope Builder" : "404"}
        </h1>
        <p className="mt-2 text-lg font-medium text-violet-300">
          {isStandalone
            ? "Fix the broken workflow."
            : "Oops! This page is out of scope."}
        </p>
        <p className="mx-auto mt-1 max-w-xl text-sm text-zinc-400">
          {isStandalone
            ? "Connect the nodes in order to restore the project map."
            : "The page you\u2019re looking for isn\u2019t in our project map. While we find the missing route, help us fix this broken workflow!"}
        </p>
      </header>

      {/* Instructions & Stats Bar */}
      <section
        aria-label="Game stats"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-center">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">Score</p>
          <p className="text-lg font-bold text-violet-300">{score}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-center">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">
            Connected
          </p>
          <p className="text-lg font-bold text-emerald-400">
            {correctCount}/{totalRequired}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-center">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">
            Completion
          </p>
          <p className="text-lg font-bold text-blue-400">{progress}%</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-center">
          <p className="flex items-center justify-center gap-1 text-[11px] uppercase tracking-wider text-zinc-500">
            <Timer className="h-3 w-3" aria-hidden="true" /> Remaining / Time
          </p>
          <p className="text-lg font-bold text-zinc-200">
            {remaining} left · {seconds}s
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-300 motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Feedback Banner */}
      <div className="min-h-[28px] text-center" aria-live="polite">
        {feedback && (
          <p
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              feedback.type === "success"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-red-500/40 bg-red-500/10 text-red-300"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {feedback.text}
          </p>
        )}
        {!feedback && gameState === "idle" && (
          <p className="text-xs text-zinc-400">
            Goal: Connect <strong>Home → Login → Dashboard</strong>, then connect{" "}
            <strong>Dashboard</strong> to <strong>Profile</strong> &amp;{" "}
            <strong>Settings</strong>.
          </p>
        )}
        {!feedback && gameState === "completed" && (
          <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            Project map restored in {seconds}s! Final score: {score}
            {invalidCount > 0 ? ` (${invalidCount} wrong tries)` : " (Perfect!)"}
          </p>
        )}
      </div>

      {/* Interactive React Flow Canvas */}
      <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 shadow-xl sm:h-[380px]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          nodesDraggable={gameState === "playing"}
          nodesConnectable={gameState === "playing"}
          elementsSelectable={gameState === "playing"}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#27272a" gap={20} />
          <Controls showInteractive={false} />
        </ReactFlow>

        {gameState === "idle" && (
          <div className="absolute inset-0 z-10 flex items-end justify-center bg-zinc-950/30 pb-6 backdrop-blur-[1px]">
            <button
              type="button"
              onClick={handleStart}
              aria-label="Start Building Scope Builder Game"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Start Building
            </button>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {gameState !== "idle" && (
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Restart Game"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-violet-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Restart Game
          </button>
        )}

        <Link
          href="/"
          aria-label="Back to Homepage"
          className="inline-flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2.5 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}