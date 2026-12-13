import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import SiteCard from "@/components/SiteCard";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import PalettePanel, { CopyAllColors } from "@/components/revamp/PalettePanel";
import ShareButton from "@/components/revamp/ShareButton";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitBand from "@/components/revamp/SubmitBand";
import { SITES, getSite, categoryColor } from "@/lib/data";
import {
  CANONICAL,
  canonicalCards,
  categorySlug,
  getCanonical,
  screenshotPath,
  thumbnailPath,
  type CanonicalSite,
  type PaletteEntry,
} from "@/lib/canonical";
import { isFeaturedSlug } from "@/lib/featured";
import { outboundUrl } from "@/lib/outbound";
import {
  archiveRecordGraph,
  archiveSampleGraph,
  displayName,
  pageMeta,
  studyAnswer,
  studyDescription,
  studyTitle,
} from "@/lib/seo";
import type { CardSite } from "@/lib/catalog";

export function generateStaticParams() {
  return CANONICAL.map((s) => ({ slug: s.identity.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rec = getCanonical(slug);
  if (rec) {
    const shot = screenshotPath(rec);
    return pageMeta({
      title: studyTitle(rec),
      description: studyDescription(rec),
      path: `/archive/${slug}`,
      ...(shot
        ? {
            image: {
              url: shot,
              alt: `${rec.identity.name} full-page screenshot`,
            },
          }
        : {}),
    });
  }
  const site = getSite(slug);
  if (!site) return { title: "Record not found" };
  return pageMeta({
    title: studyTitle(site.name),
    description: `A design study of ${site.name}: ${site.style} styling, palette, type and detected technology.`,
    path: `/archive/${slug}`,
  });
}

function hostLabel(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }
}

function uniqueHexes(values: (string | null | undefined)[]) {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of values) {
    if (!raw) continue;
    const hex = raw.startsWith("#") ? raw.toUpperCase() : `#${raw.toUpperCase()}`;
    if (!/^#[0-9A-F]{6}$/i.test(hex)) continue;
    if (seen.has(hex)) continue;
    seen.add(hex);
    out.push(hex);
  }
  return out;
}

/** Prefer recorded palette/role hexes; otherwise simple category/placeholder swatches. */
function paletteFor(site: CanonicalSite): { hex: string; role?: string }[] {
  if (site.design.palette.length > 0) {
    return site.design.palette.slice(0, 5).map((p: PaletteEntry) => ({
      hex: p.hex,
      role: p.role,
    }));
  }

  const fromRoles = uniqueHexes([
    site.design.primary_color,
    site.design.secondary_color,
    site.design.text_color,
    ...site.design.background_colors,
    ...site.design.accent_colors,
  ]).slice(0, 5);

  if (fromRoles.length > 0) {
    return fromRoles.map((hex, i) => ({
      hex,
      role: ["primary", "secondary", "text", "background", "accent"][i],
    }));
  }

  const accent = categoryColor(site.classification.category ?? "Other");
  if (accent.startsWith("#")) {
    return [
      { hex: accent, role: "accent" },
      { hex: "#111318", role: "text" },
      { hex: "#F4F1EE", role: "background" },
      { hex: "#FFFFFF", role: "surface" },
      { hex: "#EC5800", role: "highlight" },
    ];
  }

  return [
    { hex: "#EC5800", role: "accent" },
    { hex: "#111318", role: "text" },
    { hex: "#F4F1EE", role: "background" },
    { hex: "#FFFFFF", role: "surface" },
    { hex: "#185ADB", role: "link" },
  ];
}

function BrowserFrame({
  domain,
  src,
  alt,
}: {
  domain: string;
  src: string | null;
  alt: string;
}) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="url">{domain}</span>
      </div>
      <div className="browser-shot">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} />
        ) : (
          <div className="browser-empty">No screenshot has been captured for this record yet.</div>
        )}
      </div>
    </div>
  );
}

