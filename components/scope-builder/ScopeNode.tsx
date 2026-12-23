"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { Home, LogIn, LayoutDashboard, User, Settings } from "lucide-react";

export type ScopeNodeData = {
  label: string;
  description: string;
  icon: "home" | "login" | "dashboard" | "profile" | "settings";
  isPlaying: boolean;
  isConnected: boolean;
};

export type ScopeNodeType = Node<ScopeNodeData, "scopeNode">;

const ICONS = {
  home: Home,
  login: LogIn,
  dashboard: LayoutDashboard,
  profile: User,
  settings: Settings,
};

export function ScopeNode({ data }: NodeProps<ScopeNodeType>) {
  const Icon = ICONS[data.icon];

  return (
    <div
      className={`min-w-[155px] rounded-xl border px-3.5 py-2.5 text-zinc-100 shadow-md transition-colors motion-reduce:transition-none ${
        data.isConnected
          ? "border-emerald-500/60 bg-zinc-900"
          : "border-zinc-700 bg-zinc-900/95 hover:border-violet-500"
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        aria-label={`Connect into ${data.label}`}
        className={`!h-3.5 !w-3.5 !border-2 !border-zinc-900 transition-colors ${
          data.isPlaying ? "!bg-violet-400" : "!bg-zinc-600"
        }`}
      />

      <div className="flex items-center gap-2.5">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
            data.isConnected
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-violet-500/15 text-violet-300"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none">{data.label}</p>
          <p className="mt-1 text-[11px] text-zinc-400">{data.description}</p>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        aria-label={`Connect from ${data.label}`}
        className={`!h-3.5 !w-3.5 !border-2 !border-zinc-900 transition-colors ${
          data.isPlaying ? "!bg-violet-400" : "!bg-zinc-600"
        }`}
      />
    </div>
  );
}