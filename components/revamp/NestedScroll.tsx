"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Native overflow scroller that keeps wheel/touch from being eaten by Lenis.
 * Stops propagation while this pane can still scroll in the gesture direction.
 */
export default function NestedScroll({
  children,
  className,
  id,
  role,
  tabIndex,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  role?: string;
  tabIndex?: number;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const { scrollTop, scrollHeight, clientHeight } = el;
      if (scrollHeight <= clientHeight + 1) return;

      const delta = event.deltaY;
      const atTop = scrollTop <= 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1;
      const scrollingUp = delta < 0;
      const scrollingDown = delta > 0;

      if ((scrollingUp && !atTop) || (scrollingDown && !atBottom)) {
        event.preventDefault();
        event.stopPropagation();
        el.scrollTop += delta;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={className}
      data-lenis-prevent
    >
      {children}
    </div>
  );
}
