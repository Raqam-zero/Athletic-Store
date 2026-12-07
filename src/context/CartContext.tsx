"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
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

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  isDrawerOpen: boolean;
  orderNote: string;
  setOrderNote: (note: string) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variantLabel: string, quantity?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 60;
const STORAGE_KEY = "chalk_cart_v1";
const EMPTY_SNAPSHOT = "[]";

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function writeCart(next: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  emitChange();
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [raw]);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [orderNote, setOrderNote] = useState("");

  const addItem = useCallback(
    (product: Product, variantLabel: string, quantity = 1) => {
      const id = `${product.slug}__${variantLabel}`;
      const existing = items.find((i) => i.id === id);
      const next = existing
        ? items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + quantity } : i
          )
        : [
            ...items,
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
      writeCart(next);
      setIsDrawerOpen(true);
    },
    [items]
  );

  const updateQuantity = useCallback(
    (id: string, delta: number) => {
      const next = items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0);
      writeCart(next);
    },
    [items]
  );

  const removeItem = useCallback(
    (id: string) => {
      writeCart(items.filter((item) => item.id !== id));
    },
    [items]
  );

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const remainingForFreeShipping = Math.max(
      0,
      FREE_SHIPPING_THRESHOLD - subtotal
    );
    return {
      items,
      totalItems,
      subtotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      remainingForFreeShipping,
      isDrawerOpen,
      orderNote,
      setOrderNote,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [
    items,
    isDrawerOpen,
    orderNote,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
