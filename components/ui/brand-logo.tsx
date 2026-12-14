import Image from "next/image";
import { cn } from "@/lib/utils";

const SIZE_CONFIG = {
  sm: {
    px: 28,
    imageClass: "h-7 w-7",
    textClass: "text-[14px]",
  },
  md: {
    px: 32,
    imageClass: "h-8 w-8",
    textClass: "text-[15px]",
  },
  lg: {
    px: 36,
    imageClass: "h-9 w-9",
    textClass: "text-[16px]",
  },
} as const;

interface BrandLogoProps {
  size?: keyof typeof SIZE_CONFIG;
  showWordmark?: boolean;
  eager?: boolean;
  className?: string;
  textClassName?: string;
}

/** Shared Blueprint brand mark and optional wordmark using /BluePrint-Logo.png. */
export function BrandLogo({
  size = "md",
  showWordmark = true,
  eager = false,
  className,
  textClassName,
}: BrandLogoProps) {
  const { px, imageClass, textClass } = SIZE_CONFIG[size];

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/BluePrint-Logo.png"
        alt={showWordmark ? "" : "Blueprint"}
        aria-hidden={showWordmark || undefined}
        width={px}
        height={px}
        loading={eager ? "eager" : undefined}
        className={cn(imageClass, "shrink-0 object-contain")}
      />
      {showWordmark && (
        <span className={cn(textClass, "font-semibold text-white tracking-tight", textClassName)}>
          Blueprint
        </span>
      )}
    </span>
  );
}
