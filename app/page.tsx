import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import HomeRevamp, { type HomeToolSlide } from "@/components/home/HomeRevamp";
import { TOOLS } from "@/lib/catalog";
import { DATASET, canonicalCards, liveCategories } from "@/lib/canonical";
import { resolveFeatured } from "@/lib/featured";
import { absUrl, DEFAULT_DESCRIPTION, DEFAULT_TITLE, homePageGraph, pageMeta } from "@/lib/seo";

const { alternates: _homeAlternates, openGraph: homeOg, ...homeMeta } = pageMeta({
  title: "Website Design Examples & Inspiration",
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export const metadata: Metadata = {
  ...homeMeta,
  title: { absolute: DEFAULT_TITLE },
  // Next.js drops the root trailing slash from metadata URLs. The served
  // homepage is `/`, so canonical and og:url are emitted as raw tags below.
  openGraph: homeOg ? { ...homeOg, url: undefined } : undefined,
};

/** SPEC §3.2 slideshow order — real catalog tools link to `/tools/{slug}`. */
const TOOL_SLIDES: HomeToolSlide[] = [
  {
    name: "Website Builder",
    desc: "Assemble a page from real sections.",
    href: "/tools",
    icon: "AppWindow",
  },
  {
    name: "Section Studio",
    desc: "Browse and combine layout blocks.",
    href: "/tools",
    icon: "LayoutPanelTop",
  },
  {
    name: "Hero Sections",
    desc: "Hero layouts sorted by style.",
    href: "/tools",
    icon: "Monitor",
  },
  {
    name: "Mockupalettes",
    desc: TOOLS.find((t) => t.slug === "mockupalettes")?.tagline ?? "Drop screenshots into mockups.",
    href: "/tools/mockupalettes",
    icon: "Image",
  },
  {
    name: "Store Pages",
    desc: "Product and checkout patterns.",
    href: "/tools",
    icon: "Store",
  },
  {
    name: "Component Library",
    desc: "UI components, light and dark.",
    href: "/tools",
    icon: "Blocks",
  },
  {
    name: "Colorhyme",
    desc: TOOLS.find((t) => t.slug === "colorhyme")?.tagline ?? "Build color palettes that pair.",
    href: "/tools/colorhyme",
    icon: "Palette",
  },
  {
    name: "TrueGradient",
    desc: TOOLS.find((t) => t.slug === "truegradient")?.tagline ?? "Gradients without muddy middles.",
    href: "/tools/truegradient",
    icon: "Blend",
  },
  {
    name: "Chromary",
    desc: TOOLS.find((t) => t.slug === "chromary")?.tagline ?? "Pull colors from any image.",
    href: "/tools/chromary",
    icon: "Pipette",
  },
  {
    name: "Button Studio",
    desc: "Design and export button styles.",
    href: "/tools",
    icon: "MousePointerClick",
  },
];

function monthLabel(d = new Date()) {
  return d.toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

function nextMonthLabel() {
  const d = new Date();
  d.setUTCMonth(d.getUTCMonth() + 1, 1);
  return monthLabel(d);
}

function leanCard(c: ReturnType<typeof canonicalCards>[number]) {
  // Homepage cards never render palette swatches — drop them from the RSC payload.
  const { palette: _palette, ...rest } = c;
  return rest;
}

export default function Home() {
  const all = canonicalCards();
  const lean = all.map(leanCard);
  const categories = liveCategories().filter((c) => c.count > 0);
  const featured = resolveFeatured(all).map(leanCard);
  const month = monthLabel();
  const nextMonth = nextMonthLabel();
  const submitPreviews = lean
    .filter((c) => c.thumb)
    .slice(0, 3)
    .map((c) => ({ slug: c.slug, name: c.name, thumb: c.thumb }));

  return (
    <>
      <link rel="canonical" href={absUrl("/")} />
      <meta property="og:url" content={absUrl("/")} />
      <JsonLd
        data={homePageGraph({
          recordCount: all.length,
          categoryCount: categories.length,
          updated: DATASET.updatedAt,
        })}
      />
      <HomeRevamp
        sites={lean}
        featured={featured}
        categories={categories.map((c) => ({ name: c.name, slug: c.slug, count: c.count }))}
        siteCount={all.length}
        categoryCount={categories.length}
        tools={TOOL_SLIDES}
        month={month}
        nextMonth={nextMonth}
        submitPreviews={submitPreviews}
      />
    </>
  );
}
