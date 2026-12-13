"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Link2 } from "lucide-react";
import SkyClouds from "./SkyClouds";

const EASE = [0.22, 1, 0.36, 1] as const;

type Preview = { slug: string; name: string; thumb?: string };

export default function SubmitBand({ previews = [] }: { previews?: Preview[] }) {
  const ref = useRef<HTMLElement>(null);
  const [url, setUrl] = useState("");
  const reduce = useReducedMotion();
  const router = useRouter();
  const stack = previews.slice(0, 3);

  function go(e: FormEvent) {
    e.preventDefault();
    const q = url.trim() ? `?url=${encodeURIComponent(url.trim())}` : "";
    router.push(`/submit${q}`);
  }

  return (
    <div className="wrap">
      <section ref={ref} className="hero submit-band" aria-labelledby="sb-h">
        <div className="hero-grain" />
        <SkyClouds target={ref} compact />
        <div className="sb-grid">
          <div className="sb-copy">
            <span className="sb-eyebrow">For makers</span>
            <h2 id="sb-h">Built a website worth a look? Submit it.</h2>
            <p>
              Send us the link. We look at every submission by hand, and the ones that make it get a
              page in the archive with screenshots and a color palette.
            </p>
            <form className="search sb-form" onSubmit={go}>
              <Link2 size={18} aria-hidden />
              <label htmlFor="sb-url" className="sr-only">
                Website URL
              </label>
              <input
                id="sb-url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yourwebsite.com"
                inputMode="url"
                autoComplete="url"
              />
              <button className="btn btn-blue" type="submit">
                Submit website
              </button>
            </form>
            <ol className="sb-steps">
              <li>
                <b>1</b>Send the link
              </li>
              <li>
                <b>2</b>We review it by hand
              </li>
              <li>
                <b>3</b>It goes live in the archive
              </li>
            </ol>
          </div>
          {stack.length > 0 && (
            <div className="sb-stack" aria-hidden>
              {stack.map((s, i) => (
                <m.div
                  key={s.slug}
                  className={`sb-card c${i}`}
                  initial={reduce ? false : { opacity: 0, y: 60, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: [-8, 4, -2][i] }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
                >
                  {s.thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.thumb} alt="" />
                  ) : (
                    <div className="grid h-full place-items-center bg-[var(--ph)] text-sm font-semibold text-[var(--muted)]">
                      {s.name}
                    </div>
                  )}
                </m.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
