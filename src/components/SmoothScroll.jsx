import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const getScrollVelocity = () => lenis?.velocity ?? 0;

/** Smooth-scroll to an element or selector (falls back to native smooth scroll). */
export function scrollToTarget(target, options = {}) {
  const node = typeof target === "string" ? document.querySelector(target) : target;
  if (!node) return;
  if (lenis) {
    lenis.scrollTo(node, { offset: -84, duration: 1.25, ...options });
  } else {
    node.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/** Jump to top instantly (used on route change). */
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
  window.requestAnimationFrame(() => ScrollTrigger.refresh());
}

export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
