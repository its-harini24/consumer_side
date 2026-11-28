import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderTracking from "./pages/OrderTracking.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import OrderReady from "./pages/OrderReady.jsx";
import RestaurantMenu from "./pages/RestaurantMenu.jsx";
import Profile from "./pages/Profile.jsx";

export default function App() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurant/:restaurantId" element={<RestaurantMenu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/tracking" element={<OrderTracking />} />
        <Route path="/ready" element={<OrderReady />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
