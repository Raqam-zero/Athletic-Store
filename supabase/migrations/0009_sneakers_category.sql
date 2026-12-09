-- ==========================================================================
-- Athletic Store — Add 'sneakers' category to products & home_category_cards
-- Migration: 0009_sneakers_category
-- ==========================================================================

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category in ('fuel', 'train', 'lift', 'tracksuits', 'jackets', 'jerseys', 'bags', 'fleece', 'pants', 'sneakers'));

alter table public.home_category_cards
  drop constraint if exists home_category_cards_slug_check;

alter table public.home_category_cards
  add constraint home_category_cards_slug_check
  check (slug in ('fuel', 'train', 'lift', 'tracksuits', 'jackets', 'jerseys', 'bags', 'fleece', 'pants', 'sneakers'));
