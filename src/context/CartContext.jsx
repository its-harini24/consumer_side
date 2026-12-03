import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { legacyRestaurantAliases, restaurants } from "../data/restaurants.js";
import { readStorage, writeStorage } from "../utils/storage.js";

const CartContext = createContext(null);
const initialPreferences = {
  pickupTime: "ASAP",
  instructions: "",
  extras: [],
  couponCode: "",
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStorage("quick-pickup-cart", []));
  const [preferences, setPreferences] = useState(() => ({
    ...initialPreferences,
    ...readStorage("quick-pickup-preferences", initialPreferences),
  }));

  useEffect(() => writeStorage("quick-pickup-cart", items), [items]);
  useEffect(
    () => writeStorage("quick-pickup-preferences", preferences),
    [preferences],
  );

  const addItem = useCallback((item) => {
    if (item.available === false) return;
    setItems((current) => {
      const found = current.find((entry) => entry.id === item.id);
      return found
        ? current.map((entry) =>
            entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
          )
        : [...current, { ...item, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }, []);

  const removeItem = useCallback(
    (id) => setItems((current) => current.filter((item) => item.id !== id)),
    [],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setPreferences((current) => ({ ...current, couponCode: "" }));
  }, []);

  const setPreference = useCallback(
    (key, value) =>
      setPreferences((current) => ({ ...current, [key]: value })),
    [],
  );

  const toggleExtra = useCallback(
    (extra) =>
      setPreferences((current) => ({
        ...current,
        extras: current.extras.includes(extra)
          ? current.extras.filter((item) => item !== extra)
          : [...current.extras, extra],
      })),
    [],
  );

  const primaryRestaurant = useMemo(() => {
    if (!items.length) return restaurants[0];
    const ids = [
      ...new Set(
        items
          .map((item) => item.restaurantId)
          .filter(Boolean)
          .map((id) => legacyRestaurantAliases[id] ?? id),
      ),
    ];
    const primary = restaurants.find((r) => r.id === ids[0]) ?? restaurants[0];
    if (ids.length <= 1) return primary;
    return {
      ...primary,
      name: `${primary.name} + ${ids.length - 1} more`,
      isMultiRestaurant: true,
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      preferences,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      primaryRestaurant,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      setPreference,
      toggleExtra,
    }),
    [
      items,
      preferences,
      primaryRestaurant,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      setPreference,
      toggleExtra,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
