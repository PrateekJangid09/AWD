import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryBrowser from "@/components/revamp/CategoryBrowser";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitBand from "@/components/revamp/SubmitBand";
import JsonLd from "@/components/JsonLd";
import { CATEGORIES } from "@/lib/data";
import {
  canonicalCardsInCategory,
  liveCategories,
  resolveCategory,
} from "@/lib/canonical";
import { categoryInsights, categoryIntro } from "@/lib/insights";
import {
  absUrl,
  collectionPageGraph,
  fitDescription,
  pageMeta,
  TITLE_MAX,
} from "@/lib/seo";

export function generateStaticParams() {
  const slugs = new Set([
    ...CATEGORIES.map((c) => c.slug),
    ...liveCategories().map((c) => c.slug),
  ]);
  return [...slugs].map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = resolveCategory(category);
  if (!cat) return { title: "Category not found" };
  const insight = categoryInsights(category);
  const intro = categoryIntro(cat.name, cat.blurb, insight);
  const withCount = `${cat.name} Website Design Inspiration`;
  const bare = `${cat.name} Website Designs`;
  return pageMeta({
    title: withCount.length <= TITLE_MAX ? withCount : bare,
    description: fitDescription(intro, [
      ` ${insight.fonts.length ? `Type includes ${insight.fonts[0]}.` : ""}`,
      " Screenshots and provenance on every record.",
    ]),
    path: `/c/${category}`,
    index: cat.count > 0,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = resolveCategory(category);
  if (!cat) notFound();

  const records = canonicalCardsInCategory(cat.slug);
  const insight = categoryInsights(cat.slug);
  const intro = categoryIntro(cat.name, cat.blurb, insight);
  const chips = liveCategories()
    .filter((c) => c.count > 0)
    .map((c) => ({ name: c.name, slug: c.slug, count: c.count }));

  const bandPreviews = records
    .filter((s) => s.thumb)
    .slice(0, 3)
    .map((s) => ({ slug: s.slug, name: s.name, thumb: s.thumb }));

  return (
    <>
      <JsonLd
        data={collectionPageGraph({
          path: `/c/${cat.slug}`,
          name: `${cat.name} website designs`,
          description: intro,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Categories", path: "/c" },
            { name: cat.name },
          ],
          listName: `${cat.name} sites`,
          items: records.map((site) => ({
            name: site.name,
            url: absUrl(`/archive/${site.slug}`),
          })),
        })}
      />

      <SkyBand
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/c" },
          { label: cat.name },
        ]}
        title={<>{cat.name} websites</>}
        sub={intro}
      >
        <span className="hero-chip">
          {cat.count} {cat.count === 1 ? "website" : "websites"} in this category
        </span>
      </SkyBand>

      {records.length > 0 ? (
        <CategoryBrowser
          categoryName={cat.name}
          categorySlug={cat.slug}
          sites={records}
          categories={chips}
        />
      ) : (
        <div className="wrap cat-body">
          <div className="empty">
            <b>No verified references are published in this category yet.</b>
            We only show records we have reviewed.
            <div style={{ marginTop: 20, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/submit" className="btn btn-blue">
                Submit a {cat.name} site
              </Link>
              <Link href="/c" className="btn btn-out">
                Browse other categories
              </Link>
            </div>
          </div>
        </div>
      )}

      <SubmitBand previews={bandPreviews} />
    </>
  );
}
