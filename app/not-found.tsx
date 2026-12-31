"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export default function NotFound() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 45 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  };

  const maskGradient = hovered
    ? `radial-gradient(200px circle at ${pos.x}% ${pos.y}%, black 0%, transparent 75%)`
    : "radial-gradient(200px circle at 50% 45%, black 0%, transparent 75%)";

  return (
    <main className="min-h-screen bg-canvas text-ink flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl flex flex-col items-center text-center">
        {/* Spotlight 404 Container */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setPos({ x: 50, y: 45 });
          }}
          className="relative w-full max-w-xl h-64 sm:h-72 rounded-2xl border border-hairline-soft bg-canvas flex items-center justify-center overflow-hidden select-none mb-8"
        >
          {/* Base dim 404 layer */}
          <h1
            aria-hidden="true"
            className="text-[6.5rem] sm:text-[9rem] font-bold tracking-tight leading-none text-ink/10"
          >
            404
          </h1>

          {/* Spotlight-revealed 404 layer */}
          <h1
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-[6.5rem] sm:text-[9rem] font-bold tracking-tight leading-none text-ink transition-[mask-image] duration-150"
            style={{
              maskImage: maskGradient,
              WebkitMaskImage: maskGradient,
            }}
          >
            404
          </h1>
        </div>

        {/* Copy */}
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink mb-2">
          Page not found
        </h2>
        <p className="text-sm sm:text-base text-ink-muted max-w-md mb-8">
          The page you are looking for moved, vanished, or never existed.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-ink text-canvas hover:bg-ink/90 active:scale-[0.98] px-6 py-2.5 text-sm font-medium transition-all"
          >
            Back to Home
          </Link>
          <Link
            href="/game"
            className="inline-flex items-center justify-center rounded-full bg-surface-1 text-ink border border-hairline hover:bg-surface-2 active:scale-[0.98] px-6 py-2.5 text-sm font-medium transition-all"
          >
            Play Game
          </Link>
        </div>
      </div>
    </main>
  );
}
