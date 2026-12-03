import { ArrowLeft, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import RestaurantMap from "../components/RestaurantMap.jsx";

export default function Locations() {
  return (
    <>
      <Navbar />
      <main className="page-shell locations-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to discovery
        </Link>
        <header className="locations-heading">
          <span className="section-kicker"><MapPin size={13} /> Find a pickup spot</span>
          <h1>Restaurant map</h1>
          <p>
            Explore mapped restaurants, search by name or address, or use your location to sort
            verified map pins nearby.
          </p>
        </header>
        <RestaurantMap />
      </main>
      <Footer />
      <BottomNavigation />
    </>
  );
}
