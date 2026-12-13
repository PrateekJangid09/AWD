import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import {
  AppWindow, LayoutPanelTop, Monitor, Image as ImageIcon, Store, Blocks, Palette, Blend, Pipette, MousePointerClick,
  ChevronDown, ChevronLeft, ChevronRight, Search, ArrowUpRight, X, Wrench, Crown, Plus,
} from "lucide-react";
import { ARCHIVE, BUCKETS, FEATURED, MONTH, host, shortCat, type Site } from "../lib";
import { EASE, GoArrow, Link, SiteCard, SkyClouds, SubmitBand } from "../ui";

/* ---------------- hero ---------------- */

function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);
  const textO = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15]);
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); onSearch(q); };
  const words = "Discover the best website designs on the internet".split(" ");

  return (
    <section id="hero" ref={ref} className="hero" aria-labelledby="hero-h">
      <div className="hero-grain" />
      <SkyClouds target={ref} />
      <motion.div className="wrap hero-content" style={{ y: textY, opacity: textO }}>
        <motion.span className="hero-chip" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          304 websites <i /> 25 categories
        </motion.span>
        <h1 id="hero-h">
          {words.map((w, i) => (
            <span key={i}>
              <motion.span className="w"
                initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.08 + i * 0.05, ease: EASE }}>{w}</motion.span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <motion.p className="hero-sub" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: EASE }}>
          Explore real websites, color palettes, typography and free design tools.
        </motion.p>
        <motion.form className="search" role="search" onSubmit={submit}
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.68, ease: EASE }}>
          <Search size={20} strokeWidth={2.2} aria-hidden />
          <label htmlFor="hero-q" className="sr-only">Search websites</label>
          <input id="hero-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search websites, categories or technologies" autoComplete="off" />
          <button className="btn btn-blue" type="submit">Search</button>
        </motion.form>
        <motion.div className="hero-tags" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>
          <span>Popular:</span>
          {["SaaS", "AI", "Fintech", "Agency"].map((t) => <button key={t} type="button" onClick={() => onSearch(t)}>{t}</button>)}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------- tools ---------------- */

const TOOLS = [
  { name: "Website Builder", desc: "Assemble a page from real sections.", Icon: AppWindow },
  { name: "Section Studio", desc: "Browse and combine layout blocks.", Icon: LayoutPanelTop },
  { name: "Hero Sections", desc: "Hero layouts sorted by style.", Icon: Monitor },
  { name: "Mockupalettes", desc: "Drop screenshots into mockups.", Icon: ImageIcon },
  { name: "Store Pages", desc: "Product and checkout patterns.", Icon: Store },
  { name: "Component Library", desc: "UI components, light and dark.", Icon: Blocks },
  { name: "Colorhyme", desc: "Build color palettes that pair.", Icon: Palette },
  { name: "TrueGradient", desc: "Gradients without muddy middles.", Icon: Blend },
  { name: "Chromary", desc: "Pull colors from any image.", Icon: Pipette },
  { name: "Button Studio", desc: "Design and export button styles.", Icon: MousePointerClick },
];
const AUTOPLAY_MS = 3200;

