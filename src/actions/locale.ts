"use server";

import { cookies } from "next/headers";
import { isValidLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";

export async function setLocale(nextLocale: string): Promise<{ ok: boolean; locale?: Locale }> {
  if (!isValidLocale(nextLocale)) {
    return { ok: false };
  }

  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE, nextLocale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return { ok: true, locale: nextLocale };
}
