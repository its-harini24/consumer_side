import { ArrowRight, CheckCircle2, Clock3, PlusCircle, QrCode, Tag, Utensils } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useState } from "react";
import BottomNavigation from "../components/BottomNavigation.jsx";
import BillSummary, { calculateBill } from "../components/BillSummary.jsx";
import CartItem from "../components/CartItem.jsx";
import Brand from "../components/Brand.jsx";
import { useCart } from "../context/CartContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";

const pickupSlots = [
  { value: "ASAP", label: "⚡ ASAP", time: "10–12 min" },
  { value: "15 minutes", label: "In 15m", time: "1:45 PM" },
  { value: "30 minutes", label: "In 30m", time: "2:00 PM" },
];

export default function Cart() {
  const {
    items, itemCount, subtotal, preferences, setQuantity, removeItem, setPreference, toggleExtra,
  } = useCart();
  const { pickupLocation } = usePickupLocation();
  const [couponInput, setCouponInput] = useState(preferences.couponCode ?? "");
  const [couponMessage, setCouponMessage] = useState("");
  const couponCode = preferences.couponCode ?? "";
  const bill = calculateBill(subtotal, couponCode);
  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === "SKIPTHELINE" && subtotal >= 250) {
      setPreference("couponCode", code);
      setCouponMessage("Coupon applied — you saved ₹40!");
    } else if (code === "SKIPTHELINE") {
      setCouponMessage("Add items worth ₹250 to use this offer.");
    } else {
      setCouponMessage("That code isn’t valid. Try SKIPTHELINE.");
    }
  };

  if (!items.length) return <Navigate to="/" replace />;

  return (
    <>
      <main className="page-shell cart-page">
        <div className="page-topline"><Brand /><Link to="/" className="desktop-back">Continue browsing</Link></div>
        <header className="page-title"><span className="section-kicker">Almost there</span><h1>Your Cart <span className="count-bubble">{itemCount}</span></h1></header>

        <section className="card restaurant-summary">
          <div className="restaurant-avatar"><Utensils size={20} /></div>
          <div className="restaurant-summary-info">
            <h2>Royal Biryani Darbar <span className="verified">✓</span></h2>
            <p><Clock3 size={13} /> 450m away <span>·</span> {pickupLocation}</p>
          </div>
          <Link to="/restaurant/royal-biryani" className="text-button">Change</Link>
          <div className="counter-ready"><span><span className="status-dot" /> Express Counter Ready</span><strong>~12 mins</strong></div>
        </section>

        <section className="card pickup-card">
          <div className="card-heading"><h2><span className="heading-icon"><Clock3 size={15} /></span> Select Pickup Time</h2><span className="self-pickup">Self Pickup</span></div>
          <p>Food will be packed hot & fresh right at the counter when you arrive.</p>
          <div className="pickup-options">
            {pickupSlots.map((slot) => (
              <button
                key={slot.value}
                className={`pickup-option${preferences.pickupTime === slot.value ? " selected" : ""}`}
                onClick={() => setPreference("pickupTime", slot.value)}
              >
                <strong>{slot.label}</strong><span>{slot.time}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="card items-card">
          <div className="items-heading"><h2>Your Items ({itemCount})</h2><span>Counter Slot #02</span></div>
          <div className="cart-items-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} onQuantity={setQuantity} onRemove={removeItem} />
            ))}
          </div>
          <Link to="/" className="add-more-button"><PlusCircle size={16} /> Add more delicious items</Link>
          <label className="instructions-input">
            <Utensils size={15} />
            <input
              placeholder="Add pickup note (e.g. extra spoon, spice level)"
              value={preferences.instructions}
              onChange={(event) => setPreference("instructions", event.target.value)}
            />
          </label>
          <div className="customization-row">
            {["Pack extra cutlery", "Less spicy", "Separate gravy"].map((extra) => (
              <button
                key={extra}
                className={preferences.extras.includes(extra) ? "selected" : ""}
                onClick={() => toggleExtra(extra)}
              >+ {extra}</button>
            ))}
          </div>
        </section>

        <section className="guarantee-banner">
          <span className="guarantee-icon"><QrCode size={19} /></span>
          <div><strong>Zero-Queue Guarantee <span>⚡</span></strong><p>Flash your pickup QR at Counter 2 and grab your warm package instantly!</p></div>
        </section>

        <section className="coupon-card">
          <div><Tag size={16} /><strong>Have a coupon?</strong></div>
          <label><input value={couponInput} onChange={(event) => setCouponInput(event.target.value)} placeholder="Enter code e.g. SKIPTHELINE" /><button onClick={applyCoupon}>Apply</button></label>
          {couponMessage && <p className={couponMessage.startsWith("Coupon applied") ? "success-text" : "form-error"}>{couponMessage}</p>}
        </section>

        <BillSummary subtotal={subtotal} couponCode={couponCode} />
        <p className="freshness-note"><CheckCircle2 size={15} /> Guaranteed fresh & piping hot · 100% refund if delayed</p>
        <Link className="primary-button place-order-button" to="/checkout">
          <span><Tag size={16} /> Continue to checkout</span><strong>₹{bill.total} <ArrowRight size={17} /></strong>
        </Link>
      </main>
      <BottomNavigation />
    </>
  );
}
