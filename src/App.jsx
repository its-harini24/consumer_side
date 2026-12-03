import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import SmoothScroll, { resetScroll } from "./components/SmoothScroll.jsx";
import ToastContainer from "./components/ToastContainer.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Home from "./pages/Home.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import OrderReady from "./pages/OrderReady.jsx";
import OrderTracking from "./pages/OrderTracking.jsx";
import Profile from "./pages/Profile.jsx";
import RestaurantMenu from "./pages/RestaurantMenu.jsx";

const Locations = lazy(() => import("./pages/Locations.jsx"));

export default function App() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    window.__qpReady = true;
    window.dispatchEvent(new Event("qp:ready"));
  }, []);

  useEffect(() => {
    resetScroll();
  }, [location.pathname]);

  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      {showSplash && <LoadingScreen onComplete={handleSplashComplete} />}
      <div key={location.pathname} className="app page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/locations"
            element={
              <Suspense fallback={<div className="map-route-loading" role="status">Loading map…</div>}>
                <Locations />
              </Suspense>
            }
          />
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
      <ToastContainer />
    </>
  );
}