function CanonicalArchivePage({ site }: { site: CanonicalSite }) {
  const name = displayName(site);
  const catName = site.classification.category ?? "Other";
  const catSlug = categorySlug(catName);
  const visit = outboundUrl(site.identity.url);
  const shot = screenshotPath(site);
  const domain = site.identity.domain || hostLabel(site.identity.url);
  const palette = paletteFor(site);
  const featured = isFeaturedSlug(site.identity.slug);
  const tags = Array.from(
    new Set(
      [
        catName,
        site.classification.subcategory,
        site.classification.website_type,
        ...site.design.style_tags.slice(0, 3),
      ].filter(Boolean) as string[],
    ),
  );

  const idx = CANONICAL.findIndex((s) => s.identity.slug === site.identity.slug);
  const prev = CANONICAL[(idx - 1 + CANONICAL.length) % CANONICAL.length];
  const next = CANONICAL[(idx + 1) % CANONICAL.length];

  const similar = canonicalCards()
    .filter((s) => s.categoryName === catName && s.slug !== site.identity.slug)
    .slice(0, 4);

  const submitPreviews = [site, ...(similar.slice(0, 2).map((c) => getCanonical(c.slug)).filter(Boolean) as CanonicalSite[])]
    .slice(0, 3)
    .map((s) => ({
      slug: s.identity.slug,
      name: s.identity.name,
      thumb: thumbnailPath(s) ?? undefined,
    }));

  const typeLabel =
    site.classification.website_type ||
    site.classification.subcategory ||
    site.design.style_tags[0] ||
    "Website";

  return (
    <>
      <JsonLd data={archiveRecordGraph(site)} />
      <SkyBand
        crumbs={[
          { label: "Home", href: "/" },
          { label: catName, href: `/c/${catSlug}` },
          { label: name },
        ]}
        title={name}
        sub={site.seo.description || studyAnswer(site)}
      >
        <div className="band-actions">
          {visit && (
            <a href={visit} target="_blank" rel="noreferrer" className="btn btn-blue">
              Visit website <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
          <ShareButton />
          {featured && <span className="hero-chip">Featured this month</span>}
        </div>
      </SkyBand>

      <div className="wrap site-body">
        <BrowserFrame domain={domain} src={shot} alt={`${name} homepage screenshot`} />

        <aside className="site-side">
          <Reveal className="panel">
            <h2>Details</h2>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>
                  <Link href={`/c/${catSlug}`}>{catName}</Link>
                </dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{typeLabel}</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>
                  {visit ? (
                    <a href={visit} target="_blank" rel="noreferrer">
                      {domain}
                    </a>
                  ) : (
                    domain
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>

          <PalettePanel palette={palette} />

          {tags.length > 0 && (
            <Reveal className="panel" delay={120}>
              <h2>Tags</h2>
              <div className="tags">
                {tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          <CopyAllColors palette={palette} />
        </aside>
      </div>

      <div className="wrap">
        <nav className="pager" aria-label="More websites">
          <Link href={`/archive/${prev.identity.slug}`} className="pager-link" prefetch={false}>
            <ChevronLeft size={18} aria-hidden />
            <span>
              <small>Previous</small>
              {displayName(prev)}
            </span>
          </Link>
          <Link href={`/archive/${next.identity.slug}`} className="pager-link right" prefetch={false}>
            <span>
              <small>Next</small>
              {displayName(next)}
            </span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        </nav>

        {similar.length > 0 && (
          <section className="similar">
            <div className="sec-head">
              <h2>More {catName} websites</h2>
              <Link href={`/c/${catSlug}`} className="text-link">
                See all <ArrowUpRight size={15} aria-hidden />
              </Link>
            </div>
            <div className="grid">
              {similar.map((s, i) => (
                <SiteCard key={s.slug} site={s} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      <SubmitBand previews={submitPreviews} />
    </>
  );
}

function SampleArchivePage({
  site,
}: {
  site: NonNullable<ReturnType<typeof getSite>>;
}) {
  const visit = site.officialUrl;
  const palette = site.palette.slice(0, 5).map((p) => ({ hex: p.hex, role: p.role }));
  const similar: CardSite[] = site.similar
    .map(getSite)
    .filter(Boolean)
    .slice(0, 4)
    .map((s) => ({
      slug: s!.slug,
      name: s!.name,
      domain: s!.domain,
      categoryName: s!.categoryName,
      style: s!.style,
      summary: s!.summary,
      palette: s!.palette.map((p) => ({ role: p.role, hex: p.hex })),
    }));

  const filled =
    similar.length >= 4
      ? similar
      : [
          ...similar,
          ...SITES.filter((s) => s.slug !== site.slug).map((s) => ({
            slug: s.slug,
            name: s.name,
            domain: s.domain,
            categoryName: s.categoryName,
            style: s.style,
            summary: s.summary,
            palette: s.palette.map((p) => ({ role: p.role, hex: p.hex })),
          })),
        ].slice(0, 4);

  return (
    <>
      <JsonLd
        data={archiveSampleGraph({
          slug: site.slug,
          name: site.name,
          description: `${site.summary} Study the palette, typography, style and technology behind ${site.name}.`,
          officialUrl: site.officialUrl,
          categoryName: site.categoryName,
          categorySlug: site.category,
        })}
      />
      <SkyBand
        crumbs={[
          { label: "Home", href: "/" },
          { label: site.categoryName, href: `/c/${site.category}` },
          { label: site.name },
        ]}
        title={site.name}
        sub={site.summary}
      >
        <div className="band-actions">
          <a href={visit} target="_blank" rel="noreferrer" className="btn btn-blue">
            Visit website <ArrowUpRight size={17} aria-hidden />
          </a>
          <ShareButton />
        </div>
      </SkyBand>

      <div className="wrap site-body">
        <div className="browser">
          <div className="browser-bar">
            <span className="dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span className="url">{site.domain}</span>
          </div>
          <div className="browser-shot">
            <div
              className="browser-empty"
              style={{
                background: `linear-gradient(160deg, ${site.palette[0]?.hex ?? "#eee"}, ${site.palette[1]?.hex ?? "#ccc"})`,
                color: "#111",
                minHeight: 360,
              }}
            >
              Sample preview for {site.name}
            </div>
          </div>
        </div>

        <aside className="site-side">
          <Reveal className="panel">
            <h2>Details</h2>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>
                  <Link href={`/c/${site.category}`}>{site.categoryName}</Link>
                </dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{site.websiteType}</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>
                  <a href={visit} target="_blank" rel="noreferrer">
                    {site.domain}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
          <PalettePanel palette={palette} />
          {site.tags.length > 0 && (
            <Reveal className="panel" delay={120}>
              <h2>Tags</h2>
              <div className="tags">
                {site.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          )}
          <CopyAllColors palette={palette} />
        </aside>
      </div>

      <div className="wrap">
        {filled.length > 0 && (
          <section className="similar">
            <div className="sec-head">
              <h2>More {site.categoryName} websites</h2>
              <Link href={`/c/${site.category}`} className="text-link">
                See all <ArrowUpRight size={15} aria-hidden />
              </Link>
            </div>
            <div className="grid">
              {filled.map((s, i) => (
                <SiteCard key={s.slug} site={s} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
      <SubmitBand />
    </>
  );
}

export default async function SitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const canonical = getCanonical(slug);
  if (canonical) return <CanonicalArchivePage site={canonical} />;

  const site = getSite(slug);
  if (!site) notFound();
  return <SampleArchivePage site={site} />;
}
