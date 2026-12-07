-- ==========================================================================
-- CHALK Athletic Store — Multilingual JSONB Support
-- Migration: 0002_multilingual_jsonb
-- Stores all dynamic storefront & UI text in all locales ('en', 'ar', 'fr', 'de')
-- inside PostgreSQL JSONB columns:
--   {
--     "en": { "field": "..." },
--     "ar": { "field": "..." },
--     "fr": { "field": "..." },
--     "de": { "field": "..." }
--   }
-- ==========================================================================

-- 1. Helper function to extract localized text from a JSONB translations column
create or replace function public.get_localized_text(
  p_translations jsonb,
  p_locale text,
  p_field text,
  p_fallback text default ''
)
returns text
language sql
immutable
as $$
  select coalesce(
    nullif(p_translations -> p_locale ->> p_field, ''),
    nullif(p_translations -> 'en' ->> p_field, ''),
    p_fallback
  );
$$;

-- 2. Add `translations jsonb` column + GIN index to every dynamic content table
alter table public.products
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_products_translations_gin
  on public.products using gin (translations);

alter table public.reviews
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_reviews_translations_gin
  on public.reviews using gin (translations);

alter table public.journal_articles
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_journal_articles_translations_gin
  on public.journal_articles using gin (translations);

alter table public.faqs
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_faqs_translations_gin
  on public.faqs using gin (translations);

alter table public.home_hero_slides
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_home_hero_slides_translations_gin
  on public.home_hero_slides using gin (translations);

alter table public.home_category_cards
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_home_category_cards_translations_gin
  on public.home_category_cards using gin (translations);

alter table public.home_standard_cards
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_home_standard_cards_translations_gin
  on public.home_standard_cards using gin (translations);

alter table public.home_photo_blocks
  add column if not exists translations jsonb not null default '{}'::jsonb;

create index if not exists idx_home_photo_blocks_translations_gin
  on public.home_photo_blocks using gin (translations);

-- 3. Dedicated DB-backed UI translations table for next-intl namespaces
--    Each row represents a namespace ('Announcement', 'Nav', 'Home', 'Shop',
--    'Search', 'Cart', 'Login', 'Footer') with all locales stored as JSONB:
--    { "en": { ... }, "ar": { ... }, "fr": { ... }, "de": { ... } }
create table if not exists public.site_translations (
  namespace text primary key,
  translations jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_translations_gin
  on public.site_translations using gin (translations);

drop trigger if exists trg_site_translations_updated_at on public.site_translations;
create trigger trg_site_translations_updated_at
  before update on public.site_translations
  for each row execute function public.set_updated_at();

alter table public.site_translations enable row level security;

drop policy if exists "Public read site_translations" on public.site_translations;
create policy "Public read site_translations" on public.site_translations
  for select using (true);
