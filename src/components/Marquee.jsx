import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getScrollVelocity, prefersReducedMotion } from "./SmoothScroll.jsx";

/**
 * Infinite marquee whose speed (and direction) reacts to scroll velocity.
 * Static when the user prefers reduced motion.
 */
export default function Marquee({ items, baseSpeed = 0.55 }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return undefined;

    let x = 0;
    const tick = (_time, deltaTime) => {
      const half = track.scrollWidth / 2;
      if (!half) return;
      const frames = deltaTime / 16.667;
      const velocity = getScrollVelocity();
      x -= (baseSpeed + velocity * 0.12) * frames;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px,0,0)`;
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [baseSpeed]);

  const row = items.map((item) => (
    <span className="marquee-item" key={item.label}>
      {item.label}
      <i className="marquee-dot" aria-hidden="true" />
    </span>
  ));

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}
