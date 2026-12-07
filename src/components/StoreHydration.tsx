"use client";

import { useEffect } from "react";
import { CART_STORAGE_KEY, useCartStore } from "@/store/useCartStore";
import { THEME_STORAGE_KEY, useThemeStore } from "@/store/useThemeStore";

export function StoreHydration() {
  useEffect(() => {
    // Hydrate persisted Zustand stores after initial SSR/client match
    useThemeStore.getState().hydrateTheme();
    void useCartStore.persist.rehydrate();

    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY) {
        useThemeStore.getState().hydrateTheme();
      } else if (e.key === CART_STORAGE_KEY) {
        void useCartStore.persist.rehydrate();
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}
