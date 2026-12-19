"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { setLenisInstance } from "./lenis-scroll";

/**
 * Smooth scrolling via Lenis. Skipped when the reader prefers reduced motion.
 * Nested scroll areas (archive preview, chips rows) use `data-lenis-prevent`
 * and `allowNestedScroll` so wheel/touch events are not stolen by the page scroller.
 * RAF pauses while the tab is hidden.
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
    setLenisInstance(lenis);

    let frame = 0;
    let running = !document.hidden;

    const raf = (time: number) => {
      if (!running) return;
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(raf);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    if (!document.hidden) {
      frame = requestAnimationFrame(raf);
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return children;
}
