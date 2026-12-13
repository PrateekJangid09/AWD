import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Copy, ChevronLeft, ChevronRight, Share2 } from "lucide-react";
import { SITES, bucketSlug, host, shortCat, type Site } from "../lib";
import { EASE, Link, Reveal, SiteCard, SkyBand, SubmitBand } from "../ui";

function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#111318" : "#FFFFFF";
}

function Swatches({ s }: { s: Site }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopied(hex); window.setTimeout(() => setCopied(null), 1400);
  };
  return (
    <div className="swatches">
      {s.palette.map((p) => (
        <button key={p.hex} className="sw" style={{ background: p.hex, color: textOn(p.hex) }} onClick={() => copy(p.hex)} aria-label={`Copy ${p.hex}`}>
          <span>{copied === p.hex ? <><Check size={13} /> Copied</> : p.hex}</span>
        </button>
      ))}
    </div>
  );
}

export default function SitePage({ slug }: { slug: string }) {
  const reduce = useReducedMotion();
  const idx = SITES.findIndex((x) => x.slug === slug);
  const s = SITES[idx];
  const [shared, setShared] = useState(false);
  if (!s) {
    return (
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Not found" }]} title="We couldn’t find that website" sub="It may have been renamed or removed from the archive.">
        <Link to="/#archive" className="btn btn-blue">Browse all websites</Link>
      </SkyBand>
    );
  }
  const prev = SITES[(idx - 1 + SITES.length) % SITES.length];
  const next = SITES[(idx + 1) % SITES.length];
  const similar = SITES.filter((x) => x.bucket === s.bucket && x.slug !== s.slug).slice(0, 4);
  const tags = Array.from(new Set([s.bucket, ...s.cat.split(/\s*\/\s*/)])).filter(Boolean);
  const share = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setShared(true); window.setTimeout(() => setShared(false), 1400);
  };

  return (
    <>
      <SkyBand
        crumbs={[{ label: "Home", to: "/" }, { label: s.bucket, to: `/category/${bucketSlug(s.bucket)}` }, { label: s.name }]}
        title={s.name}
        sub={s.desc || shortCat(s.cat)}
      >
        <div className="band-actions">
          <a href={s.url} target="_blank" rel="noreferrer" className="btn btn-blue">Visit website <ArrowUpRight size={17} /></a>
          <button className="btn btn-ghost" onClick={share}>{shared ? <><Check size={16} /> Link copied</> : <><Share2 size={16} /> Share</>}</button>
          {s.featured && <span className="hero-chip">Featured this month</span>}
        </div>
      </SkyBand>

      <div className="wrap site-body">
        <motion.div className="browser" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}>
          <div className="browser-bar">
            <span className="dots"><i /><i /><i /></span>
            <span className="url">{host(s.url)}</span>
          </div>
          <div className="browser-shot"><img src={s.img} alt={`${s.name} homepage screenshot`} /></div>
        </motion.div>

        <aside className="site-side">
          <Reveal className="panel">
            <h2>Details</h2>
            <dl>
              <div><dt>Category</dt><dd><Link to={`/category/${bucketSlug(s.bucket)}`}>{s.bucket}</Link></dd></div>
              <div><dt>Type</dt><dd>{s.cat}</dd></div>
              <div><dt>Website</dt><dd><a href={s.url} target="_blank" rel="noreferrer">{host(s.url)}</a></dd></div>
            </dl>
          </Reveal>
          <Reveal className="panel" delay={0.06}>
            <h2>Color palette</h2>
            <p className="panel-note">Pulled from the top of the homepage. Click a color to copy it.</p>
            <Swatches s={s} />
          </Reveal>
          <Reveal className="panel" delay={0.12}>
            <h2>Tags</h2>
            <div className="tags">{tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </Reveal>
          <Reveal className="panel copy-row" delay={0.18}>
            <button className="btn btn-out" onClick={() => navigator.clipboard?.writeText(s.palette.map((p) => p.hex).join(", "))}><Copy size={15} /> Copy all colors</button>
          </Reveal>
        </aside>
      </div>

      <div className="wrap">
        <nav className="pager" aria-label="More websites">
          <Link to={`/site/${prev.slug}`} className="pager-link"><ChevronLeft size={18} /><span><small>Previous</small>{prev.name}</span></Link>
          <Link to={`/site/${next.slug}`} className="pager-link right"><span><small>Next</small>{next.name}</span><ChevronRight size={18} /></Link>
        </nav>
        {similar.length > 0 && (
          <section className="similar">
            <div className="sec-head">
              <h2>More {s.bucket} websites</h2>
              <Link to={`/category/${bucketSlug(s.bucket)}`} className="text-link">See all <ArrowUpRight size={15} /></Link>
            </div>
            <div className="grid">{similar.map((x, i) => <SiteCard key={x.slug} s={x} i={i} />)}</div>
          </section>
        )}
      </div>
      <SubmitBand />
    </>
  );
}