function Tools() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const reduce = useReducedMotion();

  const step = () => (track.current?.querySelector<HTMLElement>(".slide")?.offsetWidth ?? 176) + 14;
  const go = (i: number) => {
    const el = track.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const n = ((i % TOOLS.length) + TOOLS.length) % TOOLS.length;
    el.scrollTo({ left: Math.min(n * step(), max), behavior: reduce ? "auto" : "smooth" });
    setActive(n); setTick((t) => t + 1);
  };

  useEffect(() => {
    const el = track.current; if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const i = el.scrollLeft >= max - 4 ? Math.max(active, Math.round(el.scrollLeft / step())) : Math.round(el.scrollLeft / step());
      setActive(Math.min(i, TOOLS.length - 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  });

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setTimeout(() => {
      const el = track.current; if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      go(atEnd && active >= TOOLS.length - 1 ? 0 : atEnd ? active + 1 : active + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, reduce, tick]);

  useEffect(() => {
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  return (
    <section id="tools" className="tools" aria-labelledby="tools-h" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      <div className="wrap tools-head">
        <div>
          <span className="eyebrow"><Wrench size={15} /> Free design tools</span>
          <h2 id="tools-h">Tools we built for designers</h2>
          <p className="tools-sub">Use them alongside the archive. No sign-up needed.</p>
        </div>
        <div className="ctrls">
          <button className="icon-btn" aria-label="Previous tool" onClick={() => go(active - 1)}><ChevronLeft size={22} /></button>
          <span className="counter" aria-live="polite">{String(active + 1).padStart(2, "0")} / {TOOLS.length}</span>
          <button className="icon-btn" aria-label="Next tool" onClick={() => go(active + 1)}><ChevronRight size={22} /></button>
        </div>
      </div>
      <div className="track" ref={track} tabIndex={0} aria-label="Tools"
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); } }}>
        {TOOLS.map(({ name, desc, Icon }, i) => (
          <motion.div key={name} className={`slide ${i === active ? "on" : ""}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${TOOLS.length}: ${name}`}
            initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}>
            <a href="#/" onClick={(e) => e.preventDefault()}>
              <div className="tile"><Icon size={40} strokeWidth={1.7} color="#fff" aria-hidden /></div>
              <h3>{name}<ArrowUpRight size={18} aria-hidden /></h3>
              <p>{desc}</p>
            </a>
          </motion.div>
        ))}
      </div>
      <div className="wrap">
        <div className="bar" aria-hidden>
          <motion.div key={`${active}-${tick}-${paused}`} initial={{ scaleX: 0 }} animate={{ scaleX: paused || reduce ? 0 : 1 }}
            transition={{ duration: paused || reduce ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }} />
        </div>
      </div>
    </section>
  );
}


/* ---------------- shared grid ---------------- */

export type Sort = "curated" | "az" | "za" | "category";
export function sortSites(list: Site[], sort: Sort) {
  if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "category") return [...list].sort((a, b) => a.bucket.localeCompare(b.bucket) || a.name.localeCompare(b.name));
  return list;
}
export const matches = (s: Site, q: string) =>
  !q || `${s.name} ${s.cat} ${s.desc} ${s.bucket} ${host(s.url)}`.toLowerCase().includes(q.trim().toLowerCase());

export function SortSelect({ sort, setSort }: { sort: Sort; setSort: (s: Sort) => void }) {
  return (
    <div className="sort">
      <label htmlFor="sort" className="sr-only">Sort</label>
      <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
        <option value="curated">Sort: Curated</option>
        <option value="az">Sort: A–Z</option>
        <option value="za">Sort: Z–A</option>
        <option value="category">Sort: Category</option>
      </select>
      <ChevronDown size={14} aria-hidden />
    </div>
  );
}

export function FilterInput({ query, setQuery, placeholder = "Filter by name or category" }: { query: string; setQuery: (q: string) => void; placeholder?: string }) {
  return (
    <label className="a-search">
      <Search size={15} aria-hidden />
      <span className="sr-only">Filter websites</span>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} />
      {query && <button onClick={() => setQuery("")} aria-label="Clear filter" className="clear-x"><X size={15} /></button>}
    </label>
  );
}

export function SiteGrid({ list, query, cols = 4, step = 24, note }: { list: Site[]; query?: string; cols?: 3 | 4; step?: number; note?: string }) {
  const [limit, setLimit] = useState(step);
  const reduce = useReducedMotion();
  useEffect(() => setLimit(step), [list, step]);
  const shown = list.slice(0, limit);
  return (
    <>
      {shown.length === 0 ? (
        <div className="empty"><b>No sites match{query ? ` “${query}”` : ""}.</b>Try a category name like SaaS or Fintech, or clear the filter.</div>
      ) : (
        <motion.div className={`grid ${cols === 3 ? "grid-3" : ""}`} layout={!reduce}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((s, i) => <SiteCard key={s.slug} s={s} i={i} />)}
          </AnimatePresence>
        </motion.div>
      )}
      <div className="more">
        {limit < list.length && <button className="btn btn-out" onClick={() => setLimit(limit + step)}>Load more websites</button>}
        {note && <small>{note}</small>}
      </div>
    </>
  );
}

