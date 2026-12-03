import { Clock3, Eye, Heart, Minus, Plus } from "lucide-react";
import { useState } from "react";
import SafeImage from "./SafeImage.jsx";
import FoodDetailModal from "./FoodDetailModal.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useProfile } from "../context/ProfileContext.jsx";
import { useReviews } from "../context/ReviewContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import RatingDisplay from "./RatingDisplay.jsx";
import { getRatingSummary } from "../data/sampleRatings.js";

export default function FoodCard({ item }) {
  const { addItem, setQuantity, items } = useCart();
  const { isFavorite, toggleFavorite } = useProfile();
  const { reviews } = useReviews();
  const { showToast } = useToast();
  const [popping, setPopping] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const quantity = items.find((entry) => entry.id === item.id)?.quantity ?? 0;
  const liked = isFavorite(item.id);
  const available = item.available !== false;
  const itemReviews = reviews.filter((review) => review.foodId === item.id);
  const ratingSummary = getRatingSummary(item, itemReviews);

  const triggerPop = () => {
    setPopping(true);
    window.setTimeout(() => setPopping(false), 260);
  };

  const handleAdd = () => {
    if (!available) return;
    addItem(item);
    triggerPop();
    showToast(`Added ${item.name} to cart`);
  };

  const handleDecrease = () => {
    const nextQty = quantity - 1;
    setQuantity(item.id, nextQty);
    if (nextQty <= 0) {
      showToast(`Removed ${item.name} from cart`, "info");
    }
  };

  const handleIncrease = () => {
    setQuantity(item.id, quantity + 1);
    triggerPop();
  };

  const handleFavorite = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const added = toggleFavorite(item.id);
    showToast(
      added ? `Saved ${item.name} to favorites` : `Removed ${item.name} from favorites`,
      "info",
    );
  };

  return (
    <>
      <article className={`food-card${!available ? " is-unavailable" : ""}`}>
        <div className="food-image-wrap">
          <SafeImage src={item.image} alt={item.name} className="food-card-img" />
          <button
            type="button"
            className="food-details-trigger"
            onClick={() => setDetailsOpen(true)}
            aria-label={`View details for ${item.name}`}
          >
            <Eye size={14} /> Quick view
          </button>
          <span className="image-pill">
            <Clock3 size={11} /> {item.prepTime}
          </span>
          <span className="rating-pill">
            <RatingDisplay summary={ratingSummary} compact />
          </span>
          <button
            type="button"
            className={`wishlist-button${liked ? " liked" : ""}`}
            onClick={handleFavorite}
            aria-label={liked ? `Remove ${item.name} from favorites` : `Add ${item.name} to favorites`}
            aria-pressed={liked}
          >
            <Heart size={14} fill={liked ? "currentColor" : "none"} />
          </button>
          <span
            className={`diet-badge ${item.veg ? "veg" : "non-veg"}`}
            title={item.veg ? "Vegetarian" : "Non-Vegetarian"}
          >
            <span />
          </span>
        </div>

        <div className="food-card-content">
          <div className="food-card-meta-row">
            <span className="food-category-tag">{item.category}</span>
            <span className={`availability-tag${available ? " ready" : " sold-out"}`}>
              {available ? "Available" : "Sold Out"}
            </span>
          </div>

          <h3 title={item.name}>{item.name}</h3>
          <p title={item.description}>{item.description}</p>

          <div className="food-card-bottom">
            <strong>₹{item.price}</strong>
            {!available ? (
              <span className="unavailable-chip">Unavailable</span>
            ) : quantity > 0 ? (
              <div
                className={`card-stepper${popping ? " is-popping" : ""}`}
                aria-label={`Quantity of ${item.name}`}
              >
                <button type="button" onClick={handleDecrease} aria-label={`Decrease ${item.name}`}>
                  <Minus size={13} />
                </button>
                <span>{quantity}</span>
                <button type="button" onClick={handleIncrease} aria-label={`Increase ${item.name}`}>
                  <Plus size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={`add-pill-button${popping ? " is-popping" : ""}`}
                onClick={handleAdd}
                aria-label={`Add ${item.name} to cart`}
              >
                <Plus size={14} /> Add
              </button>
            )}
          </div>
        </div>
      </article>
      {detailsOpen && (
        <FoodDetailModal
          item={item}
          quantity={quantity}
          onAdd={handleAdd}
          onDecrease={handleDecrease}
          onIncrease={handleIncrease}
          onClose={() => setDetailsOpen(false)}
        />
      )}
    </>
  );
}
