import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

const ProfileContext = createContext(null);

const defaultProfile = {
  name: "Quick Pickup Guest",
  phone: "",
  email: "",
  dietaryPreference: "All",
  isSignedIn: true,
};

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const stored = readStorage("quick-pickup-profile", defaultProfile);
    return { ...defaultProfile, ...stored };
  });
  const [favorites, setFavorites] = useState(() =>
    readStorage("quick-pickup-favorites", []),
  );

  useEffect(() => writeStorage("quick-pickup-profile", profile), [profile]);
  useEffect(() => writeStorage("quick-pickup-favorites", favorites), [favorites]);

  const updateProfile = useCallback(async (updates) => {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    setProfile((current) => ({ ...current, ...updates, isSignedIn: true }));
  }, []);

  const logout = useCallback(() => {
    setProfile((current) => ({
      ...current,
      isSignedIn: false,
    }));
  }, []);

  const signIn = useCallback((details) => {
    setProfile((current) => ({
      ...current,
      ...details,
      isSignedIn: true,
    }));
  }, []);

  const toggleFavorite = useCallback((itemId) => {
    let added = false;
    setFavorites((current) => {
      if (current.includes(itemId)) {
        added = false;
        return current.filter((id) => id !== itemId);
      }
      added = true;
      return [...current, itemId];
    });
    return added;
  }, []);

  const isFavorite = useCallback(
    (itemId) => favorites.includes(itemId),
    [favorites],
  );

  const value = useMemo(
    () => ({
      profile,
      favorites,
      updateProfile,
      logout,
      signIn,
      toggleFavorite,
      isFavorite,
    }),
    [profile, favorites, updateProfile, logout, signIn, toggleFavorite, isFavorite],
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useProfile must be used within ProfileProvider");
  return context;
}
