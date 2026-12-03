import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./SmoothScroll.jsx";
import SafeImage from "./SafeImage.jsx";

const BURGER_IMAGE =
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90";

export default function HeroFoodVisual() {
  const visualRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (
      !visual ||
      prefersReducedMotion() ||
      !window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches
    ) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      visual.style.setProperty("--food-tilt-x", `${Math.max(-1, Math.min(1, y * -7))}deg`);
      visual.style.setProperty("--food-tilt-y", `${Math.max(-1, Math.min(1, x * 9))}deg`);
    };

    const resetTilt = () => {
      visual.style.setProperty("--food-tilt-x", "0deg");
      visual.style.setProperty("--food-tilt-y", "0deg");
    };

    visual.addEventListener("pointermove", handlePointerMove, { passive: true });
    visual.addEventListener("pointerleave", resetTilt);
    return () => {
      visual.removeEventListener("pointermove", handlePointerMove);
      visual.removeEventListener("pointerleave", resetTilt);
    };
  }, []);

  return (
    <div ref={visualRef} className="hero-food-scene">
      <div className="hero-food-aura" aria-hidden="true" />
      <SafeImage
        className="hero-food-image"
        src={BURGER_IMAGE}
        alt="Quick Pickup burger"
        loading="eager"
      />
      <span className="hero-food-caption" aria-hidden="true">
        <span>THE QUICK PICKUP CLASSIC</span>
        <strong>Made fresh. Ready fast.</strong>
      </span>
    </div>
  );
}
