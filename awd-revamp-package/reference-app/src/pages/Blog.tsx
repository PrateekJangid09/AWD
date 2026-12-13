import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, Lightbulb, Quote, Check, Link2 } from "lucide-react";
import { bySlug, scrollToId } from "../lib";
import { AUTHOR, POSTS, fmtDate, postBySlug, readMinutes, slugify, type Post } from "../posts";
import { EASE, GoArrow, Link, Reveal, SiteCard, SkyBand, SubmitBand, LogoMark } from "../ui";

function cover(p: Post) { return bySlug(p.cover)?.img ?? ""; }

function PostCard({ p, i = 0, big = false }: { p: Post; i?: number; big?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div layout={!reduce} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}>
      <Link to={`/blog/${p.slug}`} className={`pcard ${big ? "big" : ""}`}>
        <div className="pcard-img"><img src={cover(p)} alt="" loading="lazy" /><span className="pcard-tag">{p.tag}</span></div>
        <div className="pcard-body">
          <div className="pmeta">{fmtDate(p.date)} <i /> {readMinutes(p)} min read</div>
          <h3>{p.title}</h3>
          <p>{p.excerpt}</p>
          <span className="pcard-more">Read article <GoArrow size={14} /></span>
        </div>
      </Link>
    </motion.div>
  );
}

export function BlogPage() {
  const tags = ["All", ...Array.from(new Set(POSTS.map((p) => p.tag)))];
  const [tag, setTag] = useState("All");
  const [lead, ...rest] = POSTS;
  const list = useMemo(() => (tag === "All" ? rest : POSTS.filter((p) => p.tag === tag)), [tag]);
  return (
    <>
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]} title="The blog"
        sub="Short notes on website design, written from what we see in the archive." />
      <div className="wrap blog-body">
        {tag === "All" && <Reveal><PostCard p={lead} big /></Reveal>}
        <div className="chips blog-chips" role="toolbar" aria-label="Topics">
          {tags.map((t) => <button key={t} className="chip" aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>)}
        </div>
        <motion.div className="pgrid" layout>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <SubmitBand />
    </>
  );
}

function BlockView({ b }: { b: Post["body"][number] }) {
  switch (b.t) {
    case "p": return <p>{b.x}</p>;
    case "h2": return <h2 id={slugify(b.x)}>{b.x}</h2>;
    case "ul": return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "quote": return <blockquote><Quote size={22} />{b.x}</blockquote>;
    case "tip": return <aside className="tip"><Lightbulb size={20} /><div>{b.x}</div></aside>;
    case "sites": {
      const sites = b.slugs.map(bySlug).filter(Boolean);
      return (
        <figure className="post-sites">
          <div className={`grid ${sites.length === 3 ? "grid-3" : ""}`}>{sites.map((s, i) => <SiteCard key={s!.slug} s={s!} i={i} />)}</div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    }
  }
}

export function PostPage({ slug }: { slug: string }) {
  const p = postBySlug(slug);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  const [active, setActive] = useState("");
  const [copied, setCopied] = useState(false);
  const heads = p ? p.body.filter((b): b is { t: "h2"; x: string } => b.t === "h2") : [];

  useEffect(() => {
    if (!p) return;
    const els = heads.map((h) => document.getElementById(slugify(h.x))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slug]);

  if (!p) {
    return (
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Not found" }]} title="That article doesn’t exist">
        <Link to="/blog" className="btn btn-blue">Back to the blog</Link>
      </SkyBand>
    );
  }
  const related = POSTS.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.tag === p.tag) - Number(a.tag === p.tag)).slice(0, 3);

  return (
    <>
      {!reduce && <motion.div className="read-progress" style={{ scaleX: prog }} />}
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: p.tag }]} title={p.title}
        eyebrow={<span className="hero-chip">{p.tag}</span>}>
        <div className="byline">
          <span className="by-av"><LogoMark /></span>
          <span><b>{AUTHOR}</b><small>{fmtDate(p.date)} · <Clock size={13} /> {readMinutes(p)} min read</small></span>
        </div>
      </SkyBand>

      <div className="wrap post-wrap">
        <motion.div className="post-cover" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: EASE }}>
          <img src={cover(p)} alt="" />
        </motion.div>
        <div className="post-grid">
          <aside className="toc" aria-label="On this page">
            <b>On this page</b>
            {heads.map((h) => (
              <a key={h.x} href={`#/blog/${p.slug}`} className={active === slugify(h.x) ? "on" : ""}
                onClick={(e) => { e.preventDefault(); scrollToId(slugify(h.x)); }}>
                {h.x}
              </a>
            ))}
            <button className="btn btn-out share-btn" onClick={() => { navigator.clipboard?.writeText(location.href).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1400); }}>
              {copied ? <><Check size={15} /> Copied</> : <><Link2 size={15} /> Copy link</>}
            </button>
          </aside>
          <article className="prose">
            <p className="lede">{p.excerpt}</p>
            {p.body.map((b, i) => <BlockView key={i} b={b} />)}
          </article>
        </div>
        <section className="related">
          <div className="sec-head">
            <h2>Keep reading</h2>
            <Link to="/blog" className="text-link">All articles <ArrowUpRight size={15} /></Link>
          </div>
          <div className="pgrid">{related.map((r, i) => <PostCard key={r.slug} p={r} i={i} />)}</div>
        </section>
      </div>
      <SubmitBand />
    </>
  );
}
