import { useEffect, useState } from "react";
import { ShoppingBag, Zap } from "lucide-react";
import "../styles/loading-screen.css";

export default function LoadingScreen({ onComplete }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = prefersReducedMotion ? 1500 : 4100;
    const exitTimer = window.setTimeout(
      () => setIsExiting(true),
      duration - 420,
    );
    const completeTimer = window.setTimeout(() => onComplete?.(), duration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`brand-intro${isExiting ? " brand-intro--exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Quick Pickup loading"
    >
      <div className="brand-intro__ambience" aria-hidden="true" />
      <svg
        className="brand-intro__swoosh"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMinYMin meet"
        aria-hidden="true"
      >
        <path
          d="M-120 36C41 28 142 81 194 177c48 89 72 163 176 199 91 32 189 23 292 87"
          pathLength="1"
        />
      </svg>

      <div className="brand-intro__content">
        <div className="brand-intro__mark" aria-hidden="true">
          <ShoppingBag className="brand-intro__bag" size={31} strokeWidth={2.2} />
          <Zap className="brand-intro__bolt" size={14} fill="currentColor" strokeWidth={1.8} />
        </div>
        <h1 className="brand-intro__wordmark">
          <span>Quick</span>
          <strong>Pickup</strong>
        </h1>
        <p className="brand-intro__tagline">
          Order ahead · Skip the queue · Pick up fresh
        </p>
      </div>
    </div>
  );
}
