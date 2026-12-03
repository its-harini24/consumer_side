import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { OrderProvider } from "./context/OrderContext.jsx";
import { PickupProvider } from "./context/PickupContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartProvider>
        <PickupProvider>
          <OrderProvider>
            <App />
          </OrderProvider>
        </PickupProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
