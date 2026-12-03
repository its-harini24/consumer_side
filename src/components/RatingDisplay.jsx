function RatingStars({ rating }) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));

  return (
    <span
      className="rating-stars"
      role="img"
      aria-label={`${safeRating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, safeRating - index));
        return (
          <span
            key={index}
            className="rating-star"
            style={{ "--star-fill": `${fill * 100}%` }}
            aria-hidden="true"
          >
            ★
          </span>
        );
      })}
    </span>
  );
}

export default function RatingDisplay({ summary, compact = false }) {
  if (!summary?.count) {
    return (
      <span className={`rating-display${compact ? " is-compact" : ""} is-empty`}>
        <span aria-hidden="true">☆☆☆☆☆</span>
        <span>No ratings yet</span>
      </span>
    );
  }

  const fullCountLabel =
    summary.customerCount > 0
      ? `${summary.sampleCount} sample · ${summary.customerCount} local`
      : `${summary.sampleCount} sample ratings`;
  const countLabel = compact ? `(${summary.count})` : fullCountLabel;

  return (
    <span
      className={`rating-display${compact ? " is-compact" : ""}`}
      title={`${summary.count} total ratings: ${fullCountLabel}`}
    >
      <RatingStars rating={summary.average} />
      <strong>{summary.average.toFixed(1)}</strong>
      <span className="rating-display-count">{countLabel}</span>
      {compact && summary.sampleCount > 0 && (
        <span className="rating-sample-label">demo</span>
      )}
    </span>
  );
}
