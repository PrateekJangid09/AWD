"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Reveal from "@/components/Reveal";
import GoArrow from "@/components/revamp/GoArrow";
import {
  formatPostDate,
  postCover,
  postExcerpt,
  postReadMinutes,
  postTag,
  type JournalPost,
} from "@/lib/journal-meta";

const EASE = [0.22, 1, 0.36, 1] as const;

function PostCard({
  post,
  i = 0,
  big = false,
}: {
  post: JournalPost;
  i?: number;
  big?: boolean;
}) {
  const reduce = useReducedMotion();
  const tag = postTag(post);
  const cover = postCover(post);

  return (
    <m.div
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
    >
      <Link href={`/blogs/${post.slug}`} className={`pcard ${big ? "big" : ""}`}>
        <div className="pcard-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt="" loading="lazy" />
          <span className="pcard-tag">{tag}</span>
        </div>
        <div className="pcard-body">
          <div className="pmeta">
            {formatPostDate(post.published)} <i /> {postReadMinutes(post)} min read
          </div>
          <h3>{post.h1}</h3>
          <p>{postExcerpt(post)}</p>
          <span className="pcard-more">
            Read article <GoArrow size={14} />
          </span>
        </div>
      </Link>
    </m.div>
  );
}

export default function BlogIndex({ posts }: { posts: JournalPost[] }) {
  const tags = useMemo(
    () => ["All", ...Array.from(new Set(posts.map(postTag)))],
    [posts],
  );
  const [tag, setTag] = useState("All");
  const [lead, ...rest] = posts;
  const list = useMemo(
    () => (tag === "All" ? rest : posts.filter((p) => postTag(p) === tag)),
    [tag, posts, rest],
  );

  return (
    <div className="wrap blog-body">
      {tag === "All" && lead && (
        <Reveal>
          <PostCard post={lead} big />
        </Reveal>
      )}
      <div className="chips blog-chips" role="toolbar" aria-label="Topics">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className="chip"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <m.div className="pgrid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <PostCard key={p.slug} post={p} i={i} />
          ))}
        </AnimatePresence>
      </m.div>
    </div>
  );
}

export function RelatedPosts({ posts }: { posts: JournalPost[] }) {
  return (
    <div className="pgrid">
      {posts.map((p, i) => (
        <PostCard key={p.slug} post={p} i={i} />
      ))}
    </div>
  );
}
