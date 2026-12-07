"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { setLocale } from "@/actions/locale";
import { getLocaleDir, LOCALE_OPTIONS, type Locale } from "@/i18n/config";
import { ChevronDown } from "@/components/ui/Icons";
import { usePageTransition } from "@/components/motion/PageTransitionProvider";

/**
 * Crisp inline SVG country flags so flags render reliably on every OS & browser
 * (Windows Chrome/Edge does not render Unicode country flag emojis).
 */
function FlagIcon({ code }: { code: Locale }) {
  switch (code) {
    case "en":
      // United States flag
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          className="shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15"
          aria-hidden="true"
        >
          <rect width="20" height="14" fill="#ffffff" />
          <rect y="0" width="20" height="1.15" fill="#B22234" />
          <rect y="2.2" width="20" height="1.15" fill="#B22234" />
          <rect y="4.4" width="20" height="1.15" fill="#B22234" />
          <rect y="6.6" width="20" height="1.15" fill="#B22234" />
          <rect y="8.8" width="20" height="1.15" fill="#B22234" />
          <rect y="11.0" width="20" height="1.15" fill="#B22234" />
          <rect y="13.0" width="20" height="1.0" fill="#B22234" />
          <rect width="8.5" height="7.7" fill="#3C3B6E" />
          <g fill="#ffffff">
            <circle cx="1.8" cy="1.6" r="0.45" />
            <circle cx="3.6" cy="1.6" r="0.45" />
            <circle cx="5.4" cy="1.6" r="0.45" />
            <circle cx="7.1" cy="1.6" r="0.45" />
            <circle cx="2.7" cy="3.1" r="0.45" />
            <circle cx="4.5" cy="3.1" r="0.45" />
            <circle cx="6.3" cy="3.1" r="0.45" />
            <circle cx="1.8" cy="4.6" r="0.45" />
            <circle cx="3.6" cy="4.6" r="0.45" />
            <circle cx="5.4" cy="4.6" r="0.45" />
            <circle cx="7.1" cy="4.6" r="0.45" />
            <circle cx="2.7" cy="6.1" r="0.45" />
            <circle cx="4.5" cy="6.1" r="0.45" />
            <circle cx="6.3" cy="6.1" r="0.45" />
          </g>
        </svg>
      );
    case "ar":
      // Egypt flag
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          className="shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15"
          aria-hidden="true"
        >
          <rect width="20" height="4.67" y="0" fill="#CE1126" />
          <rect width="20" height="4.67" y="4.67" fill="#FFFFFF" />
          <rect width="20" height="4.67" y="9.33" fill="#000000" />
          {/* Golden Eagle of Saladin emblem */}
          <path
            d="M10 5.3 L11.1 6.2 L10.8 8.3 L10 8.8 L9.2 8.3 L8.9 6.2 Z"
            fill="#C09300"
          />
        </svg>
      );
    case "fr":
      // France flag
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          className="shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15"
          aria-hidden="true"
        >
          <rect width="6.67" height="14" x="0" fill="#002395" />
          <rect width="6.67" height="14" x="6.67" fill="#FFFFFF" />
          <rect width="6.67" height="14" x="13.33" fill="#ED2939" />
        </svg>
      );
    case "de":
      // Germany flag
      return (
        <svg
          width="20"
          height="14"
          viewBox="0 0 20 14"
          className="shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15"
          aria-hidden="true"
        >
          <rect width="20" height="4.67" y="0" fill="#000000" />
          <rect width="20" height="4.67" y="4.67" fill="#DD0000" />
          <rect width="20" height="4.67" y="9.33" fill="#FFCE00" />
        </svg>
      );
  }
}

export function LanguageSelect() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Footer");
  const router = useRouter();
  const { switchLocaleWithTransition } = usePageTransition();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const rootRef = useRef<HTMLDivElement | null>(null);

  const activeOption =
    LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (nextLocale: Locale) => {
    setOpen(false);
    if (nextLocale === locale) return;
    switchLocaleWithTransition(nextLocale, async () => {
      const res = await setLocale(nextLocale);
      if (res.ok && res.locale) {
        document.documentElement.lang = res.locale;
        document.documentElement.dir = getLocaleDir(res.locale);
        startTransition(() => {
          router.refresh();
        });
      }
    });
  };

  return (
    <div ref={rootRef} className="relative inline-flex items-center">
      <button
        id="footer-language-select"
        type="button"
        disabled={isPending}
        aria-label={`${t("languageLabel")}: ${activeOption.nativeLabel}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center justify-between gap-2.5 min-w-[144px] h-[38px] px-3 rounded-[9px] border border-line-strong bg-panel text-fg text-[13px] font-medium transition-[border-color,background-color] duration-200 hover:border-fg hover:bg-panel-elevated disabled:opacity-65 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <FlagIcon code={activeOption.code} />
          <span>{activeOption.nativeLabel}</span>
        </span>
        <span
          className={`inline-flex items-center justify-center text-fg-secondary transition-transform duration-200 ease-[var(--ease-expo)] ${
            open ? "rotate-180 text-fg" : ""
          }`}
          aria-hidden="true"
        >
          <ChevronDown size={13} />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t("languageLabel")}
          className="absolute bottom-full end-0 max-[809px]:end-auto max-[809px]:start-0 mb-2 z-[70] min-w-[168px] p-1.5 rounded-[12px] border border-line bg-panel-elevated shadow-[0_14px_36px_var(--color-shadow-md)] flex flex-col gap-0.5 list-none"
        >
          {LOCALE_OPTIONS.map((opt) => {
            const isSelected = opt.code === locale;
            return (
              <li key={opt.code} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(opt.code)}
                  className={`w-full flex items-center justify-between gap-2.5 py-2 px-2.5 rounded-[8px] text-[13px] text-start transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-panel-pill text-fg font-semibold"
                      : "text-fg font-medium hover:bg-panel-subtle-hover"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FlagIcon code={opt.code} />
                    <span>{opt.nativeLabel}</span>
                  </span>
                  {isSelected && (
                    <span
                      className="text-[12px] font-bold text-fg"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
