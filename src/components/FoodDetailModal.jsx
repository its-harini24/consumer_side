import { Clock3, Minus, Plus, UtensilsCrossed, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRatingSummary } from "../data/sampleRatings.js";
import { useProfile } from "../context/ProfileContext.jsx";
import { canSubmitDemoReview, getReviewerKey, useReviews } from "../context/ReviewContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import RatingDisplay from "./RatingDisplay.jsx";
import SafeImage from "./SafeImage.jsx";

export default function FoodDetailModal({
  item,
  quantity,
  onAdd,
  onDecrease,
  onIncrease,
  onClose,
}) {
  const { profile } = useProfile();
  const { reviews, submitReview, deleteReview } = useReviews();
  const { showToast } = useToast();
  const customerReviews = reviews
    .filter((review) => review.foodId === item.id)
    .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt));
  const reviewerKey = getReviewerKey(profile);
  const ownReview = customerReviews.find((review) => review.reviewerKey === reviewerKey);
  const ratingSummary = getRatingSummary(item, customerReviews);
  const canReview = canSubmitDemoReview(profile);
  const [rating, setRating] = useState(ownReview?.rating ?? 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState(ownReview?.reviewText ?? "");
  const [reviewError, setReviewError] = useState("");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    setRating(ownReview?.rating ?? 0);
    setReviewText(ownReview?.reviewText ?? "");
  }, [ownReview?.id, ownReview?.rating, ownReview?.reviewText]);

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    setReviewError("");
    try {
      submitReview(item.id, rating, reviewText);
      showToast(ownReview ? "Demo review updated in this browser" : "Demo review saved in this browser");
    } catch (error) {
      setReviewError(error.message);
    }
  };

  const handleReviewDelete = () => {
    deleteReview(item.id);
    setRating(0);
    setReviewText("");
    setReviewError("");
    showToast("Demo review removed from this browser", "info");
  };

  return (
    <div
      className="food-detail-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`food-detail-title-${item.id}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="food-detail-sheet" data-lenis-prevent>
        <button
          type="button"
          className="food-detail-close"
          onClick={onClose}
          aria-label="Close dish details"
        >
          <X size={19} />
        </button>

        <div className="food-detail-image-wrap">
          <SafeImage src={item.image} alt={item.imageAlt || item.name} />
          <span className="food-detail-veg">
            <span className={item.veg ? "is-veg" : "is-non-veg"} />
            {item.veg ? "Vegetarian" : "Non-vegetarian"}
          </span>
        </div>

        <div className="food-detail-copy">
          <div className="food-detail-meta">
            <span>{item.category}</span>
            <span><Clock3 size={13} /> {item.prepTime}</span>
            <span className="food-detail-rating">
              <RatingDisplay summary={ratingSummary} compact />
            </span>
          </div>
          <h2 id={`food-detail-title-${item.id}`}>{item.name}</h2>
          <p>{item.description}</p>

          {Array.isArray(item.ingredients) && item.ingredients.length > 0 && (
            <div className="food-detail-ingredients">
              <h3><UtensilsCrossed size={14} /> Ingredients</h3>
              <p>{item.ingredients.join(" · ")}</p>
            </div>
          )}

          <section className="food-reviews" aria-labelledby={`food-reviews-title-${item.id}`}>
            <div className="food-reviews-heading">
              <div>
                <span className="section-kicker">Rating preview</span>
                <h3 id={`food-reviews-title-${item.id}`}>Ratings &amp; reviews</h3>
              </div>
              <RatingDisplay summary={ratingSummary} />
            </div>

            <p className="review-demo-notice">
              Sample ratings are illustrative. Reviews you submit are stored only in this browser;
              this demo does not provide verified authentication or shared customer data.
            </p>

            <div className="review-distribution" aria-label="Sample star rating distribution">
              {ratingSummary.distribution.map((row) => (
                <div className="review-distribution-row" key={row.rating}>
                  <span>{row.rating} star{row.rating === 1 ? "" : "s"}</span>
                  <span className="review-distribution-track">
                    <span style={{ width: `${row.percentage}%` }} />
                  </span>
                  <span>{row.percentage}%</span>
                </div>
              ))}
            </div>

            <div className="customer-review-list">
              <h4>Customer comments</h4>
              {customerReviews.length ? (
                customerReviews.map((review) => (
                  <article className="customer-review" key={review.id}>
                    <div className="customer-review-heading">
                      <strong>{review.reviewerName} <span>· local demo</span></strong>
                      <span aria-label={`${review.rating} out of 5 stars`}>
                        {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                      </span>
                    </div>
                    <p>{review.reviewText}</p>
                    <time dateTime={review.updatedAt}>
                      {new Date(review.updatedAt).toLocaleDateString()}
                    </time>
                    {review.reviewerKey === reviewerKey && (
                      <button
                        type="button"
                        className="text-button review-delete-button"
                        onClick={handleReviewDelete}
                      >
                        Delete my review
                      </button>
                    )}
                  </article>
                ))
              ) : (
                <p className="review-empty-state">
                  No customer comments have been submitted in this browser yet.
                </p>
              )}
            </div>

            <div className="review-form-section">
              <h4>{ownReview ? "Edit your review" : "Write a review"}</h4>
              {canReview ? (
                <form className="food-review-form" onSubmit={handleReviewSubmit} noValidate>
                  <div
                    className="review-star-picker"
                    role="group"
                    aria-label="Choose a rating from 1 to 5 stars"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {Array.from({ length: 5 }, (_, index) => {
                      const value = index + 1;
                      return (
                        <button
                          type="button"
                          key={value}
                          className={(hoverRating || rating) >= value ? "is-active" : ""}
                          aria-label={`${value} star${value === 1 ? "" : "s"}`}
                          aria-pressed={rating === value}
                          onMouseEnter={() => setHoverRating(value)}
                          onFocus={() => setHoverRating(value)}
                          onBlur={() => setHoverRating(0)}
                          onClick={() => {
                            setRating(value);
                            setReviewError("");
                          }}
                        >
                          ★
                        </button>
                      );
                    })}
                  </div>
                  <label className="review-text-label">
                    Your comment
                    <textarea
                      value={reviewText}
                      minLength={10}
                      maxLength={500}
                      rows={3}
                      placeholder="Write 10–500 characters"
                      onChange={(event) => {
                        setReviewText(event.target.value);
                        setReviewError("");
                      }}
                    />
                    <small>{reviewText.length}/500</small>
                  </label>
                  {reviewError && <p className="form-error" role="alert">{reviewError}</p>}
                  <button type="submit" className="primary-button">
                    {ownReview ? "Update local review" : "Submit local review"}
                  </button>
                </form>
              ) : (
                <p className="review-signin-prompt">
                  {profile.isSignedIn
                    ? "Set a name in your "
                    : "Sign in to your "}
                  <Link to="/profile">local profile</Link>
                  {" before leaving a demo review."}
                </p>
              )}
            </div>
          </section>

          <div className="food-detail-actions">
            <strong>₹{item.price}</strong>
            {item.available === false ? (
              <span className="food-detail-unavailable">Currently unavailable</span>
            ) : quantity > 0 ? (
              <div className="food-detail-stepper" aria-label={`Quantity of ${item.name}`}>
                <button type="button" onClick={onDecrease} aria-label={`Decrease ${item.name}`}>
                  <Minus size={15} />
                </button>
                <span>{quantity}</span>
                <button type="button" onClick={onIncrease} aria-label={`Increase ${item.name}`}>
                  <Plus size={15} />
                </button>
              </div>
            ) : (
              <button type="button" className="food-detail-add" onClick={onAdd}>
                <Plus size={16} /> Add to bag
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
