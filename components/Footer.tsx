"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Script from "next/script";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUp, Check, Send } from "lucide-react";
import LogoMark from "./revamp/LogoMark";
import { FEATURED } from "./revamp/featured-badges";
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
  const reduce = useReducedMotion();
  const word = "allwebsites.design";
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  function onNews(e: FormEvent) {
    e.preventDefault();
    if (ok) setDone(true);
  }

  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
          <button type="button" className="totop" onClick={toTop}>
            Back to top <ArrowUp size={15} />
          </button>
        </div>

        <div className="foot-badges">
          <p>Listed on</p>
          <ul className="foot-badge-row">
            <li>
              <IndieDealsBadge />
            </li>
            {FEATURED.map((badge) => (
              <li key={badge.href}>
                <a
                  href={badge.href}
                  target="_blank"
                  rel={badge.rel}
                  title={badge.title}
                  {...badge.dataAttributes}
                >
                  {/* External launch badges: served by each directory, not our optimizer. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={badge.src}
                    alt={badge.alt}
                    width={badge.width}
                    height={badge.height}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </li>
            ))}
          </ul>
          <Script src="https://nexoralaunch.com/badge/allwebsitesdesign.js" strategy="lazyOnload" />
        </div>
      </div>
    </footer>
  );
}

function IndieDealsBadge() {
  const label = "AllWebsites.Design on Indie.Deals";
  return (
    <a
      href="https://indie.deals/p/3eyy2nackx"
      target="_blank"
      rel="noopener"
      aria-label={label}
      className="indie-deals-badge inline-flex items-center"
    >
      <svg
        width={180}
        height={60}
        viewBox="0 0 180 60"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={label}
        className="h-6 w-auto"
      >
        <title>{label}</title>
        <defs>
          <linearGradient id="badgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e6f0fc" />
          </linearGradient>
        </defs>
        <rect width="180" height="60" rx="10" fill="url(#badgeGradient)" />
        <rect
          x="0.75"
          y="0.75"
          width="178.5"
          height="58.5"
          rx="9.25"
          fill="none"
          stroke="#0070f3"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />
        <image
          href="https://indie.deals/logo_badge.png"
          x="14.4"
          y="12"
          width="36"
          height="36"
          preserveAspectRatio="xMidYMid meet"
        />
        <text
          x="120.6"
          y="22.8"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="10.8"
          fontWeight="normal"
          fill="#4b5563"
          letterSpacing="0.01em"
          textLength="106"
          lengthAdjust="spacingAndGlyphs"
        >
          AllWebsites.Design on
        </text>
        <text
          x="120.6"
          y="39"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="13.2"
          fontWeight="bold"
          fill="#0070f3"
          letterSpacing="0.01em"
        >
          Indie.Deals
        </text>
      </svg>
    </a>
  );
}
