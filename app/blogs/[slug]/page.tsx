import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import {
  ReadingProgress,
  PostCover,
  PostToc,
} from "@/components/revamp/BlogPostChrome";
import { RelatedPosts } from "@/components/revamp/BlogIndex";
import LogoMark from "@/components/revamp/LogoMark";
import SkyBand from "@/components/revamp/SkyBand";
import SubmitBand from "@/components/revamp/SubmitBand";
import { BODIES } from "@/content/journal";
import { CANONICAL, thumbnailPath } from "@/lib/canonical";
import {
  JOURNAL,
  JOURNAL_AUTHOR,
  formatPostDate,
  getPost,
  postCover,
  postReadMinutes,
  postTag,
  publishedPosts,
} from "@/lib/journal";
import { articleGraph, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return JOURNAL.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blogs/${post.slug}`,
    type: "article",
    index: post.status === "published",
  });
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const Body = BODIES[post.slug];
  if (!Body) notFound();

  const tag = postTag(post);
  const cover = postCover(post);
  const minutes = postReadMinutes(post);
  const related = publishedPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(postTag(b) === tag) - Number(postTag(a) === tag))
    .slice(0, 3);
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
        data={articleGraph({
          path: `/blogs/${post.slug}`,
          headline: post.h1,
          description: post.description,
          published: post.published,
          modified: post.modified,
          about: post.about,
          faqs: post.faqs,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blogs" },
            { name: post.title },
          ],
        })}
      />

      <ReadingProgress />
      <SkyBand
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blogs" },
          { label: tag },
        ]}
        title={post.h1}
        eyebrow={<span className="hero-chip">{tag}</span>}
      >
        <div className="byline">
          <span className="by-av">
            <LogoMark />
          </span>
          <span>
            <b>{JOURNAL_AUTHOR}</b>
            <small>
              {formatPostDate(post.published)} · <Clock size={13} aria-hidden /> {minutes} min
              read
            </small>
          </span>
        </div>
      </SkyBand>

      <div className="wrap post-wrap">
        <PostCover src={cover} alt="" />
        <PostToc headings={post.headings}>
          <article className="prose">
            <p className="lede">{post.answer}</p>
            <Body />

            <section className="post-faqs" aria-labelledby="also-ask">
              <h2 id="also-ask">Questions people also ask</h2>
              <div className="faq">
                {post.faqs.map((faq) => (
                  <details key={faq.question} className="faq-item">
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>
        </PostToc>

        {related.length > 0 && (
          <section className="related">
            <div className="sec-head">
              <h2>Keep reading</h2>
              <Link href="/blogs" className="text-link">
                All articles <ArrowUpRight size={15} aria-hidden />
              </Link>
            </div>
            <RelatedPosts posts={related} />
          </section>
        )}
      </div>

      <SubmitBand previews={bandPreviews} />
    </>
  );
}
