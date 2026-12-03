import { ArrowRight, MapPin, ShieldCheck, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Brand from "../components/Brand.jsx";
import { usePickupLocation } from "../context/PickupContext.jsx";

export default function Profile() {
  const { pickupLocation } = usePickupLocation();
  return (
    <>
      <main className="page-shell profile-page">
        <div className="page-topline"><Brand /></div>
        <header className="page-title"><span className="section-kicker">Hello there</span><h1>Your Profile</h1></header>
        <section className="card profile-card">
          <div className="profile-avatar"><UserRound size={25} /></div>
          <div><h2>Quick Pickup Guest</h2><p>Your demo orders are saved on this device.</p></div>
        </section>
        <section className="card profile-options">
          <div><MapPin size={18} /><span><strong>Pickup location</strong><small>{pickupLocation}</small></span><span className="profile-change">Change in header</span></div>
          <div><ShieldCheck size={18} /><span><strong>Privacy & data</strong><small>Cart and order history stay in local storage.</small></span></div>
        </section>
        <Link to="/orders" className="outline-button history-home">View order history <ArrowRight size={15} /></Link>
      </main>
      <BottomNavigation />
    </>
  );
}
