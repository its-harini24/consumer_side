import { ArrowLeft, ArrowRight, Clock3, MapPin, ShoppingBag, Star, Utensils } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import FoodCard from "../components/FoodCard.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import SafeImage from "../components/SafeImage.jsx";
import { useCart } from "../context/CartContext.jsx";
import { menuItems } from "../data/menu.js";
import { legacyRestaurantAliases, restaurants } from "../data/restaurants.js";

export default function RestaurantMenu() {
  const { restaurantId } = useParams();
  const resolvedRestaurantId = legacyRestaurantAliases[restaurantId] ?? restaurantId;
  const restaurant = restaurants.find((item) => item.id === resolvedRestaurantId) ?? restaurants[0];
  const dishes = useMemo(
    () => menuItems.filter((item) => item.restaurantId === restaurant.id),
    [restaurant.id],
  );
  const categories = useMemo(
    () => ["All", ...new Set(dishes.map((item) => item.category))],
    [dishes],
  );
  const [selectedCat, setSelectedCat] = useState("All");
  const { itemCount, subtotal } = useCart();

  const filteredDishes = useMemo(
    () =>
      selectedCat === "All"
        ? dishes
        : dishes.filter((item) => item.category === selectedCat),
    [dishes, selectedCat],
  );

  return (
    <>
      <Navbar />
      <main className="page-shell detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to discovery
        </Link>

        <div className="menu-hero">
          <SafeImage src={restaurant.image} alt={restaurant.imageAlt || restaurant.name} />
          <div className="menu-hero-content">
            <div className="menu-hero-badges">
              <span className="ready-chip">
                <Clock3 size={12} /> Pickup in {restaurant.prepTime}
              </span>
              <span className="menu-counter-pill">Counter #{restaurant.counter || "01"}</span>
            </div>
            <h1>{restaurant.name}</h1>
            <p>{restaurant.cuisine} · {restaurant.address}</p>
            <span className="menu-hero-meta">
              <MapPin size={13} /> {restaurant.distance} <span className="dot">·</span>{" "}
              <Star size={13} fill="currentColor" /> {restaurant.rating} ({restaurant.reviews} sample)
              <span className="dot">·</span> {restaurant.openHours}
            </span>
          </div>
        </div>

        <div className="section-heading detail-heading">
          <div>
            <span className="section-kicker">Made fresh for you</span>
            <h2>Menu ({filteredDishes.length})</h2>
          </div>
          <span className="ready-label">
            <span /> {restaurant.offer}
          </span>
        </div>

        {categories.length > 2 && (
          <div className="category-row" aria-label="Filter restaurant menu">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-chip${selectedCat === cat ? " selected" : ""}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filteredDishes.length ? (
          <div className="food-grid">
            {filteredDishes.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-orders">
            <Utensils size={24} />
            <p>No dishes available in this category right now.</p>
          </div>
        )}

        {itemCount > 0 ? (
          <Link className="primary-button menu-cart-cta" to="/cart">
            <span>
              <ShoppingBag size={17} /> {itemCount} {itemCount === 1 ? "item" : "items"} in cart
            </span>
            <strong>
              ₹{subtotal} · View Cart <ArrowRight size={16} />
            </strong>
          </Link>
        ) : (
          <Link className="outline-button menu-cart-link" to="/cart">
            <ShoppingBag size={16} /> Go to Cart
          </Link>
        )}
      </main>
      <Footer />
      <BottomNavigation />
    </>
  );
}
