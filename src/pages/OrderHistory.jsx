import { ArrowRight, CalendarDays, Check, ChevronDown, ChevronUp, Clock3, RotateCcw, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Brand from "../components/Brand.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";

export default function OrderHistory() {
  const { orders } = useOrders();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(null);
  const completed = orders.filter((order) => order.status === "collected");
  const cancelled = orders.filter((order) => order.status === "cancelled");
  const active = orders.filter((order) => !["collected", "cancelled"].includes(order.status));

  const reorder = (order) => {
    order.items.forEach((item) => addItem(item));
    navigate("/cart");
  };
  const formatDate = (date) => new Date(date).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <>
      <main className="page-shell history-page">
        <div className="page-topline"><Brand /><span className="desktop-back">Your Quick Pickup account</span></div>
        <header className="page-title"><span className="section-kicker">Your past picks</span><h1>Order History</h1></header>
        {active.length > 0 && <OrderSection title="In progress" orders={active} expanded={expanded} setExpanded={setExpanded} formatDate={formatDate} onReorder={reorder} />}
        <OrderSection title="Completed orders" orders={completed} expanded={expanded} setExpanded={setExpanded} formatDate={formatDate} onReorder={reorder} emptyMessage="Your completed pickups will appear here." />
        {cancelled.length > 0 && <OrderSection title="Cancelled orders" orders={cancelled} expanded={expanded} setExpanded={setExpanded} formatDate={formatDate} onReorder={reorder} />}
        <Link to="/" className="outline-button history-home"><ShoppingBag size={16} /> Explore restaurants <ArrowRight size={15} /></Link>
      </main>
      <BottomNavigation />
    </>
  );
}

function OrderSection({ title, orders, expanded, setExpanded, formatDate, onReorder, emptyMessage }) {
  return (
    <section className="history-section">
      <div className="section-heading"><h2>{title}</h2><span>{orders.length} {orders.length === 1 ? "order" : "orders"}</span></div>
      {orders.length ? orders.map((order) => {
        const isExpanded = expanded === order.id;
        const statusLabel = order.status === "collected" ? "Picked up" : order.status === "cancelled" ? "Cancelled" : order.status === "ready" ? "Ready for pickup" : "Preparing";
        return (
          <article className="card history-order" key={order.id}>
            <div className="history-order-top">
              <div className="restaurant-avatar small"><ShoppingBag size={16} /></div>
              <div className="history-order-heading"><h3>{order.restaurant}</h3><span><CalendarDays size={12} /> {formatDate(order.createdAt)}</span></div>
              <span className={`order-status-pill ${order.status}`}>{order.status === "collected" ? <Check size={12} /> : <Clock3 size={12} />}{statusLabel}</span>
            </div>
            <div className="history-order-summary">
              <span>{order.items.map((item) => `${item.quantity} × ${item.name}`).join(", ")}</span>
              <strong>₹{order.total}</strong>
            </div>
            <div className="history-order-actions">
              <button className="text-button" onClick={() => setExpanded(isExpanded ? null : order.id)}>{isExpanded ? "Hide details" : "View details"} {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button>
              <button className="reorder-button" onClick={() => onReorder(order)}><RotateCcw size={14} /> Reorder</button>
            </div>
            {isExpanded && (
              <div className="history-details">
                <span>Order ID <strong>{order.id}</strong></span>
                <span>Pickup time <strong>{order.pickupTime}</strong></span>
                <span>Pickup counter <strong>#{order.counter}</strong></span>
                {order.items.map((item) => <span key={item.id}>{item.quantity} × {item.name}<strong>₹{item.quantity * item.price}</strong></span>)}
              </div>
            )}
          </article>
        );
      }) : <div className="empty-orders"><ShoppingBag size={22} /><p>{emptyMessage}</p></div>}
    </section>
  );
}
