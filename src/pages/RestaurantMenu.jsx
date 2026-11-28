import { ArrowLeft, Clock3, MapPin, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import FoodCard from "../components/FoodCard.jsx";
import { menuItems } from "../data/menu.js";
import { restaurants } from "../data/restaurants.js";

export default function RestaurantMenu() {
  const { restaurantId } = useParams();
  const restaurant = restaurants.find((item) => item.id === restaurantId) ?? restaurants[0];
  const dishes = menuItems.filter((item) => item.restaurantId === restaurant.id);

  return (
    <>
      <main className="page-shell detail-page">
        <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to discovery</Link>
        <div className="menu-hero">
          <img src={restaurant.image} alt={restaurant.name} />
          <div className="menu-hero-content">
            <span className="ready-chip"><Clock3 size={12} /> Pickup in {restaurant.prepTime}</span>
            <h1>{restaurant.name}</h1>
            <p>{restaurant.cuisine}</p>
            <span><MapPin size={13} /> {restaurant.distance} <span className="dot">·</span> <Star size={13} fill="currentColor" /> {restaurant.rating}</span>
          </div>
        </div>
        <div className="section-heading detail-heading"><div><span className="section-kicker">Made fresh for you</span><h2>Menu</h2></div></div>
        <div className="food-grid">
          {dishes.map((item) => <FoodCard key={item.id} item={item} />)}
        </div>
        <Link className="outline-button menu-cart-link" to="/cart">View your cart <ArrowLeft size={15} /></Link>
      </main>
      <BottomNavigation />
    </>
  );
}
