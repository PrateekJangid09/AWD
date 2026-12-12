import Link from "next/link";
import Script from "next/script";
import { Wordmark } from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { CANONICAL, DATASET, liveCategories } from "@/lib/canonical";
import { TOOLS } from "@/lib/catalog";
import { publishedPosts } from "@/lib/journal";
import { CONTACT_EMAIL, SUPPORT_URL } from "@/lib/seo";

const FEATURED: {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  rel: string;
  title?: string;
  dataAttributes?: Record<string, string>;
}[] = [
  {
    href: "https://marketingdb.live",
    src: "https://marketingdb.live/badge.svg",
    alt: "Listed on MarketingDB",
    width: 190,
    height: 44,
    // MarketingDB rejects badges that use rel="nofollow" or "sponsored".
    rel: "noopener",
  },
  {
    href: "https://tools.launchllama.co?utm_source=badge&utm_medium=referral",
    src: "https://tools.launchllama.co/featured-badge.png?v=2",
    alt: "Featured on Launch Llama Tools",
    width: 200,
    height: 52,
    rel: "noopener noreferrer",
  },
  {
    href: "https://dofollow.tools",
    src: "https://dofollow.tools/badge/badge_dark.svg",
    alt: "Featured on Dofollow.Tools",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://fazier.com/launches/allwebsites.design",
    src: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=dark",
    alt: "Fazier badge",
    width: 120,
    height: 40,
    rel: "noopener",
  },
  {
    href: "https://twelve.tools",
    src: "https://twelve.tools/badge2-dark.svg",
    alt: "Featured on Twelve Tools",
    width: 148,
    height: 40,
    rel: "noopener",
  },
  {
    href: "https://startupfa.me/s/allwebsites?utm_source=allwebsites.design",
    src: "https://startupfa.me/badge?t=classic&theme=dark",
    alt: "AllWebsites - Featured on Startup Fame",
    width: 171,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://openhunts.com",
    src: "https://cdn.openhunts.com/badges/club.webp",
    alt: "OpenHunts Club Member",
    width: 195,
    height: 42,
    rel: "noopener",
    title: "OpenHunts Club",
  },
  {
    href: "https://uno.directory",
    src: "https://uno.directory/uno-directory.svg",
    alt: "Listed on Uno Directory",
    width: 120,
    height: 30,
    rel: "noopener",
  },
  {
    href: "https://tinyhunt.dev/projects/allwebsites-design?utm_source=badge",
    src: "https://r2.direasy-multi-tenant.focusapps.app/uploads/616d0b1a-3979-4b8c-94d1-b4f1fedd3ead/1783232960041/17rsshdhmati/featured-on-dark.svg",
    alt: "Featured on TinyHunt",
    width: 180,
    height: 44,
    rel: "noopener noreferrer",
  },
  {
    href: "https://dailypings.com/p/allwebsites-design",
    src: "https://dailypings.com/badge.svg",
    alt: "Featured on DailyPings",
    width: 179,
    height: 32,
    rel: "noopener",
    title: "Featured on DailyPings",
  },
  {
    href: "https://neeed.directory",
    src: "https://neeed.directory/badges/neeed-badge-light.svg",
    alt: "Featured on neeed.directory",
    width: 139,
    height: 40,
    rel: "noopener",
  },
  {
    href: "https://www.showmysites.com",
    src: "https://www.showmysites.com/static/backlink/blue_border.webp",
    alt: "ShowMySites Badge",
    width: 200,
    height: 60,
    rel: "noopener",
  },
  {
    href: "https://findly.tools/allwebsites-design?utm_source=allwebsites-design",
    src: "https://findly.tools/badges/findly-tools-badge-dark.svg",
    alt: "Featured on Findly.tools",
    width: 175,
    height: 55,
    rel: "noopener noreferrer",
  },
  {
    href: "https://nexoralaunch.com/launch/allwebsitesdesign",
    src: "https://nexoralaunch.com/badge/allwebsitesdesign.svg?kind=listed&shape=standard&mode=light&size=m&v=2",
    alt: "Listed on Nexora Launch",
    width: 250,
    height: 54,
    rel: "noopener noreferrer nofollow",
  },
  {
    href: "https://www.launchpact.io/startups?utm_source=badge&utm_medium=embed&utm_campaign=directory-badge",
    src: "https://www.launchpact.io/badge-listed.png",
    alt: "Listed on LaunchPact",
    width: 180,
    height: 60,
    rel: "noopener noreferrer",
  },
  {
    href: "https://thesaasdir.com/product/allwebsitesdesign/",
    src: "https://thesaasdir.com/badge/allwebsites-design.svg",
    alt: "Featured on TheSaaSDir",
    width: 160,
    height: 44,
    rel: "noopener dofollow",
  },
  {
    href: "https://themicrosaasdir.com/product/allwebsitesdesign/",
    src: "https://themicrosaasdir.com/badge/allwebsites-design.svg",
    alt: "Featured on TheMicroSaaSDir",
    width: 160,
    height: 44,
    rel: "noopener dofollow",
  },
  {
    href: "https://theaitoolsdir.com/product/allwebsitesdesign/",
    src: "https://theaitoolsdir.com/badge/allwebsites-design.svg",
    alt: "Featured on TheAIToolsDir",
    width: 160,
    height: 44,
    rel: "noopener dofollow",
  },
  {
    href: "https://saaslineup.com/product/allwebsites-design?ref=badge",
    src: "https://saaslineup.com/badge/allwebsites-design.svg",
    alt: "Featured on SaaSLineup",
    width: 160,
    height: 44,
    rel: "noopener dofollow",
  },
  {
    href: "https://indielineup.com/product/allwebsitesdesign/",
    src: "https://indielineup.com/badge/allwebsites-design.svg",
    alt: "Featured on IndieLineup",
    width: 160,
    height: 44,
    rel: "noopener dofollow",
  },
  {
    href: "https://www.verifiedtools.info/tools/allwebsitesdesign",
    src: "https://www.verifiedtools.info/badge.svg",
    alt: "AllWebsites.design on Verified Tools — AI & SaaS tools directory",
    width: 200,
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://sellwithboost.com",
    src: "https://sellwithboost.com/badge/listing.svg",
    alt: "Listed on Sell With boost",
    width: 160,
    height: 40,
    rel: "noopener noreferrer",
  },
  {
    href: "https://saascubes.com",
    src: "https://saascubes.com/images/badges/badge-dark.png",
    alt: "Listed on SaaS Cubes",
    width: 175,
    height: 54,
    rel: "noopener",
    title: "Listed on SaaS Cubes",
  },
  {
    href: "https://tooldirs.com",
    src: "https://tooldirs.com/badge/badge_dark.svg",
    alt: "Featured on ToolDirs",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://launchzone.co/tools/allwebsitesdesign",
    src: "https://launchzone.co/badges/classic-light.svg",
    alt: "Featured on LaunchZone",
    width: 150,
    height: 48,
    rel: "noopener noreferrer",
  },
  {
    href: "https://weliketools.com/tool/allwebsites-design",
    src: "https://weliketools.com/assets/images/badge.png",
    alt: "We Like Tools",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://publishyoursaas.com/listing/allwebsites-design",
    src: "https://publishyoursaas.com/publishyoursaas-badge.svg",
    alt: "AllWebsites.Design is listed on publishyoursaas",
    width: 240,
    height: 60,
    rel: "noopener",
    dataAttributes: { "data-publishyoursaas-badge": "allwebsites-design" },
  },
  {
    href: "https://www.launchvault.dev",
    src: "https://www.launchvault.dev/images/badges/launch-valut-badge.svg",
    alt: "Featured on LaunchVault",
    width: 195,
    height: 54,
    rel: "noopener",
    title: "Featured on LaunchVault",
  },
  {
    href: "https://saasbison.com",
    src: "https://saasbison.com/badge.png",
    alt: "Featured on SaaSBison",
    width: 200,
    height: 54,
    rel: "noopener dofollow",
  },
  {
    href: "https://saasfame.com/",
    src: "https://saasfame.com/badge-dark.svg",
    alt: "Featured on saasfame.com",
    width: 200,
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://showmebest.ai",
    src: "https://showmebest.ai/badge/feature-badge-dark.webp",
    alt: "Featured on ShowMeBestAI",
    width: 220,
    height: 60,
    rel: "noopener",
  },
  {
    href: "https://firstlook.tools",
    src: "https://firstlook.tools/badge/badge_dark.svg",
    alt: "Featured on First Look",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://gets.tools",
    src: "https://gets.tools/badge/badge_dark.svg",
    alt: "Featured on Gets.Tools",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://sumodir.com",
    src: "https://sumodir.com/badge.png",
    alt: "Featured on SumoDir",
    width: 200,
    height: 54,
    rel: "noopener dofollow",
  },
  {
    href: "https://dododirectory.com",
    src: "https://dododirectory.com/badge-dark.png",
    alt: "Featured on DodoDirectory",
    width: 200,
    height: 54,
    rel: "noopener dofollow",
  },
  {
    href: "https://yo.directory",
    src: "https://assets.yo.directory/badges/yo-directory-featured-dark.svg",
    alt: "Featured on Yo.directory",
    width: 260,
    height: 94,
    rel: "noopener dofollow",
  },
  {
    href: "https://productwing.com/product/allwebsites-design",
    src: "https://productwing.com/assets/images/badge-dark.png",
    alt: "Product Wing",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://startupbenchmarks.com/product/allwebsites-design",
    src: "https://startupbenchmarks.com/assets/images/badge-dark.png",
    alt: "Startup Benchmarks",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://newtools.site/item/allwebsitesdesign",
    src: "https://newtools.site/badges/newtool-dark.png",
    alt: "Featured on NewTools.site",
    width: 200,
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://startuptrusted.com?ref=allwebsites.design",
    src: "https://startuptrusted.com/api/badge?type=featured&style=dark",
    alt: "AllWebsites.Design on StartupTrusted",
    width: 240,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://nicklaunches.com/products/allwebsites-design/",
    src: "https://nicklaunches.com/badges/featured-dark.png",
    alt: "AllWebsites.Design on Nick Launches",
    width: 244,
    height: 56,
    rel: "noopener",
  },
  {
    href: "https://listmysaas.xyz",
    src: "https://listmysaas.xyz/listmysaasbadgedarkmode.svg",
    alt: "Featured on ListMySaaS",
    width: 125,
    height: 44,
    rel: "noopener",
  },
  {
    href: "https://launchpadly.co/startup/allwebsitesdesign?ref=badge",
    src: "https://launchpadly.co/embed/badges/startup/allwebsitesdesign.svg?variant=light",
    alt: "Launchpadly Startup Directory",
    width: 220,
    height: 48,
    rel: "noopener noreferrer",
    dataAttributes: {
      "data-launchpadly-badge": "allwebsitesdesign",
      "data-launchpadly-badge-variant": "light",
    },
  },
  {
    href: "https://launchboard.dev",
    src: "https://launchboard.dev/launchboard-badge.png",
    alt: "Launched on LaunchBoard - Product Launch Platform",
    width: 240,
    height: 60,
    rel: "noopener",
  },
  {
    href: "https://turbo0.com/item/allwebsitesdesign",
    src: "https://img.turbo0.com/badge-listed-light.svg",
    alt: "Listed on Turbo0",
    width: 200,
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://shinylaunch.com/product/allwebsites-design",
    src: "https://shinylaunch.com/assets/images/badge.png",
    alt: "Listed on ShinyLaunch",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://saasgrow.app?ref=allwebsites.design",
    src: "https://saasgrow.app/api/badge?type=featured&style=light",
    alt: "AllWebsites.Design on SaaSGrow",
    width: 240,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://daniellaunches.com",
    src: "https://daniellaunches.com/badge-light.svg",
    alt: "Featured on DanielLaunches",
    width: 220,
    height: 48,
    rel: "noopener",
  },
  {
    href: "https://deeplaunch.io",
    src: "https://deeplaunch.io/badge/badge_dark.svg",
    alt: "Featured on DeepLaunch.io",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://launchbison.com",
    src: "https://launchbison.com/badge-light.png",
    alt: "Featured on Launchbison",
    width: 198,
    height: 62,
    rel: "noopener",
  },
  {
    href: "https://superlaunchlist.com?ref=https%3A%2F%2Fallwebsites.design",
    src: "https://superlaunchlist.com/badge.svg",
    alt: "Featured on SuperLaunch List",
    width: 174,
    height: 42,
    rel: "noopener",
  },
  {
    href: "https://fastlaunch.io",
    src: "https://fastlaunch.io/images/badges/featured-light.svg",
    alt: "Featured on FastLaunch",
    width: 221,
    height: 60,
    rel: "noopener",
  },
  {
    href: "https://www.launchit.site/launches/website-design-archive",
    src: "https://www.launchit.site/badges/launchit-light.svg",
    alt: "Website Design Archive - Featured on Launchit",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://saastool.site/item/allwebsitesdesign?utm_source=allwebsites.design",
    src: "https://saastool.site/badges/saastool-light.svg",
    alt: "Featured on SaaSTool.site",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://kittylaunch.com/p/allwebsites-design?utm_source=badge",
    src: "https://kittylaunch.com/api/public/badges/launch_badge.svg?style=seal&theme=light",
    alt: "AllWebsites Design, Verified by KittyLaunch",
    width: 148,
    height: 54,
    rel: "noopener",
    dataAttributes: { "data-kittylaunch-badge": "1" },
  },
  {
    href: "https://launchstreak.dev/design/allwebsites-design",
    src: "https://launchstreak.dev/badge/launch-streak-badge-light.svg",
    alt: "Launched on Launch Streak",
    width: 248,
    height: 68,
    rel: "noopener",
  },
  {
    href: "https://starterbest.com",
    src: "https://starterbest.com/badages-awards.svg",
    alt: "Featured on Starter Best",
    width: 200,
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://launchaf.com/",
    src: "https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2",
    alt: "Featured on LaunchAF",
    width: 200,
    height: 56,
    rel: "noopener",
    dataAttributes: { "data-launchaf-badge": "true" },
  },
  {
    href: "https://www.tinyshelf.co/?ref=allwebsites.design",
    src: "https://www.tinyshelf.co/badge/tinyshelf-badge-dark-f4d1216a.svg",
    alt: "Featured on TinyShelf",
    width: 216,
    height: 64,
    rel: "noopener",
    title: "Featured on TinyShelf",
  },
  {
    href: "https://launch-list.org/product/allwebsitesdesign",
    src: "https://launch-list.org/badges/svg/launch_list_badge_live.svg",
    alt: "Launch List Badge",
    width: 260,
    height: 85,
    rel: "noopener",
  },
  {
    href: "https://toolfame.com/",
    src: "https://toolfame.com/badge-light.svg",
    alt: "Featured on toolfame.com",
    width: 200,
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://newtool.site/item/allwebsitesdesign?utm_source=allwebsites.design",
    src: "https://newtool.site/badges/newtool-light.svg",
    alt: "Featured on NewTool.site",
    width: 200,
    height: 54,
    rel: "noopener",
  },
  {
    href: "https://easylaunch.dev/design/allwebsites-design",
    src: "https://easylaunch.dev/badge/easylaunch-badge-light.svg",
    alt: "Featured on EasyLaunch",
    width: 188,
    height: 56,
    rel: "noopener",
  },
  {
    href: "https://verifieddr.com/website/allwebsites-design",
    src: "https://verifieddr.com/badge/allwebsites-design.svg?metric=truedr",
    alt: "Verified DR - Verified Domain Rating for allwebsites.design",
    width: 220,
    height: 68,
    rel: "noopener",
  },
  {
    href: "https://www.listbulb.com/tools/allwebsites-design",
    src: "https://www.listbulb.com/featured-on-listbulb-light.svg",
    alt: "Featured on ListBulb",
    width: 720,
    height: 240,
    rel: "noopener",
  },
];

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { href: "/archive", label: "Archive" },
      { href: "/c", label: "Categories" },
      { href: "/research/website-design-index-2026", label: "2026 Design Index" },
      { href: "/site-map", label: "Site map" },
    ],
  },
  {
    title: "Tools",
    links: [
      ...TOOLS.map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
      { href: "/pricing", label: "Figma plugin pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Resources" },
      { href: "/blogs", label: "Journal" },
      { href: "/editorial-guidelines", label: "Curation rules" },
      { href: "/submit", label: "Submit a site" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/manifesto", label: "Manifesto" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/refund-policy", label: "Refunds" },
      { href: "/cookie-preference", label: "Cookie preferences" },
    ],
  },
];

