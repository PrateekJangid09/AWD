"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import Link from "next/link";
import {
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import {
  AppWindow,
  LayoutPanelTop,
  Monitor,
  Image as ImageIcon,
  Store,
  Blocks,
  Palette,
  Blend,
  Pipette,
  MousePointerClick,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  ArrowUpRight,
  X,
  Wrench,
  Crown,
  Plus,
  type LucideIcon,
} from "lucide-react";
import SiteCard from "@/components/SiteCard";
import GoArrow from "@/components/revamp/GoArrow";
import SkyClouds from "@/components/revamp/SkyClouds";
import SubmitBand from "@/components/revamp/SubmitBand";
import { smoothScrollTo } from "@/components/revamp/lenis-scroll";
import type { CardSite } from "@/lib/catalog";
import { FEATURED_SPOTS } from "@/lib/featured";

const EASE = [0.22, 1, 0.36, 1] as const;
const RAIL_EASE = [0.16, 1, 0.3, 1] as const;
const AUTOPLAY_MS = 3200;

export type HomeCategory = { name: string; slug: string; count: number };
export type HomeToolSlide = {
  name: string;
  desc: string;
  href: string;
  icon: string;
};

type Sort = "curated" | "az" | "za" | "category";

const TOOL_ICONS: Record<string, LucideIcon> = {
  AppWindow,
  LayoutPanelTop,
  Monitor,
  Image: ImageIcon,
  Store,
  Blocks,
  Palette,
  Blend,
  Pipette,
  MousePointerClick,
};

function shortCat(c: string) {
  return c.split(/\s*\/\s*/)[0];
}

function scrollToArchive() {
  smoothScrollTo("#archive", { offset: -12 });
}

function matchCategory(categories: HomeCategory[], q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return undefined;
  return categories.find((c) => {
    const name = c.name.toLowerCase();
    return (
      name === needle ||
      name.startsWith(`${needle} `) ||
      name.startsWith(`${needle} /`) ||
      name.startsWith(`${needle}/`)
    );
  });
}

function sortSites(list: CardSite[], sort: Sort) {
  if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "category") {
    return [...list].sort(
      (a, b) => a.categoryName.localeCompare(b.categoryName) || a.name.localeCompare(b.name),
    );
  }
  return list;
}

function matches(s: CardSite, q: string) {
  if (!q) return true;
  const hay = `${s.name} ${s.categoryName} ${s.summary} ${s.domain} ${s.style}`.toLowerCase();
  return hay.includes(q.trim().toLowerCase());
}

function spot(e: ReactPointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: RAIL_EASE }}
    >
      {children}
    </m.div>
  );
}

function Hero({
  siteCount,
  categoryCount,
  onSearch,
}: {
  siteCount: number;
  categoryCount: number;
  onSearch: (q: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);
  const textO = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15]);
  const [q, setQ] = useState("");
  const words = "Discover the best website designs on the internet".split(" ");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
  };

  return (
    <section id="hero" ref={ref} className="hero" aria-labelledby="hero-h">
      <div className="hero-grain" />
      <SkyClouds target={ref} />
      <m.div className="wrap hero-content" style={{ y: textY, opacity: textO }}>
        <m.span
          className="hero-chip"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {siteCount.toLocaleString()} websites <i /> {categoryCount} categories
        </m.span>
        <h1 id="hero-h">
          {words.map((w, i) => (
            <span key={`${w}-${i}`}>
              <m.span
                className="w"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08 + i * 0.05, ease: EASE }}
              >
                {w}
              </m.span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <m.p
          className="hero-sub"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
        >
          Explore real websites, color palettes, typography and free design tools.
        </m.p>
        <m.form
          className="search"
          role="search"
          onSubmit={submit}
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.68, ease: EASE }}
        >
          <Search size={20} strokeWidth={2.2} aria-hidden />
          <label htmlFor="hero-q" className="sr-only">
            Search websites
          </label>
          <input
            id="hero-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search websites, categories or technologies"
            autoComplete="off"
          />
          <button className="btn btn-blue" type="submit">
            Search
          </button>
        </m.form>
        <m.div
          className="hero-ctas"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.55, ease: EASE }}
        >
          <a href="#featured">Featured This Month</a>
          <Link href="/resources">Design Library</Link>
          <Link href="/archive">Website Templates</Link>
        </m.div>
      </m.div>
    </section>
  );
}

