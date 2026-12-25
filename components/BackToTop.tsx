"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";

export function BackToTop() {
  const { showBackToTop } = useScrollPosition(24, 420);

  return (
    <AnimatePresence>
      {showBackToTop ? (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.2 }}
          className="glass-panel fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-primary)] shadow-glass transition hover:border-electric-500/50 hover:text-electric-600 hover:shadow-electric-sm dark:hover:text-cyanGlow"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}