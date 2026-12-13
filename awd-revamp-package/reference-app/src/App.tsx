import { useEffect, useLayoutEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { setLenis, scrollToId, scrollTop, takePendingAnchor, useRoute } from "./lib";
import { EASE, Footer, Header } from "./ui";
import Home from "./pages/Home";
import SitePage from "./pages/Site";
import { CategoriesPage, CategoryPage } from "./pages/Category";
import { ContactPage, SubmitPage } from "./pages/Forms";
import { BlogPage, PostPage } from "./pages/Blog";

function resolve(path: string) {
  const [p, qs] = path.split("?");
  const parts = p.split("/").filter(Boolean);
  const params = new URLSearchParams(qs || "");
  switch (parts[0]) {
    case undefined: return { key: "home", el: <Home /> };
    case "site": return { key: `site-${parts[1]}`, el: <SitePage slug={parts[1] || ""} /> };
    case "category": return { key: `cat-${parts[1]}`, el: <CategoryPage slug={parts[1] || ""} /> };
    case "categories": return { key: "cats", el: <CategoriesPage /> };
    case "submit": return { key: "submit", el: <SubmitPage initialUrl={params.get("url") || ""} /> };
    case "contact": return { key: `contact-${params.get("topic") || ""}`, el: <ContactPage topic={params.get("topic") || ""} /> };
    case "blog": return parts[1] ? { key: `post-${parts[1]}`, el: <PostPage slug={parts[1]} /> } : { key: "blog", el: <BlogPage /> };
    default: return { key: "home", el: <Home /> };
  }
}

const TITLES: Record<string, string> = { submit: "Submit your website", contact: "Contact us", blog: "Blog", cats: "Categories" };

export default function App() {
  const path = useRoute();
  const reduce = useReducedMotion();
  const { key, el } = resolve(path);

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); setLenis(null); };
  }, [reduce]);

  useLayoutEffect(() => {
    scrollTop();
    const a = takePendingAnchor();
    if (a) { const t = setTimeout(() => scrollToId(a), 80); return () => clearTimeout(t); }
  }, [key]);
  useEffect(() => {
    document.title = `${TITLES[key] ? TITLES[key] + " · " : ""}allwebsites.design`;
  }, [key]);

  return (
    <div id="top">
      <Header path={path} />
      <motion.main key={key}
        initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}>
        {el}
      </motion.main>
      <Footer />
    </div>
  );
}
