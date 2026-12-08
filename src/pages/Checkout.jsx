import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Loader2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BillSummary, { calculateBill } from "../components/BillSummary.jsx";
import BottomNavigation from "../components/BottomNavigation.jsx";
import LocationModal from "../components/LocationModal.jsx";
import Navbar from "../components/Navbar.jsx";
import OrderCelebration from "../components/OrderCelebration.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";
import { useProfile } from "../context/ProfileContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { prepareOrderCelebrationAudio } from "../utils/orderCelebrationAudio.js";

export default function Checkout() {
  const { items, subtotal, primaryRestaurant, preferences, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { pickupLocation } = usePickupLocation();
  const { profile, updateProfile } = useProfile();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: profile.name && profile.name !== "Quick Pickup Guest" ? profile.name : "",
    phone: profile.phone || "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [celebrationOrder, setCelebrationOrder] = useState(null);
  const submissionInProgressRef = useRef(false);
  const celebrationCompletedRef = useRef(false);

  const handleCelebrationComplete = useCallback(() => {
    if (celebrationCompletedRef.current) return;
    celebrationCompletedRef.current = true;
    navigate("/tracking", { replace: true });
  }, [navigate]);

  useEffect(() => {
    setCustomer((prev) => ({
      name: prev.name || (profile.name !== "Quick Pickup Guest" ? profile.name : ""),
      phone: prev.phone || profile.phone || "",
    }));
  }, [profile.name, profile.phone]);

  if (!items.length && !isSubmitting) {
    return <Navigate to="/cart" replace />;
  }

  const bill = calculateBill(subtotal, preferences.couponCode);

  const placeOrder = async (event) => {
    event.preventDefault();
    if (submissionInProgressRef.current) return;

    const trimmedName = customer.name.trim();
    const trimmedPhone = customer.phone.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!/^[0-9+\-\s()]{8,16}$/.test(trimmedPhone)) {
      setError("Please enter a valid mobile number (8–16 digits).");
      return;
    }

    setError("");
    submissionInProgressRef.current = true;
    setIsSubmitting(true);
    prepareOrderCelebrationAudio();

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 650));

      const order = createOrder({
        customer: { name: trimmedName, phone: trimmedPhone },
        restaurant: primaryRestaurant.name,
        restaurantId: primaryRestaurant.id,
        counter: primaryRestaurant.counter || "02",
        pickupLocation,
        items: items.map((item) => ({ ...item })),
        subtotal: bill.subtotal,
        total: bill.total,
        discount: bill.discount,
        pickupTime: preferences.pickupTime,
        instructions: preferences.instructions,
        extras: [...preferences.extras],
        couponCode: preferences.couponCode ?? "",
      });

      if (profile.name === "Quick Pickup Guest" || !profile.phone) {
        updateProfile({ name: trimmedName, phone: trimmedPhone });
      }

      clearCart();
      showToast(`Order ${order.id} placed! Tracking started.`);
      setCelebrationOrder(order);
    } catch {
      setError("Unable to place your order right now. Please try again.");
      showToast("Order submission failed", "error");
      submissionInProgressRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="page-shell checkout-page">
        <div className="page-topline">
          <Link to="/cart" className="back-link">
            <ArrowLeft size={15} /> Back to cart
          </Link>
        </div>

        <header className="page-title">
          <span className="section-kicker">One last step</span>
          <h1>Checkout</h1>
        </header>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={placeOrder} noValidate>
            <section className="card checkout-section">
              <div className="checkout-section-heading">
                <span className="heading-icon">
                  <MapPin size={16} />
                </span>
                <div>
                  <h2>Pickup details</h2>
                  <p>Collect your order from the restaurant express counter</p>
                </div>
              </div>

              <div className="pickup-detail-row">
                <div className="pickup-detail-top">
                  <strong>{primaryRestaurant.name}</strong>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setLocationOpen(true)}
                  >
                    Change hub
                  </button>
                </div>
                <span>
                  <MapPin size={13} /> {primaryRestaurant.distance} · {pickupLocation}
                </span>
              </div>

              <div className="checkout-pickup-time">
                <Clock3 size={15} />
                <span>Pickup slot</span>
                <strong>{preferences.pickupTime}</strong>
                <Link to="/cart">Change</Link>
              </div>
            </section>

            <section className="card checkout-section">
              <div className="checkout-section-heading">
                <span className="heading-icon">
                  <span className="customer-number">1</span>
                </span>
                <div>
                  <h2>Your details</h2>
                  <p>We&apos;ll show these on your pickup receipt</p>
                </div>
              </div>
              <label className="form-field">
                Full name
                <input
                  required
                  autoComplete="name"
                  value={customer.name}
                  onChange={(event) => {
                    setCustomer({ ...customer, name: event.target.value });
                    if (error) setError("");
                  }}
                  placeholder="e.g. Aanya Sharma"
                />
              </label>
              <label className="form-field">
                Mobile number
                <input
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={customer.phone}
                  onChange={(event) => {
                    setCustomer({ ...customer, phone: event.target.value });
                    if (error) setError("");
                  }}
                  placeholder="+91 98765 43210"
                />
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
            </section>

            <section className="card checkout-section">
              <div className="checkout-section-heading">
                <span className="heading-icon">
                  <span className="customer-number">2</span>
                </span>
                <div>
                  <h2>Order summary</h2>
                  <p>
                    {items.reduce((sum, item) => sum + item.quantity, 0)} items · {items.length}{" "}
                    {items.length === 1 ? "dish" : "dishes"}
                  </p>
                </div>
              </div>
              {items.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <strong>₹{item.quantity * item.price}</strong>
                </div>
              ))}
              {preferences.extras.length > 0 && (
                <p className="checkout-note">Extras: {preferences.extras.join(", ")}</p>
              )}
              {preferences.instructions && (
                <p className="checkout-note">Pickup note: {preferences.instructions}</p>
              )}
            </section>

            <BillSummary subtotal={subtotal} couponCode={preferences.couponCode} />

            <button
              className="primary-button place-order-button checkout-submit"
              type="submit"
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="spin-icon" /> Placing Order...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={17} /> Place Pickup Order
                  </>
                )}
              </span>
              <strong>
                ₹{bill.total} <ArrowRight size={17} />
              </strong>
            </button>
            <p className="secure-note">
              <CheckCircle2 size={14} /> Frontend demo checkout · Pay at pickup counter · Saved locally
            </p>
          </form>

          <aside className="checkout-aside">
            <div className="card aside-total">
              <span>Total payable</span>
              <strong>₹{bill.total}</strong>
              <p>Pay at Counter #{primaryRestaurant.counter || "02"}</p>
            </div>
            <div className="card aside-note">
              <CheckCircle2 size={18} />
              <div>
                <strong>Quick &amp; easy pickup</strong>
                <p>Your food is freshly packed just before your selected pickup time.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <BottomNavigation />
      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
      {celebrationOrder && (
        <OrderCelebration order={celebrationOrder} onComplete={handleCelebrationComplete} />
      )}
    </>
  );
}
