import { Bell, MapPin, Search, SlidersHorizontal, UserRound } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";

export default function Navbar({ searchValue = "", onSearch, onCategory, selectedCategory = "All" }) {
  const { pickupLocation, setPickupLocation } = usePickupLocation();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterOptions = ["All", "Biryani", "Tiffin", "Meals", "Snacks"];
  const changeLocation = () => {
    const next = window.prompt("Enter your pickup area", pickupLocation);
    if (next?.trim()) setPickupLocation(next.trim());
  };

  return (
    <header className="topbar">
      <div className="topbar-main">
        <Brand />
        <div className="desktop-location">
          <MapPin size={16} />
          <span>
            <small>Pickup from</small>
            <strong>{pickupLocation}</strong>
          </span>
          <button className="text-button" onClick={changeLocation}>Change</button>
        </div>
        <div className="topbar-actions">
          <Link className="icon-button" to="/orders" aria-label="Recent orders">
            <Bell size={19} />
          </Link>
          <Link className="avatar-button" to="/profile" aria-label="Profile">
            <UserRound size={18} />
          </Link>
        </div>
      </div>
      <div className="location-strip">
        <MapPin size={15} />
        <span>
          <small>Pickup from ·</small> {pickupLocation}
        </span>
        <button className="text-button" onClick={changeLocation}>Change</button>
      </div>
      {onSearch && (
        <label className="search-field">
          <Search size={18} />
          <input
            aria-label="Search food and restaurants"
            placeholder="Search biryani, crispy dosas, juice..."
            value={searchValue}
            onChange={(event) => onSearch(event.target.value)}
          />
          <button type="button" className="search-filter" aria-label="Search filters" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)}>
            <SlidersHorizontal size={17} />
          </button>
        </label>
      )}
      {onCategory && filtersOpen && (
        <div className="search-filter-menu" aria-label="Filter dishes by category">
          {filterOptions.map((option) => (
            <button
              key={option}
              className={selectedCategory === option ? "selected" : ""}
              onClick={() => {
                onCategory(option);
                setFiltersOpen(false);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
