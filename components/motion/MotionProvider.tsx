"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

// One place to load Motion's features and honour the reader's
// reduced-motion setting for every animation on the site.
// domAnimation (not domMax): layout/popLayout was remeasuring image grids and
// freezing mid-scroll; entrance/exit animations are enough.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: [0.22, 0.7, 0.2, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
