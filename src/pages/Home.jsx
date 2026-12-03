import {
  ArrowRight,
  Clock3,
  Copy,
  Flame,
  MapPin,
  Search,
  Sparkles,
  Star,
  Tag,
  Utensils,
  Zap,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import FoodCard from "../components/FoodCard.jsx";
import HeroFoodVisual from "../components/HeroFoodVisual.jsx";
import Marquee from "../components/Marquee.jsx";
import { scrollToTarget } from "../components/SmoothScroll.jsx";
import Footer from "../components/Footer.jsx";
import LocationModal from "../components/LocationModal.jsx";
import Navbar from "../components/Navbar.jsx";
import RestaurantCard from "../components/RestaurantCard.jsx";
import Reveal from "../components/Reveal.jsx";
import SafeImage from "../components/SafeImage.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";
import { useProfile } from "../context/ProfileContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { menuItems } from "../data/menu.js";
import { restaurants } from "../data/restaurants.js";
import useHeroMotion from "../hooks/useHeroMotion.js";

const categories = [
  {
    label: "All",
    image: menuItems.find((item) => item.id === "mcdonalds-burger")?.image,
  },
  ...Array.from(new Set(menuItems.map((item) => item.category))).map((label) => ({
    label,
    image: menuItems.find((item) => item.category === label)?.image,
  })),
];

const restaurantFilters = [
  { id: "all", label: "All Stalls" },
  { id: "fast", label: "Fastest Prep", icon: Clock3 },
  { id: "top", label: "Top Rated", icon: Star },
  { id: "offers", label: "Great Offers", icon: Tag },
];

const marqueeItems = [
  { label: "Hyderabadi Biryani" },
  { label: "Crispy Dosa" },
  { label: "Burgers" },
  { label: "Fresh Pizza" },
  { label: "Fried Chicken" },
  { label: "Shakes" },
  { label: "Zero Queue" },
];

const heroHeadline = ["Skip", "the", "counter", "queue!"];
const heroBackdrop = restaurants.find((r) => r.id === "ss-hyderabad-biryani")?.image;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [stallFilter, setStallFilter] = useState("all");
  const [locationOpen, setLocationOpen] = useState(false);
  const { pickupLocation, activeHub } = usePickupLocation();
  const { profile } = useProfile();
  const { activeOrders, setCurrentOrderId } = useOrders();
  const { showToast } = useToast();
  const heroRef = useRef(null);
  useHeroMotion(heroRef);

  const query = search.trim().toLowerCase();
  const firstName =
    profile.isSignedIn && profile.name && profile.name !== "Quick Pickup Guest"
      ? profile.name.split(" ")[0]
      : "Foodie";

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

  const featuredDishes = useMemo(
    () => menuItems.filter((item) => item.featured),
    [],
  );

  const visibleRestaurants = useMemo(() => {
    const filtered = restaurants.filter((restaurant) => {
      const matchesQuery =
        !query ||
        `${restaurant.name} ${restaurant.cuisine} ${restaurant.badge}`
          .toLowerCase()
          .includes(query);
      if (!matchesQuery) return false;
      if (stallFilter === "offers") return restaurant.hasOffer;
      return true;
    });

    if (stallFilter === "fast") {
      return [...filtered].sort((a, b) => a.prepMinutes - b.prepMinutes);
    }
    if (stallFilter === "top") {
      return [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    return filtered;
  }, [query, stallFilter]);

  const scrollToStalls = () => scrollToTarget("#nearby-restaurants");

  const copyCoupon = async () => {
    try {
      await navigator.clipboard?.writeText("SKIPTHELINE");
    } catch {
      // Clipboard may be unavailable in restricted contexts; toast still informs user
    }
    showToast("Code SKIPTHELINE ready — ₹40 off orders ₹250+");
  };

  const latestActiveOrder = activeOrders[0];

  return (
    <>
      <Navbar
        searchValue={search}
        onSearch={setSearch}
        onCategory={setCategory}
        selectedCategory={category}
      />

      <main className="page-shell home-page">
        <section className="pickup-summary">
          <div className="pickup-icon">
            <Utensils size={18} />
          </div>
          <div>
            <small>Pickup from</small>
            <button
              type="button"
              className="pickup-inline-trigger"
              onClick={() => setLocationOpen(true)}
            >
              <MapPin size={13} /> <strong>{pickupLocation}</strong>
            </button>
          </div>
          <span className="ready-chip">
            <Flame size={12} fill="currentColor" /> Ready in 6–15m
          </span>
        </section>

        {latestActiveOrder && (
          <Link
            to={latestActiveOrder.status === "ready" ? "/ready" : "/tracking"}
            onClick={() => setCurrentOrderId(latestActiveOrder.id)}
            className="active-order-banner"
          >
            <span className="active-order-pulse" aria-hidden="true" />
            <div className="active-order-copy">
              <strong>
                Order {latestActiveOrder.id} ·{" "}
                {latestActiveOrder.status === "ready" ? "Ready for Pickup!" : "Being Prepared"}
              </strong>
              <small>
                {latestActiveOrder.restaurant} · Counter #{latestActiveOrder.counter}
              </small>
            </div>
            <span className="active-order-cta">
              {latestActiveOrder.status === "ready" ? "Show QR" : "Track"} <ArrowRight size={14} />
            </span>
          </Link>
        )}

        <section className="hero-banner hero-cinematic" ref={heroRef}>
          <div className="hero-bg" aria-hidden="true">
            <div
              className="hero-bg-img"
              style={heroBackdrop ? { backgroundImage: `url(${heroBackdrop})` } : undefined}
            />
            <div className="hero-bg-shade" />
          </div>

          <div className="hero-visual" aria-hidden="true">
            <HeroFoodVisual />
            <span className="hero-float-pill hero-float-top">⚡ 6 min fastest prep</span>
            <span className="hero-float-pill hero-float-bottom">₹0 delivery fees</span>
          </div>

          <div className="hero-copy">
            <span className="hero-eyebrow hero-fade">
              <Sparkles size={12} fill="currentColor" /> {getGreeting()}, {firstName} · ZERO WAITING
            </span>
            <h1 aria-label="Skip the counter queue!">
              {heroHeadline.map((word, index) => (
                <span key={word}>
                  <span className="hero-word" aria-hidden="true">
                    <span className="hero-word-inner">{word}</span>
                  </span>
                  {index < heroHeadline.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="hero-fade">
              Pre-order from express local kitchens and pick up piping-hot meals right on your schedule.
            </p>
            <div className="hero-actions hero-fade">
              <button type="button" onClick={scrollToStalls} className="hero-link">
                Explore Express Stalls <ArrowRight size={14} />
              </button>
              <Link to="/restaurant/ss-hyderabad-biryani" className="hero-secondary-link">
                Featured Menu
              </Link>
            </div>
          </div>
        </section>

        <Marquee items={marqueeItems} />

        <Reveal>
          <section className="offers-strip" aria-label="Special offers">
            <button type="button" className="offer-banner-card" onClick={copyCoupon}>
              <span className="offer-icon">
                <Tag size={17} />
              </span>
              <span className="offer-copy">
                <strong>Flat ₹40 OFF with SKIPTHELINE</strong>
                <small>Valid on pre-orders ₹250+ · Tap to copy code</small>
              </span>
              <span className="offer-action">
                <Copy size={13} /> SKIPTHELINE
              </span>
            </button>
            <div className="offer-perk-card">
              <Zap size={16} />
              <div>
                <strong>Express Counter Lane</strong>
                <small>Flash QR & grab in 10 seconds</small>
              </div>
            </div>
          </section>
        </Reveal>

        <div className="category-row" aria-label="Food categories">
          {categories.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`category-chip${category === item.label ? " selected" : ""}`}
              onClick={() => setCategory(item.label)}
            >
              <span className="category-chip-thumb">
                <SafeImage src={item.image} alt="" className="category-chip-image" />
              </span>
              {item.label}
            </button>
          ))}
        </div>

        {!query && category === "All" && (
          <Reveal>
            <section className="section-block">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">Chef&apos;s spotlight</span>
                  <h2>Featured Dishes</h2>
                </div>
                <Link className="see-all" to="/restaurant/ss-hyderabad-biryani">
                  Full Kitchen <ArrowRight size={13} />
                </Link>
              </div>
              <div className="food-grid">
                {featuredDishes.slice(0, 4).map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          </Reveal>
        )}

        <Reveal delay={40}>
          <section className="section-block">
            <div className="section-heading">
              <div>
                <span className="section-kicker">Fresh picks, fast</span>
                <h2>
                  {category === "All" ? "Popular Dishes" : `${category} Picks`}
                  <span className="heading-count">{visibleDishes.length}</span>
                </h2>
              </div>
              {category !== "All" && (
                <button type="button" className="see-all" onClick={() => setCategory("All")}>
                  See All <ArrowRight size={13} />
                </button>
              )}
            </div>
            {visibleDishes.length ? (
              <div className="food-grid">
                {visibleDishes.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="empty-search-box">
                <Search size={18} />
                <p>No dishes match &ldquo;{search}&rdquo; in {category}.</p>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </section>
        </Reveal>

        <Reveal delay={60}>
          <section className="section-block restaurants-block" id="nearby-restaurants">
            <div className="section-heading">
              <div>
                <span className="section-kicker">Good food around you</span>
                <h2>Nearby Express Stalls</h2>
              </div>
              <div className="map-section-actions">
                <span className="ready-label">
                  <span /> Pickup Ready
                </span>
                <Link className="see-all" to="/locations">
                  <MapPin size={13} /> View map
                </Link>
              </div>
            </div>

            <div className="restaurant-filters" role="group" aria-label="Sort and filter stalls">
              {restaurantFilters.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={`stall-filter-chip${stallFilter === id ? " active" : ""}`}
                  onClick={() => setStallFilter(id)}
                >
                  {Icon && <Icon size={12} />}
                  {label}
                </button>
              ))}
            </div>

            <div className="restaurant-list">
              {visibleRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
              {!visibleRestaurants.length && (
                <div className="empty-search-box">
                  <Search size={18} />
                  <p>No restaurants match your current filter.</p>
                  <button
                    type="button"
                    className="outline-button"
                    onClick={() => {
                      setSearch("");
                      setStallFilter("all");
                    }}
                  >
                    Show all stalls
                  </button>
                </div>
              )}
            </div>
          </section>
        </Reveal>

        <Reveal delay={80}>
          <section className="section-block location-hub-section">
            <div className="card location-hub-card">
              <div className="location-hub-info">
                <span className="section-kicker">Pickup Location</span>
                <h2>{activeHub.name}</h2>
                <p>{activeHub.address}</p>
                <div className="location-hub-meta">
                  <span><Clock3 size={13} /> {activeHub.hours}</span>
                  <span><Zap size={13} /> {activeHub.counters}</span>
                </div>
              </div>
              <div className="location-hub-visual">
                <div className="mini-map-card" aria-hidden="true">
                  <div className="mini-map-grid" />
                  <span className="mini-map-pin">
                    <MapPin size={18} />
                  </span>
                  <small>{activeHub.distance}</small>
                </div>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setLocationOpen(true)}
                >
                  Switch Hub
                </button>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <Footer />
      <BottomNavigation />
      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </>
  );
}
