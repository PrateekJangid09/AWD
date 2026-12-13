import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BUCKETS, CAT_INFO, SITES, bucketFromSlug, bucketSlug } from "../lib";
import { Link, Reveal, SkyBand, SubmitBand } from "../ui";
import { FilterInput, SiteGrid, SortSelect, matches, sortSites, type Sort } from "./Home";

export function CategoryPage({ slug }: { slug: string }) {
  const bucket = bucketFromSlug(slug);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("curated");
  const all = useMemo(() => SITES.filter((s) => s.bucket === bucket), [bucket]);
  const list = useMemo(() => sortSites(all.filter((s) => matches(s, query)), sort), [all, query, sort]);

  if (!bucket) {
    return (
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: "Not found" }]} title="That category doesn’t exist">
        <Link to="/categories" className="btn btn-blue">See all categories</Link>
      </SkyBand>
    );
  }
  return (
    <>
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: bucket }]}
        title={<>{bucket} websites</>} sub={CAT_INFO[bucket]}>
        <span className="hero-chip">{all.length} websites in this preview</span>
      </SkyBand>
      <div className="wrap cat-body">
        <div className="a-bar">
          <div className="a-top">
            <h2>{bucket}<span>{list.length} shown</span></h2>
            <div className="a-tools">
              <FilterInput query={query} setQuery={setQuery} placeholder={`Filter ${bucket} websites`} />
              <SortSelect sort={sort} setSort={setSort} />
            </div>
          </div>
          <div className="chips" role="navigation" aria-label="Other categories">
            {BUCKETS.map((b) => (
              <Link key={b} to={`/category/${bucketSlug(b)}`} className="chip" aria-current={b === bucket ? "page" : undefined}
                {...(b === bucket ? { "aria-pressed": "true" } : {})}>{b}</Link>
            ))}
          </div>
        </div>
        <SiteGrid list={list} query={query} />
      </div>
      <SubmitBand />
    </>
  );
}

export function CategoriesPage() {
  return (
    <>
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Categories" }]} title="Browse by category"
        sub="Every website in the archive sits in one category. Pick one to see them all." />
      <div className="wrap cats">
        {BUCKETS.map((b, i) => {
          const list = SITES.filter((s) => s.bucket === b);
          return (
            <Reveal key={b} delay={(i % 3) * 0.06}>
              <Link to={`/category/${bucketSlug(b)}`} className="cat-card">
                <div className="cat-thumbs">
                  {list.slice(0, 3).map((s) => <img key={s.slug} src={s.img} alt="" loading="lazy" />)}
                </div>
                <div className="cat-meta">
                  <div><b>{b}</b><span>{list.length} websites</span></div>
                  <span className="go" aria-hidden><ArrowUpRight size={16} strokeWidth={2.2} /><ArrowUpRight size={16} strokeWidth={2.2} /></span>
                </div>
                <p>{CAT_INFO[b]}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <SubmitBand />
    </>
  );
}
