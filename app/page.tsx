import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import SiteCard from "@/components/SiteCard";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import ToolIndex from "@/components/home/ToolIndex";
import PageTypeBrowser, { type PageKindGroup } from "@/components/home/PageTypeBrowser";
import { TOOLS, type CardSite } from "@/lib/catalog";
import {
  DATASET,
  canonicalCards,
  getCanonical,
  liveCategories,
  recordsWithPage,
  thumbnailPath,
} from "@/lib/canonical";
import { publishedPosts } from "@/lib/journal";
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

const HERO_SHOT = "copilot-money";
const FEATURED_PICKS = [
  "cursor",
  "harrymoses",
  "midday",
  "basement",
  "merge-berlin",
  "killianherzer",
  "supabase",
  "glaze",
];
const PAGE_PICKS = ["linear", "supabase", "cursor", "notion", "midday", "paddle", "neon", "liveblocks", "basement", "oxide-computer"];

const PAGE_KINDS: { label: string; title: string }[] = [
  { label: "Pricing", title: "Pricing pages" },
  { label: "About", title: "About pages" },
  { label: "Jobs/Careers", title: "Careers pages" },
  { label: "Contact", title: "Contact pages" },
];

function formatMonth(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function Home() {
  const all = canonicalCards();
  const bySlug = new Map(all.map((c) => [c.slug, c]));
  const categories = liveCategories().filter((c) => c.count > 0);
  const posts = publishedPosts();

  const heroRec = getCanonical(HERO_SHOT);
  const heroSrc = heroRec ? thumbnailPath(heroRec) : null;

  const featured: CardSite[] = [
    ...FEATURED_PICKS.flatMap((slug) => (bySlug.has(slug) ? [bySlug.get(slug)!] : [])),
    ...all,
  ]
    .filter((c, i, arr) => c.thumb && arr.findIndex((x) => x.slug === c.slug) === i)
    .slice(0, 8);

  const pageGroups: PageKindGroup[] = PAGE_KINDS.map(({ label, title }) => {
    const rows = recordsWithPage(label);
    const ordered = [
      ...PAGE_PICKS.flatMap((slug) => rows.filter((r) => r.site.identity.slug === slug)),
      ...rows,
    ].filter((r, i, arr) => arr.indexOf(r) === i);
    return {
      label,
      title,
      total: rows.length,
      items: ordered.slice(0, 4).map((r) => ({
        slug: r.site.identity.slug,
        name: r.site.identity.name,
        thumb: r.thumb,
      })),
    };
  }).filter((g) => g.items.length > 0);

  const pageTotal = new Set(
    PAGE_KINDS.flatMap(({ label }) => recordsWithPage(label).map((r) => r.site.identity.slug)),
  ).size;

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

      <section className="relative overflow-hidden">
        <div className="wrap grid grid-cols-1 items-center gap-space-8 pb-space-8 pt-space-7 lg:grid-cols-12 lg:gap-space-8 lg:pb-space-10 lg:pt-space-9">
          <div className="stack-5 min-w-0 lg:col-span-6">
            <h1 className="mega max-w-[14ch] text-[40px] min-[380px]:text-[48px] sm:text-[64px] lg:text-[72px] xl:text-[84px]">
              Discover the best website designs on the internet
            </h1>

            <p className="max-w-[52ch] text-pretty text-[17px] leading-relaxed text-soft sm:text-[18px]">
              An archive of {all.length.toLocaleString()} live websites with colour, type, and
              technology notes, plus free tools to put those findings to work.
            </p>

            <form
              action="/archive"
              role="search"
              className="flex h-[56px] w-full max-w-[640px] items-center border border-ink bg-surface pl-space-4 focus-within:border-orange sm:h-[60px]"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search websites, categories or technologies
              </label>
              <MagnifyingGlass size={20} className="shrink-0 text-muted" aria-hidden />
              <input
                id="hero-search"
                name="q"
                type="search"
                placeholder="Search sites, categories or tech"
                className="h-full min-w-0 flex-1 bg-transparent px-space-3 text-[16px] text-ink outline-none placeholder:text-muted"
                style={{ borderRadius: 0, boxShadow: "none" }}
              />
              <button
                type="submit"
                className="btn-primary m-1.5 h-[calc(100%-12px)] shrink-0 !min-h-0 !px-5 sm:!px-6"
              >
                Search
              </button>
            </form>
          </div>

          <div className="min-w-0 lg:col-span-6">
            {heroRec && heroSrc ? (
              <Link href={`/archive/${heroRec.identity.slug}`} prefetch={false} className="group block">
                <span className="shot block aspect-[16/10] transition-colors duration-150 group-hover:border-orange">
                  <Image
                    src={heroSrc}
                    alt={`Screenshot of the ${heroRec.identity.name} homepage`}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    className="object-cover object-top"
                  />
                </span>
                <span className="mt-space-3 block text-[15px] font-medium text-soft">
                  {heroRec.identity.name}
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <Reveal className="flex flex-col gap-space-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="stack-3 max-w-[36ch]">
              <h2 className="display text-[36px] sm:text-[48px] lg:text-[56px]">
                Websites worth studying this month
              </h2>
            </div>
            <Link href="/archive" className="btn-ghost self-start sm:self-auto">
              Browse all {all.length.toLocaleString()}
            </Link>
          </Reveal>

          <div className="mt-space-7 grid grid-cols-1 gap-x-space-5 gap-y-space-7 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {featured.map((site, i) => (
              <Reveal key={site.slug} delay={(i % 4) * 50}>
                <SiteCard site={site} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-bone">
        <div className="wrap grid gap-space-7 lg:grid-cols-12">
          <Reveal className="stack-4 lg:col-span-4">
            <h2 className="display text-[36px] sm:text-[48px]">Browse by industry</h2>
            <p className="max-w-[40ch] text-[16px] leading-relaxed text-soft">
              Compare how each sector handles colour, type, and layout.
            </p>
            <Link href="/c" className="btn-ghost self-start">
              All {categories.length} categories
            </Link>
          </Reveal>
          <ul className="grid sm:grid-cols-2 sm:gap-x-space-8 lg:col-span-8">
            {categories
              .filter((c) => c.slug !== "other")
              .slice(0, 14)
              .map((c) => (
                <li key={c.slug}>
                  <Link href={`/c/${c.slug}`} className="index-row group !py-space-4">
                    <span className="flex-1 font-heading text-[22px] leading-tight text-ink sm:text-[24px]">
                      {c.name}
                    </span>
                    <span className="text-[14px] tabular-nums text-muted">{c.count}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      {pageGroups.length > 0 && (
        <section className="section-y">
          <div className="wrap">
            <Reveal className="grid gap-space-5 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="display text-[36px] sm:text-[48px] lg:text-[56px]">
                  Look past the homepage
                </h2>
              </div>
              <p className="max-w-[44ch] text-[16px] leading-relaxed text-soft lg:col-span-5">
                {pageTotal} records also include pricing, about, careers, or contact pages.
              </p>
            </Reveal>
            <Reveal className="mt-space-6">
              <PageTypeBrowser groups={pageGroups} />
            </Reveal>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="wrap">
          <Reveal className="mb-space-7 grid gap-space-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="display text-[36px] sm:text-[48px] lg:text-[56px]">
                Take a palette from study to build
              </h2>
            </div>
            <div className="stack-5 lg:col-span-5">
              <p className="max-w-[44ch] text-[16px] leading-relaxed text-soft">
                Five browser tools, free and without signup. The same engines ship as Figma
                plugins with three free uses each.
              </p>
              <div className="flex flex-wrap gap-space-3">
                <Link href="/tools" className="btn-dark">
                  All tools
                </Link>
                <Link href="/pricing" className="btn-ghost">
                  Plugin pricing
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <ToolIndex tools={TOOLS} />
          </Reveal>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section-y">
          <div className="wrap">
            <Reveal className="flex flex-col gap-space-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[28ch]">
                <h2 className="display text-[36px] sm:text-[48px]">What the archive shows</h2>
              </div>
              <Link href="/resources" className="btn-ghost self-start sm:self-auto">
                All resources
              </Link>
            </Reveal>
            <ul className="mt-space-7">
              {posts.map((post, i) => (
                <Reveal as="li" key={post.slug} delay={i * 40}>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="index-row group grid !items-baseline gap-y-space-2 !py-space-6 sm:grid-cols-[160px_1fr_auto] sm:gap-x-space-8"
                  >
                    <span className="font-heading text-[36px] leading-none text-ink sm:text-[40px]">
                      {post.keyStat.value}
                    </span>
                    <span>
                      <span className="block text-[18px] font-semibold leading-snug text-ink sm:text-[20px]">
                        {post.h1}
                      </span>
                      <span className="mt-space-2 block text-[14px] text-soft">{post.keyStat.label}</span>
                    </span>
                    <span className="text-[14px] font-medium text-soft">
                      {post.readingMinutes} min read
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="wrap grid gap-space-8 lg:grid-cols-12">
          <Reveal className="stack-5 lg:col-span-7">
            <h2 className="display text-[32px] sm:text-[42px]">
              We save websites worth studying, then go deeper than the first screen
            </h2>
            <p className="max-w-[48ch] text-[16px] leading-relaxed text-soft">
              If a palette, typeface, or stack can&apos;t be verified, the record says so
              instead of guessing.
            </p>
            <Link
              href="/editorial-guidelines"
              className="link-underline inline-block text-[15px] font-semibold text-ink"
            >
              Read the curation rules
            </Link>
          </Reveal>

          <Reveal className="stack-5 lg:col-span-5 lg:self-end" delay={60}>
            <h2 className="display text-[32px] sm:text-[40px]">Found something worth saving?</h2>
            <p className="text-[16px] leading-relaxed text-soft">
              Send a live website. Every submission is reviewed before it joins the archive.
            </p>
            <div className="flex flex-wrap gap-space-3">
              <Link href="/submit" className="btn-primary">
                Submit a website
              </Link>
              <Link href="/editorial-guidelines" className="btn-ghost">
                Curation rules
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-space-8">
        <div className="wrap">
          <dl className="grid max-w-[720px] grid-cols-2 gap-y-space-5 sm:grid-cols-3 sm:gap-x-space-6">
            {[
              [all.length.toLocaleString(), "Websites studied"],
              [String(categories.length), "Categories"],
              [formatMonth(DATASET.updatedAt), "Archive updated"],
            ].map(([value, label]) => (
              <div key={label} className="stack-2">
                <dt className="text-[14px] font-medium text-soft">{label}</dt>
                <dd className="font-heading text-[28px] leading-none text-ink sm:text-[32px]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
