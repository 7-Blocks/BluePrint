"use client";
import { useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import type { CollabUser } from "@/lib/collab/use-collaboration";

interface Props {
  users: CollabUser[];
  currentUserId?: string;
  connected: boolean;
}

function Avatar({ user, size = "md" }: { user: CollabUser; size?: "sm" | "md" }) {
  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const dim = size === "sm" ? "w-6 h-6 text-[9px]" : "w-7 h-7 text-[10px]";

  return (
    <div
      className={`${dim} rounded-full flex items-center justify-center font-semibold text-white ring-2 ring-[#090909] flex-shrink-0`}
      style={{ background: user.color }}
      title={user.name}
    >
      {user.avatarUrl ? (
        <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
}

export function PresenceAvatars({ users, currentUserId, connected }: Props) {
  const [open, setOpen] = useState(false);
  const others = users.filter((u) => u.id !== currentUserId);
  const visible = others.slice(0, 4);
  const overflow = others.length - 4;

  return (
    <div className="relative flex items-center gap-2">
      {/* Connection indicator */}
      <div className="flex items-center gap-1">
        {connected ? (
          <Wifi size={12} className="text-[#22c55e]" />
        ) : (
          <WifiOff size={12} className="text-[#f87171]" />
        )}
      </div>

      {/* Avatar stack */}
      {users.length > 0 && (
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center hover:opacity-80 transition-opacity"
          aria-label="View participants"
        >
          <div className="flex -space-x-1.5">
            {visible.map((u) => <Avatar key={u.id} user={u} />)}
            {overflow > 0 && (
              <div className="w-7 h-7 rounded-full bg-[#262626] border-2 border-[#090909] flex items-center justify-center text-[10px] font-semibold text-[#999]">
                +{overflow}
              </div>
            )}
          </div>
          <span className="ml-2 text-[12px] text-[#555]">{users.length} online</span>
        </button>
      )}

      {/* Participant panel */}
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-64 bg-[#141414] border border-[#262626] rounded-[15px] overflow-hidden z-50 shadow-xl">
            <div className="px-4 py-3 border-b border-[#1a1a1a]">
              <p className="text-[13px] font-semibold text-white">{users.length} participant{users.length !== 1 ? "s" : ""}</p>
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              {users.map((u) => (
                <div key={u.id} className="flex items-center gap-3 px-2 py-2 rounded-[8px] hover:bg-[#1c1c1c]">
                  <Avatar user={u} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-white truncate">
                      {u.name}{u.id === currentUserId ? " (you)" : ""}
                    </p>
                    {u.role && <p className="text-[10px] capitalize text-[#666]">{u.role}</p>}
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#22c55e]" title="Online" />
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
