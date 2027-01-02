"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme/theme-provider";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Header theme toggle — animated sun/moon switch between light and dark mode.
 * Mirrors the 21st.dev theme-toggle reference: a single click swaps the theme
 * and the icon rotates/fades into place. The CSS transition of the page itself
 * is handled by the theme provider, and both honour reduced-motion settings.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const duration = reducedMotion ? 0 : 0.28;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      data-theme-toggle=""
      className={cn(
        "relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
        "border border-hairline bg-surface-1 text-ink",
        "transition-colors duration-200 hover:bg-surface-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-muted/60",
        className
      )}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: reducedMotion ? 0 : -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: reducedMotion ? 0 : 90, scale: 0.6 }}
          transition={{ duration, ease: "easeInOut" }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={16} aria-hidden="true" />
          ) : (
            <Sun size={16} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
