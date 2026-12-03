import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock3,
  QrCode,
  RotateCcw,
  Search,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const statusLabels = {
  placed: "Order Placed",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready: "Ready for Pickup",
  collected: "Completed",
  cancelled: "Cancelled",
};

const filterTabs = [
  { id: "all", label: "All Orders" },
  { id: "active", label: "In Progress" },
  { id: "collected", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

export default function OrderHistory() {
  const { orders, setCurrentOrderId, cancelOrder } = useOrders();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [expanded, setExpanded] = useState(null);
  const [statusTab, setStatusTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const isActive = !["collected", "cancelled"].includes(order.status);
      const matchesTab =
        statusTab === "all" ||
        (statusTab === "active" && isActive) ||
        order.status === statusTab;
      const matchesQuery =
        !q ||
        `${order.id} ${order.restaurant} ${order.items.map((i) => i.name).join(" ")}`
          .toLowerCase()
          .includes(q);
      return matchesTab && matchesQuery;
    });
  }, [orders, statusTab, searchQuery]);

  const reorder = (order) => {
    order.items.forEach((item) => {
      for (let i = 0; i < (item.quantity || 1); i += 1) {
        addItem(item);
      }
    });
    showToast(`Added ${order.items.length} item(s) from ${order.restaurant} to cart`);
    navigate("/cart");
  };

  const trackOrder = (order) => {
    setCurrentOrderId(order.id);
    navigate(order.status === "ready" ? "/ready" : "/tracking");
  };

  const handleCancel = (order) => {
    cancelOrder(order.id);
    showToast(`Order ${order.id} cancelled`, "info");
  };

  const formatDateTime = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  return (
    <>
      <Navbar />
      <main className="page-shell history-page">
        <header className="page-title">
          <span className="section-kicker">Your pickup activity</span>
          <h1>Orders</h1>
        </header>

        <div className="orders-toolbar">
          <div className="orders-filter-tabs" role="tablist" aria-label="Filter orders by status">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={statusTab === tab.id}
                className={`orders-tab${statusTab === tab.id ? " active" : ""}`}
                onClick={() => setStatusTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <label className="orders-search">
            <Search size={15} />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search order ID or restaurant..."
              aria-label="Search orders"
            />
          </label>
        </div>

        <section className="history-section">
          <div className="section-heading">
            <h2>
              {filterTabs.find((t) => t.id === statusTab)?.label ?? "Orders"}
            </h2>
            <span>
              {filteredOrders.length} {filteredOrders.length === 1 ? "order" : "orders"}
            </span>
          </div>

          {filteredOrders.length ? (
            filteredOrders.map((order) => {
              const isExpanded = expanded === order.id;
              const isActive = !["collected", "cancelled"].includes(order.status);
              const label = statusLabels[order.status] ?? "Order Placed";

              return (
                <article className="card history-order" key={order.id}>
                  <div className="history-order-top">
                    <div className="restaurant-avatar small">
                      <ShoppingBag size={16} />
                    </div>
                    <div className="history-order-heading">
                      <h3>{order.restaurant}</h3>
                      <span>
                        <CalendarDays size={12} /> {formatDateTime(order.createdAt)}
                      </span>
                    </div>
                    <span className={`order-status-pill ${order.status}`}>
                      {order.status === "collected" ? (
                        <Check size={12} />
                      ) : order.status === "cancelled" ? (
                        <XCircle size={12} />
                      ) : (
                        <Clock3 size={12} />
                      )}
                      {label}
                    </span>
                  </div>

                  <div className="history-order-summary">
                    <span>
                      {order.items.map((item) => `${item.quantity} × ${item.name}`).join(", ")}
                    </span>
                    <strong>₹{order.total}</strong>
                  </div>

                  <div className="history-order-actions">
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => setExpanded(isExpanded ? null : order.id)}
                    >
                      {isExpanded ? "Hide details" : "View details"}{" "}
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    <div className="history-action-group">
                      {isActive && (
                        <button
                          type="button"
                          className="track-order-button"
                          onClick={() => trackOrder(order)}
                        >
                          {order.status === "ready" ? (
                            <>
                              <QrCode size={13} /> Pickup QR
                            </>
                          ) : (
                            <>
                              <Clock3 size={13} /> Track Order
                            </>
                          )}
                        </button>
                      )}
                      {(order.status === "placed" || order.status === "confirmed") && (
                        <button
                          type="button"
                          className="cancel-order-button"
                          onClick={() => handleCancel(order)}
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="button"
                        className="reorder-button"
                        onClick={() => reorder(order)}
                      >
                        <RotateCcw size={13} /> Reorder
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="history-details">
                      <span>
                        Order ID <strong>{order.id}</strong>
                      </span>
                      <span>
                        Pickup slot <strong>{order.pickupTime}</strong>
                      </span>
                      <span>
                        Pickup counter <strong>#{order.counter}</strong>
                      </span>
                      {order.pickupLocation && (
                        <span>
                          Pickup hub <strong>{order.pickupLocation}</strong>
                        </span>
                      )}
                      {order.items.map((item) => (
                        <span key={item.id}>
                          {item.quantity} × {item.name}
                          <strong>₹{item.quantity * item.price}</strong>
                        </span>
                      ))}
                      {order.instructions && (
                        <span>
                          Note <strong>{order.instructions}</strong>
                        </span>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          ) : (
            <div className="empty-orders">
              <ShoppingBag size={26} />
              <strong>No orders found</strong>
              <p>
                {searchQuery || statusTab !== "all"
                  ? "Try switching tabs or clearing your search."
                  : "Place your first pickup order and track it live right here."}
              </p>
              {(searchQuery || statusTab !== "all") && (
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => {
                    setStatusTab("all");
                    setSearchQuery("");
                  }}
                >
                  Show all orders
                </button>
              )}
            </div>
          )}
        </section>

        <Link to="/" className="outline-button history-home">
          <ShoppingBag size={16} /> Explore restaurants <ArrowRight size={15} />
        </Link>
      </main>
      <Footer />
      <BottomNavigation />
    </>
  );
}
