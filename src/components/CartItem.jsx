import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItem({ item, onQuantity, onRemove }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <strong>₹{item.price * item.quantity}</strong>
      </div>
      <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
        <button onClick={() => onQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">
          <Minus size={14} />
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => onQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">
          <Plus size={14} />
        </button>
      </div>
      <button className="remove-item" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>
        <Trash2 size={15} />
      </button>
    </article>
  );
}
