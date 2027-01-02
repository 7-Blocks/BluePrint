"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/components/theme/theme-provider";

/** Sonner toaster wired to the active Blueprint theme tokens. */
export function ThemedToaster() {
  const { theme } = useTheme();

  return (
    <Toaster
      theme={theme}
      toastOptions={{
        style: {
          background: "var(--surface-1)",
          border: "1px solid var(--hairline)",
          color: "var(--ink)",
        },
      }}
    />
  );
}
