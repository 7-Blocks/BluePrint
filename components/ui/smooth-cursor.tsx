"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

interface Position {
  x: number;
  y: number;
}

interface SmoothCursorProps {
  cursor?: React.ReactNode;
}

const DESKTOP_POINTER_QUERY = "(any-hover: hover) and (any-pointer: fine)";

function WhiteCursor() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="28"
      viewBox="0 0 24 28"
      fill="none"
      style={{ filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6))" }}
    >
      <path
        d="M4.5 3v19l5.1-5.3 3.7 7 3.1-1.7-3.7-6.9h7.1L4.5 3Z"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SmoothCursor({ cursor = <WhiteCursor /> }: SmoothCursorProps) {
  const lastMousePos = useRef<Position>({ x: 0, y: 0 });
  const velocity = useRef<Position>({ x: 0, y: 0 });
  const lastUpdateTime = useRef(0);
  const previousAngle = useRef(0);
  const accumulatedRotation = useRef(0);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const springConfig = {
    damping: 45,
    stiffness: 400,
    mass: 1,
    restDelta: 0.001,
  };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);
  const rotation = useSpring(0, { ...springConfig, damping: 60, stiffness: 300 });
  const scale = useSpring(1, { ...springConfig, stiffness: 500, damping: 35 });

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_POINTER_QUERY);
    const updateEnabled = () => {
      const enabled = mediaQuery.matches && !prefersReducedMotion;
      setIsEnabled(enabled);

      if (!enabled) {
        setIsVisible(false);
      }
    };

    updateEnabled();
    mediaQuery.addEventListener("change", updateEnabled);

    return () => mediaQuery.removeEventListener("change", updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isEnabled) return;

    const root = document.documentElement;
    root.dataset.cursorMode = "smooth";

    return () => {
      if (root.dataset.cursorMode === "smooth") {
        delete root.dataset.cursorMode;
      }
    };
  }, [isEnabled]);

  useEffect(() => {
    if (!isEnabled) return;

    let animationFrame = 0;
    let resetScaleTimeout: ReturnType<typeof setTimeout> | undefined;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const now = performance.now();
      const elapsed = now - lastUpdateTime.current;
      if (elapsed > 0) {
        velocity.current = {
          x: (event.clientX - lastMousePos.current.x) / elapsed,
          y: (event.clientY - lastMousePos.current.y) / elapsed,
        };
      }
      lastUpdateTime.current = now;
      lastMousePos.current = { x: event.clientX, y: event.clientY };

      const speed = Math.hypot(velocity.current.x, velocity.current.y);
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);

      if (speed > 0.1) {
        const angle = Math.atan2(velocity.current.y, velocity.current.x) * (180 / Math.PI) + 90;
        let angleDifference = angle - previousAngle.current;
        if (angleDifference > 180) angleDifference -= 360;
        if (angleDifference < -180) angleDifference += 360;
        accumulatedRotation.current += angleDifference;
        rotation.set(accumulatedRotation.current);
        previousAngle.current = angle;

        scale.set(0.95);
        if (resetScaleTimeout) clearTimeout(resetScaleTimeout);
        resetScaleTimeout = setTimeout(() => scale.set(1), 150);
      }
    };

    const onPointerMoveThrottled = (event: PointerEvent) => {
      if (event.pointerType === "touch" || animationFrame) return;
      animationFrame = requestAnimationFrame(() => {
        onPointerMove(event);
        animationFrame = 0;
      });
    };

    window.addEventListener("pointermove", onPointerMoveThrottled, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMoveThrottled);
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (resetScaleTimeout) clearTimeout(resetScaleTimeout);
    };
  }, [cursorX, cursorY, isEnabled, rotation, scale]);

  if (!isEnabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: cursorX,
        top: cursorY,
        translateX: "-50%",
        translateY: "-50%",
        rotate: rotation,
        scale,
        zIndex: 2147483647,
        pointerEvents: "none",
        willChange: "transform",
        opacity: isVisible ? 1 : 0,
      }}
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      {cursor}
    </motion.div>
  );
}
