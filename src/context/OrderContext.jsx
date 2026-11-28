import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { menuItems } from "../data/menu.js";
import { readStorage, writeStorage } from "../utils/storage.js";

const OrderContext = createContext(null);
const chickenBiryani = menuItems.find((item) => item.id === "chicken-biryani");
const dosa = menuItems.find((item) => item.id === "butter-masala-dosa");
const sampleOrders = [
  {
    id: "QP2408112",
    status: "collected",
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    restaurant: "Royal Biryani Darbar",
    restaurantId: "royal-biryani",
    items: [{ ...chickenBiryani, quantity: 1 }],
    subtotal: chickenBiryani.price,
    total: chickenBiryani.price + 15 + Math.round(chickenBiryani.price * 0.054),
    pickupTime: "ASAP",
    counter: "02",
  },
  {
    id: "QP2406928",
    status: "cancelled",
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    restaurant: "Sri Krishna Sagar Tiffins",
    restaurantId: "sri-krishna",
    items: [{ ...dosa, quantity: 2 }],
    subtotal: dosa.price * 2,
    total: dosa.price * 2 + 15 + Math.round(dosa.price * 2 * 0.054),
    pickupTime: "In 15m",
    counter: "01",
  },
];

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => readStorage("quick-pickup-orders", sampleOrders));
  const [currentOrderId, setCurrentOrderId] = useState(() =>
    readStorage("quick-pickup-current-order", null),
  );

  useEffect(() => writeStorage("quick-pickup-orders", orders), [orders]);
  useEffect(
    () => writeStorage("quick-pickup-current-order", currentOrderId),
    [currentOrderId],
  );

  const currentOrder = orders.find((order) => order.id === currentOrderId) ?? null;

  const createOrder = (orderDetails) => {
    const order = {
      ...orderDetails,
      id: `QP${Date.now().toString().slice(-7)}`,
      status: "placed",
      createdAt: new Date().toISOString(),
      counter: "02",
    };
    setOrders((current) => [order, ...current]);
    setCurrentOrderId(order.id);
    return order;
  };

  const updateOrder = (id, updates) =>
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, ...updates } : order)),
    );

  const value = useMemo(
    () => ({ orders, currentOrder, currentOrderId, createOrder, updateOrder }),
    [orders, currentOrder, currentOrderId],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within OrderProvider");
  return context;
}
