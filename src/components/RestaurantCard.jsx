import { ArrowUpRight, Clock3, MapPin, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import SafeImage from "./SafeImage.jsx";

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="restaurant-card">
      <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card-link">
        <div className="restaurant-image">
          <SafeImage
            src={restaurant.image}
            alt={restaurant.imageAlt || restaurant.name}
            className="restaurant-card-img"
          />
          <span className="image-pill">
            <Clock3 size={11} /> {restaurant.prepTime} prep
          </span>
          <span className="rating-pill">
            <Star size={11} fill="currentColor" /> {restaurant.rating} · sample
          </span>
          <span className="restaurant-offer">{restaurant.offer}</span>
        </div>
        <div className="restaurant-details">
          <div className="restaurant-heading">
            <div>
              <h3>{restaurant.name}</h3>
              <p>
                {restaurant.cuisine} <span>·</span> {restaurant.distance}
              </p>
            </div>
            <span className="pickup-badge">
              <Zap size={11} fill="currentColor" /> Counter #{restaurant.counter || "01"}
            </span>
          </div>
          <div className="restaurant-footer">
            <span>
              <MapPin size={12} /> {restaurant.badge}
            </span>
            <span className="view-menu-cta">
              View Menu <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
