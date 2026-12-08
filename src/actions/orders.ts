"use server";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface OrderItemInput {
  slug: string;
  name: string;
  variantLabel: string;
  price: number;
  quantity: number;
}

export interface CreateOrderInput {
  items: OrderItemInput[];
  promoCode?: string | null;
  orderNote?: string | null;
  paymentMethod?: "standard" | "shop_pay" | "apple_pay" | "google_pay";
}

export interface CreateOrderResult {
  ok: boolean;
  persisted: boolean;
  orderNumber?: string;
  error?: string;
}

function generateOrderNumber(): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `CHK-${random}`;
}

export async function createOrder(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  if (!input.items || input.items.length === 0) {
    return {
      ok: false,
      persisted: false,
      error: "Your cart is empty.",
    };
  }

  const subtotal = input.items.reduce(
    (sum, item) => sum + Math.max(0, item.price) * Math.max(1, item.quantity),
    0
  );
  const normalizedPromo = input.promoCode?.trim().toUpperCase() || null;
  const discount =
    normalizedPromo === "ATHLETIC15" ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);
  const orderNumber = generateOrderNumber();

  const supabase =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());

  if (!supabase) {
    return { ok: true, persisted: false, orderNumber };
  }

  const orderId = crypto.randomUUID();

  const { error: orderError } = await supabase.from("orders").insert({
    id: orderId,
    order_number: orderNumber,
    subtotal,
    discount,
    total,
    promo_code: normalizedPromo,
    order_note: input.orderNote?.trim() || null,
    payment_method: input.paymentMethod ?? "standard",
    status: "confirmed",
  });

  if (orderError) {
    return {
      ok: false,
      persisted: false,
      error: "Could not complete checkout right now. Please try again.",
    };
  }

  const { error: itemsError } = await supabase.from("order_items").insert(
    input.items.map((item) => ({
      order_id: orderId,
      product_slug: item.slug,
      product_name: item.name,
      variant_label: item.variantLabel,
      unit_price: item.price,
      quantity: item.quantity,
    }))
  );

  if (itemsError) {
    return {
      ok: false,
      persisted: false,
      error: "Order created, but line items failed to save.",
    };
  }

  return { ok: true, persisted: true, orderNumber };
}
