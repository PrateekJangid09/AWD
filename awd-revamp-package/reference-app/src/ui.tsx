import { useEffect, useRef, useState, type FormEvent, type ReactNode, type MouseEvent as RME, type RefObject } from "react";
import {
  motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion, type MotionValue,
} from "motion/react";
import { ChevronDown, ChevronRight, ArrowUpRight, ArrowUp, Menu, X, Check, Link2, Send, Sun, Moon } from "lucide-react";
import clouds from "./data/clouds.json";
import { BUCKETS, bucketSlug, navigate, shortCat, SITES, type Site } from "./lib";

/* ---------------- primitives ---------------- */

export function Link({ to, className, children, onClick, ...rest }: {
  to: string; className?: string; children: ReactNode; onClick?: () => void; [k: string]: unknown;
}) {
  const href = "#" + (to.startsWith("/#") ? "/" : to.split("#")[0]);
  return (
    <a href={href} className={className} {...rest}
      onClick={(e: RME) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault(); onClick?.(); navigate(to);
      }}>
      {children}
    </a>
  );
}

export function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden>
      <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
        <path d="M1 13 5.6 1h1.8L12 13M3 9h7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m11.5 1 2.6 12L17 4l2.9 9L21 1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Circle arrow: on hover the arrow slides out top-right and a new one slides in from bottom-left. */
export function GoArrow({ size = 16 }: { size?: number }) {
  return (
    <span className="go" aria-hidden>
      <ArrowUpRight size={size} strokeWidth={2.2} />
      <ArrowUpRight size={size} strokeWidth={2.2} />
    </span>
  );
}

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 24, className, as = "div" }: {
  children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "section" | "li";
}) {
  const reduce = useReducedMotion();
  const C = as === "li" ? motion.li : as === "section" ? motion.section : motion.div;
  return (
    <C className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </C>
  );
}

/* ---------------- clouds ---------------- */

function Cloud({ src, className, loop, from, delay, px, py }: {
  src: string; className: string; loop: string; from: { x: number; y: number }; delay: number;
  px: MotionValue<number>; py: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={`cloud ${className}`} style={reduce ? undefined : { x: px, y: py }} aria-hidden>
      <motion.div initial={reduce ? false : { opacity: 0, x: from.x, y: from.y, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} transition={{ duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] }}>
        <div className={loop}><img src={src} alt="" draggable={false} /></div>
      </motion.div>
    </motion.div>
  );
}

/** Animated cloud layer for any orange-sky section. */
export function SkyClouds({ target, compact = false }: { target: RefObject<HTMLElement | null>; compact?: boolean }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 }), sy = useSpring(my, { stiffness: 40, damping: 18 });
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, mx, my]);
  const k = compact ? 0.6 : 1;
  const mk = (ax: number, ay: number, mxk: number, myk: number) => [
    useTransform([p, sx] as never, ([a, b]: number[]) => a * ax * k + b * mxk),
    useTransform([p, sy] as never, ([a, b]: number[]) => a * ay * k + b * myk),
  ] as const;
  const [lX, lY] = mk(-140, -90, -28, -14);
  const [rX, rY] = mk(160, -150, -18, -10);
  const [sX, sY] = mk(90, -60, -40, -20);
  const [wX, wY] = mk(60, -20, -50, -6);
  return (
    <div className={`sky-clouds ${compact ? "compact" : ""}`} aria-hidden>
      {!reduce && (
        <>
          <div className="cloud c-cross a"><div className="loop-cross"><img src={clouds["cloud-small"]} alt="" /></div></div>
          {!compact && <div className="cloud c-cross b"><div className="loop-cross slow"><img src={clouds["cloud-wisp"]} alt="" /></div></div>}
        </>
      )}
      <Cloud src={clouds["cloud-right"]} className="c-right" loop="loop-b" from={{ x: 160, y: -20 }} delay={0.05} px={rX} py={rY} />
      <Cloud src={clouds["cloud-wisp"]} className="c-wisp" loop="loop-bob" from={{ x: 80, y: 0 }} delay={0.4} px={wX} py={wY} />
      <Cloud src={clouds["cloud-left"]} className="c-left" loop="loop-a" from={{ x: -180, y: 20 }} delay={0.15} px={lX} py={lY} />
      {!compact && <Cloud src={clouds["cloud-small"]} className="c-small" loop="loop-c" from={{ x: 140, y: 30 }} delay={0.3} px={sX} py={sY} />}
    </div>
  );
}

