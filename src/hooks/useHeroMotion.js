import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../components/SmoothScroll.jsx";

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic hero: Ken-Burns background, word-by-word headline reveal,
 * staggered fades, and scroll parallax. Waits for the splash screen
 * ("qp:ready") so the entrance is actually seen.
 */
export default function useHeroMotion(heroRef) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return undefined;

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    let fallbackTimer = 0;
    let readyHandler = null;

    const ctx = gsap.context(() => {
      gsap.set(".hero-word-inner", { yPercent: 115 });
      gsap.set(".hero-fade", { autoAlpha: 0, y: 20 });
      gsap.set(".hero-bg-img", { scale: 1.2 });
      gsap.set(".hero-visual", { autoAlpha: 0, scale: 0.82 });

      const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      if (isMobile) {
        intro
          .to(".hero-word-inner", { yPercent: 0, duration: 0.65, stagger: 0.06 }, 0)
          .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07 }, 0.2)
          .to(".hero-visual", { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out" }, 0.1);
      } else {
        intro
          .to(".hero-bg-img", { scale: 1.04, duration: 2.6, ease: "power2.out" }, 0)
          .to(".hero-word-inner", { yPercent: 0, duration: 0.95, stagger: 0.09 }, 0.05)
          .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1 }, 0.45)
          .to(".hero-visual", { autoAlpha: 1, scale: 1, duration: 1.1, ease: "back.out(1.3)" }, 0.2);
      }

      const play = () => intro.play();
      if (window.__qpReady) {
        gsap.delayedCall(0.05, play);
      } else {
        readyHandler = play;
        window.addEventListener("qp:ready", readyHandler, { once: true });
        fallbackTimer = window.setTimeout(play, 2800); // safety net
      }

      if (!isMobile) {
        const scrollCfg = { trigger: hero, start: "top bottom", end: "bottom top", scrub: true };
        gsap.to(".hero-bg-img", { yPercent: 14, ease: "none", scrollTrigger: scrollCfg });
        gsap.to(".hero-copy", { yPercent: -10, ease: "none", scrollTrigger: scrollCfg });
        gsap.to(".hero-float-top", { y: -26, ease: "none", scrollTrigger: scrollCfg });
        gsap.to(".hero-float-bottom", { y: 34, ease: "none", scrollTrigger: scrollCfg });
      }
    }, hero);

    return () => {
      if (readyHandler) window.removeEventListener("qp:ready", readyHandler);
      window.clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [heroRef]);
}
