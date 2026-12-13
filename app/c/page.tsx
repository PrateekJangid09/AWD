import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import GoArrow from "@/components/revamp/GoArrow";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitBand from "@/components/revamp/SubmitBand";
import {
  CANONICAL,
  canonicalCardsInCategory,
  liveCategories,
} from "@/lib/canonical";
import { categoryInsights, categoryLine } from "@/lib/insights";
import { absUrl, collectionPageGraph, pageMeta } from "@/lib/seo";
import type { CardSite } from "@/lib/catalog";

const title = "Website Design Examples by Industry";
const description =
  "Browse website design examples by industry: SaaS, portfolio, agency, e-commerce and more. Each category shows how a sector handles colour, type and layout.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/c",
});

export default function CategoriesPage() {
  const categories = liveCategories().filter((category) => category.count > 0);
  const bandPreviews = categories
    .flatMap((c) => canonicalCardsInCategory(c.slug))
    .filter((s) => s.thumb)
    .slice(0, 3)
    .map((s) => ({ slug: s.slug, name: s.name, thumb: s.thumb }));

  return (
    <>
      <JsonLd
        data={collectionPageGraph({
          path: "/c",
          name: title,
          description,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Categories" },
          ],
          listName: "Website design categories",
          items: categories.map((category) => ({
            name: category.name,
            url: absUrl(`/c/${category.slug}`),
          })),
        })}
      />

      <SkyBand
        crumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
        title="Browse by category"
        sub="Every website in the archive sits in one category. Pick one to see them all."
      >
        <span className="hero-chip">
          {CANONICAL.length.toLocaleString()} websites · {categories.length} categories
        </span>
      </SkyBand>

      <div className="wrap cats">
        {categories.map((c, i) => {
          const withThumbs = canonicalCardsInCategory(c.slug).filter((s) => s.thumb);
          const thumbs: (CardSite | null)[] = [
            withThumbs[0] ?? null,
            withThumbs[1] ?? null,
            withThumbs[2] ?? null,
          ];
          const line = c.blurb || categoryLine(c.name, categoryInsights(c.slug));

          return (
            <Reveal key={c.slug} delay={(i % 3) * 60}>
              <Link href={`/c/${c.slug}`} className="cat-card">
                <div className="cat-thumbs">
                  {thumbs.map((s, ti) =>
                    s?.thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={`${c.slug}-${ti}`} src={s.thumb} alt="" loading="lazy" />
                    ) : (
                      <span key={`${c.slug}-ph-${ti}`} className="cat-ph" aria-hidden />
                    ),
                  )}
                </div>
                <div className="cat-meta">
                  <div>
                    <b>{c.name}</b>
                    <span>
                      {c.count} {c.count === 1 ? "website" : "websites"}
                    </span>
                  </div>
                  <GoArrow />
                </div>
                <p>{line}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <SubmitBand previews={bandPreviews} />
    </>
  );
}