/* ---------------- featured: 3×3 paid spots → docked rail ---------------- */

const SPOTS = 9;
const NEXT_MONTH = (() => { const d = new Date(); d.setMonth(d.getMonth() + 1, 1); return d.toLocaleString("en-US", { month: "long", year: "numeric" }); })();

/** Cursor spotlight: writes --mx/--my on the card for a radial highlight. */
const spot = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function FeaturedCard({ s, i, docked }: { s: Site; i: number; docked: boolean }) {
  return (
    <Link to={`/site/${s.slug}`} className="fx" onPointerMove={spot} tabIndex={docked ? -1 : undefined} aria-hidden={docked || undefined}>
      <div className="fx-img">
        <img src={s.img} alt={`${s.name} homepage`} loading="lazy" decoding="async" />
        <span className="fx-no">No. {String(i + 1).padStart(2, "0")}</span>
      </div>
      <div className="fx-meta">
        <div><b>{s.name}</b><span>{shortCat(s.cat)}</span></div>
        <GoArrow />
      </div>
      <p className="fx-desc">{s.desc}</p>
      <span className="fx-pinned">Pinned to the side <ArrowUpRight size={14} /></span>
    </Link>
  );
}

function OpenSpot({ n }: { n: number }) {
  return (
    <Link to="/contact?topic=featured" className="fx fx-open" onPointerMove={spot}>
      <span className="fx-plus" aria-hidden><Plus size={26} /></span>
      <span className="fx-no static">No. {String(n).padStart(2, "0")}</span>
      <b>This spot is open</b>
      <span>Put your website in front of designers for all of {NEXT_MONTH}.</span>
      <span className="btn btn-primary fx-open-btn">Reserve this spot <ArrowUpRight size={16} /></span>
    </Link>
  );
}

const railEase = [0.16, 1, 0.3, 1] as const;
function RailItem({ s, i }: { s: Site; i: number }) {
  return (
    <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10, transition: { duration: 0.15 } }}
      transition={{ duration: 0.45, delay: i * 0.035, ease: railEase }}>
      <Link to={`/site/${s.slug}`} className="ritem">
        <motion.div className="ritem-img" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: i * 0.035, ease: railEase }}>
          <img src={s.img} alt="" decoding="async" />
        </motion.div>
        <div style={{ minWidth: 0 }}>
          <b><em>{String(i + 1).padStart(2, "0")}</em>{s.name}</b>
          <span>{shortCat(s.cat)}</span>
        </div>
      </Link>
    </motion.div>
  );
}

/** Dock with hysteresis so the morph doesn't flap near the threshold. */
function useDocked(splitRef: React.RefObject<HTMLDivElement | null>) {
  const [docked, setDocked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    let raf = 0; let cur = false;
    const check = () => {
      raf = 0;
      const el = splitRef.current;
      if (!el || !mq.matches) { if (cur) { cur = false; setDocked(false); } return; }
      const top = el.getBoundingClientRect().top;
      const next = cur ? top < 380 : top < 240;
      if (next !== cur) { cur = next; setDocked(next); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); mq.removeEventListener("change", onScroll); cancelAnimationFrame(raf); };
  }, [splitRef]);
  return docked;
}
function Archive({ query, setQuery, bucket, setBucket }: {
  query: string; setQuery: (q: string) => void; bucket: string; setBucket: (b: string) => void;
}) {
  const [sort, setSort] = useState<Sort>("curated");
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    ARCHIVE.forEach((s) => { c[s.bucket] = (c[s.bucket] || 0) + 1; });
    return c;
  }, []);
  const list = useMemo(() => sortSites(ARCHIVE.filter((s) => (bucket === "All" || s.bucket === bucket) && matches(s, query)), sort), [query, bucket, sort]);
  return (
    <div id="archive">
      <div className="a-bar">
        <div className="a-top">
          <h2>All websites<span>{list.length} shown</span></h2>
          <div className="a-tools">
            <FilterInput query={query} setQuery={setQuery} />
            <SortSelect sort={sort} setSort={setSort} />
          </div>
        </div>
        <div className="chips" role="toolbar" aria-label="Categories">
          {["All", ...BUCKETS].map((b) => (
            <button key={b} className="chip" aria-pressed={bucket === b} onClick={() => setBucket(b)}>
              {b}<small>{b === "All" ? ARCHIVE.length : counts[b] || 0}</small>
            </button>
          ))}
        </div>
      </div>
      <SiteGrid list={list} query={query} note={`This preview shows a ${ARCHIVE.length}-site sample of the archive.`} />
    </div>
  );
}