/** Compact orange-sky page hero used by inner pages. */
export function SkyBand({ crumbs, title, sub, children, eyebrow }: {
  crumbs?: { label: string; to?: string }[]; title: ReactNode; sub?: ReactNode; children?: ReactNode; eyebrow?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  return (
    <section ref={ref} className="hero band">
      <div className="hero-grain" />
      <SkyClouds target={ref} compact />
      <div className="wrap band-in">
        {crumbs && (
          <motion.nav className="crumbs" aria-label="Breadcrumb" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {crumbs.map((c, i) => (
              <span key={i}>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={14} />}
              </span>
            ))}
          </motion.nav>
        )}
        {eyebrow && <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}>{eyebrow}</motion.div>}
        <motion.h1 initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE }}>{title}</motion.h1>
        {sub && <motion.p className="band-sub" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: EASE }}>{sub}</motion.p>}
        {children && <motion.div className="band-extra" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: EASE }}>{children}</motion.div>}
      </div>
    </section>
  );
}

/* ---------------- theme ---------------- */

const THEME_KEY = "awd-theme";
const systemDark = () => typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
export function initTheme() {
  try { const t = localStorage.getItem(THEME_KEY); if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; } catch { /* storage blocked */ }
}
function useTheme() {
  const read = () => (document.documentElement.dataset.theme as "light" | "dark" | undefined) ?? (systemDark() ? "dark" : "light");
  const [theme, setTheme] = useState<"light" | "dark">(read);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const f = () => setTheme(read());
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked */ }
      setTheme(next);
    };
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (d.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(apply); else apply();
  };
  return { theme, toggle };
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button className="theme-btn" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ rotate: -90, scale: 0.5, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.5, opacity: 0 }} transition={{ duration: 0.25, ease: EASE }} style={{ display: "grid" }}>
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ---------------- header ---------------- */

const MENUS: Record<string, { label: string; note?: string; to: string }[]> = {
  Archive: [
    { label: "All websites", to: "/#archive" },
    { label: "Featured this month", note: "6", to: "/#featured" },
    { label: "Browse categories", note: String(BUCKETS.length), to: "/categories" },
  ],
  Categories: [...BUCKETS.map((b) => ({ label: b, to: `/category/${bucketSlug(b)}` })), { label: "All categories", to: "/categories" }],
  Tools: [
    { label: "Website Builder", to: "/#tools" },
    { label: "Component Library", to: "/#tools" },
    { label: "Colorhyme", to: "/#tools" },
    { label: "All tools", note: "10", to: "/#tools" },
  ],
  Resources: [
    { label: "Blog", to: "/blog" },
    { label: "Submit your website", to: "/submit" },
    { label: "Contact us", to: "/contact" },
  ],
};

