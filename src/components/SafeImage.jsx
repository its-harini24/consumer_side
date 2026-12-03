import { UtensilsCrossed } from "lucide-react";
import { useState } from "react";

export default function SafeImage({ src, alt, className = "", loading = "lazy" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`safe-image-fallback ${className}`}
        role="img"
        aria-label={`${alt || "Food"} photo unavailable`}
      >
        <UtensilsCrossed className="safe-image-fallback-art" size={24} aria-hidden="true" />
        <span className="safe-image-fallback-label" aria-hidden="true">Photo unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
