import { ArrowLeft, ArrowRight, Clock3, MapPin, QrCode, ShieldCheck, Zap } from "lucide-react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Navbar from "../components/Navbar.jsx";
import OrderStatus from "../components/OrderStatus.jsx";
import { useOrders } from "../context/OrderContext.jsx";

const progression = ["placed", "confirmed", "preparing", "ready"];
const progressionInterval = 7000;

export default function OrderTracking() {
  const { currentOrder, updateOrder } = useOrders();
  const navigate = useNavigate();

  useEffect(() => {
    if (
      !currentOrder ||
      currentOrder.status === "collected" ||
      currentOrder.status === "cancelled"
    ) {
      return undefined;
    }

    const advance = () => {
      const elapsed = Date.now() - new Date(currentOrder.createdAt).getTime();
      const nextIndex = Math.min(
        Math.floor(elapsed / progressionInterval),
        progression.length - 1,
      );
      const nextStatus = progression[nextIndex];
      if (progression.indexOf(currentOrder.status) < nextIndex) {
        updateOrder(currentOrder.id, { status: nextStatus });
      }
    };

    advance();
    const timer = window.setInterval(advance, 1500);
    return () => window.clearInterval(timer);
  }, [currentOrder, updateOrder]);

  useEffect(() => {
    if (currentOrder?.status !== "ready") return undefined;
    const timer = window.setTimeout(() => navigate("/ready", { replace: true }), 1800);
    return () => window.clearTimeout(timer);
  }, [currentOrder?.status, navigate]);

  const placedTime = currentOrder
    ? new Date(currentOrder.createdAt).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  return (
    <>
      <Navbar />
      <main className="page-shell tracking-page">
        <div className="page-topline">
          <Link to="/orders" className="back-link">
            <ArrowLeft size={15} /> Order history
          </Link>
        </div>

        {!currentOrder || currentOrder.status === "collected" || currentOrder.status === "cancelled" ? (
          <section className="card empty-orders tracking-empty-card">
            <Clock3 size={28} />
            <h1>No active order to track</h1>
            <p>
              Place a fresh pickup order or view your completed and past orders in Order History.
            </p>
            <div className="tracking-empty-actions">
              <Link to="/orders" className="outline-button">
                View Order History
              </Link>
              <Link to="/" className="primary-button">
                <span>Explore Stalls</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        ) : (
          <>
            <header className="page-title">
              <span className="section-kicker">Order updates · Simulated demo status</span>
              <h1>Track your order</h1>
            </header>

            <section className="tracking-hero">
              <div className="tracking-hero-icon">
                <Clock3 size={24} />
              </div>
              <div>
                <span className="eyebrow-light">
                  ORDER {currentOrder.id} · {placedTime}
                </span>
                <h2>
                  {currentOrder.status === "ready"
                    ? "Your pickup is ready!"
                    : currentOrder.status === "preparing"
                      ? "Chef is preparing your meal"
                      : "We’re on it!"}
                </h2>
                <p>
                  {currentOrder.status === "ready"
                    ? `Head to Counter #${currentOrder.counter} to collect.`
                    : "Your meal is being freshly made and packed hot."}
                </p>
              </div>
              <div className="estimate">
                <strong>{currentOrder.status === "ready" ? "Ready" : "~10"}</strong>
                <span>{currentOrder.status === "ready" ? "now" : "min"}</span>
              </div>
            </section>

            {currentOrder.status === "ready" && (
              <Link to="/ready" className="primary-button place-order-button">
                <span>
                  <QrCode size={17} /> View Pickup QR Code
                </span>
                <ArrowRight size={17} />
              </Link>
            )}

            <div className="tracking-columns">
              <section className="card tracking-status-card">
                <div className="card-heading">
                  <h2>Order progress</h2>
                  <span className="simulated-badge">
                    <span /> SIMULATED DEMO
                  </span>
                </div>
                <OrderStatus status={currentOrder.status} counter={currentOrder.counter} />
              </section>

              <aside className="tracking-side">
                <section className="card pickup-counter-card">
                  <span className="heading-icon">
                    <MapPin size={16} />
                  </span>
                  <h2>Pickup counter</h2>
                  <strong>Counter #{currentOrder.counter}</strong>
                  <p>
                    {currentOrder.restaurant}
                    {currentOrder.pickupLocation ? ` · ${currentOrder.pickupLocation}` : ""}
                  </p>
                  <div>
                    <Zap size={14} fill="currentColor" /> Express pickup lane · {currentOrder.pickupTime}
                  </div>
                </section>

                <section className="card tracking-order-card">
                  <h2>Your order</h2>
                  {currentOrder.items.map((item) => (
                    <div className="checkout-item" key={item.id}>
                      <span>
                        {item.quantity} × {item.name}
                      </span>
                      <strong>₹{item.quantity * item.price}</strong>
                    </div>
                  ))}
                  <div className="tracking-total">
                    <span>Total payable at counter</span>
                    <strong>₹{currentOrder.total}</strong>
                  </div>
                </section>
              </aside>
            </div>

            <p className="tracking-disclaimer">
              <ShieldCheck size={15} /> Status progression is simulated locally in this frontend demo; no live kitchen backend is connected.
            </p>
          </>
        )}
      </main>
      <BottomNavigation />
    </>
  );
}
