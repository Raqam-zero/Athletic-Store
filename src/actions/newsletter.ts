"use server";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface NewsletterResult {
  ok: boolean;
  persisted: boolean;
  promoCode: string;
  alreadySubscribed?: boolean;
  error?: string;
}

const PROMO_CODE = "ATHLETIC15";

export async function subscribeNewsletter(
  rawEmail: string
): Promise<NewsletterResult> {
  const email = rawEmail.trim().toLowerCase();

  if (!email || !email.includes("@")) {
    return {
      ok: false,
      persisted: false,
      promoCode: PROMO_CODE,
      error: "Please enter a valid email address.",
    };
  }

  const supabase =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());

  if (!supabase) {
    return { ok: true, persisted: false, promoCode: PROMO_CODE };
  }

  const { error } = await supabase.from("newsletter_subscribers").insert({
    email,
    promo_code: PROMO_CODE,
  });

  if (error) {
    // PostgreSQL unique violation (23505) means email is already subscribed
    if (error.code === "23505") {
      return {
        ok: true,
        persisted: true,
        promoCode: PROMO_CODE,
        alreadySubscribed: true,
      };
    }

    return {
      ok: false,
      persisted: false,
      promoCode: PROMO_CODE,
      error: "Could not subscribe right now. Please try again.",
    };
  }

  return { ok: true, persisted: true, promoCode: PROMO_CODE };
}
