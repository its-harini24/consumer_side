export const SAMPLE_RATING_COUNT = 10;

export function getSampleRatings(item) {
  const value = Number(item.rating);
  if (!Number.isFinite(value) || value < 1 || value > 5) return [];

  const scaledRating = Math.round(value * SAMPLE_RATING_COUNT);
  const fiveStarCount = Math.max(
    0,
    Math.min(SAMPLE_RATING_COUNT, scaledRating - SAMPLE_RATING_COUNT * 4),
  );

  return [
    ...Array(fiveStarCount).fill(5),
    ...Array(SAMPLE_RATING_COUNT - fiveStarCount).fill(4),
  ];
}

export function getRatingSummary(item, customerReviews = []) {
  const sampleRatings = getSampleRatings(item);
  const ratings = [
    ...sampleRatings,
    ...customerReviews.map((review) => Number(review.rating)),
  ].filter((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5);

  const distribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = ratings.filter((value) => value === rating).length;
    return {
      rating,
      count,
      percentage: ratings.length ? Math.round((count / ratings.length) * 100) : 0,
    };
  });

  return {
    average: ratings.length
      ? ratings.reduce((total, rating) => total + rating, 0) / ratings.length
      : 0,
    count: ratings.length,
    sampleCount: sampleRatings.length,
    customerCount: ratings.length - sampleRatings.length,
    distribution,
  };
}
