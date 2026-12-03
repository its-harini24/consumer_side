import {
  ArrowRight,
  Check,
  Edit3,
  Heart,
  Loader2,
  LogIn,
  LogOut,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Footer from "../components/Footer.jsx";
import LocationModal from "../components/LocationModal.jsx";
import Navbar from "../components/Navbar.jsx";
import SafeImage from "../components/SafeImage.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useOrders } from "../context/OrderContext.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";
import { useProfile } from "../context/ProfileContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { menuItems } from "../data/menu.js";

function getInitials(name) {
  if (!name) return "QP";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default function Profile() {
  const { pickupLocation } = usePickupLocation();
  const { profile, favorites, updateProfile, logout, signIn, toggleFavorite } = useProfile();
  const { orders } = useOrders();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: profile.name,
    phone: profile.phone,
    email: profile.email,
    dietaryPreference: profile.dietaryPreference || "All",
  });

  useEffect(() => {
    setForm({
      name: profile.name,
      phone: profile.phone,
      email: profile.email,
      dietaryPreference: profile.dietaryPreference || "All",
    });
  }, [profile]);

  const favoriteDishes = menuItems.filter((item) => favorites.includes(item.id));

  const validateAndSave = async (event) => {
    event.preventDefault();
    if (saving) return;

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedEmail = form.email.trim();

    if (trimmedName.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    if (trimmedPhone && !/^[0-9+\-\s()]{8,16}$/.test(trimmedPhone)) {
      setError("Enter a valid phone number (8–16 digits) or leave blank.");
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Enter a valid email address or leave blank.");
      return;
    }

    setError("");
    setSaving(true);
    try {
      await updateProfile({
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        dietaryPreference: form.dietaryPreference,
      });
      setEditing(false);
      showToast("Profile updated successfully");
    } catch {
      setError("Could not save profile changes. Please try again.");
      showToast("Failed to update profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    setEditing(false);
    showToast("Signed out of local session", "info");
  };

  const handleSignIn = (event) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    if (trimmedName.length < 2) {
      setError("Please enter your name to sign in.");
      return;
    }
    setError("");
    signIn({
      name: trimmedName,
      phone: form.phone.trim(),
      email: form.email.trim(),
    });
    showToast(`Welcome back, ${trimmedName}!`);
  };

  return (
    <>
      <Navbar />
      <main className="page-shell profile-page">
        <header className="page-title">
          <span className="section-kicker">
            {profile.isSignedIn ? "Account & preferences" : "Signed out"}
          </span>
          <h1>Your Profile</h1>
        </header>

        {!profile.isSignedIn ? (
          <section className="card profile-signin-card">
            <div className="profile-avatar">
              <UserRound size={25} />
            </div>
            <h2>Sign in to Quick Pickup</h2>
            <p>
              Save your name and phone for faster checkout. Note: this demo stores your profile locally in your browser without a backend server.
            </p>
            <form className="profile-edit-form" onSubmit={handleSignIn} noValidate>
              <label className="form-field">
                Your name
                <input
                  value={form.name === "Quick Pickup Guest" ? "" : form.name}
                  onChange={(event) => {
                    setForm({ ...form, name: event.target.value });
                    setError("");
                  }}
                  placeholder="e.g. Deepesh V"
                />
              </label>
              <label className="form-field">
                Mobile number (optional)
                <input
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  placeholder="+91 98765 43210"
                />
              </label>
              {error && <p className="form-error">{error}</p>}
              <button type="submit" className="primary-button">
                <span>
                  <LogIn size={16} /> Continue as Customer
                </span>
                <ArrowRight size={16} />
              </button>
            </form>
          </section>
        ) : (
          <>
            <section className="card profile-card">
              <div className="profile-avatar profile-initials">
                {getInitials(profile.name)}
              </div>
              <div className="profile-identity">
                <h2>{profile.name}</h2>
                <p>
                  {profile.phone || "Add phone for faster checkout"}
                  {profile.email ? ` · ${profile.email}` : ""}
                </p>
                <div className="profile-stats-pills">
                  <span>{orders.length} Orders</span>
                  <span>{favorites.length} Favorites</span>
                  <span>{profile.dietaryPreference || "All"}</span>
                </div>
              </div>
              <button
                type="button"
                className="outline-button profile-edit-toggle"
                onClick={() => {
                  setEditing((prev) => !prev);
                  setError("");
                }}
              >
                <Edit3 size={14} /> {editing ? "Cancel" : "Edit"}
              </button>
            </section>

            {editing && (
              <section className="card profile-edit-card">
                <h2>Edit Account Details</h2>
                <form className="profile-edit-form" onSubmit={validateAndSave} noValidate>
                  <label className="form-field">
                    Full name
                    <input
                      required
                      value={form.name}
                      onChange={(event) => {
                        setForm({ ...form, name: event.target.value });
                        setError("");
                      }}
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="form-field">
                    Mobile number
                    <input
                      inputMode="tel"
                      value={form.phone}
                      onChange={(event) => {
                        setForm({ ...form, phone: event.target.value });
                        setError("");
                      }}
                      placeholder="+91 98765 43210"
                    />
                  </label>
                  <label className="form-field">
                    Email address
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => {
                        setForm({ ...form, email: event.target.value });
                        setError("");
                      }}
                      placeholder="you@example.com"
                    />
                  </label>
                  <div className="form-field">
                    Food preference
                    <div className="customization-row">
                      {["All", "Pure Veg", "High Protein"].map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          className={form.dietaryPreference === pref ? "selected" : ""}
                          onClick={() => setForm({ ...form, dietaryPreference: pref })}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>
                  {error && (
                    <p className="form-error" role="alert">
                      {error}
                    </p>
                  )}
                  <button type="submit" className="primary-button" disabled={saving}>
                    <span>
                      {saving ? (
                        <>
                          <Loader2 size={16} className="spin-icon" /> Saving...
                        </>
                      ) : (
                        <>
                          <Check size={16} /> Save Profile
                        </>
                      )}
                    </span>
                  </button>
                </form>
              </section>
            )}

            <section className="card profile-options">
              <div className="profile-option-row">
                <MapPin size={18} />
                <span>
                  <strong>Default pickup hub</strong>
                  <small>{pickupLocation}</small>
                </span>
                <button
                  type="button"
                  className="text-button profile-action-link"
                  onClick={() => setLocationOpen(true)}
                >
                  Change
                </button>
              </div>
              <div className="profile-option-row">
                <Phone size={18} />
                <span>
                  <strong>Order contact</strong>
                  <small>{profile.phone || "Not set yet — click Edit above"}</small>
                </span>
              </div>
              <div className="profile-option-row">
                <ShieldCheck size={18} />
                <span>
                  <strong>Privacy &amp; storage</strong>
                  <small>
                    Local browser mode: profile, cart, and order history stay saved on this device.
                  </small>
                </span>
              </div>
            </section>

            <section className="card profile-favorites-card">
              <div className="items-heading">
                <h2>
                  <Heart size={15} className="heart-inline" /> Saved Dishes ({favoriteDishes.length})
                </h2>
                <Link to="/" className="text-button">
                  Browse menu
                </Link>
              </div>
              {favoriteDishes.length ? (
                <div className="quick-pick-list">
                  {favoriteDishes.map((dish) => (
                    <div key={dish.id} className="quick-pick-row">
                      <SafeImage src={dish.image} alt={dish.name} className="quick-pick-img" />
                      <div className="quick-pick-info">
                        <strong>{dish.name}</strong>
                        <small>₹{dish.price} · {dish.prepTime}</small>
                      </div>
                      <button
                        type="button"
                        className="text-button"
                        onClick={() => {
                          toggleFavorite(dish.id);
                          showToast(`Removed ${dish.name} from favorites`, "info");
                        }}
                      >
                        Remove
                      </button>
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
              ) : (
                <p className="profile-empty-fav">
                  Tap the heart icon on any dish to save your go-to favorites here.
                </p>
              )}
            </section>

            <div className="profile-footer-actions">
              <Link to="/orders" className="outline-button history-home">
                <ShoppingBag size={16} /> View order history <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          </>
        )}
      </main>
      <Footer />
      <BottomNavigation />
      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </>
  );
}
