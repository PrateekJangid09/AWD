"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { Check, Link2 } from "lucide-react";
import type { JournalHeading } from "@/lib/journal-meta";
import { smoothScrollTo } from "./lenis-scroll";

export function ReadingProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  if (reduce) return null;
  return <m.div className="read-progress" style={{ scaleX: prog }} />;
}

export function PostCover({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className="post-cover"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
    </m.div>
  );
}

export function PostToc({
  headings,
  children,
}: {
  headings: JournalHeading[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(headings[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (ents) => {
        ents.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [headings]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="post-grid">
      {headings.length > 0 && (
        <aside className="toc" aria-label="On this page">
          <b>On this page</b>
          {headings.map((h) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              className={active === h.id ? "on" : ""}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(`#${h.id}`, { offset: -16 });
                setActive(h.id);
              }}
            >
              {h.label}
            </a>
          ))}
          <button type="button" className="btn btn-out share-btn" onClick={copyLink}>
            {copied ? (
              <>
                <Check size={15} aria-hidden /> Copied
              </>
            ) : (
              <>
                <Link2 size={15} aria-hidden /> Copy link
              </>
            )}
          </button>
        </aside>
      )}
      {children}
    </div>
  );
}
