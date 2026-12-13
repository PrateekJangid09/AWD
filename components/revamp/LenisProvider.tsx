"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/**
 * Smooth scrolling via Lenis. Skipped when the reader prefers reduced motion.
 * Nested scroll areas (archive preview, chips rows) use `data-lenis-prevent`
 * and `allowNestedScroll` so wheel/touch events are not stolen by the page scroller.
 */
export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      lerp: 0.085,
      allowNestedScroll: true,
      prevent: (node) =>
        Boolean(
          node instanceof HTMLElement &&
            (node.dataset.lenisPrevent != null ||
              node.closest("[data-lenis-prevent]")),
        ),
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return children;
}
