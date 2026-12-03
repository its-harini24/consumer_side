import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const MASCOT_IMAGE = "/images/quick-pickup-loading-mascot.png";

function AnimatedWord({ word, className }) {
  return (
    <span className={`loading-word ${className}`} aria-hidden="true">
      {Array.from(word).map((letter, index) => (
        <span className="loading-letter" key={`${word}-${index}`}>
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function LoadingScreen({ onComplete }) {
  const rootRef = useRef(null);
  const mascotRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const mascot = mascotRef.current;
    if (!root || !mascot) return undefined;

    let disposed = false;
    let started = false;
    let context;
    let pointerHandler;
    let pointerLeaveHandler;
    let imageLoadFailed = false;
    const handleImageError = () => {
      if (disposed) return;
      imageLoadFailed = true;
      mascot.hidden = true;
      startIntro();
    };

    const startIntro = () => {
      if (disposed || started) return;
      started = true;

      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        onComplete?.();
        return;
      }

      context = gsap.context(() => {
        const image = mascotRef.current;
        const quickLetters = root.querySelectorAll(".loading-word--quick .loading-letter");
        const pickupLetters = root.querySelectorAll(".loading-word--pickup .loading-letter");
        const tagline = root.querySelector(".loading-tagline");
        const status = root.querySelector(".loading-status-row");
        const statusDot = root.querySelector(".loading-status-dot");
        const statusText = root.querySelector(".loading-status-message");
        const progress = root.querySelector(".loading-progress-fill");
        const progressValue = root.querySelector(".loading-progress-value");
        const progressMeter = root.querySelector(".loading-meter");
        const trails = root.querySelectorAll(".loading-trail");
        const arcs = root.querySelectorAll(".loading-trail--arc");
        const particles = root.querySelectorAll(".loading-particle");
        const glows = root.querySelectorAll(".loading-glow");
        const content = root.querySelector(".loading-content");
        const lockup = root.querySelector(".loading-brand-lockup");

        gsap.set(root, { autoAlpha: 0 });
        gsap.set(lockup, { opacity: 0, y: 18, scale: 0.96 });
        gsap.set(image, {
          opacity: 0,
          y: 34,
          scale: 0.78,
          rotation: 2,
          rotationX: -7,
          transformOrigin: "50% 56%",
        });
        gsap.set([...quickLetters, ...pickupLetters], {
          opacity: 0,
          y: 24,
          filter: "blur(7px)",
        });
        gsap.set([tagline, status], { opacity: 0, y: 10 });
        gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(glows, { opacity: 0, scale: 0.78 });
        gsap.set(trails, { opacity: 0 });
        gsap.set(particles, { opacity: 0, scale: 0.6 });

        const intro = gsap.timeline({
          onComplete: () => {
            if (!disposed) onComplete?.();
          },
        });
        const updateProgress = () => {
          const value = Math.round(intro.progress() * 100);
          progress.style.transform = `scaleX(${value / 100})`;
          progressValue.textContent = `${value}%`;
          progressMeter.setAttribute("aria-valuenow", String(value));
          statusText.textContent = imageLoadFailed
            ? "MASCOT IMAGE UNAVAILABLE"
            : value < 32
              ? "MEETING YOUR MASCOT"
              : value < 66
                ? "QUICK PICKUP IS ON THE MOVE"
                : value < 94
                  ? "SETTING THE SCENE"
                  : "READY WHEN YOU ARE";
        };
        intro.eventCallback("onUpdate", updateProgress);
        intro
          .to(root, { autoAlpha: 1, duration: 0.42, ease: "power2.out" }, 0)
          .to(lockup, { opacity: 1, y: 0, scale: 1, duration: 0.68, ease: "power3.out" }, 0.12)
          .to(glows[0], { opacity: 0.82, scale: 1, duration: 0.68, ease: "power2.out" }, 0.04)
          .to(glows[1], { opacity: 0.68, scale: 1, duration: 0.78, ease: "power2.out" }, 0.08)
          .to(glows[2], { opacity: 0.58, scale: 1, duration: 0.8, ease: "power2.out" }, 0.12)
          .to(
            image,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotation: 0,
              rotationX: 0,
              duration: 1.02,
              ease: "back.out(1.18)",
            },
            0.14,
          )
          .to(trails, { opacity: 0.82, duration: 0.42, stagger: 0.08, ease: "power1.out" }, 0.25)
          .to(particles, { opacity: 0.9, scale: 1, duration: 0.46, stagger: 0.1, ease: "back.out(2)" }, 0.32)
          .to(quickLetters, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.42,
            stagger: 0.038,
            ease: "power3.out",
          }, 0.78)
          .to(pickupLetters, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.44,
            stagger: 0.04,
            ease: "back.out(1.25)",
          }, 1.06)
          .to(tagline, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 1.46)
          .to(status, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 1.58)
          .to({}, { duration: 0.42 }, 2.05)
          .call(() => gsap.killTweensOf(image), [], 2.44)
          .to(image, { y: -24, scale: 0.76, opacity: 0, duration: 0.42, ease: "power2.in" }, 2.5)
          .to(lockup, { y: -16, opacity: 0, duration: 0.4, ease: "power2.in" }, 2.5)
          .to(content, { y: -12, opacity: 0, duration: 0.34, ease: "power2.in" }, 2.53)
          .to(glows, { opacity: 0, scale: 1.32, duration: 0.48, ease: "power2.in" }, 2.48)
          .to(root, { autoAlpha: 0, duration: 0.48, ease: "power2.inOut" }, 2.62);

        gsap.to(image, {
          y: -8,
          rotation: 0.6,
          duration: 1.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.2,
        });
        trails.forEach((trail, index) => {
          gsap.to(trail, {
            x: index % 2 === 0 ? -12 : 12,
            opacity: 0.28,
            duration: 0.9 + index * 0.12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 0.72 + index * 0.08,
          });
        });
        arcs.forEach((arc, index) => {
          gsap.to(arc, {
            rotation: index === 0 ? 360 : -360,
            duration: index === 0 ? 7 : 9,
            repeat: -1,
            ease: "none",
            delay: 0.2,
          });
        });
        particles.forEach((particle, index) => {
          gsap.to(particle, {
            x: index % 2 === 0 ? -9 : 9,
            y: index % 3 === 0 ? -12 : 12,
            opacity: 0.3,
            scale: 0.82,
            duration: 1.05 + (index % 3) * 0.14,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 0.72 + index * 0.06,
          });
        });
        gsap.to(statusDot, {
          scale: 1.45,
          opacity: 0.58,
          duration: 0.55,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        const quickTiltX = gsap.quickTo(image, "rotationX", {
          duration: 0.65,
          ease: "power3.out",
        });
        const quickTiltY = gsap.quickTo(image, "rotationY", {
          duration: 0.65,
          ease: "power3.out",
        });
        pointerHandler = (event) => {
          if (event.pointerType === "touch") return;
          const bounds = root.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          quickTiltX(Math.max(-8, Math.min(8, -y * 8)));
          quickTiltY(Math.max(-10, Math.min(10, x * 10)));
        };
        pointerLeaveHandler = () => {
          quickTiltX(0);
          quickTiltY(0);
        };
        root.addEventListener("pointermove", pointerHandler, { passive: true });
        root.addEventListener("pointerleave", pointerLeaveHandler);
      }, root);
    };

    if (mascot.complete) {
      const decoded = typeof mascot.decode === "function" ? mascot.decode() : Promise.resolve();
      decoded.then(startIntro).catch(() => {
        handleImageError();
      });
    } else {
      mascot.addEventListener("load", startIntro, { once: true });
      mascot.addEventListener("error", handleImageError, { once: true });
    }

    return () => {
      disposed = true;
      mascot.removeEventListener("load", startIntro);
      mascot.removeEventListener("error", handleImageError);
      root.removeEventListener("pointermove", pointerHandler);
      root.removeEventListener("pointerleave", pointerLeaveHandler);
      context?.revert();
    };
  }, [onComplete]);

  return (
    <div
      className="loading-screen"
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Preparing your Quick Pickup experience"
    >
      <div className="loading-atmosphere" aria-hidden="true" />
      <div className="loading-glow loading-glow--orange" aria-hidden="true" />
      <div className="loading-glow loading-glow--pink" aria-hidden="true" />
      <div className="loading-glow loading-glow--yellow" aria-hidden="true" />

      <div className="loading-content">
        <div className="loading-brand-lockup">
          <div className="loading-stage" aria-hidden="true">
            <div className="loading-trails">
              <span className="loading-trail loading-trail--arc" />
              <span className="loading-trail loading-trail--arc loading-trail--arc-secondary" />
              <span className="loading-trail loading-trail--orange" />
              <span className="loading-trail loading-trail--pink" />
              <span className="loading-trail loading-trail--yellow" />
              <span className="loading-particle loading-particle--one">✦</span>
              <span className="loading-particle loading-particle--two">✦</span>
              <span className="loading-particle loading-particle--three">·</span>
              <span className="loading-particle loading-particle--four">✦</span>
            </div>
            <img ref={mascotRef} className="loading-food-image" src={MASCOT_IMAGE} alt="" decoding="async" />
          </div>

          <div className="loading-brand-copy">
            <h1 className="loading-wordmark" aria-label="Quick Pickup">
              <AnimatedWord word="QUICK" className="loading-word--quick" />
              <AnimatedWord word="PICKUP" className="loading-word--pickup" />
            </h1>

            <p className="loading-tagline">GOOD FOOD. ZERO WAIT.</p>
          </div>
        </div>

        <div
          className="loading-meter"
          role="progressbar"
          aria-label="Quick Pickup brand introduction"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
        >
          <div className="loading-progress-track">
            <div className="loading-progress-fill" />
          </div>
          <div className="loading-status-row">
            <span className="loading-status-copy">
              <span className="loading-status-dot" />
              <span className="loading-status-message">LOADING MASCOT</span>
            </span>
            <span className="loading-progress-value">0%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
