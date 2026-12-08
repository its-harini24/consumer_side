import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  announceOrderPlaced,
  beginOrderCelebrationAudio,
  playOrderChime,
  playWokWhoosh,
  startFireSound,
  stopFireSound,
  stopOrderCelebrationAudio,
} from "../utils/orderCelebrationAudio.js";
import "../styles/order-celebration.css";

const sparks = [
  { left: "14%", top: "51%", delay: "0s" },
  { left: "22%", top: "34%", delay: "0.18s" },
  { left: "31%", top: "23%", delay: "0.42s" },
  { left: "42%", top: "38%", delay: "0.08s" },
  { left: "55%", top: "27%", delay: "0.55s" },
  { left: "67%", top: "40%", delay: "0.28s" },
  { left: "76%", top: "25%", delay: "0.66s" },
  { left: "85%", top: "48%", delay: "0.36s" },
  { left: "18%", top: "66%", delay: "0.6s" },
  { left: "80%", top: "63%", delay: "0.12s" },
];

const flames = [
  { left: "3%", height: "64%", delay: "0s" },
  { left: "13%", height: "91%", delay: "0.18s" },
  { left: "25%", height: "73%", delay: "0.34s" },
  { left: "36%", height: "100%", delay: "0.08s" },
  { left: "48%", height: "76%", delay: "0.28s" },
  { left: "59%", height: "96%", delay: "0.42s" },
  { left: "71%", height: "68%", delay: "0.12s" },
  { left: "83%", height: "88%", delay: "0.32s" },
  { left: "94%", height: "60%", delay: "0.24s" },
];

export default function OrderCelebration({ order, onComplete }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    beginOrderCelebrationAudio(order.id);

    const whooshTimer = window.setTimeout(() => playWokWhoosh(order.id), 300);
    const fireTimer = window.setTimeout(() => startFireSound(order.id), 900);
    const voiceTimer = window.setTimeout(() => {
      stopFireSound(order.id);
      announceOrderPlaced(order.id);
    }, 1500);
    const chimeTimer = window.setTimeout(() => playOrderChime(order.id), 3450);
    const completeTimer = window.setTimeout(onComplete, 4500);

    return () => {
      window.clearTimeout(whooshTimer);
      window.clearTimeout(fireTimer);
      window.clearTimeout(voiceTimer);
      window.clearTimeout(chimeTimer);
      window.clearTimeout(completeTimer);
      stopOrderCelebrationAudio(order.id);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, order.id]);

  return (
    <div
      ref={dialogRef}
      className="order-celebration"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-celebration-title"
      aria-describedby="order-celebration-description"
      tabIndex={-1}
    >
      <div className="order-celebration__scrim" />
      <div className="order-celebration__glow" aria-hidden="true" />
      <div className="order-celebration__scene" aria-hidden="true">
        <div className="order-celebration__flames">
          {flames.map((flame, index) => (
            <span
              className="order-celebration__flame"
              key={index}
              style={{
                left: flame.left,
                height: flame.height,
                animationDelay: `calc(900ms + ${flame.delay})`,
              }}
            />
          ))}
        </div>
        <div className="order-celebration__steam">
          <span />
          <span />
          <span />
        </div>
        {sparks.map((spark, index) => (
          <span
            className="order-celebration__spark"
            key={index}
            style={{
              left: spark.left,
              top: spark.top,
              animationDelay: `calc(900ms + ${spark.delay})`,
            }}
          />
        ))}
        <img
          className="order-celebration__wok"
          src={`${import.meta.env.BASE_URL}images/order-celebration-wok.svg`}
          alt=""
          draggable="false"
        />
      </div>

      <div className="order-celebration__copy">
        <span className="order-celebration__success">
          <CheckCircle2 size={16} strokeWidth={2.5} />
          Order confirmed
        </span>
        <h1 id="order-celebration-title">
          ORDER <strong>PLACED!</strong>
        </h1>
        <p id="order-celebration-description">
          We&apos;re getting your meal ready, {order.customer?.name?.split(" ")[0] || "Foodie"}.
        </p>
        <span className="order-celebration__order-id">ORDER {order.id}</span>
      </div>
    </div>
  );
}
