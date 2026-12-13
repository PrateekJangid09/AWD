"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import WebsiteScreenshot from "./WebsiteScreenshot";
import GoArrow from "./revamp/GoArrow";
import type { CardSite } from "@/lib/catalog";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Revamp archive card: 3:4 portrait screenshot, category pill, name + one-line
 * description, and the sliding GoArrow. Links to `/archive/[slug]`.
 */
export default function SiteCard({
  site,
  index = 0,
  priority = false,
  tag = true,
}: {
  site: CardSite;
  index?: number;
  priority?: boolean;
  tag?: boolean;
}) {
  const reduce = useReducedMotion();
  const desc = site.summary || site.categoryName;

  return (
    <m.div
      className="acard-wrap"
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.45,
        delay: reduce ? 0 : (index % 24) * 0.018,
        ease: EASE,
      }}
    >
      <Link href={`/archive/${site.slug}`} prefetch={false} className="acard">
        <div className="acard-img">
          {site.thumb ? (
            <WebsiteScreenshot
              src={site.thumb}
              alt={`Screenshot of the ${site.name} homepage`}
              fill
              priority={priority}
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center p-6">
              <span className="text-2xl font-bold text-[var(--muted)]">{site.name}</span>
            </div>
          )}
          {tag && <span className="acard-tag">{site.categoryName}</span>}
        </div>
        <div className="fcard-meta">
          <div>
            <b>{site.name}</b>
            <p>{desc}</p>
          </div>
          <GoArrow />
        </div>
      </Link>
    </m.div>
  );
}
