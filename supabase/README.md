# Supabase Setup — CHALK Athletic Store

## Folder Structure

```text
supabase/
├── migrations/
│   ├── 0001_initial_schema.sql      # Tables, constraints, triggers, indexes, and RLS policies
│   └── 0002_multilingual_jsonb.sql  # Multilingual `translations` JSONB columns, GIN indexes, get_localized_text(), and `site_translations`
├── seed.sql                         # Idempotent base seed data (products, reviews, journal, FAQs, home content)
├── seed_translations.sql            # Idempotent JSONB translations ({en, ar, fr, de}) for all content tables + `site_translations`
└── README.md

src/
├── i18n/
│   ├── config.ts                    # Supported locales (en, ar, fr, de), flags, and LTR/RTL metadata
│   ├── localized.ts                 # Typed JSONB resolvers (`LocalizedMap<T>`, `pickLocalized`, `applyLocalized`)
│   ├── server.ts                    # `getServerLocale()` reading the `NEXT_LOCALE` cookie
│   └── request.ts                   # `next-intl` request config merging Supabase `site_translations` JSONB
├── lib/supabase/
│   ├── env.ts                       # Typed environment guards & isSupabaseConfigured()
│   ├── database.types.ts            # TypeScript Database schema definitions (including JSONB `translations`)
│   ├── server.ts                    # Server-side clients (@supabase/ssr + stateless client)
│   ├── client.ts                    # Browser client (@supabase/ssr)
│   ├── admin.ts                     # Server-only service_role client
│   └── queries/                     # Locale-aware server queries (products, home, reviews, journal, faq, translations)
└── actions/
    ├── auth.ts                      # Server Actions -> Supabase Auth (signIn, signUp, magicLink, resetPassword)
    ├── contact.ts                   # Server Action -> public.contact_messages
    ├── locale.ts                    # Server Action -> persists `NEXT_LOCALE` cookie
    ├── newsletter.ts                # Server Action -> public.newsletter_subscribers
    └── orders.ts                    # Server Action -> public.orders + public.order_items
```

## Multilingual JSONB Structure

Every dynamic content table (`products`, `reviews`, `journal_articles`, `faqs`, `home_hero_slides`, `home_category_cards`, `home_standard_cards`, `home_photo_blocks`) plus `site_translations` stores all supported languages inside a `translations jsonb` column:

```json
{
  "en": { "name": "Whey Isolate", "subtitle": "25 g protein a scoop" },
  "ar": { "name": "واي أيزوليت", "subtitle": "25 جم بروتين لكل سكوب" },
  "fr": { "name": "Isolat de Whey", "subtitle": "25 g de protéines par dose" },
  "de": { "name": "Whey Isolat", "subtitle": "25 g Protein pro Portion" }
}
```

At runtime, server queries automatically resolve the active `NEXT_LOCALE` (`locale` → `en` → base column fallback), and PostgreSQL exposes `public.get_localized_text(translations, locale, field, fallback)` for direct SQL queries.

## Applying Schema & Seed via Supabase MCP / SQL Editor

1. Run migration `supabase/migrations/0001_initial_schema.sql`.
2. Run migration `supabase/migrations/0002_multilingual_jsonb.sql`.
3. Run `supabase/seed.sql`.
4. Run `supabase/seed_translations.sql`.
5. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)

> When Supabase env vars are not set locally, server queries automatically fall back to `src/data/*` + `src/data/translations.ts` using the exact same JSONB resolver so local builds and previews render all 4 languages cleanly.
