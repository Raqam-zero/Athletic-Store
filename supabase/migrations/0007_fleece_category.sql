-- ==========================================================================
-- Athletic Store — Add 'fleece' category to products & home_category_cards
-- Migration: 0007_fleece_category
-- ==========================================================================

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category in ('fuel', 'train', 'lift', 'tracksuits', 'jackets', 'jerseys', 'bags', 'fleece'));

alter table public.home_category_cards
  drop constraint if exists home_category_cards_slug_check;

alter table public.home_category_cards
  add constraint home_category_cards_slug_check
  check (slug in ('fuel', 'train', 'lift', 'tracksuits', 'jackets', 'jerseys', 'bags', 'fleece'));
