-- ==========================================================================
-- Athletic Store — Remove 'fuel', 'train', 'lift' categories & their products
-- Migration: 0010_remove_fuel_train_lift
-- ==========================================================================

delete from public.products
where category in ('fuel', 'train', 'lift');

delete from public.home_category_cards
where slug in ('fuel', 'train', 'lift');

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category in ('tracksuits', 'jackets', 'jerseys', 'bags', 'fleece', 'pants', 'sneakers'));

alter table public.home_category_cards
  drop constraint if exists home_category_cards_slug_check;

alter table public.home_category_cards
  add constraint home_category_cards_slug_check
  check (slug in ('tracksuits', 'jackets', 'jerseys', 'bags', 'fleece', 'pants', 'sneakers'));
