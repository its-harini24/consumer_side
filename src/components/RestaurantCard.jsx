import { ArrowUpRight, Clock3, MapPin, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="restaurant-card">
      <div className="restaurant-image">
        <img src={restaurant.image} alt={restaurant.name} />
        <span className="image-pill"><Clock3 size={11} /> {restaurant.prepTime} prep</span>
        <span className="rating-pill"><Star size={11} fill="currentColor" /> {restaurant.rating} ({restaurant.reviews})</span>
        <span className="restaurant-offer">{restaurant.offer}</span>
      </div>
      <div className="restaurant-details">
        <div className="restaurant-heading">
          <div>
            <h3>{restaurant.name}</h3>
            <p>{restaurant.cuisine} <span>·</span> {restaurant.distance}</p>
          </div>
          <span className="pickup-badge"><Zap size={11} fill="currentColor" /> Ready</span>
        </div>
        <div className="restaurant-footer">
          <span><MapPin size={12} /> {restaurant.badge}</span>
          <Link to={`/restaurant/${restaurant.id}`}>View Menu <ArrowUpRight size={13} /></Link>
        </div>
      </div>
    </article>
  );
}
