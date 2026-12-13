import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import SiteCard from "@/components/SiteCard";
import JsonLd from "@/components/JsonLd";
import PageViewer, { type ViewerPage } from "@/components/PageViewer";
import Reveal from "@/components/Reveal";
import PalettePanel, { CopyAllColors } from "@/components/revamp/PalettePanel";
import ShareButton from "@/components/revamp/ShareButton";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitBand from "@/components/revamp/SubmitBand";
import { SITES, getSite, categoryColor } from "@/lib/data";
import {
  CANONICAL,
  assetBase,
  canonicalCards,
  categorySlug,
  getCanonical,
  imageSize,
  recordDates,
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

function isRecordedValue(value?: string | null) {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/^(not\s*found|n\/?a|none|unknown|null|-)$/i.test(trimmed);
}

function isRecordedEmail(value?: string | null) {
  return isRecordedValue(value) && Boolean(value?.includes("@"));
}

function formatDay(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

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
    return site.design.palette.slice(0, 12).map((p: PaletteEntry) => ({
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
  ]).slice(0, 8);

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

function buildViewerPages(site: CanonicalSite): ViewerPage[] {
  const base = assetBase(site);
  const homepage = screenshotPath(site);
  const homepageFile = homepage?.split("/").pop();
  const visit = outboundUrl(site.identity.url);
  const pages: ViewerPage[] = [];

  if (homepage) {
    const size = imageSize(homepage);
    pages.push({
      label: "Homepage",
      src: homepage,
      width: size?.width,
      height: size?.height,
      href: visit ?? undefined,
    });
  }

  const PAGE_ORDER = ["Pricing", "About", "Blog", "Jobs/Careers", "Contact"];
  const ordered = [...site.screenshots.pages].sort(
    (a, b) => (PAGE_ORDER.indexOf(a.label) + 99) % 99 - (PAGE_ORDER.indexOf(b.label) + 99) % 99,
  );

  for (const p of ordered) {
    if (p.file === "homepage.png" || p.file === homepageFile) continue;
    const src = `${base}/${p.file}`;
    const size = imageSize(src);
    if (!size) continue;
    const key = p.label.toLowerCase().split(/[\/\s]/)[0];
    const raw = site.pages[key] ?? site.pages[p.label.toLowerCase()] ?? undefined;
    pages.push({
      label: p.label === "Jobs/Careers" ? "Careers" : p.label,
      src,
      width: size.width,
      height: size.height,
      href: outboundUrl(isRecordedValue(raw) ? raw : undefined) ?? undefined,
    });
  }

  return pages;
}

function CanonicalArchivePage({ site }: { site: CanonicalSite }) {
  const { identity, classification, design, technology, contact, social, seo, pages, extraction } =
    site;
  const name = displayName(site);
  const catName = classification.category ?? "Other";
  const catSlug = categorySlug(catName);
  const visit = outboundUrl(identity.url);
  const shot = screenshotPath(site);
  const domain = identity.domain || hostLabel(identity.url);
  const palette = paletteFor(site);
  const featured = isFeaturedSlug(identity.slug);
  const dates = recordDates(site);
  const viewerPages = buildViewerPages(site);

  const tags = Array.from(
    new Set(
      [
        catName,
        classification.subcategory,
        classification.website_type,
        ...design.style_tags,
      ].filter(Boolean) as string[],
    ),
  );

  const techChips = Array.from(
    new Set(
      [
        ...technology.framework,
        ...technology.builder_cms,
        technology.language ?? "",
        ...technology.web_server,
        ...technology.hosting,
        ...technology.cdn,
        ...technology.frontend,
        ...technology.ecommerce,
        ...technology.storage,
      ].filter(Boolean) as string[],
    ),
  );

  const pageLinks = Object.entries(pages)
    .filter(([, url]) => isRecordedValue(url))
    .map(([label, url]) => ({
      label: label.replace(/_/g, " "),
      href: outboundUrl(url) ?? url!,
    }));

  const idx = CANONICAL.findIndex((s) => s.identity.slug === identity.slug);
  const prev = CANONICAL[(idx - 1 + CANONICAL.length) % CANONICAL.length];
  const next = CANONICAL[(idx + 1) % CANONICAL.length];

  const similar = canonicalCards()
    .filter((s) => s.categoryName === catName && s.slug !== identity.slug)
    .slice(0, 4);

  const submitPreviews = [
    site,
    ...(similar
      .slice(0, 2)
      .map((c) => getCanonical(c.slug))
      .filter(Boolean) as CanonicalSite[]),
  ]
    .slice(0, 3)
    .map((s) => ({
      slug: s.identity.slug,
      name: s.identity.name,
      thumb: thumbnailPath(s) ?? undefined,
    }));

  const typeLabel =
    classification.website_type ||
    classification.subcategory ||
    design.style_tags[0] ||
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
        sub={seo.description || studyAnswer(site)}
      >
        <div className="band-actions">
          {visit && (
            <a href={visit} target="_blank" rel="noreferrer" className="btn btn-blue">
              Visit website <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
          <ShareButton className="btn btn-primary" />
          {featured && <span className="hero-chip">Featured this month</span>}
        </div>
      </SkyBand>

      <div className="wrap site-body">
        <div className="site-media">
          {viewerPages.length > 0 ? (
            <div className="site-viewer">
              <PageViewer name={name} domain={domain} pages={viewerPages} />
              <p className="site-viewer-note">
                Full-page captures. Scroll inside the frame to see the whole page.
              </p>
            </div>
          ) : (
            <BrowserFrame domain={domain} src={shot} alt={`${name} homepage screenshot`} />
          )}
        </div>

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
              {classification.subcategory && (
                <div>
                  <dt>Subcategory</dt>
                  <dd>{classification.subcategory}</dd>
                </div>
              )}
              <div>
                <dt>Type</dt>
                <dd>{typeLabel}</dd>
              </div>
              {classification.audience.length > 0 && (
                <div>
                  <dt>Audience</dt>
                  <dd>{classification.audience.join(", ")}</dd>
                </div>
              )}
              {design.style_tags.length > 0 && (
                <div>
                  <dt>Style</dt>
                  <dd>{design.style_tags.join(", ")}</dd>
                </div>
              )}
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

          {design.fonts.length > 0 && (
            <Reveal className="panel" delay={40}>
              <h2>Typography</h2>
              <ul className="font-list">
                {design.fonts.map((f) => (
                  <li key={`${f.name}-${f.role}`}>
                    <strong>{f.name}</strong>
                    <span>
                      {f.role}
                      {f.weights.length > 0 ? ` · ${f.weights.join("/")}` : ""}
                      {f.sizes.length > 0 ? ` · ${f.sizes.join("/")}px` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {(technology.summary || techChips.length > 0) && (
            <Reveal className="panel" delay={60}>
              <h2>Technology</h2>
              {technology.summary && <p className="panel-lead">{technology.summary}</p>}
              {techChips.length > 0 && (
                <div className="tags tech-tags">
                  {techChips.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </Reveal>
          )}

          <PalettePanel palette={palette} />

          {tags.length > 0 && (
            <Reveal className="panel" delay={100}>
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

          {pageLinks.length > 0 && (
            <Reveal className="panel" delay={120}>
              <h2>Pages found</h2>
              <ul className="page-links">
                {pageLinks.map((p) => (
                  <li key={p.label}>
                    <span>{p.label}</span>
                    <a href={p.href} target="_blank" rel="noreferrer">
                      Open <ArrowUpRight size={14} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {(isRecordedEmail(contact.email) ||
            isRecordedValue(contact.address) ||
            social.linkedin ||
            social.x) && (
            <Reveal className="panel" delay={140}>
              <h2>Contact</h2>
              <dl>
                {isRecordedEmail(contact.email) && (
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      {contact.on_official_domain ? (
                        <span className="panel-hint"> on official domain</span>
                      ) : null}
                    </dd>
                  </div>
                )}
                {isRecordedValue(contact.address) && (
                  <div>
                    <dt>Address</dt>
                    <dd>{contact.address}</dd>
                  </div>
                )}
                {(social.linkedin || social.x) && (
                  <div>
                    <dt>Social</dt>
                    <dd className="social-links">
                      {social.linkedin ? (
                        <a href={social.linkedin} target="_blank" rel="noreferrer">
                          LinkedIn
                        </a>
                      ) : null}
                      {social.x ? (
                        <a href={social.x} target="_blank" rel="noreferrer">
                          X
                        </a>
                      ) : null}
                    </dd>
                  </div>
                )}
              </dl>
            </Reveal>
          )}

          <CopyAllColors palette={palette} />

          <p className="record-meta">
            <span>
              {dates.exact
                ? `Last checked ${formatDay(dates.modified)}`
                : `Last reviewed in the ${formatDay(dates.modified)} archive revision`}
            </span>
            {" · "}
            Record {site.site_id}
            {extraction.completeness != null ? ` · ${extraction.completeness}% complete` : ""}
            {" · "}
            <Link href="/editorial-guidelines">Editorial guidelines</Link>
          </p>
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
