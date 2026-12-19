# allwebsites.design revamp package

Everything Cursor needs to rebuild the site in the new design: the spec, a working prototype, screenshots, design tokens, cloud assets and reference React code.

## What's inside

```
awd-revamp-package/
├── README.md                ← this file (with the prompt to paste into Cursor)
├── SPEC.md                  ← full design spec: tokens, every section, every page, motion, mobile, a11y
├── .cursor/rules/awd-design.mdc  ← always-on rules for Cursor (copy to the repo root .cursor/rules/)
├── prototype/
│   └── allwebsites-prototype.html  ← open in a browser; the whole site, clickable, light + dark
├── screenshots/             ← every page, desktop + mobile, light + dark (full page)
├── tokens/
│   └── design-tokens.css    ← colors, radii, easing, light/dark (Tailwind v4 @theme)
├── assets/clouds/           ← 4 transparent cloud cutouts (copy to public/clouds/)
└── reference-app/           ← prototype source (Vite + React + framer-motion "motion" + Lenis)
    ├── src/App.tsx          ← routing shell, Lenis, page transitions
    ├── src/ui.tsx           ← Header, ThemeToggle, SkyClouds, SkyBand, SiteCard, GoArrow, SubmitBand, Footer
    ├── src/pages/Home.tsx   ← Hero, Tools slideshow, Featured 3×3 + docked rail, Archive
    ├── src/pages/Site.tsx   ← website page
    ├── src/pages/Category.tsx ← category page + categories index
    ├── src/pages/Forms.tsx  ← Submit + Contact
    ├── src/pages/Blog.tsx   ← blog index + post
    ├── src/posts.ts         ← 6 draft blog posts
    ├── src/lib.ts           ← sample data helpers, category descriptions
    ├── src/index.css        ← all styles (plain CSS, class names match the JSX)
    └── scripts/palette.cjs  ← color-palette extractor for screenshots
```

`reference-app/src/data/all.json` holds 102 sample sites with inline thumbnails. It exists only so the prototype runs offline. Production should use the real data from `lib/data.ts` and `public/screenshots/`.

## How to use it with Cursor

1. Unzip this folder into the root of the AWD repo, so you have `AWD/awd-revamp-package/`.
2. Copy `awd-revamp-package/.cursor/rules/awd-design.mdc` to `AWD/.cursor/rules/awd-design.mdc`.
3. Copy `awd-revamp-package/assets/clouds/*.webp` to `AWD/public/clouds/`.
4. Open the prototype (`prototype/allwebsites-prototype.html`) in your browser so you can compare as Cursor works.
5. In Cursor, open Agent mode and paste the prompt below. Let it work one phase at a time and check each phase against the screenshots before moving on.

### Prompt to paste into Cursor

```
Read awd-revamp-package/SPEC.md fully, then look at the screenshots in awd-revamp-package/screenshots/ and the reference code in awd-revamp-package/reference-app/src/. Revamp this Next.js app to match that design exactly. Keep the existing data layer (lib/data.ts, lib/categories.ts, lib/types.ts) and the existing routes (/sites/[slug], /c, /c/[slug]).

Work in phases and stop after each one so I can review:

Phase 1 — Foundation: add awd-revamp-package/tokens/design-tokens.css to app/globals.css, load Plus Jakarta Sans with <link> tags in app/layout.tsx, add the no-flash theme script in <head>, install lenis, and build the shared components: Header (sticky, transparent over the sky, solid after 24px, dropdowns, mobile sheet, theme toggle), SkyClouds, SkyBand, GoArrow, SiteCard, SubmitBand, Footer. Put clouds from public/clouds/.

Phase 2 — Home page: Hero with animated clouds, Tools slideshow, Featured 3×3 paid-spots section (dark in both themes, open-spot card, disclosure line), Archive at 80% with the featured rail at 20% that fills when you scroll (follow the docking rules in SPEC.md section 3.4 exactly — no layoutId morphs, no unmounting grid cards), SubmitBand, Footer. Use real data from getWebsites(); featured = websites with featured: true, max 9.

Phase 3 — Website page (/sites/[slug]) and category pages (/c, /c/[slug]) as in SPEC.md 4.1 and 4.2. Add the palette field using reference-app/scripts/palette.cjs in the screenshot pipeline.

Phase 4 — New pages: /submit, /contact (with ?topic=featured), /blog and /blog/[slug] from Sanity. Extend the Sanity post schema as described in SPEC.md 4.5. Add API routes for the two forms with validation, a honeypot and rate limiting.

Phase 5 — QA: check light and dark on every page, no horizontal scroll at 360/390/768/1024/1440px, prefers-reduced-motion turns off clouds, parallax, Lenis and entrances, Lighthouse accessibility ≥ 95.

Use framer-motion (already installed) where the reference uses "motion/react" — the API is the same. Translate the plain CSS in reference-app/src/index.css to Tailwind classes or CSS modules, but keep the values.
```

## Decisions already made (don't re-litigate)

- **Colors:** orange sky hero, blue (`#185ADB`) as the primary button color, a cream page background in light mode and a warm near-black in dark mode.
- **Featured section:** 3×3 paid spots, dark in both themes, with a disclosure line. "Reserve" goes to `/contact?topic=featured`.
- **Featured cards on scroll:** they stay in the grid (dimmed) and the rail fills in. The earlier "cards fly into the rail" version was dropped because it made scrolling janky.
- **Archive cards:** 3:4 portrait, 4 per row on desktop.
- **Fonts:** load through `<link>`, not `next/font` (it caused fetch retries on the owner's machine).

## Still needs real content or a backend

See SPEC.md section 6. In short:
- the hero numbers
- the tool descriptions and links
- the featured booking terms
- the FAQ answers
- the draft blog posts
- social links
- form and newsletter backends

## Running the reference app (optional)

```
cd awd-revamp-package/reference-app
pnpm install   # or npm install
pnpm dev       # opens the prototype at http://localhost:5173
```
