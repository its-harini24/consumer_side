import {
  Bell,
  ClipboardList,
  Home,
  Menu,
  MapPin,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Brand from "./Brand.jsx";
import LocationModal from "./LocationModal.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";

const desktopNavLinks = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/locations", label: "Map", icon: MapPin },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function Navbar({
  searchValue = "",
  onSearch,
  onCategory,
  selectedCategory = "All",
}) {
  const { pickupLocation } = usePickupLocation();
  const { itemCount } = useCart();
  const { activeOrders } = useOrders();
  const { pathname } = useLocation();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const filterWrapRef = useRef(null);
  const filterOptions = ["All", "Biryani", "Tiffin", "Meals", "Snacks", "Burgers", "Sides", "Drinks", "Pizza", "Pasta", "Chicken"];

  useEffect(() => {
    if (!filtersOpen) return undefined;
    const handleOutsideClick = (event) => {
      if (filterWrapRef.current && !filterWrapRef.current.contains(event.target)) {
        setFiltersOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [filtersOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isNavActive = (to, isRouterActive) => {
    if (to === "/") return pathname === "/" || pathname.startsWith("/restaurant/");
    if (to === "/orders") return isRouterActive || ["/tracking", "/ready"].includes(pathname);
    if (to === "/cart") return isRouterActive || pathname === "/checkout";
    return isRouterActive;
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-main">
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <Brand />

          <button
            type="button"
            className="desktop-location"
            onClick={() => setLocationOpen(true)}
            aria-label={`Change pickup location, current ${pickupLocation}`}
          >
            <span className="location-pin-badge">
              <MapPin size={15} />
            </span>
            <span>
              <small>Pickup from</small>
              <strong>{pickupLocation}</strong>
            </span>
            <span className="location-change-pill">Change</span>
          </button>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {desktopNavLinks.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `desktop-nav-link${isNavActive(to, isActive) ? " active" : ""}`
                }
              >
                <Icon size={16} />
                <span>{label}</span>
                {label === "Cart" && itemCount > 0 && (
                  <span className="desktop-nav-badge">{itemCount}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="topbar-actions">
            <Link className="icon-button mobile-cart-button" to="/cart" aria-label={`Cart${itemCount ? `, ${itemCount} items` : ""}`}>
              <ShoppingBag size={19} />
              {itemCount > 0 && <span className="desktop-nav-badge">{itemCount}</span>}
            </Link>
            <Link
              className="icon-button"
              to={activeOrders.length ? "/tracking" : "/orders"}
              aria-label={activeOrders.length ? "Track active order" : "Recent orders"}
            >
              <Bell size={19} />
              {activeOrders.length > 0 && <span className="bell-dot" aria-hidden="true" />}
            </Link>
            <Link className="avatar-button" to="/profile" aria-label="Profile">
              <UserRound size={18} />
            </Link>
          </div>
        </div>

        <nav
          id="mobile-primary-navigation"
          className={`mobile-primary-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Mobile primary navigation"
          aria-hidden={!menuOpen}
        >
          {desktopNavLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              tabIndex={menuOpen ? 0 : -1}
              className={({ isActive }) =>
                `mobile-primary-link${isNavActive(to, isActive) ? " active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === "Cart" && itemCount > 0 && <span className="mobile-menu-count">{itemCount}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="location-strip">
          <MapPin size={15} />
          <span>
            <small>Pickup from ·</small> <strong>{pickupLocation}</strong>
          </span>
          <button type="button" className="text-button" onClick={() => setLocationOpen(true)}>
            Change
          </button>
        </div>

        {onSearch && (
          <div className="search-bar-wrap" ref={filterWrapRef}>
            <label className="search-field">
              <Search size={18} />
              <input
                aria-label="Search food and restaurants"
                placeholder="Search dosa, biryani, burgers, pizza, chicken..."
                value={searchValue}
                onChange={(event) => onSearch(event.target.value)}
              />
              {searchValue && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => onSearch("")}
                >
                  <X size={15} />
                </button>
              )}
              <button
                type="button"
                className={`search-filter${selectedCategory !== "All" ? " has-filter" : ""}`}
                aria-label="Search filters"
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <SlidersHorizontal size={16} />
              </button>
            </label>

            {onCategory && filtersOpen && (
              <div className="search-filter-menu" aria-label="Filter dishes by category">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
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
          </div>
        )}
      </header>

      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </>
  );
}
