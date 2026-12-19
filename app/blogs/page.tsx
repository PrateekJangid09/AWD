import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import BlogIndex from "@/components/revamp/BlogIndex";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitBand from "@/components/revamp/SubmitBand";
import { CANONICAL, thumbnailPath } from "@/lib/canonical";
import { journalModified, publishedPosts } from "@/lib/journal";
import { blogGraph, pageMeta } from "@/lib/seo";

const title = "The blog";
const description =
  "Short notes on website design, written from what we see in the archive.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/blogs",
});

export default function BlogsPage() {
  const posts = publishedPosts();
  const modified = journalModified();
  const bandPreviews = CANONICAL.filter((s) => thumbnailPath(s))
    .slice(0, 3)
    .map((s) => ({
      slug: s.identity.slug,
      name: s.identity.name,
      thumb: thumbnailPath(s) ?? undefined,
    }));

  return (
    <>
      <JsonLd
        data={blogGraph({
          modified,
          posts: posts.map((post) => ({
            path: `/blogs/${post.slug}`,
            headline: post.h1,
            description: post.description,
            published: post.published,
            modified: post.modified,
          })),
        })}
      />
      <SkyBand
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        title="The blog"
        sub="Short notes on website design, written from what we see in the archive."
      />
      <BlogIndex posts={posts} />
      <SubmitBand previews={bandPreviews} />
    </>
  );
}
