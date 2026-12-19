import { useEffect, useState } from "react";
import type Lenis from "lenis";
import allRaw from "./data/all.json";

export type Swatch = { hex: string; share: number };
export type Site = {
  slug: string; name: string; url: string; bucket: string; cat: string; desc: string; img: string;
  featured: boolean; palette: Swatch[];
};

const clean = (n: string) => n.replace(/\.(com|io|app|co|ai|xyz|network|page|studio)$/i, "").replace(/^./, (c) => c.toUpperCase());
export const SITES: Site[] = (allRaw as Site[]).map((s) => ({ ...s, name: clean(s.name) }));
export const FEATURED = SITES.filter((s) => s.featured);
export const ARCHIVE = SITES.filter((s) => !s.featured);
export const bySlug = (slug: string) => SITES.find((s) => s.slug === slug);

export const BUCKETS = ["SaaS", "AI", "Fintech", "Tools", "Agency", "E-commerce", "Health", "Education", "Web3"] as const;
export const bucketSlug = (b: string) => b.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export const bucketFromSlug = (s: string) => BUCKETS.find((b) => bucketSlug(b) === s);

export const CAT_INFO: Record<string, string> = {
  SaaS: "Software products sold by subscription: project tools, analytics, support desks and the pages that sell them.",
  AI: "Products built on language and vision models, from coding agents to writing assistants.",
  Fintech: "Payments, banking, spend management and investing apps.",
  Tools: "Small utilities and apps for notes, email, design and focus.",
  Agency: "Studios and agencies showing their own work and identity.",
  "E-commerce": "Direct-to-consumer stores and product brands.",
  Health: "Wellness, fitness, sleep and healthcare products.",
  Education: "Courses, learning platforms and classroom tools.",
  Web3: "Wallets, exchanges, chains and NFT projects.",
};

export const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
export const shortCat = (c: string) => c.split(/\s*\/\s*/)[0];
export const MONTH = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });

/* ---------------- hash router ---------------- */

let lenisRef: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenisRef = l; };
let pendingAnchor: string | null = null;

export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisRef) lenisRef.scrollTo(el, { offset: -88, immediate, duration: 1.1 });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
}
export function scrollTop() {
  if (lenisRef) lenisRef.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

const readPath = () => {
  const h = window.location.hash;
  return h.startsWith("#/") ? h.slice(1) : "/";
};

export function useRoute() {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const f = () => setPath(readPath());
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return path;
}

/** Navigate to a path like "/blog" or "/#archive" (home + anchor). */
export function navigate(to: string) {
  const [p, anchor] = to.split("#");
  const path = p || "/";
  if (path === readPath()) {
    if (anchor) scrollToId(anchor); else if (lenisRef) lenisRef.scrollTo(0, { duration: 1 }); else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  pendingAnchor = anchor || null;
  window.location.hash = path === "/" ? "#/" : "#" + path;
}
export function takePendingAnchor() { const a = pendingAnchor; pendingAnchor = null; return a; }
