import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, MapPin, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import BillSummary from "../components/BillSummary.jsx";
import Brand from "../components/Brand.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";

export default function Checkout() {
  const { items, subtotal, preferences, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { pickupLocation } = usePickupLocation();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");
  const bill = subtotal + (subtotal ? 15 + Math.round(subtotal * 0.054) : 0) -
    ((preferences.couponCode === "SKIPTHELINE" && subtotal >= 250) ? 40 : 0);

  if (!items.length) return <Navigate to="/" replace />;

  const placeOrder = (event) => {
    event.preventDefault();
    if (!customer.name.trim() || !/^[0-9+\-\s()]{8,16}$/.test(customer.phone.trim())) {
      setError("Enter your name and a valid phone number to continue.");
      return;
    }
    createOrder({
      customer: { name: customer.name.trim(), phone: customer.phone.trim() },
      restaurant: "Royal Biryani Darbar",
      restaurantId: "royal-biryani",
      items: items.map((item) => ({ ...item })),
      subtotal,
      total: bill,
      pickupTime: preferences.pickupTime,
      instructions: preferences.instructions,
      extras: [...preferences.extras],
      couponCode: preferences.couponCode ?? "",
    });
    clearCart();
    navigate("/tracking");
  };

  return (
    <>
      <main className="page-shell checkout-page">
        <div className="page-topline"><Brand /><Link to="/cart" className="desktop-back"><ArrowLeft size={15} /> Back to cart</Link></div>
        <header className="page-title"><span className="section-kicker">One last step</span><h1>Checkout</h1></header>
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={placeOrder}>
            <section className="card checkout-section">
              <div className="checkout-section-heading"><span className="heading-icon"><MapPin size={16} /></span><div><h2>Pickup details</h2><p>Collect your order from the restaurant counter</p></div></div>
              <div className="pickup-detail-row"><strong>Royal Biryani Darbar</strong><span><MapPin size={13} /> 450m · {pickupLocation}</span></div>
              <div className="checkout-pickup-time"><Clock3 size={15} /><span>Pickup time</span><strong>{preferences.pickupTime}</strong><Link to="/cart">Change</Link></div>
            </section>

            <section className="card checkout-section">
              <div className="checkout-section-heading"><span className="heading-icon"><span className="customer-number">1</span></span><div><h2>Your details</h2><p>We’ll use this for order updates</p></div></div>
              <label className="form-field">Full name<input required autoComplete="name" value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} placeholder="e.g. Aanya Sharma" /></label>
              <label className="form-field">Mobile number<input required inputMode="tel" autoComplete="tel" value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} placeholder="+91 98765 43210" /></label>
              {error && <p className="form-error">{error}</p>}
            </section>

            <section className="card checkout-section">
              <div className="checkout-section-heading"><span className="heading-icon"><span className="customer-number">2</span></span><div><h2>Order summary</h2><p>{items.reduce((sum, item) => sum + item.quantity, 0)} items · {items.length} dishes</p></div></div>
              {items.map((item) => <div className="checkout-item" key={item.id}><span>{item.quantity} × {item.name}</span><strong>₹{item.quantity * item.price}</strong></div>)}
              {preferences.instructions && <p className="checkout-note">Pickup note: {preferences.instructions}</p>}
            </section>

            <BillSummary subtotal={subtotal} couponCode={preferences.couponCode} />
            <button className="primary-button place-order-button checkout-submit" type="submit">
              <span><ShieldCheck size={17} /> Place Order</span><strong>₹{bill} <ArrowRight size={17} /></strong>
            </button>
            <p className="secure-note"><CheckCircle2 size={14} /> Secure demo checkout · No payment will be charged</p>
          </form>

          <aside className="checkout-aside">
            <div className="card aside-total"><span>Total payable</span><strong>₹{bill}</strong><p>Pay at pickup counter</p></div>
            <div className="card aside-note"><CheckCircle2 size={18} /><div><strong>Quick & easy pickup</strong><p>Your food is freshly packed just before your selected pickup time.</p></div></div>
          </aside>
        </div>
      </main>
      <BottomNavigation />
    </>
  );
}
