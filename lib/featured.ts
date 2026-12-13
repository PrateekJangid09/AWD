import type { CardSite } from "@/lib/catalog";

/** Curated paid spots for the homepage featured grid (max 9). */
export const FEATURED_SLUGS = [
  "cursor",
  "harrymoses",
  "midday",
  "basement",
  "merge-berlin",
  "killianherzer",
  "supabase",
  "glaze",
  "linear",
] as const;

export const FEATURED_SPOTS = 9;

/** Resolve curated featured sites from the live card index, preserving pick order. */
export function resolveFeatured(cards: CardSite[]): CardSite[] {
  const bySlug = new Map(cards.map((c) => [c.slug, c]));
  return FEATURED_SLUGS.flatMap((slug) => {
    const card = bySlug.get(slug);
    return card?.thumb ? [card] : [];
  }).slice(0, FEATURED_SPOTS);
}

export function featuredSlugSet(featured: CardSite[]): Set<string> {
  return new Set(featured.map((s) => s.slug));
}

/** True when the slug is one of the curated homepage featured spots. */
export function isFeaturedSlug(slug: string) {
  return (FEATURED_SLUGS as readonly string[]).includes(slug);
}
