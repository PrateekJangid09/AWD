"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ChevronRight } from "lucide-react";
import SkyClouds from "./SkyClouds";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Compact orange-sky page hero used by inner pages. */
export default function SkyBand({
  crumbs,
  title,
  sub,
  children,
  eyebrow,
}: {
  crumbs?: { label: string; href?: string }[];
  title: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  eyebrow?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  return (
    <section ref={ref} className="hero band">
      <div className="hero-grain" />
      <SkyClouds target={ref} compact />
      <div className="wrap band-in">
        {crumbs && (
          <m.nav
            className="crumbs"
            aria-label="Breadcrumb"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {crumbs.map((c, i) => (
              <span key={`${c.label}-${i}`}>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={14} />}
              </span>
            ))}
          </m.nav>
        )}
        {eyebrow && (
          <m.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            {eyebrow}
          </m.div>
        )}
        <m.h1
          initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
        >
          {title}
        </m.h1>
        {sub && (
          <m.p
            className="band-sub"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            {sub}
          </m.p>
        )}
        {children && (
          <m.div
            className="band-extra"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          >
            {children}
          </m.div>
        )}
      </div>
    </section>
  );
}
