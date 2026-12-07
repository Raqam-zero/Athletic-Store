import { cache } from "react";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import {
  FAQ_TRANSLATIONS,
  type FaqTranslationFields,
} from "@/data/translations";
import type { Locale } from "@/i18n/config";
import { pickLocalized, type LocalizedMap } from "@/i18n/localized";
import { getServerLocale } from "@/i18n/server";
import { createSupabasePublicClient } from "../server";

function localizeFaq(
  item: FaqItem,
  translations: LocalizedMap<FaqTranslationFields> | null | undefined,
  locale: Locale
): FaqItem {
  return {
    ...item,
    question: pickLocalized(translations, locale, "question", item.question),
    answer: pickLocalized(translations, locale, "answer", item.answer),
  };
}

const getFaqItemsByLocale = cache(async (locale: Locale): Promise<FaqItem[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return FAQ_ITEMS.map((item) =>
      localizeFaq(item, FAQ_TRANSLATIONS[item.question], locale)
    );
  }

  const { data, error } = await supabase
    .from("faqs")
    .select("category, question, answer, translations")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return FAQ_ITEMS.map((item) =>
      localizeFaq(item, FAQ_TRANSLATIONS[item.question], locale)
    );
  }

  return data.map((row) =>
    localizeFaq(
      {
        category: row.category,
        question: row.question,
        answer: row.answer,
      },
      row.translations ?? FAQ_TRANSLATIONS[row.question],
      locale
    )
  );
});

export async function getFaqItems(locale?: Locale): Promise<FaqItem[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getFaqItemsByLocale(resolvedLocale);
}
