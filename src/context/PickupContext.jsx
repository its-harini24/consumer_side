import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

const PickupContext = createContext(null);
const defaultLocation = "Indiranagar 100ft Rd";

export const pickupHubs = [
  {
    id: "indiranagar",
    name: "Indiranagar 100ft Rd",
    address: "100 Feet Road, Near CMH Metro Station, Bengaluru 560038",
    counters: "Express Counters 01–04",
    hours: "7:00 AM – 11:00 PM",
    distance: "450m away",
  },
  {
    id: "koramangala",
    name: "Koramangala 4th Block",
    address: "80 Feet Road, Sony World Junction, Bengaluru 560034",
    counters: "Express Counters 01–03",
    hours: "7:30 AM – 11:00 PM",
    distance: "1.2 km away",
  },
  {
    id: "hsr",
    name: "HSR Layout Sector 2",
    address: "27th Main Road, Near BDA Complex, Bengaluru 560102",
    counters: "Express Counters 01–03",
    hours: "8:00 AM – 10:30 PM",
    distance: "2.4 km away",
  },
  {
    id: "mg-road",
    name: "MG Road Metro Hub",
    address: "Church Street Entrance, MG Road, Bengaluru 560001",
    counters: "Express Counters 01–02",
    hours: "7:00 AM – 10:30 PM",
    distance: "3.1 km away",
  },
];

export function PickupProvider({ children }) {
  const [pickupLocation, setPickupLocation] = useState(() =>
    readStorage("quick-pickup-location", defaultLocation),
  );

  useEffect(() => writeStorage("quick-pickup-location", pickupLocation), [pickupLocation]);

  const activeHub = useMemo(
    () =>
      pickupHubs.find(
        (hub) => hub.name.toLowerCase() === pickupLocation.trim().toLowerCase(),
      ) ?? {
        id: "custom",
        name: pickupLocation,
        address: `${pickupLocation} · Self-Pickup Express Zone`,
        counters: "Express Counter 02",
        hours: "7:00 AM – 11:00 PM",
        distance: "Nearby",
      },
    [pickupLocation],
  );

  const value = useMemo(
    () => ({ pickupLocation, setPickupLocation, activeHub, pickupHubs }),
    [pickupLocation, activeHub],
  );

  return (
    <PickupContext.Provider value={value}>
      {children}
    </PickupContext.Provider>
  );
}

export function usePickupLocation() {
  const context = useContext(PickupContext);
  if (!context) throw new Error("usePickupLocation must be used within PickupProvider");
  return context;
}