function Tools({ tools }: { tools: HomeToolSlide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const reduce = useReducedMotion();

  const step = () => (track.current?.querySelector<HTMLElement>(".slide")?.offsetWidth ?? 176) + 14;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const n = ((i % tools.length) + tools.length) % tools.length;
    el.scrollTo({ left: Math.min(n * step(), max), behavior: reduce ? "auto" : "smooth" });
    setActive(n);
    setTick((t) => t + 1);
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const i =
        el.scrollLeft >= max - 4
          ? Math.max(0, Math.round(el.scrollLeft / step()))
          : Math.round(el.scrollLeft / step());
      setActive((prev) => {
        const next = Math.min(i, tools.length - 1);
        return next === prev ? prev : next;
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [tools.length]);

  useEffect(() => {
    if (reduce || paused || tools.length === 0) return;
    const id = window.setTimeout(() => {
      const el = track.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      go(atEnd && active >= tools.length - 1 ? 0 : active + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, reduce, tick, tools.length]);

  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  return (
    <section
      id="tools"
      className="tools"
      aria-labelledby="tools-h"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="wrap tools-head">
        <div>
          <span className="eyebrow">
            <Wrench size={15} /> Free design tools
          </span>
          <h2 id="tools-h">Tools we built for designers</h2>
          <p className="tools-sub">Use them alongside the archive. No sign-up needed.</p>
        </div>
        <div className="ctrls">
          <button className="icon-btn" aria-label="Previous tool" type="button" onClick={() => go(active - 1)}>
            <ChevronLeft size={22} />
          </button>
          <span className="counter" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(tools.length).padStart(2, "0")}
          </span>
          <button className="icon-btn" aria-label="Next tool" type="button" onClick={() => go(active + 1)}>
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
      <div
        className="track"
        ref={track}
        data-lenis-prevent
        tabIndex={0}
        aria-label="Tools"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(active + 1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(active - 1);
          }
        }}
      >
        {tools.map(({ name, desc, href, icon }, i) => {
          const Icon = TOOL_ICONS[icon] ?? AppWindow;
          return (
            <m.div
              key={name}
              className={`slide ${i === active ? "on" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${tools.length}: ${name}`}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.06, ease: RAIL_EASE }}
            >
              <Link href={href}>
                <div className="tile">
                  <Icon size={40} strokeWidth={1.7} color="#fff" aria-hidden />
                </div>
                <h3>
                  {name}
                  <ArrowUpRight size={18} aria-hidden />
                </h3>
                <p>{desc}</p>
              </Link>
            </m.div>
          );
        })}
      </div>
      <div className="wrap">
        <div className="bar" aria-hidden>
          <m.div
            key={`${active}-${tick}-${paused}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused || reduce ? 0 : 1 }}
            transition={{ duration: paused || reduce ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
          />
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ s, i, docked }: { s: CardSite; i: number; docked: boolean }) {
  return (
    <Link
      href={`/archive/${s.slug}`}
      prefetch={false}
      className="fx"
      onPointerMove={spot}
      tabIndex={docked ? -1 : undefined}
      aria-hidden={docked || undefined}
    >
      <div className="fx-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.thumb} alt={`${s.name} homepage`} loading="lazy" decoding="async" />
        <span className="fx-no">No. {String(i + 1).padStart(2, "0")}</span>
      </div>
      <div className="fx-meta">
        <div>
          <b>{s.name}</b>
          <span>{shortCat(s.categoryName)}</span>
        </div>
        <GoArrow />
      </div>
      <p className="fx-desc">{s.summary || s.categoryName}</p>
      <span className="fx-pinned">
        Pinned to the side <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}

function OpenSpot({ n, nextMonth }: { n: number; nextMonth: string }) {
  return (
    <Link href="/contact?topic=featured" className="fx fx-open" onPointerMove={spot}>
      <span className="fx-plus" aria-hidden>
        <Plus size={26} />
      </span>
      <span className="fx-no static">No. {String(n).padStart(2, "0")}</span>
      <b>This spot is open</b>
      <span>Put your website in front of designers for all of {nextMonth}.</span>
      <span className="btn btn-primary fx-open-btn">
        Reserve this spot <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

function RailItem({ s, i }: { s: CardSite; i: number }) {
  return (
    <m.div
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10, transition: { duration: 0.15 } }}
      transition={{ duration: 0.45, delay: i * 0.035, ease: RAIL_EASE }}
    >
      <Link href={`/archive/${s.slug}`} prefetch={false} className="ritem">
        <m.div
          className="ritem-img"
          initial={{ scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: i * 0.035, ease: RAIL_EASE }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.thumb} alt="" decoding="async" />
        </m.div>
        <div style={{ minWidth: 0 }}>
          <b>
            <em>{String(i + 1).padStart(2, "0")}</em>
            {s.name}
          </b>
          <span>{shortCat(s.categoryName)}</span>
        </div>
      </Link>
    </m.div>
  );
}

/** Dock with hysteresis so the rail doesn't flap near the threshold. */
function useDocked(splitRef: RefObject<HTMLDivElement | null>) {
  const [docked, setDocked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    let raf = 0;
    let cur = false;
    const check = () => {
      raf = 0;
      const el = splitRef.current;
      if (!el || !mq.matches) {
        if (cur) {
          cur = false;
          setDocked(false);
        }
        return;
      }
      const top = el.getBoundingClientRect().top;
      const next = cur ? top < 380 : top < 240;
      if (next !== cur) {
        cur = next;
        setDocked(next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [splitRef]);
  return docked;
}

function SiteGrid({
  list,
  query,
  step = 24,
}: {
  list: CardSite[];
  query?: string;
  step?: number;
}) {
  const [limit, setLimit] = useState(step);
  useEffect(() => setLimit(step), [list, step]);
  const shown = list.slice(0, limit);

  return (
    <>
      {shown.length === 0 ? (
        <div className="empty">
          <b>No sites match{query ? ` “${query}”` : ""}.</b>
          Try a category name like SaaS or Fintech, or clear the filter.
        </div>
      ) : (
        <m.div className="grid">
          <AnimatePresence mode="sync" initial={false}>
            {shown.map((s, i) => (
              <SiteCard key={s.slug} site={s} index={i} />
            ))}
          </AnimatePresence>
        </m.div>
      )}
      <div className="more">
        {limit < list.length && (
          <button className="btn btn-out" type="button" onClick={() => setLimit(limit + step)}>
            Load more websites
          </button>
        )}
      </div>
    </>
  );
}

function Archive({
  sites,
  categories,
  query,
  setQuery,
  bucket,
  setBucket,
}: {
  sites: CardSite[];
  categories: HomeCategory[];
  query: string;
  setQuery: (q: string) => void;
  bucket: string;
  setBucket: (b: string) => void;
}) {
  const [sort, setSort] = useState<Sort>("curated");
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    sites.forEach((s) => {
      c[s.categoryName] = (c[s.categoryName] || 0) + 1;
    });
    return c;
  }, [sites]);

  const list = useMemo(
    () =>
      sortSites(
        sites.filter((s) => (bucket === "All" || s.categoryName === bucket) && matches(s, query)),
        sort,
      ),
    [sites, query, bucket, sort],
  );

  return (
    <div id="archive">
      <div className="a-bar">
        <div className="a-top">
          <h2>
            All websites<span>{list.length} shown</span>
          </h2>
          <div className="a-tools">
            <label className="a-search">
              <Search size={15} aria-hidden />
              <span className="sr-only">Filter websites</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name or category"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear filter" className="clear-x" type="button">
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="sort">
              <label htmlFor="sort" className="sr-only">
                Sort
              </label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="curated">Sort: Curated</option>
                <option value="az">Sort: A–Z</option>
                <option value="za">Sort: Z–A</option>
                <option value="category">Sort: Category</option>
              </select>
              <ChevronDown size={14} aria-hidden />
            </div>
          </div>
        </div>
        <div className="chips" role="toolbar" aria-label="Categories" data-lenis-prevent>
          <button
            type="button"
            className="chip"
            aria-pressed={bucket === "All"}
            onClick={() => setBucket("All")}
          >
            All<small>{sites.length}</small>
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="chip"
              aria-pressed={bucket === c.name}
              onClick={() => setBucket(c.name)}
            >
              {c.name}
              <small>{counts[c.name] || c.count || 0}</small>
            </button>
          ))}
        </div>
      </div>
      <SiteGrid list={list} query={query} />
    </div>
  );
}

function FeaturedAndArchive({
  featured,
  archive,
  categories,
  month,
  nextMonth,
  query,
  setQuery,
  bucket,
  setBucket,
}: {
  featured: CardSite[];
  archive: CardSite[];
  categories: HomeCategory[];
  month: string;
  nextMonth: string;
  query: string;
  setQuery: (q: string) => void;
  bucket: string;
  setBucket: (b: string) => void;
}) {
  const splitRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLElement>(null);
  const docked = useDocked(splitRef);
  const reduce = useReducedMotion();
  const [glowPaused, setGlowPaused] = useState(false);
  const open = FEATURED_SPOTS - featured.length;
  const monthShort = month.split(" ")[0];

  useEffect(() => {
    if (reduce) {
      setGlowPaused(true);
      return;
    }
    const el = featuredRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setGlowPaused(!entry.isIntersecting),
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <>
      <section
        id="featured"
        ref={featuredRef}
        className={`fx-sec${glowPaused ? " is-paused" : ""}`}
        aria-labelledby="featured-h"
      >
        <div className="fx-glow" aria-hidden>
          <i />
          <i />
        </div>
        <div className="wrap">
          <div className="fx-head">
            <Reveal>
              <span className="fx-label">
                <Crown size={15} /> Featured · {month}
              </span>
              <h2 id="featured-h">
                Featured <em>this month</em>
              </h2>
              <p>
                Nine spots, each reviewed by our editors before it goes live. Spots rotate every
                month.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="fx-pitch">
              <b>Want your website here?</b>
              <span>
                {open > 0
                  ? `${open} of ${FEATURED_SPOTS} spots open for ${monthShort}.`
                  : "All spots are taken this month."}{" "}
                Booking for {nextMonth} is open.
              </span>
              <Link href="/contact?topic=featured" className="btn btn-primary">
                Reserve a spot <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className={`fx-grid ${docked ? "docked" : ""}`}>
            {featured.map((s, i) => (
              <m.div
                key={s.slug}
                className="fx-slot"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: RAIL_EASE }}
              >
                <FeaturedCard s={s} i={i} docked={docked} />
              </m.div>
            ))}
            {Array.from({ length: open }, (_, k) => (
              <m.div
                key={`open-${k}`}
                className="fx-slot"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: 0.2, ease: RAIL_EASE }}
              >
                <OpenSpot n={featured.length + k + 1} nextMonth={nextMonth} />
              </m.div>
            ))}
          </div>
          <p className="fx-note">
            Featured spots are paid placements. Every site is reviewed by our editors before it&apos;s
            listed, and the archive below is never paid.
          </p>
        </div>
      </section>

      <div className="wrap split" ref={splitRef}>
        <Archive
          sites={archive}
          categories={categories}
          query={query}
          setQuery={setQuery}
          bucket={bucket}
          setBucket={setBucket}
        />
        <aside className="rail" aria-label="Featured this month">
          <div className="rail-box">
            <div className="rail-h">
              <b>
                <Crown size={14} /> Featured
              </b>
              <Link href="/#featured" className="rail-top">
                {monthShort}
              </Link>
            </div>
            <div className="rail-list">
              <AnimatePresence mode="sync" initial={false}>
                {docked ? (
                  featured.map((s, i) => <RailItem key={s.slug} s={s} i={i} />)
                ) : (
                  <m.div
                    key="empty"
                    className="rail-empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  >
                    The featured sites pin here as you scroll.
                  </m.div>
                )}
              </AnimatePresence>
            </div>
            <Link href="/contact?topic=featured" className="rail-foot">
              <Plus size={14} /> Reserve a spot
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

export default function HomeRevamp({
  sites,
  featured,
  categories,
  siteCount,
  categoryCount,
  tools,
  month,
  nextMonth,
  submitPreviews,
}: {
  sites: CardSite[];
  featured: CardSite[];
  categories: HomeCategory[];
  siteCount: number;
  categoryCount: number;
  tools: HomeToolSlide[];
  month: string;
  nextMonth: string;
  submitPreviews: { slug: string; name: string; thumb?: string }[];
}) {
  const featuredSlugs = useMemo(() => new Set(featured.map((s) => s.slug)), [featured]);
  const archive = useMemo(
    () => sites.filter((s) => !featuredSlugs.has(s.slug)),
    [sites, featuredSlugs],
  );
  const [query, setQuery] = useState("");
  const [bucket, setBucket] = useState("All");

  const heroSearch = (q: string) => {
    const cat = matchCategory(categories, q);
    if (cat) {
      setBucket(cat.name);
      setQuery("");
    } else {
      setBucket("All");
      setQuery(q);
    }
    requestAnimationFrame(() => scrollToArchive());
  };

  return (
    <>
      <Hero siteCount={siteCount} categoryCount={categoryCount} onSearch={heroSearch} />
      <Tools tools={tools} />
      <FeaturedAndArchive
        featured={featured}
        archive={archive}
        categories={categories}
        month={month}
        nextMonth={nextMonth}
        query={query}
        setQuery={setQuery}
        bucket={bucket}
        setBucket={setBucket}
      />
      <SubmitBand previews={submitPreviews} />
    </>
  );
}