export default function Footer() {
  const live = liveCategories().filter((c) => c.count > 0);
  const popular = live.slice(0, 8);
  const research = publishedPosts().slice(0, 3);

  return (
    <footer className="relative border-t border-ink bg-paper text-ink">
      <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <p className="max-w-sm text-pretty text-[16px] leading-relaxed text-soft">
            A curated archive of real websites, studied for colour, type and
            technology, plus the free tools we use to study them.
          </p>
          <p className="mt-5 text-[13px] font-medium text-muted">
            {CANONICAL.length.toLocaleString()} websites · {live.length} categories · updated{" "}
            {DATASET.updatedAt}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px]">
            <a href={`mailto:${CONTACT_EMAIL}`} className="link-underline font-medium text-ink">
              {CONTACT_EMAIL}
            </a>
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium text-ink"
            >
              Buy me a coffee
            </a>
          </div>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
            The archive and browser tools are free. Figma plugins include three free
            uses each, then $3/month or $30/year unlocks all four.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="text-[14px] font-medium text-soft">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="link-underline text-[14px] text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {(popular.length > 0 || research.length > 0) && (
        <div className="wrap grid gap-8 border-t border-line py-8 lg:grid-cols-2">
          {popular.length > 0 && (
            <div>
              <p className="text-[14px] font-medium text-soft">
                Popular categories
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {popular.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/c/${c.slug}`} className="link-underline text-[14px] text-ink">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {research.length > 0 && (
            <div>
              <p className="text-[14px] font-medium text-soft">
                Latest research
              </p>
              <ul className="mt-3 space-y-2">
                {research.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blogs/${post.slug}`} className="link-underline text-[14px] text-ink">
                      {post.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="wrap overflow-hidden">
        <p
          aria-hidden
          className="select-none whitespace-nowrap pb-2 text-[clamp(56px,13.4vw,208px)] leading-[0.9] text-ink"
        >
          <Wordmark />
        </p>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-muted">
            © {new Date().getFullYear()} AllWebsites.Design. Screenshots belong to the sites they show.
          </p>
          <div className="flex items-center gap-3 text-[13px] text-muted">
            <span>Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="wrap pt-space-3 text-[13px] font-medium text-soft">
          Listed on
        </p>
        <div className="badge-marquee mt-2 overflow-hidden py-3">
          <div className="badge-marquee-track flex items-center">
            <FeaturedBadgeRow badges={FEATURED} />
            <FeaturedBadgeRow badges={FEATURED} clone />
          </div>
        </div>
        <Script
          src="https://nexoralaunch.com/badge/allwebsitesdesign.js"
          strategy="lazyOnload"
        />
      </div>
    </footer>
  );
}

function FeaturedBadgeRow({
  badges,
  clone = false,
}: {
  badges: typeof FEATURED;
  clone?: boolean;
}) {
  return (
    <ul
      className={`flex shrink-0 items-center gap-3 px-3 sm:gap-4 ${clone ? "badge-marquee-clone" : ""}`}
      aria-hidden={clone || undefined}
    >
      <li className="shrink-0">
        <IndieDealsBadge clone={clone} />
      </li>
      {badges.map((badge) => (
        <li key={`${clone ? "clone-" : ""}${badge.href}`} className="shrink-0">
          <a
            href={badge.href}
            target="_blank"
            rel={badge.rel}
            title={badge.title}
            tabIndex={clone ? -1 : undefined}
            className="inline-flex items-center opacity-80 transition-opacity hover:opacity-100"
            {...badge.dataAttributes}
          >
            {/* External launch badges: served by each directory, not our optimizer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={badge.src}
              alt={clone ? "" : badge.alt}
              width={badge.width}
              height={badge.height}
              loading="lazy"
              decoding="async"
              className="h-5 w-auto sm:h-6"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

function IndieDealsBadge({ clone = false }: { clone?: boolean }) {
  const label = "AllWebsites.Design on Indie.Deals";
  return (
    <a
      href="https://indie.deals/p/3eyy2nackx"
      target="_blank"
      rel="noopener"
      aria-label={clone ? undefined : label}
      tabIndex={clone ? -1 : undefined}
      className="indie-deals-badge inline-flex items-center opacity-80 transition-opacity hover:opacity-100"
    >
      <svg
        width={180}
        height={60}
        viewBox="0 0 180 60"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={clone ? undefined : label}
        className="h-5 w-auto sm:h-6"
      >
        {!clone && <title>{label}</title>}
        <defs>
          <linearGradient id={clone ? "badgeGradientClone" : "badgeGradient"} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e6f0fc" />
          </linearGradient>
        </defs>
        <rect width="180" height="60" rx="10" fill={`url(#${clone ? "badgeGradientClone" : "badgeGradient"})`} />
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