export function Header({ path }: { path: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);
  useEffect(() => { setOpen(null); setSheet(false); }, [path]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <header className={`hdr ${solid || sheet ? "solid" : ""}`}>
      <div className="wrap hdr-in">
        <Link to="/" className="logo" aria-label="allwebsites.design home"><LogoMark />allwebsites.design</Link>
        <nav className="nav" ref={navRef} aria-label="Main">
          {Object.entries(MENUS).map(([name, items]) => (
            <div key={name} style={{ position: "relative" }}>
              <button className="nav-btn" aria-expanded={open === name} aria-haspopup="true" onClick={() => setOpen(open === name ? null : name)}>
                {name} <ChevronDown size={16} strokeWidth={2.2} />
              </button>
              <AnimatePresence>
                {open === name && (
                  <motion.div className={`menu ${name === "Categories" ? "menu-grid" : ""}`} role="menu"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}>
                    {items.map((it) => (
                      <Link key={it.label} to={it.to} role="menuitem" onClick={() => setOpen(null)}>
                        {it.label}{it.note && <span>{it.note}</span>}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
        <ThemeToggle />
        <div className="hdr-cta">
          <Link to="/submit" className="btn btn-ghost">Submit a site</Link>
          <Link to="/#archive" className="btn btn-blue">Explore</Link>
        </div>
        <button className="menu-toggle" aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} onClick={() => setSheet(!sheet)}>
          {sheet ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {sheet && (
          <motion.div className="sheet" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            {[["All websites", "/#archive"], ["Categories", "/categories"], ["Tools", "/#tools"], ["Blog", "/blog"], ["Contact us", "/contact"]].map(([n, to]) => (
              <Link key={n} to={to} onClick={() => setSheet(false)}>{n}<ChevronRight size={18} /></Link>
            ))}
            <Link to="/submit" className="btn btn-blue sheet-cta" onClick={() => setSheet(false)}>Submit your website</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- cards ---------------- */

export function SiteCard({ s, i = 0, tag = true }: { s: Site; i?: number; tag?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className="acard-wrap" layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: reduce ? 0 : (i % 24) * 0.018, ease: EASE }}>
      <Link to={`/site/${s.slug}`} className="acard">
        <div className="acard-img">
          <img src={s.img} alt={`${s.name} homepage`} loading="lazy" width={540} height={720} />
          {tag && <span className="acard-tag">{s.bucket}</span>}
        </div>
        <div className="fcard-meta">
          <div><b>{s.name}</b><p>{s.desc || shortCat(s.cat)}</p></div>
          <GoArrow />
        </div>
      </Link>
    </motion.div>
  );
}

/* ---------------- submit band (home + inner pages) ---------------- */

export function SubmitBand() {
  const ref = useRef<HTMLElement>(null);
  const [url, setUrl] = useState("");
  const reduce = useReducedMotion();
  const stack = [SITES[20], SITES[60], SITES[40]].filter(Boolean);
  const go = (e: FormEvent) => { e.preventDefault(); navigate(`/submit${url ? `?url=${encodeURIComponent(url)}` : ""}`); };
  return (
    <div className="wrap">
      <section ref={ref} className="hero submit-band" aria-labelledby="sb-h">
        <div className="hero-grain" />
        <SkyClouds target={ref} compact />
        <div className="sb-grid">
          <div className="sb-copy">
            <span className="sb-eyebrow">For makers</span>
            <h2 id="sb-h">Built a website worth a look? Submit it.</h2>
            <p>Send us the link. We look at every submission by hand, and the ones that make it get a page in the archive with screenshots and a color palette.</p>
            <form className="search sb-form" onSubmit={go}>
              <Link2 size={18} aria-hidden />
              <label htmlFor="sb-url" className="sr-only">Website URL</label>
              <input id="sb-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourwebsite.com" inputMode="url" autoComplete="url" />
              <button className="btn btn-blue" type="submit">Submit website</button>
            </form>
            <ol className="sb-steps">
              <li><b>1</b>Send the link</li>
              <li><b>2</b>We review it by hand</li>
              <li><b>3</b>It goes live in the archive</li>
            </ol>
          </div>
          <div className="sb-stack" aria-hidden>
            {stack.map((s, i) => (
              <motion.div key={s.slug} className={`sb-card c${i}`}
                initial={reduce ? false : { opacity: 0, y: 60, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: [-8, 4, -2][i] }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}>
                <img src={s.img} alt="" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------------- footer ---------------- */

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  const word = "allwebsites.design";
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link to="/" className="logo"><LogoMark />allwebsites.design</Link>
            <p>Real websites sorted by category, with color palettes and free tools for the people who make them.</p>
            <form className="news" onSubmit={(e) => { e.preventDefault(); if (ok) setDone(true); }}>
              <label htmlFor="news-email">Get the monthly featured six by email</label>
              {done ? (
                <div className="news-done"><Check size={18} /> Subscribed. See you next month.</div>
              ) : (
                <div className="news-row">
                  <input id="news-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@studio.com" autoComplete="email" />
                  <button className="btn btn-blue" type="submit" disabled={!ok} aria-label="Subscribe"><Send size={16} /> Subscribe</button>
                </div>
              )}
            </form>
          </div>
          <div className="foot-cols">
            <div><h4>Archive</h4><Link to="/#archive">All websites</Link><Link to="/#featured">Featured</Link><Link to="/categories">Categories</Link></div>
            <div><h4>Categories</h4>{BUCKETS.slice(0, 5).map((b) => <Link key={b} to={`/category/${bucketSlug(b)}`}>{b}</Link>)}</div>
            <div><h4>Resources</h4><Link to="/blog">Blog</Link><Link to="/#tools">Free tools</Link><Link to="/submit">Submit a site</Link></div>
            <div><h4>Company</h4><Link to="/contact">Contact us</Link><Link to="/contact">Report a listing</Link><Link to="/contact">Partnerships</Link></div>
          </div>
        </div>
        <div className="foot-word" aria-hidden>
          {word.split("").map((ch, i) => (
            <motion.span key={i} initial={reduce ? false : { y: "70%", opacity: 0 }} whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.03, ease: EASE }}>{ch}</motion.span>
          ))}
        </div>
        <div className="foot-bot">
          <span>© {new Date().getFullYear()} allwebsites.design · Screenshots belong to their sites’ owners.</span>
          <button className="totop" onClick={() => navigate(location.hash.startsWith("#/") ? location.hash.slice(1) : "/")}>
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
