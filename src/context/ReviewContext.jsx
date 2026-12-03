import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useProfile } from "./ProfileContext.jsx";
import { readStorage, writeStorage } from "../utils/storage.js";

const ReviewContext = createContext(null);
const STORAGE_KEY = "quick-pickup-demo-reviews";

function readReviews() {
  const stored = readStorage(STORAGE_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (review) =>
      review &&
      typeof review.foodId === "string" &&
      Number.isInteger(review.rating) &&
      review.rating >= 1 &&
      review.rating <= 5 &&
      typeof review.reviewText === "string" &&
      typeof review.reviewerKey === "string" &&
      typeof review.reviewerName === "string" &&
      typeof review.updatedAt === "string",
  );
}

export function getReviewerKey(profile) {
  const name = profile?.name?.trim();
  if (!name || name.toLowerCase() === "quick pickup guest") return "";
  if (profile.email?.trim()) return `email:${profile.email.trim().toLowerCase()}`;
  if (profile.phone?.trim()) return `phone:${profile.phone.replace(/\D/g, "")}`;
  return `name:${name.toLowerCase()}`;
}

export function canSubmitDemoReview(profile) {
  return Boolean(profile?.isSignedIn && getReviewerKey(profile));
}

export function ReviewProvider({ children }) {
  const { profile } = useProfile();
  const [reviews, setReviews] = useState(readReviews);

  useEffect(() => writeStorage(STORAGE_KEY, reviews), [reviews]);

  useEffect(() => {
    const syncReviews = (event) => {
      if (event.key !== STORAGE_KEY) return;
      setReviews(readReviews());
    };

    window.addEventListener("storage", syncReviews);
    return () => window.removeEventListener("storage", syncReviews);
  }, []);

  const submitReview = useCallback(
    (foodId, rating, reviewText) => {
      if (!canSubmitDemoReview(profile)) {
        throw new Error("Set up a local profile before adding a demo review.");
      }

      const normalizedRating = Number(rating);
      const normalizedText = reviewText.trim();
      if (!Number.isInteger(normalizedRating) || normalizedRating < 1 || normalizedRating > 5) {
        throw new Error("Choose a rating from 1 to 5 stars.");
      }
      if (normalizedText.length < 10 || normalizedText.length > 500) {
        throw new Error("Review text must be between 10 and 500 characters.");
      }

      const reviewerKey = getReviewerKey(profile);
      const existingReview = reviews.find(
        (review) => review.foodId === foodId && review.reviewerKey === reviewerKey,
      );
      const timestamp = new Date().toISOString();
      const nextReview = {
        id: existingReview?.id ?? `${foodId}-${Date.now()}`,
        foodId,
        rating: normalizedRating,
        reviewText: normalizedText,
        reviewerKey,
        reviewerName: profile.name.trim(),
        createdAt: existingReview?.createdAt ?? timestamp,
        updatedAt: timestamp,
      };

      setReviews((current) => {
        const index = current.findIndex(
          (review) => review.foodId === foodId && review.reviewerKey === reviewerKey,
        );
        if (index < 0) return [...current, nextReview];
        return current.map((review, reviewIndex) =>
          reviewIndex === index ? nextReview : review,
        );
      });

      return nextReview;
    },
    [profile, reviews],
  );

  const deleteReview = useCallback(
    (foodId) => {
      const reviewerKey = getReviewerKey(profile);
      if (!reviewerKey) return;
      setReviews((current) =>
        current.filter(
          (review) => review.foodId !== foodId || review.reviewerKey !== reviewerKey,
        ),
      );
    },
    [profile],
  );

  const value = useMemo(
    () => ({ reviews, submitReview, deleteReview }),
    [reviews, submitReview, deleteReview],
  );

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>;
}

export function useReviews() {
  const context = useContext(ReviewContext);
  if (!context) throw new Error("useReviews must be used within ReviewProvider");
  return context;
}
