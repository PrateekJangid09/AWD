"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import LogoMark from "./LogoMark";
import ThemeToggle from "@/components/ThemeToggle";
import { TOOLS } from "@/lib/catalog";
import type { Category } from "@/lib/catalog";

const EASE = [0.22, 1, 0.36, 1] as const;

type NavCategory = Pick<Category, "slug" | "name" | "count">;

function buildMenus(categories: NavCategory[]) {
  const topCats = [...categories].sort((a, b) => b.count - a.count).slice(0, 10);
  return {
    Archive: [
      { label: "All websites", href: "/archive" },
      { label: "Featured this month", href: "/#featured" },
      { label: "Browse categories", note: String(categories.length), href: "/c" },
    ],
    Categories: [
      ...topCats.map((c) => ({ label: c.name, href: `/c/${c.slug}`, note: String(c.count) })),
      { label: "All categories", href: "/c" },
    ],
    Tools: [
      ...TOOLS.slice(0, 4).map((t) => ({ label: t.name, href: `/tools/${t.slug}` })),
      { label: "All tools", note: String(TOOLS.length), href: "/tools" },
    ],
    Resources: [
      { label: "Blog", href: "/blogs" },
      { label: "Submit your website", href: "/submit" },
      { label: "Contact us", href: "/contact" },
    ],
  } as const;
}

export default function Header({ categories }: { categories: NavCategory[] }) {
  const pathname = usePathname() ?? "/";
  // Solid by default so pages without a sky hero stay readable; transparent only over `.hero`.
  const [solid, setSolid] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menus = buildMenus(categories);

  useEffect(() => {
    const onScroll = () => {
      const hasSky = Boolean(document.querySelector("main .hero, main .band"));
      setSolid(!hasSky || window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpen(null);
    setSheet(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !navRef.current?.contains(e.target as Node)) {
        setOpen(null);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheet(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheet]);

  return (
    <header className={`hdr ${solid || sheet ? "solid" : ""}`}>
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label="allwebsites.design home">
          <LogoMark />
          allwebsites.design
        </Link>
        <nav className="nav" ref={navRef} aria-label="Main">
          {Object.entries(menus).map(([name, items]) => (
            <div key={name} style={{ position: "relative" }}>
              <button
                type="button"
                className="nav-btn"
                aria-expanded={open === name}
                aria-haspopup="true"
                onClick={() => setOpen(open === name ? null : name)}
              >
                {name} <ChevronDown size={16} strokeWidth={2.2} />
              </button>
              <AnimatePresence>
                {open === name && (
                  <m.div
                    className={`menu ${name === "Categories" ? "menu-grid" : ""}`}
                    role="menu"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                  >
                    {items.map((it) => (
                      <Link
                        key={it.label}
                        href={it.href}
                        role="menuitem"
                        onClick={() => setOpen(null)}
                      >
                        {it.label}
                        {"note" in it && it.note ? <span>{it.note}</span> : null}
                      </Link>
                    ))}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
        <ThemeToggle />
        <div className="hdr-cta">
          <Link href="/submit" className="btn btn-ghost">
            Submit a site
          </Link>
          <Link href="/archive" className="btn btn-blue">
            Explore
          </Link>
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-label={sheet ? "Close menu" : "Open menu"}
          aria-expanded={sheet}
          onClick={() => setSheet(!sheet)}
        >
          {sheet ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {sheet && (
          <m.div
            className="sheet"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {(
              [
                ["All websites", "/archive"],
                ["Categories", "/c"],
                ["Tools", "/tools"],
                ["Blog", "/blogs"],
                ["Contact us", "/contact"],
              ] as const
            ).map(([n, href]) => (
              <Link key={n} href={href} onClick={() => setSheet(false)}>
                {n}
                <ChevronRight size={18} />
              </Link>
            ))}
            <Link
              href="/submit"
              className="btn btn-blue sheet-cta"
              onClick={() => setSheet(false)}
            >
              Submit your website
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
