"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Script from "next/script";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUp, Check, Send } from "lucide-react";
import LogoMark from "./revamp/LogoMark";
import { FEATURED } from "./revamp/featured-badges";
import { scrollToTop } from "./revamp/lenis-scroll";
import { CATEGORIES } from "@/lib/catalog";

const EASE = [0.22, 1, 0.36, 1] as const;

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Archive",
    links: [
      { href: "/archive", label: "All websites" },
      { href: "/#featured", label: "Featured" },
      { href: "/c", label: "Categories" },
    ],
  },
  {
    title: "Categories",
    links: CATEGORIES.slice(0, 5).map((c) => ({ href: `/c/${c.slug}`, label: c.name })),
  },
  {
    title: "Resources",
    links: [
      { href: "/blogs", label: "Blog" },
      { href: "/tools", label: "Free tools" },
      { href: "/submit", label: "Submit a site" },
      { href: "/resources", label: "Resources" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact us" },
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [badgeInView, setBadgeInView] = useState(false);
  const badgesRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const word = "allwebsites.design";
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    const el = badgesRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setBadgeInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function onNews(e: FormEvent) {
    e.preventDefault();
    if (ok) setDone(true);
  }

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link href="/" className="logo">
              <LogoMark />
              allwebsites.design
            </Link>
            <p>
              Real websites sorted by category, with color palettes and free tools for the people who
              make them.
            </p>
            <form className="news" onSubmit={onNews}>
              <label htmlFor="news-email">Get the monthly featured picks by email</label>
              {done ? (
                <div className="news-done">
                  <Check size={18} /> Subscribed. See you next month.
                </div>
              ) : (
                <div className="news-row">
                  <input
                    id="news-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    autoComplete="email"
                  />
                  <button className="btn btn-blue" type="submit" disabled={!ok} aria-label="Subscribe">
                    <Send size={16} /> Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>
          <div className="foot-cols">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4>{col.title}</h4>
                {col.links.map((l) => (
                  <Link key={l.label} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="foot-word" aria-hidden>
          {word.split("").map((ch, i) => (
            <m.span
              key={i}
              initial={reduce ? false : { y: "70%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.03, ease: EASE }}
            >
              {ch}
            </m.span>
          ))}
        </div>

        <div className="foot-bot">
          <span>
            © {new Date().getFullYear()} allwebsites.design · Screenshots belong to their sites&apos;
            owners.
          </span>
          <button type="button" className="totop" onClick={() => scrollToTop()}>
            Back to top <ArrowUp size={15} />
          </button>
        </div>

        <div
          ref={badgesRef}
          className={`foot-badges foot-badges--slideshow${!badgeInView || reduce ? " is-paused" : ""}`}
        >
          <p>Listed on</p>
          <div className="foot-badge-slideshow" aria-label="Featured directory badges">
            <ul className="foot-badge-track">
              {[0, 1].map((copy) =>
                FEATURED.map((badge) => (
                  <li key={`${copy}-${badge.href}`} aria-hidden={copy === 1 || undefined}>
                    <a
                      href={badge.href}
                      target="_blank"
                      rel={badge.rel}
                      title={badge.title}
                      tabIndex={copy === 1 ? -1 : undefined}
                      {...badge.dataAttributes}
                    >
                      {/* External launch badges: served by each directory, not our optimizer. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {copy === 0 || badgeInView ? (
                        <img
                          src={badge.src}
                          alt={copy === 0 ? badge.alt : ""}
                          width={badge.width}
                          height={badge.height}
                          loading={copy === 0 ? "lazy" : "eager"}
                          decoding="async"
                        />
                      ) : (
                        <span
                          style={{
                            display: "block",
                            width: badge.width,
                            height: 28,
                            maxWidth: 220,
                          }}
                          aria-hidden
                        />
                      )}
                    </a>
                  </li>
                )),
              )}
            </ul>
          </div>
          {badgeInView && (
            <Script src="https://nexoralaunch.com/badge/allwebsitesdesign.js" strategy="lazyOnload" />
          )}
        </div>
      </div>
    </footer>
  );
}
