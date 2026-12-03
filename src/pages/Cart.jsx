import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  PlusCircle,
  QrCode,
  ShoppingBag,
  Sparkles,
  Tag,
  Utensils,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BillSummary, { calculateBill } from "../components/BillSummary.jsx";
import BottomNavigation from "../components/BottomNavigation.jsx";
import CartItem from "../components/CartItem.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import SafeImage from "../components/SafeImage.jsx";
import { useCart } from "../context/CartContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { menuItems } from "../data/menu.js";

function formatOffsetTime(minutesAhead) {
  const target = new Date(Date.now() + minutesAhead * 60000);
  return target.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export default function Cart() {
  const {
    items,
    itemCount,
    subtotal,
    primaryRestaurant,
    preferences,
    addItem,
    setQuantity,
    removeItem,
    clearCart,
    setPreference,
    toggleExtra,
  } = useCart();
  const { pickupLocation } = usePickupLocation();
  const { showToast } = useToast();
  const [couponInput, setCouponInput] = useState(preferences.couponCode ?? "");
  const [couponFeedback, setCouponFeedback] = useState("");

  const couponCode = preferences.couponCode ?? "";
  const bill = calculateBill(subtotal, couponCode);

  const pickupSlots = useMemo(
    () => [
      { value: "ASAP", label: "⚡ ASAP", time: primaryRestaurant.prepTime || "10–12 min" },
      { value: "15 minutes", label: "In 15m", time: formatOffsetTime(15) },
      { value: "30 minutes", label: "In 30m", time: formatOffsetTime(30) },
    ],
    [primaryRestaurant.prepTime],
  );

  const handleQuantityChange = (id, nextQty) => {
    const target = items.find((entry) => entry.id === id);
    setQuantity(id, nextQty);
    if (nextQty <= 0 && target) {
      showToast(`Removed ${target.name} from cart`, "info");
    }
  };

  const handleRemoveItem = (id) => {
    const target = items.find((entry) => entry.id === id);
    removeItem(id);
    if (target) showToast(`Removed ${target.name} from cart`, "info");
  };

  const applyCoupon = (rawCode = couponInput) => {
    const code = rawCode.trim().toUpperCase();
    setCouponInput(code);
    if (!code) {
      setPreference("couponCode", "");
      setCouponFeedback("Enter a promo code to apply.");
      return;
    }
    if (code === "SKIPTHELINE" && subtotal >= 250) {
      setPreference("couponCode", code);
      setCouponFeedback("Coupon applied — you saved ₹40!");
      showToast("Coupon SKIPTHELINE applied (₹40 off)");
    } else if (code === "SKIPTHELINE") {
      setPreference("couponCode", code);
      setCouponFeedback(`Add ₹${250 - subtotal} more to unlock ₹40 off.`);
      showToast(`Add ₹${250 - subtotal} more to unlock SKIPTHELINE`, "info");
    } else {
      setPreference("couponCode", "");
      setCouponFeedback("That code isn’t valid. Try SKIPTHELINE.");
    }
  };

  const removeCoupon = () => {
    setPreference("couponCode", "");
    setCouponInput("");
    setCouponFeedback("");
    showToast("Coupon removed", "info");
  };

  const quickPicks = useMemo(() => menuItems.slice(0, 3), []);

  return (
    <>
      <Navbar />
      <main className="page-shell cart-page">
        <header className="page-title cart-page-header">
          <div>
            <span className="section-kicker">
              {items.length ? "Almost there" : "Ready when you are"}
            </span>
            <h1>
              Your Cart {itemCount > 0 && <span className="count-bubble">{itemCount}</span>}
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              className="text-button cart-clear-btn"
              onClick={() => {
                clearCart();
                showToast("Cart cleared", "info");
              }}
            >
              Clear cart
            </button>
          )}
        </header>

        {!items.length ? (
          <section className="card empty-cart-card">
            <div className="empty-cart-illustration" aria-hidden="true">
              <span className="empty-cart-circle">
                <ShoppingBag size={34} />
              </span>
              <span className="empty-cart-spark">
                <Sparkles size={15} />
              </span>
            </div>
            <h2>Your pickup bag is empty</h2>
            <p>
              Pre-order hot biryani, crispy dosas, burgers, or fresh pizza and skip the queue at your pickup counter.
            </p>
            <Link to="/" className="primary-button empty-cart-cta">
              <span>Browse Express Stalls</span>
              <ArrowRight size={17} />
            </Link>

            <div className="empty-cart-suggestions">
              <span className="section-kicker">Quick add favorites</span>
              <div className="quick-pick-list">
                {quickPicks.map((dish) => (
                  <div key={dish.id} className="quick-pick-row">
                    <SafeImage src={dish.image} alt={dish.name} className="quick-pick-img" />
                    <div className="quick-pick-info">
                      <strong>{dish.name}</strong>
                      <small>₹{dish.price} · {dish.prepTime}</small>
                    </div>
                    <button
                      type="button"
                      className="add-pill-button"
                      onClick={() => {
                        addItem(dish);
                        showToast(`Added ${dish.name} to cart`);
                      }}
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <>
            <section className="card restaurant-summary">
              <div className="restaurant-avatar">
                <Utensils size={20} />
              </div>
              <div className="restaurant-summary-info">
                <h2>
                  {primaryRestaurant.name} <span className="verified">✓</span>
                </h2>
                <p>
                  <Clock3 size={13} /> {primaryRestaurant.distance} <span>·</span> {pickupLocation}
                </p>
              </div>
              <Link to={`/restaurant/${primaryRestaurant.id}`} className="text-button">
                View Menu
              </Link>
              <div className="counter-ready">
                <span>
                  <span className="status-dot" /> Express Counter #{primaryRestaurant.counter || "02"} Ready
                </span>
                <strong>~{primaryRestaurant.prepTime}</strong>
              </div>
            </section>

            <section className="card pickup-card">
              <div className="card-heading">
                <h2>
                  <span className="heading-icon">
                    <Clock3 size={15} />
                  </span>{" "}
                  Select Pickup Time
                </h2>
                <span className="self-pickup">Self Pickup</span>
              </div>
              <p>Food will be packed hot &amp; fresh right at the counter when you arrive.</p>
              <div className="pickup-options">
                {pickupSlots.map((slot) => (
                  <button
                    key={slot.value}
                    type="button"
                    className={`pickup-option${preferences.pickupTime === slot.value ? " selected" : ""}`}
                    onClick={() => setPreference("pickupTime", slot.value)}
                  >
                    <strong>{slot.label}</strong>
                    <span>{slot.time}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="card items-card">
              <div className="items-heading">
                <h2>Your Items ({itemCount})</h2>
                <span>Counter Slot #{primaryRestaurant.counter || "02"}</span>
              </div>
              <div className="cart-items-list">
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onQuantity={handleQuantityChange}
                    onRemove={handleRemoveItem}
                  />
                ))}
              </div>
              <Link to={`/restaurant/${primaryRestaurant.id}`} className="add-more-button">
                <PlusCircle size={16} /> Add more delicious items
              </Link>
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
                    type="button"
                    className={preferences.extras.includes(extra) ? "selected" : ""}
                    onClick={() => toggleExtra(extra)}
                  >
                    + {extra}
                  </button>
                ))}
              </div>
            </section>

            <section className="guarantee-banner">
              <span className="guarantee-icon">
                <QrCode size={19} />
              </span>
              <div>
                <strong>Zero-Queue Guarantee ⚡</strong>
                <p>
                  Flash your pickup QR at Counter #{primaryRestaurant.counter || "02"} and grab your warm package instantly!
                </p>
              </div>
            </section>

            <section className="coupon-card">
              <div className="coupon-card-top">
                <span>
                  <Tag size={16} />
                  <strong>Have a coupon?</strong>
                </span>
                {!couponCode && (
                  <button
                    type="button"
                    className="coupon-suggest-chip"
                    onClick={() => applyCoupon("SKIPTHELINE")}
                  >
                    Try SKIPTHELINE
                  </button>
                )}
              </div>
              <div className="coupon-input-row">
                <input
                  aria-label="Coupon code"
                  value={couponInput}
                  onChange={(event) => setCouponInput(event.target.value)}
                  placeholder="Enter code e.g. SKIPTHELINE"
                />
                {couponCode && bill.discount > 0 ? (
                  <button type="button" className="coupon-remove-btn" onClick={removeCoupon}>
                    <X size={14} /> Remove
                  </button>
                ) : (
                  <button type="button" onClick={() => applyCoupon()}>
                    Apply
                  </button>
                )}
              </div>
              {couponCode === "SKIPTHELINE" && subtotal < 250 && (
                <p className="form-error">
                  Add ₹{250 - subtotal} more to apply SKIPTHELINE (₹40 off ₹250+).
                </p>
              )}
              {bill.discount > 0 && (
                <p className="success-text">Coupon {couponCode} applied — you saved ₹{bill.discount}!</p>
              )}
              {couponFeedback && bill.discount === 0 && couponCode !== "SKIPTHELINE" && (
                <p className="form-error">{couponFeedback}</p>
              )}
            </section>

            <BillSummary subtotal={subtotal} couponCode={couponCode} />

            <p className="freshness-note">
              <CheckCircle2 size={15} /> Guaranteed fresh &amp; piping hot · 100% refund if delayed
            </p>

            <Link className="primary-button place-order-button" to="/checkout">
              <span>
                <Tag size={16} /> Continue to checkout
              </span>
              <strong>
                ₹{bill.total} <ArrowRight size={17} />
              </strong>
            </Link>
          </>
        )}
      </main>
      <Footer />
      <BottomNavigation />
    </>
  );
}
