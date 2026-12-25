"use client";

import { useEffect, useState } from "react";

interface ScrollPositionState {
  scrollY: number;
  isScrolled: boolean;
  showBackToTop: boolean;
}

/**
 * Listener scroll pasif dan ringan untuk efek sticky navbar dan tombol Back to Top.
 */
export function useScrollPosition(
  stickyThreshold = 24,
  backToTopThreshold = 420
): ScrollPositionState {
  const [state, setState] = useState<ScrollPositionState>({
    scrollY: 0,
    isScrolled: false,
    showBackToTop: false,
  });

  useEffect(() => {
    const update = () => {
      const y = window.scrollY || 0;
      setState((prev) => {
        const isScrolled = y > stickyThreshold;
        const showBackToTop = y > backToTopThreshold;
        if (
          prev.scrollY === y &&
          prev.isScrolled === isScrolled &&
          prev.showBackToTop === showBackToTop
        ) {
          return prev;
        }
        return { scrollY: y, isScrolled, showBackToTop };
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [stickyThreshold, backToTopThreshold]);

  return state;
}