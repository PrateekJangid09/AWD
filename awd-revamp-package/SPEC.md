# allwebsites.design revamp — design spec

This is the source of truth for the revamp. The working prototype in `prototype/allwebsites-prototype.html` shows every page and interaction; open it in a browser next to this file. Screenshots of every page in light and dark, desktop and phone, are in `screenshots/`.

The prototype is a Vite + React single-page app with hash routing. The production site is the existing Next.js 16 App Router repo. Port the design, don't port the routing or the data loading.

---

## 1. Brand and tokens

All colors come from `tokens/design-tokens.css`. Never hard-code a hex value in a component; use the semantic tokens so light and dark both work.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-primary` | `#EC5800` | same | Brand orange: active chips, "Reserve" buttons, hover states, arrows on hover |
| `--color-secondary` | `#FF8D61` | same | Gradient partner for orange text, footer link hover |
| `--color-accent` | `#185ADB` | same | "Iconic blue": primary buttons (Search, Explore, Submit, Visit), logo mark, tools section |
| `--color-ink` | `#030101` | same | Footer, default arrow circles |
| `--bg` | `#FFF7F4` | `#0F0C0B` | Page background |
| `--text` | `#111318` | `#F4EEEA` | Body text |
| `--card` | `#FFFFFF` | `#1A1513` | Cards, panels, inputs, menus |
| `--muted` | `#5D5F66` | `#A79D98` | Secondary text (both pass 4.5:1 on `--bg`) |
| `--line` / `--line-strong` | 10% / 18% ink | 9% / 18% white | Borders |
| `--tint` / `--tint-text` | `#FFE9DF` / `#A83A00` | 14% orange / `#FFB48A` | Soft orange fills and their text |
| `--link` | `#185ADB` | `#8FB1FF` | Text links (blue is lightened in dark mode for contrast) |
| `--fx-bg` / `--fx-card` | `#120D0B` / `#1C1512` | `#17110E` / `#211915` | Featured section, dark in both themes |
| `--sky` | orange sky | dusk sky | Every page hero, submit band |
| `--tools-bg` | blue | deeper blue | Tools section |

