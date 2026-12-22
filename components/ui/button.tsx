"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading,
      className,
      children,
      disabled,
      "aria-busy": ariaBusy,
      ...props
    },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 cursor-pointer select-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100";

    const variants = {
      primary:
        "bg-white text-black hover:bg-white/90 active:scale-[0.98] disabled:hover:bg-white",
      secondary:
        "bg-[#141414] text-white border border-[#262626] hover:bg-[#1c1c1c] active:scale-[0.98] disabled:hover:bg-[#141414]",
      ghost:
        "bg-transparent text-[#999] hover:text-white hover:bg-[#141414] active:scale-[0.98] disabled:hover:bg-transparent disabled:hover:text-[#999]",
      danger:
        "bg-transparent text-red-400 border border-red-500/20 hover:bg-red-500/10 active:scale-[0.98] disabled:hover:bg-transparent",
    };

    const sizes = {
      sm: "text-[13px] px-3 py-1.5 h-8",
      md: "text-[14px] px-4 py-2.5 h-9",
      lg: "text-[14px] px-5 py-2.5 h-10",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading ? true : ariaBusy}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading ? (
          <span
            aria-hidden="true"
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
          />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };