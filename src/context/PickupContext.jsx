import { createContext, useContext, useEffect, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

const PickupContext = createContext(null);
const defaultLocation = "Indiranagar 100ft Rd";

export function PickupProvider({ children }) {
  const [pickupLocation, setPickupLocation] = useState(() =>
    readStorage("quick-pickup-location", defaultLocation),
  );

  useEffect(() => writeStorage("quick-pickup-location", pickupLocation), [pickupLocation]);

  return (
    <PickupContext.Provider value={{ pickupLocation, setPickupLocation }}>
      {children}
    </PickupContext.Provider>
  );
}

export function usePickupLocation() {
  const context = useContext(PickupContext);
  if (!context) throw new Error("usePickupLocation must be used within PickupProvider");
  return context;
}
