import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

const CartContext = createContext(null);
const initialPreferences = {
  pickupTime: "ASAP",
  instructions: "",
  extras: [],
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStorage("quick-pickup-cart", []));
  const [preferences, setPreferences] = useState(() =>
    readStorage("quick-pickup-preferences", initialPreferences),
  );

  useEffect(() => writeStorage("quick-pickup-cart", items), [items]);
  useEffect(
    () => writeStorage("quick-pickup-preferences", preferences),
    [preferences],
  );

  const addItem = (item) => {
    setItems((current) => {
      const found = current.find((entry) => entry.id === item.id);
      return found
        ? current.map((entry) =>
            entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
          )
        : [...current, { ...item, quantity: 1 }];
    });
  };

  const setQuantity = (id, quantity) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const removeItem = (id) =>
    setItems((current) => current.filter((item) => item.id !== id));
  const clearCart = () => setItems([]);
  const setPreference = (key, value) =>
    setPreferences((current) => ({ ...current, [key]: value }));
  const toggleExtra = (extra) =>
    setPreferences((current) => ({
      ...current,
      extras: current.extras.includes(extra)
        ? current.extras.filter((item) => item !== extra)
        : [...current.extras, extra],
    }));

  const value = useMemo(
    () => ({
      items,
      preferences,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      setPreference,
      toggleExtra,
    }),
    [items, preferences],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
