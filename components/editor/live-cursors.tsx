"use client";
import { memo } from "react";
import type { CollabUser } from "@/lib/collab/use-collaboration";

interface Props {
  users: CollabUser[];
  currentUserId?: string;
}

function CursorLabel({ user }: { user: CollabUser }) {
  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div
      className="fixed pointer-events-none z-50 transition-transform duration-75"
      style={{ transform: `translate(${user.cursor!.x}px, ${user.cursor!.y}px)` }}
    >
      {/* Cursor SVG */}
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none" style={{ filter: `drop-shadow(0 1px 2px rgba(0,0,0,0.5))` }}>
        <path d="M0 0L0 14L4 10L7 17L9 16L6 9L11 9Z" fill={user.color} />
      </svg>
      {/* Name tag */}
      <div
        className="absolute top-4 left-3 flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-semibold text-white whitespace-nowrap shadow-lg"
        style={{ background: user.color }}
      >
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={user.name} className="w-4 h-4 rounded-full object-cover" />
        ) : (
          <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px]">{initials}</span>
        )}
        {user.name}
      </div>
    </div>
  );
}

export const LiveCursors = memo(function LiveCursors({ users, currentUserId }: Props) {
  const others = users.filter((u) => u.id !== currentUserId && u.cursor);
  if (others.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
      {others.map((user) => (
        <CursorLabel key={user.id} user={user} />
      ))}
    </div>
  );
});
