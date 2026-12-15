"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { UserCursor } from "@/components/paragon/ui/user-cursor";
import { SmoothCursor } from "@/components/ui/smooth-cursor";

const PROJECT_EDITOR_ROUTE = /^\/projects\/[^/]+\/editor\/?$/;

export function CursorManager({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isProjectEditor = pathname ? PROJECT_EDITOR_ROUTE.test(pathname) : false;

  if (isProjectEditor) {
    return (
      <UserCursor
        name="Krish"
        color="#F39C2A"
        textColor="#FFFFFF"
        size={28}
        showLabel
        labelTilt={16}
        pressScale={0.9}
        className="h-screen w-full"
        data-cursor-mode="paragon"
      >
        {children}
      </UserCursor>
    );
  }

  return (
    <>
      {children}
      <SmoothCursor />
    </>
  );
}
