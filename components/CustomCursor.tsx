"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, label';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);
    };
    const onPointerOver = (event: PointerEvent) => {
      if (event.target instanceof Element) setIsHovering(Boolean(event.target.closest(INTERACTIVE_SELECTOR)));
    };
    const onMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric-500/50 bg-electric-500/5 transition-colors duration-200 dark:border-cyanGlow/50 dark:bg-cyanGlow/5"
        style={{ x: ringX, y: ringY }}
        animate={{ width: isHovering ? 44 : 28, height: isHovering ? 44 : 28, opacity: isVisible ? 0.85 : 0 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-600 dark:bg-cyanGlow"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: isHovering ? 0.75 : 1, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.12 }}
      />
    </div>
  );
}