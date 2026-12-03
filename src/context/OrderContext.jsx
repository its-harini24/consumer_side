import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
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
    collectedAt: new Date(Date.now() - 2 * 86400000 + 18 * 60000).toISOString(),
    restaurant: "SS Hyderabad Biryani",
    restaurantId: "ss-hyderabad-biryani",
    items: [{ ...chickenBiryani, quantity: 1 }],
    subtotal: chickenBiryani.price,
    total: chickenBiryani.price + 15 + Math.round(chickenBiryani.price * 0.054),
    pickupTime: "ASAP",
    pickupLocation: "Indiranagar 100ft Rd",
    counter: "02",
  },
  {
    id: "QP2406928",
    status: "cancelled",
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    restaurant: "A2B (Adyar Ananda Bhavan)",
    restaurantId: "a2b",
    items: [{ ...dosa, quantity: 2 }],
    subtotal: dosa.price * 2,
    total: dosa.price * 2 + 15 + Math.round(dosa.price * 2 * 0.054),
    pickupTime: "In 15m",
    pickupLocation: "Indiranagar 100ft Rd",
    counter: "01",
  },
];

function loadOrders() {
  const storedOrders = readStorage("quick-pickup-orders", sampleOrders);
  if (!Array.isArray(storedOrders)) return sampleOrders;

  return storedOrders.map((order) => {
    if (order.id === "QP2408112") {
      const quantity = order.items?.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0) || 1;
      return {
        ...order,
        restaurant: "SS Hyderabad Biryani",
        restaurantId: "ss-hyderabad-biryani",
        items: [{ ...chickenBiryani, quantity }],
      };
    }

    if (order.id === "QP2406928") {
      const quantity = order.items?.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0) || 1;
      return {
        ...order,
        restaurant: "A2B (Adyar Ananda Bhavan)",
        restaurantId: "a2b",
        items: [{ ...dosa, quantity }],
      };
    }

    return order;
  });
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders);
  const [currentOrderId, setCurrentOrderId] = useState(() =>
    readStorage("quick-pickup-current-order", null),
  );

  useEffect(() => writeStorage("quick-pickup-orders", orders), [orders]);
  useEffect(
    () => writeStorage("quick-pickup-current-order", currentOrderId),
    [currentOrderId],
  );

  const currentOrder = useMemo(
    () => orders.find((order) => order.id === currentOrderId) ?? null,
    [orders, currentOrderId],
  );

  const activeOrders = useMemo(
    () => orders.filter((order) => !["collected", "cancelled"].includes(order.status)),
    [orders],
  );

  const createOrder = useCallback((orderDetails) => {
    const order = {
      ...orderDetails,
      id: `QP${Date.now().toString().slice(-7)}`,
      status: "placed",
      createdAt: new Date().toISOString(),
      counter: orderDetails.counter || "02",
    };
    setOrders((current) => [order, ...current]);
    setCurrentOrderId(order.id);
    return order;
  }, []);

  const updateOrder = useCallback(
    (id, updates) =>
      setOrders((current) =>
        current.map((order) => (order.id === id ? { ...order, ...updates } : order)),
      ),
    [],
  );

  const cancelOrder = useCallback(
    (id) =>
      setOrders((current) =>
        current.map((order) =>
          order.id === id ? { ...order, status: "cancelled", cancelledAt: new Date().toISOString() } : order,
        ),
      ),
    [],
  );

  const value = useMemo(
    () => ({
      orders,
      activeOrders,
      currentOrder,
      currentOrderId,
      setCurrentOrderId,
      createOrder,
      updateOrder,
      cancelOrder,
    }),
    [orders, activeOrders, currentOrder, currentOrderId, createOrder, updateOrder, cancelOrder],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within OrderProvider");
  return context;
}
