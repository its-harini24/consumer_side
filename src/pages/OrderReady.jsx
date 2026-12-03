import { Check, CheckCircle2, Home, MapPin, ShoppingBag } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Navbar from "../components/Navbar.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function OrderReady() {
  const { currentOrder, updateOrder } = useOrders();
  const { pickupLocation } = usePickupLocation();
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!currentOrder || currentOrder.status !== "ready") {
    return <Navigate to={currentOrder ? "/tracking" : "/orders"} replace />;
  }

  const collectOrder = () => {
    updateOrder(currentOrder.id, {
      status: "collected",
      collectedAt: new Date().toISOString(),
    });
    showToast(`Order ${currentOrder.id} marked as collected! Enjoy your meal.`);
    navigate("/orders");
  };

  return (
    <>
      <Navbar />
      <main className="page-shell ready-page">
        <div className="page-topline">
          <Link to="/" className="back-link">
            <Home size={15} /> Back to Home
          </Link>
        </div>

        <section className="ready-celebration">
          <div className="ready-check">
            <Check size={39} strokeWidth={3} />
          </div>
          <span className="section-kicker">Hot, fresh &amp; waiting</span>
          <h1>Your order is ready!</h1>
          <p>Show this pickup QR code at the express counter and skip the wait.</p>
        </section>

        <section className="card ready-restaurant">
          <div className="restaurant-avatar">
            <ShoppingBag size={21} />
          </div>
          <div>
            <h2>{currentOrder.restaurant}</h2>
            <p>
              <MapPin size={13} /> {currentOrder.pickupLocation || pickupLocation}
            </p>
          </div>
          <span className="ready-chip">
            <span className="status-dot" /> Ready now
          </span>
        </section>

        <section className="card pickup-code-card">
          <div className="pickup-code-heading">
            <div>
              <span className="section-kicker">ORDER {currentOrder.id}</span>
              <h2>Pickup Counter #{currentOrder.counter}</h2>
            </div>
            <span className="ready-chip">Express lane</span>
          </div>
          <div className="qr-placeholder" role="img" aria-label={`Pickup code ${currentOrder.id}`}>
            <QrPattern />
            <span className="qr-center">
              <ShoppingBag size={21} />
            </span>
          </div>
          <div className="qr-instruction">
            <CheckCircle2 size={17} />
            <span>
              <strong>Show this code at the counter</strong>
              <small>Our team will verify order #{currentOrder.id} and hand over your food.</small>
            </span>
          </div>
        </section>

        <section className="card ready-summary">
          <div className="items-heading">
            <h2>Order summary</h2>
            <strong>₹{currentOrder.total}</strong>
          </div>
          {currentOrder.items.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>
                {item.quantity} × {item.name}
              </span>
              <strong>₹{item.quantity * item.price}</strong>
            </div>
          ))}
        </section>

        <button
          type="button"
          className="primary-button place-order-button collect-button"
          onClick={collectOrder}
        >
          <span>
            <CheckCircle2 size={17} /> Collect Your Order
          </span>
          <span>Done</span>
        </button>
      </main>
      <BottomNavigation />
    </>
  );
}

function QrPattern() {
  const cells = [
    "1111111001001111111", "1000001010111000001", "1011101011101011101",
    "1011101000101011101", "1011101011001011101", "1000001001011000001",
    "1111111010101111111", "0000000010110000000", "1110101100010111010",
    "0011010011101001100", "1100111100101110111", "0101000111010001001",
    "1111111010011011001", "1000001001110100100", "1011101010011111011",
    "1011101001100010100", "1011101011011101110", "1000001010000110011",
    "1111111011101010101",
  ];
  return (
    <div className="qr-grid" aria-hidden="true">
      {cells
        .join("")
        .split("")
        .map((cell, index) => (
          <i className={cell === "1" ? "dark" : ""} key={index} />
        ))}
    </div>
  );
}
