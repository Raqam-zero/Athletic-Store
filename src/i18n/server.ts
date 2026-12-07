import { cookies } from "next/headers";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_COOKIE,
  type Locale,
} from "./config";

/**
 * Reads the active locale from the NEXT_LOCALE cookie on the server.
 * Falls back safely to DEFAULT_LOCALE if invoked outside a request scope.
 */
export async function getServerLocale(): Promise<Locale> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(LOCALE_COOKIE)?.value;
    return isValidLocale(raw) ? raw : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}
