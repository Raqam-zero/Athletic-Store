import { cache } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import { createSupabasePublicClient } from "../server";

export type MessagesBundle = Record<string, Record<string, string>>;

async function loadLocalMessages(locale: Locale): Promise<MessagesBundle> {
  return (await import(`../../../../messages/${locale}.json`))
    .default as MessagesBundle;
}

/**
 * Loads next-intl messages for `locale`, merging any dynamic JSONB overrides
 * stored in Supabase `public.site_translations` on top of the local fallback
 * dictionary (`messages/<locale>.json`).
 */
export const getSiteMessages = cache(
  async (locale: Locale): Promise<MessagesBundle> => {
    const baseMessages = await loadLocalMessages(locale);
    const supabase = createSupabasePublicClient();
    if (!supabase) return baseMessages;

    const { data, error } = await supabase
      .from("site_translations")
      .select("namespace, translations");

    if (error || !data || data.length === 0) {
      return baseMessages;
    }

    const merged: MessagesBundle = { ...baseMessages };

    for (const row of data) {
      const nextNamespace: Record<string, string> = {
        ...(merged[row.namespace] ?? {}),
      };

      const applyEntries = (
        patch?: Partial<Record<string, string>> | null
      ) => {
        if (!patch) return;
        for (const [key, value] of Object.entries(patch)) {
          if (typeof value === "string" && value.length > 0) {
            nextNamespace[key] = value;
          }
        }
      };

      applyEntries(row.translations?.[DEFAULT_LOCALE]);
      applyEntries(row.translations?.[locale]);

      merged[row.namespace] = nextNamespace;
    }

    return merged;
  }
);