function FeaturedAndArchive(props: Parameters<typeof Archive>[0]) {
  const splitRef = useRef<HTMLDivElement>(null);
  const docked = useDocked(splitRef);
  const reduce = useReducedMotion();
  const open = SPOTS - FEATURED.length;
  return (
    <>
      <section id="featured" className="fx-sec" aria-labelledby="featured-h">
        <div className="fx-glow" aria-hidden><i /><i /></div>
        <div className="wrap">
          <div className="fx-head">
            <Reveal>
              <span className="fx-label"><Crown size={15} /> Featured · {MONTH}</span>
              <h2 id="featured-h">Featured <em>this month</em></h2>
              <p>Nine spots, each reviewed by our editors before it goes live. Spots rotate every month.</p>
            </Reveal>
            <Reveal delay={0.1} className="fx-pitch">
              <b>Want your website here?</b>
              <span>{open > 0 ? `${open} of ${SPOTS} spots open for ${MONTH.split(" ")[0]}.` : "All spots are taken this month."} Booking for {NEXT_MONTH} is open.</span>
              <Link to="/contact?topic=featured" className="btn btn-primary">Reserve a spot <ArrowUpRight size={16} /></Link>
            </Reveal>
          </div>
          <div className={`fx-grid ${docked ? "docked" : ""}`}>
            {FEATURED.map((s, i) => (
              <motion.div key={s.slug} className="fx-slot"
                initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}>
                <FeaturedCard s={s} i={i} docked={docked} />
              </motion.div>
            ))}
            {Array.from({ length: open }, (_, k) => (
              <motion.div key={`open-${k}`} className="fx-slot"
                initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
                <OpenSpot n={FEATURED.length + k + 1} />
              </motion.div>
            ))}
          </div>
          <p className="fx-note">Featured spots are paid placements. Every site is reviewed by our editors before it’s listed, and the archive below is never paid.</p>
        </div>
      </section>

      <div className="wrap split" ref={splitRef}>
        <Archive {...props} />
        <aside className="rail" aria-label="Featured this month">
          <div className="rail-box">
            <div className="rail-h"><b><Crown size={14} /> Featured</b><Link to="/#featured" className="rail-top">{MONTH.split(" ")[0]}</Link></div>
            <div className="rail-list">
              <AnimatePresence mode="popLayout" initial={false}>
                {docked
                  ? FEATURED.map((s, i) => <RailItem key={s.slug} s={s} i={i} />)
                  : <motion.div key="empty" className="rail-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>The featured sites pin here as you scroll.</motion.div>}
              </AnimatePresence>
            </div>
            <Link to="/contact?topic=featured" className="rail-foot"><Plus size={14} /> Reserve a spot</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
import { Reveal } from "../ui";
import { scrollToId } from "../lib";

export default function Home() {
  const [query, setQuery] = useState("");
  const [bucket, setBucket] = useState("All");
  const heroSearch = (q: string) => {
    const b = BUCKETS.find((x) => x.toLowerCase() === q.trim().toLowerCase());
    if (b) { setBucket(b); setQuery(""); } else { setBucket("All"); setQuery(q); }
    requestAnimationFrame(() => scrollToId("archive"));
  };
  return (
    <>
      <Hero onSearch={heroSearch} />
      <Tools />
      <FeaturedAndArchive query={query} setQuery={setQuery} bucket={bucket} setBucket={setBucket} />
      <SubmitBand />
    </>
  );
}
