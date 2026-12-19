"use client";

import { useEffect, useState, type RefObject } from "react";
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";

const CLOUDS = {
  left: "/clouds/cloud-left.webp",
  right: "/clouds/cloud-right.webp",
  small: "/clouds/cloud-small.webp",
  wisp: "/clouds/cloud-wisp.webp",
} as const;

function Cloud({
  src,
  className,
  loop,
  from,
  delay,
  px,
  py,
}: {
  src: string;
  className: string;
  loop: string;
  from: { x: number; y: number };
  delay: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div className={`cloud ${className}`} style={reduce ? undefined : { x: px, y: py }} aria-hidden>
      <m.div
        initial={reduce ? false : { opacity: 0, x: from.x, y: from.y, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={loop}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" draggable={false} />
        </div>
      </m.div>
    </m.div>
  );
}

/** Pause CSS loops while the sky is offscreen. */
function useInViewPause(target: RefObject<HTMLElement | null>, enabled: boolean) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!enabled) {
      setPaused(true);
      return;
    }
    const el = target.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, enabled]);
  return paused;
}

/** Animated cloud layer for any orange-sky section. */
export default function SkyClouds({
  target,
  compact = false,
}: {
  target: RefObject<HTMLElement | null>;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const paused = useInViewPause(target, !reduce);
  // Soft scroll drift only — pointer parallax removed (main-thread contention with Lenis).
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.5 });

  const k = compact ? 0.35 : 0.55;
  const lX = useTransform(p, (a) => a * -80 * k);
  const lY = useTransform(p, (a) => a * -50 * k);
  const rX = useTransform(p, (a) => a * 90 * k);
  const rY = useTransform(p, (a) => a * -85 * k);
  const sX = useTransform(p, (a) => a * 50 * k);
  const sY = useTransform(p, (a) => a * -35 * k);
  const wX = useTransform(p, (a) => a * 35 * k);
  const wY = useTransform(p, (a) => a * -12 * k);

  return (
    <div
      className={`sky-clouds ${compact ? "compact" : ""}${paused ? " is-paused" : ""}`}
      aria-hidden
    >
      {!reduce && (
        <>
          <div className="cloud c-cross a">
            <div className="loop-cross">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={CLOUDS.small} alt="" />
            </div>
          </div>
          {!compact && (
            <div className="cloud c-cross b">
              <div className="loop-cross slow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={CLOUDS.wisp} alt="" />
              </div>
            </div>
          )}
        </>
      )}
      <Cloud
        src={CLOUDS.right}
        className="c-right"
        loop="loop-b"
        from={{ x: 160, y: -20 }}
        delay={0.05}
        px={rX}
        py={rY}
      />
      <Cloud
        src={CLOUDS.wisp}
        className="c-wisp"
        loop="loop-bob"
        from={{ x: 80, y: 0 }}
        delay={0.4}
        px={wX}
        py={wY}
      />
      <Cloud
        src={CLOUDS.left}
        className="c-left"
        loop="loop-a"
        from={{ x: -180, y: 20 }}
        delay={0.15}
        px={lX}
        py={lY}
      />
      {!compact && (
        <Cloud
          src={CLOUDS.small}
          className="c-small"
          loop="loop-c"
          from={{ x: 140, y: 30 }}
          delay={0.3}
          px={sX}
          py={sY}
        />
      )}
    </div>
  );
}
