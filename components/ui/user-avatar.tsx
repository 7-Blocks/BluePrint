"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { getInitials, isSafeHttpUrl } from "@/lib/profile-settings";

interface UserAvatarProps {
  name?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "w-7 h-7 text-[12px]",
  md: "w-10 h-10 text-[14px]",
  lg: "w-14 h-14 text-[20px]",
  xl: "w-20 h-20 text-[26px]",
} as const;

function getSafeAvatarUrl(url: string | null | undefined): string | null {
  const trimmed = url?.trim();
  if (!trimmed || !isSafeHttpUrl(trimmed)) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function UserAvatar({ name, email, avatarUrl, size = "md", className }: UserAvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const initials = getInitials(name, email);
  const safeAvatarUrl = getSafeAvatarUrl(avatarUrl);
  const showImage = Boolean(safeAvatarUrl && failedUrl !== safeAvatarUrl);

  if (showImage && safeAvatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={safeAvatarUrl}
        alt={name || email || "User avatar"}
        onError={() => setFailedUrl(safeAvatarUrl)}
        className={cn(
          "rounded-full object-cover bg-[#1c1c1c] border border-[#262626] flex-shrink-0",
          SIZE_CLASSES[size],
          className
        )}
      />
    );
  }

  return (
    <div
      aria-label={name || email || "User avatar"}
      className={cn(
        "rounded-full bg-[#6a4cf5] flex items-center justify-center font-semibold text-white select-none flex-shrink-0",
        SIZE_CLASSES[size],
        className
      )}
    >
      {initials}
    </div>
  );
}
