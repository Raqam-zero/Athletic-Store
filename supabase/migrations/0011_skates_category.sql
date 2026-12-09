-- ==========================================================================
-- Athletic Store — Add 'skates' category to products & home_category_cards
-- Migration: 0011_skates_category
-- ==========================================================================

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category in ('tracksuits', 'jackets', 'jerseys', 'bags', 'fleece', 'pants', 'sneakers', 'skates'));

alter table public.home_category_cards
  drop constraint if exists home_category_cards_slug_check;

alter table public.home_category_cards
  add constraint home_category_cards_slug_check
  check (slug in ('tracksuits', 'jackets', 'jerseys', 'bags', 'fleece', 'pants', 'sneakers', 'skates'));
