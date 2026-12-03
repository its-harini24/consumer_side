import { ClipboardList, Home, MapPin, ShoppingBag, UserRound } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";

const tabs = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/locations", label: "Map", icon: MapPin },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function BottomNavigation() {
  const { itemCount } = useCart();
  const { activeOrders } = useOrders();
  const { pathname } = useLocation();

  const isTabActive = (to, isRouterActive) => {
    if (to === "/") return pathname === "/" || pathname.startsWith("/restaurant/");
    if (to === "/orders") return isRouterActive || ["/tracking", "/ready"].includes(pathname);
    if (to === "/cart") return isRouterActive || pathname === "/checkout";
    return isRouterActive;
  };

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `nav-item${isTabActive(to, isActive) ? " active" : ""}`}
        >
          <span className="nav-icon-wrap">
            <Icon size={20} strokeWidth={2.1} />
            {label === "Cart" && itemCount > 0 && (
              <span className="nav-count" key={itemCount}>{itemCount}</span>
            )}
            {label === "Orders" && activeOrders.length > 0 && (
              <span className="nav-live-dot" aria-hidden="true" />
            )}
          </span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
