import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { OrderProvider } from "./context/OrderContext.jsx";
import { PickupProvider } from "./context/PickupContext.jsx";
import { ProfileProvider } from "./context/ProfileContext.jsx";
import { ReviewProvider } from "./context/ReviewContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import "leaflet/dist/leaflet.css";
import "./index.css";
import "./styles/motion.css";
import "./styles/premium.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ToastProvider>
        <ProfileProvider>
          <ReviewProvider>
            <CartProvider>
              <PickupProvider>
                <OrderProvider>
                  <App />
                </OrderProvider>
              </PickupProvider>
            </CartProvider>
          </ReviewProvider>
        </ProfileProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
