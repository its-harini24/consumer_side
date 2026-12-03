import { ArrowLeft, Clock3, MapPin, ShieldCheck, Zap } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Brand from "../components/Brand.jsx";
import OrderStatus from "../components/OrderStatus.jsx";
import { useOrders } from "../context/OrderContext.jsx";

const progression = ["placed", "confirmed", "preparing", "ready"];
const progressionInterval = 8000;

export default function OrderTracking() {
  const { currentOrder, updateOrder } = useOrders();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentOrder || currentOrder.status === "collected" || currentOrder.status === "cancelled") return undefined;
    const advance = () => {
      const elapsed = Date.now() - new Date(currentOrder.createdAt).getTime();
      const nextIndex = Math.min(Math.floor(elapsed / progressionInterval), progression.length - 1);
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
    const timer = window.setTimeout(() => navigate("/ready", { replace: true }), 1400);
    return () => window.clearTimeout(timer);
  }, [currentOrder?.status, navigate]);

  if (!currentOrder) return <Navigate to="/orders" replace />;
  if (currentOrder.status === "collected") return <Navigate to="/orders" replace />;

  return (
    <>
      <main className="page-shell tracking-page">
        <div className="page-topline"><Brand /><Link to="/orders" className="desktop-back"><ArrowLeft size={15} /> Order history</Link></div>
        <header className="page-title"><span className="section-kicker">Order updates · Simulated demo status</span><h1>Track your order</h1></header>
        <section className="tracking-hero">
          <div className="tracking-hero-icon"><Clock3 size={24} /></div>
          <div><span className="eyebrow-light">ORDER {currentOrder.id}</span><h2>{currentOrder.status === "ready" ? "Your pickup is ready!" : "We’re on it!"}</h2><p>{currentOrder.status === "ready" ? "Head to the express counter to collect." : "Your meal is being made fresh, just for you."}</p></div>
          <div className="estimate"><strong>{currentOrder.status === "ready" ? "Ready" : "~10"}</strong><span>{currentOrder.status === "ready" ? "now" : "min"}</span></div>
        </section>
        <div className="tracking-columns">
          <section className="card tracking-status-card">
            <div className="card-heading"><h2>Order progress</h2><span className="simulated-badge"><span /> SIMULATED</span></div>
            <OrderStatus status={currentOrder.status} />
          </section>
          <aside className="tracking-side">
            <section className="card pickup-counter-card">
              <span className="heading-icon"><MapPin size={16} /></span>
              <h2>Pickup counter</h2>
              <strong>Counter #{currentOrder.counter}</strong>
              <p>{currentOrder.restaurant}</p>
              <div><Zap size={14} fill="currentColor" /> Express pickup lane</div>
            </section>
            <section className="card tracking-order-card">
              <h2>Your order</h2>
              {currentOrder.items.map((item) => (
                <div className="checkout-item" key={item.id}><span>{item.quantity} × {item.name}</span><strong>₹{item.quantity * item.price}</strong></div>
              ))}
              <div className="tracking-total"><span>Total paid at counter</span><strong>₹{currentOrder.total}</strong></div>
            </section>
          </aside>
        </div>
        <p className="tracking-disclaimer"><ShieldCheck size={15} /> Status updates are simulated for this frontend demo; no live restaurant connection.</p>
      </main>
      <BottomNavigation />
    </>
  );
}
