"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, Search, X } from "lucide-react";
import SiteCard from "@/components/SiteCard";
import type { CardSite } from "@/lib/catalog";

type Sort = "curated" | "az" | "za";

export type CategoryChip = { name: string; slug: string; count: number };

function sortSites(list: CardSite[], sort: Sort) {
  if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name));
  return list;
}

function matches(s: CardSite, q: string) {
  if (!q) return true;
  const hay = `${s.name} ${s.categoryName} ${s.summary} ${s.domain} ${s.style}`.toLowerCase();
  return hay.includes(q.trim().toLowerCase());
}

function SiteGrid({ list, query, step = 24 }: { list: CardSite[]; query?: string; step?: number }) {
  const [limit, setLimit] = useState(step);
  const reduce = useReducedMotion();
  useEffect(() => setLimit(step), [list, step]);
  const shown = list.slice(0, limit);

  return (
    <>
      {shown.length === 0 ? (
        <div className="empty">
          <b>No sites match{query ? ` “${query}”` : ""}.</b>
          Try another filter, or clear the search.
        </div>
      ) : (
        <m.div className="grid" layout={!reduce}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((s, i) => (
              <SiteCard key={s.slug} site={s} index={i} priority={i < 4} tag={false} />
            ))}
          </AnimatePresence>
        </m.div>
      )}
      <div className="more">
        {limit < list.length && (
          <button className="btn btn-out" type="button" onClick={() => setLimit(limit + step)}>
            Load more websites
          </button>
        )}
      </div>
    </>
  );
}

/** Filter bar, category chips, and SiteCard grid for `/c/[category]`. */
export default function CategoryBrowser({
  categoryName,
  categorySlug,
  sites,
  categories,
}: {
  categoryName: string;
  categorySlug: string;
  sites: CardSite[];
  categories: CategoryChip[];
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("curated");

  const list = useMemo(
    () => sortSites(sites.filter((s) => matches(s, query)), sort),
    [sites, query, sort],
  );

  return (
    <div className="wrap cat-body">
      <div className="a-bar">
        <div className="a-top">
          <h2>
            {categoryName}
            <span>{list.length} shown</span>
          </h2>
          <div className="a-tools">
            <label className="a-search">
              <Search size={15} aria-hidden />
              <span className="sr-only">Filter {categoryName} websites</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${categoryName} websites`}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="clear-x"
                  type="button"
                >
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="sort">
              <label htmlFor="cat-sort" className="sr-only">
                Sort
              </label>
              <select
                id="cat-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
              >
                <option value="curated">Sort: Curated</option>
                <option value="az">Sort: A–Z</option>
                <option value="za">Sort: Z–A</option>
              </select>
              <ChevronDown size={14} aria-hidden />
            </div>
          </div>
        </div>
        <div className="chips" role="navigation" aria-label="Other categories" data-lenis-prevent>
          {categories.map((c) => {
            const active = c.slug === categorySlug;
            return (
              <Link
                key={c.slug}
                href={`/c/${c.slug}`}
                className="chip"
                aria-current={active ? "page" : undefined}
              >
                {c.name}
                <small>{c.count}</small>
              </Link>
            );
          })}
        </div>
      </div>
      <SiteGrid list={list} query={query} />
    </div>
  );
}
