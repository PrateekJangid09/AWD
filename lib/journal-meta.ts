/** Client-safe journal types and view helpers. No Node/fs imports. */

export type Faq = { question: string; answer: string };

export type JournalHeading = { id: string; label: string };

export type JournalPost = {
  slug: string;
  kicker: string;
  title: string;
  h1: string;
  description: string;
  answer: string;
  about: string[];
  published: string;
  modified: string;
  status: "published" | "draft";
  readingMinutes: number;
  keyStat: { value: string; label: string };
  faqs: Faq[];
  fanout: string[];
  headings: JournalHeading[];
  cover?: string;
};

export const JOURNAL_AUTHOR = "allwebsites.design editors";

const COVER_FALLBACK = "/og.jpg";

const DEFAULT_COVERS: Record<string, string> = {
  "framer-vs-webflow-vs-nextjs-vs-astro": "/sites/framer/desktop.webp",
  "website-heading-sizes-by-industry": "/sites/studiorotate/desktop.webp",
  "how-many-accent-colours-websites-use": "/sites/linear/desktop.webp",
};

/** Card/excerpt copy: answer first paragraph, else description. */
export function postExcerpt(post: JournalPost) {
  const first = post.answer.split(/\n+/)[0]?.trim() || post.description;
  return first.length > 220 ? `${first.slice(0, 217).trimEnd()}…` : first;
}

/** Prefer readingMinutes; otherwise words/220 with a floor of 2. */
export function postReadMinutes(post: JournalPost) {
  if (post.readingMinutes && post.readingMinutes > 0) return post.readingMinutes;
  const words = `${post.answer} ${post.description} ${post.h1}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 220));
}

/** Topic chip: kicker, else first about tag. */
export function postTag(post: JournalPost) {
  return post.kicker || post.about[0] || "Journal";
}

/** Cover image path with a sensible archive/og fallback. */
export function postCover(post: JournalPost) {
  return post.cover || DEFAULT_COVERS[post.slug] || COVER_FALLBACK;
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
