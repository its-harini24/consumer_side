import { ShoppingBag, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Quick Pickup home">
      <span className="brand-mark">
        <ShoppingBag size={21} strokeWidth={2.5} />
        <Zap className="brand-zap" size={11} fill="currentColor" />
      </span>
      <span className="brand-name">
        Quick
        <strong>Pickup</strong>
      </span>
    </Link>
  );
}
