-- ==========================================================================
-- CHALK Athletic Store — Initial Supabase PostgreSQL Schema
-- Migration: 0001_initial_schema
-- ==========================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- Shared updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ==========================================================================
-- 1. CATALOG: PRODUCTS
-- ==========================================================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  subtitle text not null,
  category text not null check (category in ('fuel', 'train', 'lift')),
  category_label text not null,
  subcategory text not null,
  price integer not null check (price >= 0),
  badge text check (badge in ('BEST SELLER', 'NEW')),
  is_best_seller boolean not null default false,
  is_new_arrival boolean not null default false,
  rating numeric(2, 1) not null default 5.0 check (rating >= 0 and rating <= 5),
  review_count integer not null default 0 check (review_count >= 0),
  description text not null,
  highlights text[] not null default '{}',
  images jsonb not null default '[]'::jsonb,
  options jsonb not null default '[]'::jsonb,
  accordions jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_best_seller on public.products (is_best_seller) where is_best_seller = true;
create index if not exists idx_products_new_arrival on public.products (is_new_arrival) where is_new_arrival = true;
create index if not exists idx_products_sort_order on public.products (sort_order);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ==========================================================================
-- 2. SOCIAL PROOF: REVIEWS
-- ==========================================================================
create table if not exists public.reviews (
  id text primary key,
  handle text not null,
  role text not null,
  quote text not null,
  portrait_image text not null,
  portrait_alt text not null,
  portrait_width integer not null,
  portrait_height integer not null,
  product_slug text not null references public.products (slug) on delete cascade,
  product_name text not null,
  product_price text not null,
  product_image text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_reviews_product_slug on public.reviews (product_slug);
create index if not exists idx_reviews_sort_order on public.reviews (sort_order);

-- ==========================================================================
-- 3. EDITORIAL: JOURNAL ARTICLES
-- ==========================================================================
create table if not exists public.journal_articles (
  slug text primary key,
  title text not null,
  category text not null,
  read_time text not null,
  published_date text not null,
  author text not null,
  cover_image text not null,
  cover_width integer not null,
  cover_height integer not null,
  hero_image text not null,
  hero_width integer not null,
  hero_height integer not null,
  inline_image text not null,
  inline_width integer not null,
  inline_height integer not null,
  inline_caption text not null,
  excerpt text not null,
  in_short text[] not null default '{}',
  intro text not null,
  sections jsonb not null default '[]'::jsonb,
  pull_quote text not null,
  short_version text not null,
  sources text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_journal_articles_sort_order on public.journal_articles (sort_order);

drop trigger if exists trg_journal_articles_updated_at on public.journal_articles;
create trigger trg_journal_articles_updated_at
  before update on public.journal_articles
  for each row execute function public.set_updated_at();

-- ==========================================================================
-- 4. SUPPORT: FAQS
-- ==========================================================================
create table if not exists public.faqs (
  id serial primary key,
  category text not null check (category in ('fuel', 'train', 'lift', 'orders')),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (category, question)
);

create index if not exists idx_faqs_category on public.faqs (category, sort_order);

-- ==========================================================================
-- 5. HOMEPAGE EDITORIAL CONTENT
-- ==========================================================================
create table if not exists public.home_hero_slides (
  id text primary key,
  eyebrow text not null,
  headline text not null,
  subtitle text not null,
  cta_label text not null,
  cta_href text not null,
  secondary_cta_label text not null,
  secondary_cta_href text not null,
  image text not null,
  alt text not null,
  width integer not null,
  height integer not null,
  sort_order integer not null default 0
);

create table if not exists public.home_category_cards (
  slug text primary key check (slug in ('fuel', 'train', 'lift')),
  title text not null,
  count integer not null default 0,
  description text not null,
  primary_image text not null,
  hover_image text not null,
  alt text not null,
  width integer not null,
  height integer not null,
  sort_order integer not null default 0
);

create table if not exists public.home_standard_cards (
  card_index text primary key,
  metric text not null,
  caption text not null,
  image text not null,
  alt text not null,
  width integer not null,
  height integer not null,
  open_title text not null,
  open_description text not null,
  open_tag text not null,
  sort_order integer not null default 0
);

create table if not exists public.home_photo_blocks (
  id text primary key,
  headline text not null,
  cta_label text not null,
  cta_href text not null,
  image text not null,
  alt text not null,
  width integer not null,
  height integer not null,
  counter text not null,
  sort_order integer not null default 0
);

-- ==========================================================================
-- 6. TRANSACTIONAL TABLES (SERVER ACTIONS)
-- ==========================================================================
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  promo_code text not null default 'CHALK15',
  subscribed_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  subtotal integer not null check (subtotal >= 0),
  discount integer not null default 0 check (discount >= 0),
  total integer not null check (total >= 0),
  promo_code text,
  order_note text,
  payment_method text not null default 'standard',
  status text not null default 'confirmed' check (status in ('pending', 'confirmed', 'shipped', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_slug text not null references public.products (slug) on delete restrict,
  product_name text not null,
  variant_label text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0)
);

create index if not exists idx_order_items_order_id on public.order_items (order_id);

-- ==========================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================================================
alter table public.products enable row level security;
alter table public.reviews enable row level security;
alter table public.journal_articles enable row level security;
alter table public.faqs enable row level security;
alter table public.home_hero_slides enable row level security;
alter table public.home_category_cards enable row level security;
alter table public.home_standard_cards enable row level security;
alter table public.home_photo_blocks enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public read-only access for storefront catalog & editorial tables
drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products
  for select using (true);

drop policy if exists "Public read reviews" on public.reviews;
create policy "Public read reviews" on public.reviews
  for select using (true);

drop policy if exists "Public read journal_articles" on public.journal_articles;
create policy "Public read journal_articles" on public.journal_articles
  for select using (true);

drop policy if exists "Public read faqs" on public.faqs;
create policy "Public read faqs" on public.faqs
  for select using (true);

drop policy if exists "Public read home_hero_slides" on public.home_hero_slides;
create policy "Public read home_hero_slides" on public.home_hero_slides
  for select using (true);

drop policy if exists "Public read home_category_cards" on public.home_category_cards;
create policy "Public read home_category_cards" on public.home_category_cards
  for select using (true);

drop policy if exists "Public read home_standard_cards" on public.home_standard_cards;
create policy "Public read home_standard_cards" on public.home_standard_cards
  for select using (true);

drop policy if exists "Public read home_photo_blocks" on public.home_photo_blocks;
create policy "Public read home_photo_blocks" on public.home_photo_blocks
  for select using (true);

-- Write-only public policies for transactional storefront submissions (PII protected; read requires service_role)
drop policy if exists "Public insert newsletter_subscribers" on public.newsletter_subscribers;
create policy "Public insert newsletter_subscribers" on public.newsletter_subscribers
  for insert with check (true);

drop policy if exists "Public insert contact_messages" on public.contact_messages;
create policy "Public insert contact_messages" on public.contact_messages
  for insert with check (true);

drop policy if exists "Public insert orders" on public.orders;
create policy "Public insert orders" on public.orders
  for insert with check (true);

drop policy if exists "Public insert order_items" on public.order_items;
create policy "Public insert order_items" on public.order_items
  for insert with check (true);
