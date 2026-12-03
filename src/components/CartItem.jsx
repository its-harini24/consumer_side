import { Minus, Plus, Trash2 } from "lucide-react";
import SafeImage from "./SafeImage.jsx";

export default function CartItem({ item, onQuantity, onRemove }) {
  return (
    <article className="cart-item">
      <SafeImage src={item.image} alt={item.name} className="cart-item-img" />
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="cart-item-price-row">
          <strong>₹{item.price * item.quantity}</strong>
          <small>₹{item.price} each</small>
        </div>
      </div>
      <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
        <button
          type="button"
          onClick={() => onQuantity(item.id, item.quantity - 1)}
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          onClick={() => onQuantity(item.id, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>
      <button
        type="button"
        className="remove-item"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name}`}
      >
        <Trash2 size={15} />
      </button>
    </article>
  );
}
