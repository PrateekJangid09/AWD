import type Lenis from "lenis";

let lenisRef: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  lenisRef = instance;
}

/** Smooth scroll via Lenis when available; native fallback otherwise. */
export function smoothScrollTo(
  target: number | string | HTMLElement,
  options?: { offset?: number; immediate?: boolean },
) {
  const immediate = options?.immediate ?? false;
  const offset = options?.offset ?? 0;

  if (lenisRef) {
    lenisRef.scrollTo(target, { offset, immediate, duration: immediate ? 0 : 1.1 });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target + offset, behavior: immediate ? "auto" : "smooth" });
    return;
  }

  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  if (!(el instanceof HTMLElement)) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
}

export function scrollToTop(immediate = false) {
  smoothScrollTo(0, { immediate });
}
