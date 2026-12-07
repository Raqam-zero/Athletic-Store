import { DEFAULT_LOCALE, type Locale } from "./config";

/**
 * Standard JSONB multilingual shape stored in PostgreSQL `translations` columns:
 * {
 *   "en": { "name": "...", "description": "..." },
 *   "ar": { "name": "...", "description": "..." },
 *   "fr": { "name": "...", "description": "..." },
 *   "de": { "name": "...", "description": "..." }
 * }
 */
export type LocalizedMap<T> = Partial<Record<Locale, Partial<T>>>;

/**
 * Resolves a single translated field from a JSONB `translations` dictionary,
 * falling back to English (`en`) and finally to the base column value.
 */
export function pickLocalized<T, K extends keyof T>(
  translations: LocalizedMap<T> | null | undefined,
  locale: Locale,
  field: K,
  fallback: NonNullable<T[K]>
): NonNullable<T[K]> {
  const fromLocale = translations?.[locale]?.[field];
  if (fromLocale !== undefined && fromLocale !== null && fromLocale !== "") {
    return fromLocale as NonNullable<T[K]>;
  }

  const fromDefault = translations?.[DEFAULT_LOCALE]?.[field];
  if (
    fromDefault !== undefined &&
    fromDefault !== null &&
    fromDefault !== ""
  ) {
    return fromDefault as NonNullable<T[K]>;
  }

  return fallback;
}

/**
 * Merges localized JSONB overrides on top of a base row object for the requested locale.
 */
export function applyLocalized<T extends object>(
  base: T,
  translations: LocalizedMap<T> | null | undefined,
  locale: Locale
): T {
  if (!translations) return base;
  const defaultPatch = translations[DEFAULT_LOCALE];
  const localePatch = translations[locale];
  if (!defaultPatch && !localePatch) return base;

  const result: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };

  const applyPatch = (patch?: Partial<T>) => {
    if (!patch) return;
    for (const [key, value] of Object.entries(patch)) {
      if (value !== undefined && value !== null && value !== "") {
        result[key] = value;
      }
    }
  };

  if (locale !== DEFAULT_LOCALE) {
    applyPatch(defaultPatch);
  }
  applyPatch(localePatch);

  return result as T;
}
