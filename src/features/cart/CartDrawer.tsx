"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useCartStore } from "@/store/useCartStore";

const CartDrawerPanel = dynamic(
  () => import("./CartDrawerPanel").then((m) => m.CartDrawerPanel),
  { ssr: false }
);

export function CartDrawer() {
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const [hasOpened, setHasOpened] = useState(false);

  if (isDrawerOpen && !hasOpened) {
    setHasOpened(true);
  }

  if (!hasOpened && !isDrawerOpen) {
    return null;
  }

  return <CartDrawerPanel />;
}
