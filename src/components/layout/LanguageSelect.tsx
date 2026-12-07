"use client";

import React, { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { setLocale } from "@/actions/locale";
import { getLocaleDir, LOCALE_OPTIONS } from "@/i18n/config";
import { ChevronDown } from "@/components/ui/Icons";

export function LanguageSelect() {
  const locale = useLocale();
  const t = useTranslations("Footer");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    startTransition(async () => {
      const res = await setLocale(nextLocale);
      if (res.ok && res.locale) {
        document.documentElement.lang = res.locale;
        document.documentElement.dir = getLocaleDir(res.locale);
        router.refresh();
      }
    });
  };

  return (
    <div className="inline-flex items-center gap-2">
      <label htmlFor="footer-language-select" className="sr-only">
        {t("languageLabel")}
      </label>
      <div className="chalk-lang-select-wrap relative inline-flex items-center">
        <select
          id="footer-language-select"
          aria-label={t("languageLabel")}
          value={locale}
          disabled={isPending}
          onChange={handleChange}
          className="chalk-lang-select disabled:opacity-65"
        >
          {LOCALE_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.flag} {opt.nativeLabel}
            </option>
          ))}
        </select>
        <span
          className="chalk-lang-select-icon absolute end-2.5 top-1/2 -translate-y-1/2 pointer-events-none inline-flex items-center justify-center text-fg-secondary transition-transform duration-250 ease-[var(--ease-expo)]"
          aria-hidden="true"
        >
          <ChevronDown size={13} />
        </span>
      </div>
    </div>
  );
}