Text on orange and on the sky is white. Text on `--color-primary` buttons is `#111318` (the brand's `primary-on`). Text on blue is white.

**Typography:** Plus Jakarta Sans 400–800 from Google Fonts. Load it with `<link>` tags in `app/layout.tsx`, not `next/font/google` (that caused fetch retries on the owner's machine earlier). Weights: headings 800, card titles 700, body 400–500.

| Role | Size | Tracking |
|---|---|---|
| Home H1 | `clamp(36px, 4.5vw, 64px)`, max-width 13.6em, two lines on desktop | -0.03em |
| Page hero H1 | `clamp(34px, 4.6vw, 60px)` | -0.035em |
| Section H2 | `clamp(32px, 4.6vw, 54px)`; featured `clamp(34px, 4.8vw, 60px)` | -0.035 to -0.04em |
| Card title | 15–17px | -0.01em |
| Body | 16px, 18px in blog posts (line-height 1.7) | 0 |

**Layout:** content max width 1320px with 24px side padding (16px under 640px). Header 72px. Breakpoints used: 380, 480, 560, 640, 720, 760, 960, 1023/1024, 1180.

**Radii:** chips 999px, inputs 12px, thumbnails 14–16px, cards 20–22px, panels 24px, big sections 40px (28px on phones).

**Icons:** lucide-react only. No emoji.

**Motion easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) for entrances, `cubic-bezier(0.22, 1, 0.36, 1)` for UI. Everything respects `prefers-reduced-motion`: no cloud loops, no parallax, no smooth scroll, no entrance animation.

---

## 2. Global pieces

### Header (sticky)
- `position: sticky; top: 0; height: 72px; margin-bottom: -72px` so the hero sits under it.
- Transparent with white text over the sky. After `scrollY > 24` it turns solid: `--hdr-solid` background, 14px backdrop blur, `--text` color, 1px bottom line.
- Left: logo mark (36px blue rounded square with the "AW" monogram, see `LogoMark` in `reference-app/src/ui.tsx`) + "allwebsites.design" 19px/800.
- Center nav: Archive, Categories, Tools, Resources. Each opens a dropdown (white card, 16px radius, closes on outside click and Escape). Categories is a two-column grid with an "All categories" link.
- Right: theme toggle (44px, sun/moon icon swap with a small rotate), "Submit a site" (outline), "Explore" (blue).
- Under 960px: nav and "Submit a site" hide, a menu button opens a sheet with Archive, Categories, Tools, Blog, Contact and a blue "Submit your website" button. Under 480px "Explore" hides too.

### Theme
- `<html data-theme>` holds the user's choice, saved in `localStorage["awd-theme"]`. With no choice, follow `prefers-color-scheme`.
- Set the attribute before first paint with a tiny inline script in `<head>` to avoid a flash (the prototype does it in `main.tsx`).
- Toggle wraps the change in `document.startViewTransition` when supported.

### Page hero ("sky band")
Every inner page starts with a shorter sky: breadcrumbs (white, underlined links), H1, subline, optional buttons. Padding `72 + 44px` top, 64px bottom. Clouds animate in it too (compact set). Content below overlaps the band by -32px (white panels sitting on the sky edge).

### Clouds
Four transparent WebP cutouts in `assets/clouds/` (cut from the owner's hero image). Put them in `public/clouds/`.

| File | Position (home) | Loop |
|---|---|---|
| `cloud-right.webp` | right: -1px, top 11%, width `clamp(240px, 31vw, 430px)`. Its right edge is cut, so keep it flush right. | sway ±18px, 21s |
| `cloud-left.webp` | left -3vw, top 42%, width `clamp(210px, 27vw, 380px)` | drift +26px, 16s |
| `cloud-small.webp` | right 6%, bottom 6% | drift -22px, 13s |
| `cloud-wisp.webp` | right 1%, top 63% | bob 7px, 7s |
| crossing clouds | `cloud-small` at 55% and `cloud-wisp` at 40% opacity | travel -30vw → 115vw over 70s / 95s, linear, infinite |

On load each cloud slides in from its edge (1.8s, expo-out, staggered 0.05–0.4s). On scroll (framer-motion `useScroll` on the section, smoothed with `useSpring({ stiffness: 140, damping: 30 })`) the clouds part: left goes left/up, right goes right/up. They also follow the mouse a few pixels (spring 40/18). The hero text drifts down 110px and fades to 15% while scrolling out. Reference: `SkyClouds` in `reference-app/src/ui.tsx`, CSS classes `.c-left`, `.c-right`, `.loop-*` in `reference-app/src/index.css`.

### Smooth scrolling
Lenis 1.3.x, `lerp: 0.085`, disabled when reduced motion is on. Anchor jumps use `lenis.scrollTo(el, { offset: -88 })`. Add the Lenis CSS from `index.css` (`html.lenis` rules).

### Cards and the arrow
- Archive card (`SiteCard`): 3:4 portrait screenshot (top of the page), 16px radius, 1px line, bucket tag bottom-left on the image (white pill, dark text in both themes), name (ellipsis) + one-line description, 32px arrow circle on the right.
- Arrow circle (`GoArrow`): ink circle with white `ArrowUpRight`. On card hover the circle turns orange, the arrow slides out to the top-right and a second arrow slides in from the bottom-left (0.45s). Never rotate the arrow.
- Image hover: scale 1.03 over 0.5s.

### Submit band (home and most inner pages, before the footer)
Rounded 32px sky panel with clouds. Left: "For makers" eyebrow, H2 "Built a website worth a look? Submit it.", one paragraph, URL input + blue "Submit website" button (goes to `/submit?url=…` with the URL prefilled), three numbered steps. Right: three tilted site cards that rise in on scroll. On phones the cards hide and the form stacks.

### Footer
- Ink background (`--footer-bg`).
- Left: logo with an orange mark, a one-line description, and a newsletter form ("Get the monthly featured picks by email"). It shows a confirmation when sent.
- Right: four link columns (Archive, Categories, Resources, Company). On phones they become two columns.
- Bottom: a huge "allwebsites.design" wordmark with an orange→peach gradient, `clamp(36px, 10vw, 144px)`. Its letters rise in on view.
- Last row: copyright with "Screenshots belong to their sites' owners", and a "Back to top" button.

---

## 3. Home page (`app/page.tsx`)

Order: Hero → Tools → Featured → Archive with rail → Submit band → Footer.

### 3.1 Hero
Matches `screenshots/10-hero-*.jpg`.
- **Chip:** "304 websites · 25 categories" in a white-outline pill. Replace both numbers with real counts from `getWebsites()`.
- **H1:** "Discover the best website designs on the internet". Words fade up with a blur-in, staggered 50ms.
- **Subline:** "Explore real websites, color palettes, typography and free design tools."
- **Search bar:** 560px max, 60px tall, white (card in dark), with a blue "Search" button. Searching filters the archive and scrolls to it. If the query matches a category name exactly, select that category chip instead.
- **Popular chips:** SaaS, AI, Fintech, Agency.

### 3.2 Tools slideshow
- **Section:** `--tools-bg`, top corners rounded 40px, overlaps the hero by -48px.
- **Header:** "Free design tools" eyebrow, H2 "Tools we built for designers", prev/next buttons (48px) and a "01 / 10" counter.
- **Track:** native `overflow-x: auto` with `scroll-snap-type: x mandatory`, no scrollbar. Slides are 176px wide. Each tile is a 112px glass block: white gradient, 42% white border, inset highlight, 40px white lucide icon. The tool name and a one-line description sit under the tile.
- **Autoplay:** advances every 3.2s. A 3px progress bar under the track fills over that time. Pauses on hover, focus, touch and when the tab is hidden; off with reduced motion. Arrow keys move it when the track has focus.
- **Tools and icons:**

  | Tool | Icon |
  |---|---|
  | Website Builder | AppWindow |
  | Section Studio | LayoutPanelTop |
  | Hero Sections | Monitor |
  | Mockupalettes | Image |
  | Store Pages | Store |
  | Component Library | Blocks |
  | Colorhyme | Palette |
  | TrueGradient | Blend |
  | Chromary | Pipette |
  | Button Studio | MousePointerClick |

  The descriptions in `Home.tsx` are placeholder copy. Link each tool to its real page.

### 3.3 Featured this month (paid spots, 3×3)
This section sells spots, so it's dark in both themes to stand apart. See `screenshots/11-featured-3x3-*.jpg`.

**Section**
- `--fx-bg` background, 40px radius, overlaps the tools section by -40px.
- Two large radial-gradient glows (orange top-left, blue bottom-right) drift slowly (24s/28s). These are plain gradients on their own layer; **no `filter: blur`**.
- `contain: paint`.

**Header row**
- Left: label pill with a Crown icon reading "FEATURED · {MONTH YEAR}" (orange tint, uppercase, 12px, letter-spacing 0.08em). Below it H2 "Featured *this month*", with "this month" in an orange→peach gradient. Then the line "Nine spots, each reviewed by our editors before it goes live. Spots rotate every month."
- Right: sales box (glass card, 340px). Copy: "Want your website here?" and "{open} of 9 spots open for {Month}. Booking for {Next month} is open." plus an orange "Reserve a spot" button.

**Grid**
- 3×3, 20px gap, one card per paid spot (`featured: true` sites, up to 9). Each card:
  - `--fx-card` background, 22px radius, hairline white border, 10px padding.
  - 16:10 screenshot with a "No. 01" badge (solid dark pill, no backdrop blur).
  - Name, category and a white arrow circle.
  - Two-line description.
- Hover: the card lifts 4px, the border turns orange, and an orange radial spotlight follows the cursor (set `--mx`/`--my` on `pointermove`). The arrow does its swap and turns orange.
- Empty spots show the "This spot is open" card: dashed orange border, a plus circle that rotates 90° on hover, "No. 09", "Put your website in front of designers for all of {next month}", and an orange "Reserve this spot" button.
- All Reserve buttons go to `/contact?topic=featured`.

**Disclosure**
Under the grid, always visible: "Featured spots are paid placements. Every site is reviewed by our editors before it's listed, and the archive below is never paid." Keep this. Paid placement must be labelled.

**Phones (<760px)**
The grid becomes a horizontal scroll-snap row (cards 78% wide, next one peeking) and the sales box goes full width. Descriptions hide between 760 and 1023px.

### 3.4 Archive (80%) + featured rail (20%)
`grid-template-columns: 4fr 1fr` (80/20) at ≥1024px. Under 1024px the rail is removed and the archive is full width.

**Archive**
- **Filter bar:** sticky under the header on desktop, opaque `--bg`, no backdrop blur. It holds:
  - "All websites" title with "{n} shown"
  - filter input (36px desktop, 44px phone)
  - sort select: Curated, A–Z, Z–A, Category
  - category chips with counts, 30px desktop / 40px phone, wrapping on desktop and scrolling sideways with an edge fade on phones
- On phones the filter bar is **not** sticky.
- **Grid:** 4 columns ≥1180px, 3 ≥760px, 2 on phones. Uses the `SiteCard` component. "Load more websites" adds 24 at a time.
- **Animation:** filtering animates items with framer-motion `layout` + `AnimatePresence mode="popLayout"`.

**Featured rail**
- Sticky at `top: header + 20px`. A white (card) panel with a Crown and "Featured · {Month}" header.
- Before docking it shows a dashed placeholder: "The featured sites pin here as you scroll."
- Once docked, it lists all featured sites as compact rows: 40px 3:4 thumbnail, orange number, name, category.
- The panel ends with a "Reserve a spot" button (tint, orange on hover).

**Docking behavior — read this before implementing.** This is where the first version felt clunky. The rules:
1. Dock when the archive's top edge passes 240px from the viewport top. Undock when it goes back below 380px. This gap stops it flipping on and off near the threshold. Read the position in a `requestAnimationFrame`-throttled scroll handler.
2. **Never unmount or resize the grid cards when docking.** Keep them in place. Add a `docked` class that fades them to 35% opacity, turns off pointer events and shows a "Pinned to the side" pill on each. Spot No. 09 stays fully visible. The section height must not change. The prototype measures 6,526px before and after.
3. **Don't use `layoutId` shared-element morphs between the grid and the rail.** Rail rows enter with a stagger (x -18 → 0, opacity, 35ms apart, 0.45s expo-out), and their thumbnails scale 1.25 → 1. On undock they fade out in 0.15s.
4. No `filter: blur()` entrance animations, no `backdrop-filter` on repeated elements, no constantly animating blurred blobs.

---

## 4. Inner pages

Map prototype routes to the repo's routes. The repo already has `/sites/[slug]`, `/c` and `/c/[slug]`.

| Prototype | Next.js route | Data |
|---|---|---|
| `#/site/:slug` | `app/sites/[slug]/page.tsx` | `getWebsiteBySlug`, `getRelatedWebsites` |
| `#/category/:slug` | `app/c/[slug]/page.tsx` | `categoryFromSlug`, `getWebsites()` filtered by `displayCategory` |
| `#/categories` | `app/c/page.tsx` | `MACRO_CATEGORIES` (skip "Browse All") |
| `#/submit` | **new** `app/submit/page.tsx` | form → new API route or form service |
| `#/contact` | **new** `app/contact/page.tsx` (reads `?topic=featured`) | form → new API route or form service |
| `#/blog` | **new** `app/blog/page.tsx` | Sanity `post` documents |
| `#/blog/:slug` | **new** `app/blog/[slug]/page.tsx` | Sanity `post` by slug |

The prototype uses 9 sample buckets (SaaS, AI, Fintech, Tools, Agency, E-commerce, Health, Education, Web3). Production should use the repo's `MACRO_CATEGORIES` and `mapToMacroCategory` instead. Category descriptions are in `CAT_INFO` in `reference-app/src/lib.ts`; write any that are missing.

### 4.1 Website page (`/sites/[slug]`)
- **Sky band:** breadcrumbs (Home › Category › Name), H1 = site name, subline = description. Buttons: blue "Visit website ↗" (external, `rel="noreferrer"`), outline "Share" (copies the URL and shows "Link copied"), and a "Featured this month" chip if the site is featured.
- **Body** (two columns, 1.5fr / 1fr, overlapping the band by -32px):
  - Left: screenshot in a browser frame — 44px bar with three dots and the URL pill. Use `fullScreenshotUrl` when available, otherwise `screenshotUrl`.
  - Right, sticky:
    - "Details" panel: Category (link), Type (raw category), Website (link)
    - "Color palette" panel: 5 swatches, 88px tall, hex printed inside in a color that contrasts; click copies the hex and shows "Copied"
    - "Tags" panel
    - "Copy all colors" button
- **Below:** previous/next pager cards, then "More {category} websites" (4 cards, "See all ↗"), then the submit band.
- **Palette data:** it doesn't exist in the repo yet. The prototype computed it with sharp:
  1. Resize the top 1920×2160 of the screenshot to 64×72 (nearest).
  2. Bucket colors by 4 bits per channel.
  3. Sort by count.
  4. Keep the first five that are more than 56 apart (RGB distance).

  The script is in `reference-app/scripts/palette.cjs`. Run it at build time or in the screenshot pipeline, and store the result as `palette: string[]` on each website.

### 4.2 Category page (`/c/[slug]`) and index (`/c`)
- **Category page:** sky band with breadcrumbs, "{Category} websites", the description and a count chip. Below: the same filter bar as home (search + sort) with chips linking to the other categories (current one active), then a 4-column grid with Load more, then the submit band.
- **Index (`/c`):** 3-column grid of category cards. Each card has a white panel and three 3:4 thumbnails (the middle one lifts on hover), the name, count, description and an arrow circle. Cards fade up as they scroll in.

### 4.3 Submit your website (`/submit`)
- **Sky band:** "Submit your website" plus "Send us a site you designed, built or love. Every submission is reviewed by a person."
- **Form card** (left, 1.4fr):
  - "Website details": URL (with link icon, required), name (required), category select (required), one-line description (optional, 140-character counter)
  - "About you": email (required), "Designed or built by" (optional)
  - Checkbox: "I made this site, work on it, or have permission to submit it." (required)
  - Blue "Submit website" button
- **Errors:** show under each field and move focus to the first invalid one.
- **Success:** a blue check that springs in, "Thanks, we've got it", and buttons for "Browse the archive" and "Send another".
- **Side panels:** "What we look for" (4 points with icons) and "What happens next" (3 numbered steps).
- Prefill the URL from `?url=`.
- **Backend needed:** the prototype only validates. Store submissions in Sanity (add a `submission` type) or send them to email/Formspree. Add a honeypot field and rate limiting.

### 4.4 Contact (`/contact`)
- **Sky band:** "Contact us". With `?topic=featured` the subline changes to "Tell us which site you'd like featured and which month. We'll reply with availability and pricing."
- **Topic cards:** four, overlapping the band:
  - Submit a website → `/submit`
  - Report a listing
  - Featured spots
  - Partnerships

  The last three each preselect their reason in the form.
- **Form:** name, email, reason select (General question, Featured spot, Report a listing, Partnership, Press, Bug on the site) and message (10 characters minimum).
- **Success state:** same as the submit page.
- **Side panel:** FAQ accordion with 4 questions (height animation 0.3s).
- **Backend needed:** same as submit.

### 4.5 Blog (`/blog`) and post (`/blog/[slug]`)
- **Blog index:**
  - Sky band ("The blog").
  - A large lead post card: image left (1.2fr), text right; it stacks on phones.
  - Topic chips that filter the posts.
  - A 3-column card grid. Each card has a 16:10 cover, orange tag, date · read time, title, excerpt and "Read article" with the arrow.
- **Post page:**
  - 3px blue reading-progress bar fixed at the top.
  - Sky band with the tag chip, title and byline (logo avatar, author, date, read time).
  - 21:9 cover that overlaps the band.
  - Two columns: a sticky "On this page" list on the left (220px; highlights the current H2 with an orange left border; plus a "Copy link" button) and the article on the right (max 720px, 18px/1.7).
  - Article blocks: lede paragraph (21px), H2, lists with orange markers, a quote block (tint background), a tip block (blue tint with a lightbulb), and embedded site-card rows with captions.
  - After the article: "Keep reading" (3 related posts), then the submit band.
- **Sanity:** the existing `post` type has title, slug, publishedAt, image and body. Add these fields:
  - `excerpt` (string)
  - `tag` (string list: Layout, Color, Copy, Inspiration, E-commerce)
  - `author` (string, default "allwebsites.design editors")
  - a custom block `siteRow` (array of website slugs + caption)
  - custom blocks `tip` and `quote`

  Read time = words / 220, minimum 2.
- The six posts in `reference-app/src/posts.ts` are draft content written for the prototype. They can be imported into Sanity as starters after the owner reviews them.

---

## 5. Responsive and accessibility checklist

- No horizontal scroll at 360, 390, 768, 1024, 1440px. Use `min-width: 0` on grid children, ellipsis on long names, and `overflow-wrap: anywhere` on URLs.
- Touch targets are at least 44px on phones: buttons, inputs, chips (40px), menu items.
- Visible focus ring: 2px `--color-accent`, 2px offset.
- The header respects `env(safe-area-inset-top)`; the footer adds `env(safe-area-inset-bottom)`.
- Every screenshot `<img>` has alt "{Name} homepage". Decorative clouds have `alt=""` and `aria-hidden`.
- Carousels: buttons have labels, slides use `role="group"` with "n of N", and the counter is `aria-live="polite"`.
- Form errors use `role="alert"` and set `aria-invalid`.
- Contrast: muted text passes 4.5:1 in both themes. Don't put orange text on white for body copy (3.3:1); orange is only for large text, icons and fills.
- Use `next/image` for screenshots with real width/height, `sizes`, and lazy loading below the fold.

---

## 6. Placeholder content to replace

- Hero chip and stat numbers (304 / 25).
- Tool descriptions and links.
- "Spots rotate every month", the booking line, and the open-spot count. The count should come from real booking data.
- Category descriptions (`CAT_INFO`).
- FAQ answers (they describe policies; confirm them).
- Six blog posts (draft copy, dated Oct 28 – Dec 2, 2026).
- Social links (none added).
- Forms and newsletter: no backend yet.
