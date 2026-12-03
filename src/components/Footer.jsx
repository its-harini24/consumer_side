import { Clock3, Mail, MapPin, Phone, ShieldCheck, ShoppingBag, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { usePickupLocation } from "../context/PickupContext.jsx";

export default function Footer() {
  const { activeHub } = usePickupLocation();

  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link className="brand" to="/" aria-label="Quick Pickup home">
              <span className="brand-mark">
                <ShoppingBag size={20} strokeWidth={2.5} />
                <Zap className="brand-zap" size={10} fill="currentColor" />
              </span>
              <span className="brand-name">
                Quick
                <strong>Pickup</strong>
              </span>
            </Link>
            <p className="footer-desc">
              Order ahead from local express kitchens, skip the counter queue, and collect piping-hot meals right on schedule.
            </p>
            <div className="footer-badge-row">
              <span className="footer-pill">
                <Zap size={12} /> Zero Delivery Fees
              </span>
              <span className="footer-pill">
                <ShieldCheck size={12} /> Hot-Packed Fresh
              </span>
            </div>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/locations">Restaurant map</Link></li>
              <li><Link to="/cart">Your Cart</Link></li>
              <li><Link to="/orders">Orders & Tracking</Link></li>
              <li><Link to="/profile">Your Profile</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Express Stalls</h3>
            <ul>
              <li><Link to="/restaurant/a2b">A2B (Adyar Ananda Bhavan)</Link></li>
              <li><Link to="/restaurant/sangeetha">Sangeetha</Link></li>
              <li><Link to="/restaurant/ss-hyderabad-biryani">SS Hyderabad Biryani</Link></li>
              <li><Link to="/restaurant/mcdonalds">McDonald's</Link></li>
              <li><Link to="/restaurant/dominos">Domino's</Link></li>
              <li><Link to="/restaurant/kfc">KFC</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Pickup Desk</h3>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={14} />
                <span>{activeHub.name} · {activeHub.counters}</span>
              </li>
              <li>
                <Clock3 size={14} />
                <span>Daily {activeHub.hours}</span>
              </li>
              <li>
                <Phone size={14} />
                <a href="tel:+918040001234">+91 80 4000 1234</a>
              </li>
              <li>
                <Mail size={14} />
                <a href="mailto:hello@quickpickup.app">hello@quickpickup.app</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Quick Pickup. Order Ahead. Skip the Queue. Pick Up Fresh.</p>
          <span className="footer-demo-note">Frontend demo · Orders saved locally on your device</span>
        </div>
      </div>
    </footer>
  );
}
