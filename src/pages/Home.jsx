import { ArrowRight, Clock3, Flame, MapPin, Search, Sparkles, Utensils } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import FoodCard from "../components/FoodCard.jsx";
import Navbar from "../components/Navbar.jsx";
import RestaurantCard from "../components/RestaurantCard.jsx";
import { menuItems } from "../data/menu.js";
import { restaurants } from "../data/restaurants.js";
import { usePickupLocation } from "../context/PickupContext.jsx";

const categories = [
  { label: "Biryani", icon: "🍛" },
  { label: "Tiffin", icon: "🥞" },
  { label: "Meals", icon: "🍱" },
  { label: "Snacks", icon: "☕" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { pickupLocation } = usePickupLocation();
  const query = search.trim().toLowerCase();
  const visibleDishes = useMemo(
    () =>
      menuItems.filter((item) => {
        const matchesCategory = category === "All" || item.category === category;
        const matchesQuery =
          !query ||
          `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
      }),
    [category, query],
  );
  const visibleRestaurants = useMemo(
    () =>
      restaurants.filter((restaurant) =>
        !query || `${restaurant.name} ${restaurant.cuisine}`.toLowerCase().includes(query),
      ),
    [query],
  );

  return (
    <>
      <Navbar searchValue={search} onSearch={setSearch} onCategory={setCategory} selectedCategory={category} />
      <main className="page-shell home-page">
        <section className="pickup-summary">
          <div className="pickup-icon"><Utensils size={18} /></div>
          <div>
            <small>Pickup from</small>
            <strong><MapPin size={13} /> {pickupLocation}</strong>
          </div>
          <span className="ready-chip"><Flame size={12} fill="currentColor" /> Ready in 10–15m</span>
        </section>

        <section className="hero-banner">
          <div className="hero-copy">
            <span className="hero-eyebrow"><ZapIcon /> ZERO WAITING</span>
            <h1>Skip the counter queue!</h1>
            <p>Pre-order now & grab hot, freshly made food on your commute.</p>
            <Link to="/restaurant/royal-biryani" className="hero-link">Explore Express Stalls <ArrowRight size={14} /></Link>
          </div>
          <span className="hero-bag"><Utensils size={34} /></span>
        </section>

        <div className="category-row" aria-label="Food categories">
          {categories.map((item) => (
            <button
              key={item.label}
              className={`category-chip${category === item.label ? " selected" : ""}`}
              onClick={() => setCategory(category === item.label ? "All" : item.label)}
            >
              <span>{item.icon}</span>{item.label}
            </button>
          ))}
        </div>

        <section className="section-block">
          <div className="section-heading">
            <div><span className="section-kicker">Fresh picks, fast</span><h2>Popular Dishes</h2></div>
            <button className="see-all" onClick={() => setCategory("All")}>See All <ArrowRight size={13} /></button>
          </div>
          {visibleDishes.length ? (
            <div className="food-grid">
              {visibleDishes.map((item) => <FoodCard key={item.id} item={item} />)}
            </div>
          ) : <p className="empty-search"><Search size={16} /> No dishes match your search.</p>}
        </section>

        <section className="section-block restaurants-block">
          <div className="section-heading">
            <div><span className="section-kicker">Good food around you</span><h2>Nearby Restaurants</h2></div>
            <span className="ready-label"><span /> Pickup Ready</span>
          </div>
          <div className="restaurant-filters">
            <span><Clock3 size={12} /> Fastest Prep</span><span>★ Top Rated</span><span>♨ Great Offers</span>
          </div>
          <div className="restaurant-list">
            {visibleRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
            {!visibleRestaurants.length && <p className="empty-search">No restaurants match your search.</p>}
          </div>
        </section>
      </main>
      <BottomNavigation />
    </>
  );
}

function ZapIcon() {
  return <Sparkles size={12} fill="currentColor" />;
}
