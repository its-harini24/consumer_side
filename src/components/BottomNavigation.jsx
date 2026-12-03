import { ClipboardList, Home, ShoppingBag, UserRound } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const tabs = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function BottomNavigation() {
  const { itemCount } = useCart();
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
            <Icon size={19} strokeWidth={2} />
            {label === "Cart" && itemCount > 0 && (
              <span className="nav-count">{itemCount}</span>
            )}
          </span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
