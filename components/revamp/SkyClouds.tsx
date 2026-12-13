"use client";

import { useEffect, type RefObject } from "react";
import {
  useMotionValue,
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

/** Animated cloud layer for any orange-sky section. */
export default function SkyClouds({
  target,
  compact = false,
}: {
  target: RefObject<HTMLElement | null>;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, mx, my]);

  const k = compact ? 0.6 : 1;
  const lX = useTransform([p, sx] as never, ([a, b]: number[]) => a * -140 * k + b * -28);
  const lY = useTransform([p, sy] as never, ([a, b]: number[]) => a * -90 * k + b * -14);
  const rX = useTransform([p, sx] as never, ([a, b]: number[]) => a * 160 * k + b * -18);
  const rY = useTransform([p, sy] as never, ([a, b]: number[]) => a * -150 * k + b * -10);
  const sX = useTransform([p, sx] as never, ([a, b]: number[]) => a * 90 * k + b * -40);
  const sY = useTransform([p, sy] as never, ([a, b]: number[]) => a * -60 * k + b * -20);
  const wX = useTransform([p, sx] as never, ([a, b]: number[]) => a * 60 * k + b * -50);
  const wY = useTransform([p, sy] as never, ([a, b]: number[]) => a * -20 * k + b * -6);

  return (
    <div className={`sky-clouds ${compact ? "compact" : ""}`} aria-hidden>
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
