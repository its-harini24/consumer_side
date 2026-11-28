import { Clock3, Plus, Star } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function FoodCard({ item }) {
  const { addItem, items } = useCart();
  const quantity = items.find((entry) => entry.id === item.id)?.quantity ?? 0;
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={item.image} alt={item.name} />
        <span className="image-pill"><Clock3 size={11} /> {item.prepTime}</span>
        <span className="rating-pill"><Star size={11} fill="currentColor" /> {item.rating}</span>
      </div>
      <div className="food-card-content">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="food-card-bottom">
          <strong>₹{item.price}</strong>
          <button className="add-button" onClick={() => addItem(item)} aria-label={`Add ${item.name} to cart`}>
            {quantity > 0 ? quantity : <Plus size={19} />}
          </button>
        </div>
      </div>
    </article>
  );
}
