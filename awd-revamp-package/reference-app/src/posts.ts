export type Block =
  | { t: "p"; x: string }
  | { t: "h2"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; x: string }
  | { t: "tip"; x: string }
  | { t: "sites"; slugs: string[]; caption?: string };

export type Post = {
  slug: string; title: string; excerpt: string; tag: string; date: string; cover: string; body: Block[];
};

export const AUTHOR = "allwebsites.design editors";

export const POSTS: Post[] = [
  {
    slug: "first-screen-questions",
    title: "Three questions every homepage has to answer in the first screen",
    excerpt: "What is it, who is it for, and what do I do next. How the clearest SaaS homepages in the archive handle all three before you scroll.",
    tag: "Layout", date: "2026-12-02", cover: "basecamp-com",
    body: [
      { t: "p", x: "Most visitors decide whether to keep reading within the first screen. That screen has three jobs: say what the product is, say who it’s for, and give one obvious next step. When we sort the archive by how well a homepage does this, the same patterns keep coming up." },
      { t: "h2", x: "1. What is it?" },
      { t: "p", x: "The strongest headlines name the thing. Linear’s homepage, when we captured it, opened with “Linear is a purpose-built tool for planning and building products.” It isn’t clever, and it doesn’t need to be: you know what you’re looking at in one line." },
      { t: "p", x: "Basecamp takes the other route and names the problem instead: “Wrestling with projects? It doesn’t have to be this hard.” That works when the problem is familiar enough that the product category is implied." },
      { t: "sites", slugs: ["linear-app", "basecamp-com", "paddle-com"], caption: "Name the product, or name the problem it fixes." },
      { t: "h2", x: "2. Who is it for?" },
      { t: "p", x: "A subheading is usually where the audience goes. “For software teams”, “for freelancers”, “for small businesses”. If you can’t fit the audience in the subheading, the product page probably has a positioning problem, not a design problem." },
      { t: "h2", x: "3. What do I do next?" },
      { t: "p", x: "One primary button, one secondary at most. The primary button should say what happens when you click it: “Start free trial” tells you more than “Get started”." },
      { t: "ul", items: ["Keep the primary button the same color everywhere on the page.", "Put the secondary action in an outline or text style so it doesn’t compete.", "If there’s a product screenshot, make it real UI, not an abstract illustration."] },
      { t: "tip", x: "Test it: show the first screen to someone for five seconds, then ask what the product does. If they can’t say, start with the headline." },
    ],
  },
  {
    slug: "borrow-a-color-palette",
    title: "How to borrow a color palette from a site you like",
    excerpt: "Every website page in the archive comes with a palette pulled from its homepage. Here’s how to turn one into something you can actually use.",
    tag: "Color", date: "2026-11-25", cover: "cob",
    body: [
      { t: "p", x: "Each site page here lists five colors taken from the top of its homepage. They’re a starting point, not a finished palette. Copying them straight into your project usually gives you something that looks almost right and feels off." },
      { t: "h2", x: "Find the roles first" },
      { t: "p", x: "Before you copy any hex values, sort them by job: background, text, one brand color, one accent. Cob is a good example: a deep plum (#3B0119) does the heavy lifting and a bright green (#9BCA3F) appears in small doses. Swap those proportions and the page would feel like a different brand." },
      { t: "sites", slugs: ["cob", "haptic", "tinyman"], caption: "Strong single brand colors: plum and green, orange, mint." },
      { t: "h2", x: "Keep the proportions" },
      { t: "ul", items: ["Most of the page is one neutral: white, off-white or near-black.", "The brand color covers a lot less than you’d think, often just the buttons and one big block.", "The accent shows up a handful of times per screen at most."] },
      { t: "h2", x: "Then change the hue" },
      { t: "p", x: "If you like how a palette feels but don’t want to look like a copy, keep the lightness and saturation of each color and rotate the hue. A plum-and-green palette can become navy-and-orange with the same contrast and the same mood." },
      { t: "h2", x: "Check contrast last" },
      { t: "p", x: "Screenshot palettes don’t tell you which colors were used for text. Body text needs at least 4.5:1 against its background. Large headings can go down to 3:1. Run every text and background pair through a checker before you commit." },
      { t: "tip", x: "On any website page, click a swatch to copy its hex value, or use “Copy all colors” to grab the whole set." },
    ],
  },
  {
    slug: "dark-homepages",
    title: "Dark homepages that still read well",
    excerpt: "Near-black backgrounds are everywhere in SaaS and AI. The ones that work keep text contrast high and use color sparingly.",
    tag: "Color", date: "2026-11-18", cover: "reflect-app",
    body: [
      { t: "p", x: "Dark homepages have become the default look for developer tools and AI products. They can look sharp, but they also make it easy to ship grey text that nobody can read." },
      { t: "sites", slugs: ["reflect-app", "linear-app", "qoder", "central"], caption: "Four dark homepages from the archive." },
      { t: "h2", x: "Don’t use pure black" },
      { t: "p", x: "Reflect’s background is #040115, a black with a little blue in it. Linear uses #080A0B. Both read as black, but they’re softer on the eyes than #000000 and give shadows and borders something to sit on." },
      { t: "h2", x: "Keep body text bright" },
      { t: "p", x: "Grey-on-black is the most common problem. Secondary text can be dimmer than headings, but it still needs 4.5:1 contrast. On a near-black background that means somewhere around #A0A0A0 or lighter." },
      { t: "h2", x: "Use one glow, not five" },
      { t: "p", x: "Reflect puts a single purple glow behind its product image. That one light source gives the page depth. Adding gradients to every section flattens it again." },
      { t: "ul", items: ["One accent color for buttons and links.", "Borders at 8–12% white instead of solid grey lines.", "Screenshots of the real product, which usually look good on dark backgrounds anyway."] },
      { t: "tip", x: "If your product is used in daylight, offer a light version too. A dark homepage doesn’t mean a dark-only app." },
    ],
  },
  {
    slug: "agency-sites-show-the-work",
    title: "Agency sites: show the work before you explain it",
    excerpt: "The studio sites we keep going back to put a project on the first screen and leave the services list for later.",
    tag: "Inspiration", date: "2026-11-11", cover: "undone",
    body: [
      { t: "p", x: "A studio’s website is its first case study. The good ones don’t open with a mission statement. They open with work." },
      { t: "sites", slugs: ["undone", "corner", "vucko", "darkroom"], caption: "Studio homepages that lead with projects." },
      { t: "h2", x: "Lead with a project" },
      { t: "p", x: "Undone’s homepage, when we captured it, opened with a full-bleed campaign image. You see the kind of work they do before you read a word about them. Darkroom and Vucko do the same with large project tiles." },
      { t: "h2", x: "Let type carry the identity" },
      { t: "p", x: "Many studio sites use almost no color of their own: black, white and one neutral. The personality comes from type choices and from the projects. Corner is a good example of a restrained palette with a strong navy." },
      { t: "h2", x: "Make the case studies easy to scan" },
      { t: "ul", items: ["Client name and one line on what you did, right on the tile.", "A filter by discipline if you have more than a dozen projects.", "Real outcomes on the case study page, if the client allows it."] },
      { t: "quote", x: "If a visitor has to read your about page to understand what you do, the work isn’t doing its job." },
    ],
  },
  {
    slug: "headlines-people-finish",
    title: "Writing a homepage headline people finish reading",
    excerpt: "Short, specific and about the visitor. Headlines from health and productivity sites that get it right.",
    tag: "Copy", date: "2026-11-04", cover: "sunnyside-co",
    body: [
      { t: "p", x: "The headline is the one piece of copy almost everyone reads. It’s also where teams most often try to say everything at once." },
      { t: "h2", x: "Say one thing" },
      { t: "p", x: "Sunnyside’s homepage headline was “Make alcohol a smaller part of your story.” It names the outcome, it’s gentle, and it’s nine words. There’s no list of features in it." },
      { t: "sites", slugs: ["sunnyside-co", "headspace-com", "superlist", "article"], caption: "Clear headlines from four different categories." },
      { t: "h2", x: "Write about the visitor" },
      { t: "p", x: "“Think better with Reflect” is about the reader, with the product name at the end. Compare that to “Reflect is an AI-powered networked note-taking platform”, which is about the company." },
      { t: "h2", x: "Cut the hedges" },
      { t: "ul", items: ["Delete “the best”, “next-generation” and “all-in-one”. Readers skip them.", "Replace abstract nouns with the thing itself: “invoices”, not “financial workflows”.", "If the headline needs a comma, try splitting it into headline and subheading."] },
      { t: "tip", x: "Write ten headlines before you pick one. The first three are usually the obvious ones." },
    ],
  },
  {
    slug: "small-brand-store-pages",
    title: "What small product brands get right on their homepages",
    excerpt: "Big product photos, one hero product and a short path to the cart. Patterns from direct-to-consumer stores in the archive.",
    tag: "E-commerce", date: "2026-10-28", cover: "redbrick",
    body: [
      { t: "p", x: "Small brands can’t win on catalogue size, so their homepages work more like a single product pitch. The ones in the archive share a few habits." },
      { t: "sites", slugs: ["cob", "revitin", "redbrick", "leel"], caption: "Direct-to-consumer homepages from the archive." },
      { t: "h2", x: "One hero product" },
      { t: "p", x: "Cob opens with one claim in big type: “Tinier, tastier, and better for you than popcorn.” The product and the reason to buy it are on the same screen." },
      { t: "h2", x: "Photos that show scale and texture" },
      { t: "p", x: "Revitin and Redbrick both use close, well-lit product photography. You can tell what the product looks like in your hand, which matters more online than a lifestyle shot." },
      { t: "h2", x: "A short path to the cart" },
      { t: "ul", items: ["A “Shop” or “Buy” button in the header on every page.", "Price visible before the product page.", "Reviews or press quotes near the first product, not buried in the footer."] },
      { t: "tip", x: "Look at your homepage on a phone. If the first product photo isn’t visible without scrolling, the hero is too tall." },
    ],
  },
];

export const postBySlug = (s: string) => POSTS.find((p) => p.slug === s);
export const readMinutes = (p: Post) => {
  const words = p.body.reduce((n, b) => n + ("x" in b ? b.x.split(/\s+/).length : "items" in b ? b.items.join(" ").split(/\s+/).length : 20), 0);
  return Math.max(2, Math.round(words / 220));
};
export const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
