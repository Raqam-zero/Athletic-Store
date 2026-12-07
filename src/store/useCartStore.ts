"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product } from "@/data/products";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  variantLabel: string;
  quantity: number;
}

export const FREE_SHIPPING_THRESHOLD = 60;
export const CART_STORAGE_KEY = "chalk_cart_v1";

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  orderNote: string;
  freeShippingThreshold: number;
  setOrderNote: (note: string) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variantLabel: string, quantity?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isDrawerOpen: false,
      orderNote: "",
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,

      setOrderNote: (note) => set({ orderNote: note }),

      openDrawer: () => set({ isDrawerOpen: true }),

      closeDrawer: () => set({ isDrawerOpen: false }),

      addItem: (product, variantLabel, quantity = 1) =>
        set((state) => {
          const id = `${product.slug}__${variantLabel}`;
          const existing = state.items.find((i) => i.id === id);
          const nextItems = existing
            ? state.items.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity + quantity } : i
              )
            : [
                ...state.items,
                {
                  id,
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  image: product.images[0].src,
                  variantLabel,
                  quantity,
                },
              ];
          return { items: nextItems, isDrawerOpen: true };
        }),

      updateQuantity: (id, delta) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        orderNote: state.orderNote,
      }),
      skipHydration: true,
    }
  )
);

export const selectCartTotalItems = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartSubtotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const selectRemainingForFreeShipping = (state: CartState) =>
  Math.max(0, state.freeShippingThreshold - selectCartSubtotal(state));
