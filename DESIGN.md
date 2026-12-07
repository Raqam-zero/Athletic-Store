# CHALK Athletic Store — Design System, Motion Inventory & Architecture

Reference URL: `https://thoughtful-attributes-879152.framer.app/`  
Brand: **CHALK** — *Fuel, train and lift gear. One store for the whole session: protein and hydration, training apparel and home-gym iron. Plain labels, tested batches.*

---

## 1. Design Tokens

### Color System (`:root`)
| Token | Reference Value | Role |
|---|---|---|
| `--color-ink` | `#0e0e0e` | Primary text, primary dark buttons, active nav pill, top sale bar |
| `--color-ink-secondary` | `#0e0e0ea8` (`rgba(14,14,14,0.66)`) | Body paragraphs, descriptions, sub-labels |
| `--color-ink-muted` | `#0e0e0e80` (`rgba(14,14,14,0.50)`) | Captions, metadata, breadcrumbs, placeholders |
| `--color-ink-subtle` | `#0e0e0e59` (`rgba(14,14,14,0.35)`) | Secondary muted hints, disabled controls |
| `--color-border` | `#0e0e0e1f` (`rgba(14,14,14,0.12)`) | Hairline dividers, outlined buttons, inputs |
| `--color-white` | `#ffffff` | Page canvas, light buttons on dark photos, counter pills |
| `--color-white-80` | `#ffffffcc` (`rgba(255,255,255,0.80)`) | Secondary captions over photography |
| `--color-surface-card` | `#f8f8f8` | Studio product card backdrop |
| `--color-surface-pill` | `#f2f2f0` | Header nav pill track, footer container, tab tracks, subtle badges |
| `--color-surface-hover` | `#ededed` | Hover fill for light surfaces |
| `--color-surface-warm` | `#eae8e3` | Warm newsletter banner canvas (`#e6ded7` photo match) |
| `--color-accent` | `#050fff` | Electric cobalt blue: `NEW` / `BEST SELLER` product badges, Buy It Now CTA, brand wordmark period |

### Typography (`Geist` via `next/font/google`)
All typography uses **Geist** (`weights: 400, 500, 600, 700`) with crisp tight tracking on display headlines and uppercase geometric hierarchy.

| Role | Desktop (`>=1280px`) | Laptop (`1024–1279px`) | Tablet (`810–1023px`) | Mobile (`<=809px`) | Weight | Line Height | Tracking | Transform |
|---|---|---|---|---|---|---|---|---|
| **Display XL** (`JUST LANDED.`, `SHOP ALL`, `YOUR CART`) | `130px` | `92px` | `80px` | `56px–66px` | `600` | `0.92` | `-0.045em` | `uppercase` |
| **Metric Numeral** (`90`, `3`, `280`, `10`) | `110px` | `92px` | `92px` | `64px` | `600` | `0.80` | `-0.065em` | `none` |
| **Hero H1** (`EVERYDAY ESSENTIALS...`, `MADE FOR THE WORK`) | `64px` | `56px` | `48px` | `38px` | `600` | `0.92` | `-0.045em` | `uppercase` |
| **Section H2** (`SHOP BY CATEGORY`, `BEST SELLERS`, `ONE STANDARD`) | `52px` | `44px` | `38px` | `32px` | `600` | `0.95` | `-0.04em` | `uppercase` |
| **Editorial Statement / Review Quote** | `34px` | `30px` | `26px` | `22px` | `500` | `1.14` | `-0.035em` | `none` |
| **Card H3** (Journal title, Footer headline) | `26px` | `24px` | `22px` | `20px` | `600` | `1.05` | `-0.045em` | `uppercase` |
| **Subheading H4** (Category title) | `22px` | `20px` | `19px` | `18px` | `600` | `1.0` | `-0.02em` | `uppercase` |
| **Nav / UI Medium** | `16px` / `15px` | `15px` | `15px` | `15px` | `500` | `1.3` | `-0.01em` | `none` |
| **Body** | `15px` | `15px` | `14px` | `14px` | `400` | `1.45` | `0` | `none` |
| **Product Title / CTA Label** | `14px` | `14px` | `13px` | `13px` | `600` | `1.3` | `0.01em` | `uppercase` |
| **Micro / Badge / Caption** | `12px–13px` | `12px–13px` | `12px` | `12px` | `400–600` | `1.4` | `0–0.03em` | mixed |

### Breakpoints, Layout Grid & Spacing
- **Desktop**: `>= 1280px` (outer page margin `24px`, max-width `1440px` centered; inner `1392px` content track)
- **Laptop**: `1024px – 1279px` (outer margin `24px`)
- **Tablet**: `810px – 1023px` (outer margin `20px`, mobile hamburger toggle activates)
- **Mobile**: `<= 809px` (outer margin `16px`, single/two-column stacks)
- **Radii**:
  - Hero / Editorial Banners / Footer container: `16px`
  - Product / Category / Journal / Standard Cards: `12px`
  - Buttons / Pills / Nav track: `10px–12px` (pill badges `6px–8px`, count tiles `4px–6px`)
  - Small icon squares (`+`, `←`, `→`): `6px–8px`
- **Grid Gaps**: `16px` standard card gap (`12px` on mobile), section vertical rhythm `96px–120px` desktop (`64px–80px` mobile).

---

## 2. Section-by-Section Home Structure (Top to Bottom)

1. **Top Sale Announcement Bar** (`height: 36px`, `#0e0e0e`):
   - Centered uppercase `SALE STARTS IN` + 4 live ticking white rounded-square countdown tiles (`DD`, `HH`, `MM`, `SS`).
2. **Sticky Navigation Header** (`height: 68px`, sticky `top: 0`, white backdrop with subtle blur):
   - Left: `chalk.` bold geometric wordmark with `#050fff` dot accent on hover/brand mark.
   - Left-center (Desktop `>=1024px`): `#f2f2f0` rounded pill containing `Home`, `Shop` (opens interactive Mega Menu with 3 category columns + 3 featured dual-image product cards), `About`, `Contact`. Active route has `#0e0e0e` pill fill and white text.
   - Right: `#0e0e0e` `Cart` pill button with white rounded count badge (`0`, updates live) + opens slide-over Cart Drawer (and links to `/cart`). On `<=1023px`, shows `#f2f2f0` square hamburger button toggling full mobile drawer.
3. **Hero Slides** (`height: 760px` desktop, `border-radius: 16px`, 4 slides):
   - Auto-advances every `5.5s` (clickable bottom-right 4-segment progress track).
   - Slide images crossfade with subtle `scale: 1.04 -> 1` ease-out.
   - Left-aligned overlay copy (`EVERYDAY ESSENTIALS FOR PEOPLE WHO TRAIN`) + white pill CTA (`SHOP ALL ↳`).
4. **Brand Manifesto Statement**:
   - Generous vertical breathing room (`104px` top/bottom). Centered `max-width: 920px`, `34px` Geist Medium statement: *"Fitness turned into a shelf of neon tubs and gear built for one season. CHALK is the plain alternative. One store for the whole session: what you drink, what you wear and what you lift."*
5. **Shop By Category (3 Columns)**:
   - Header: `SHOP BY CATEGORY` left; underlined `16 PRODUCTS, 3 RANGES` + `+` link to `/shop` right.
   - 3 tall portrait cards (`FUEL` — 5 products, `TRAIN` — 6 products, `LIFT` — 5 products). Each has top-left white pill count, top-right white square `+`, dual-image hover swap + `scale: 1.04`, and category title + 1-line subtitle below.
6. **Best Sellers Carousel**:
   - Header: `BEST SELLERS` left; underlined `UPDATED EVERY MONDAY` + circular/square `←` `→` carousel buttons right.
   - Horizontal scrollable track of 8 Best Seller cards (`#f8f8f8` backdrop, dual-image hover crossfade, uppercase title + subcategory & price left, `[ VIEW ]` action right).
7. **The Training Drop (50/50 Split)**:
   - Left: Tall lifestyle card (`DROP 01` pill top-left, `TRAIN` eyebrow, `THE TRAINING DROP.` headline, white `SHOP APPAREL ↳` button).
   - Right: 2×2 product grid (`Training Shorts`, `Training Cap`, `Heavyweight Hoodie` with blue `NEW` badge, `Sleeveless Tee`).
8. **One Standard For All Of It (4 Interactive Metric Cards)**:
   - Header: `ONE STANDARD / FOR ALL OF IT.`
   - 4 portrait photo cards (`01 / 90`, `02 / 3`, `03 / 280`, `04 / 10`). Clicking any card or its top-right `+` square toggles the **Open** state (`+` rotates `45°` into `×`, smooth dark detail panel reveals the standard title, paragraph explanation, and proof tag).
9. **Just Landed (Scroll-Driven Full -> Split Layout)**:
   - Starts with full-width (`100%`) dark editorial banner (`WEEK 46, 6 NEW` top-right, `NEW ARRIVALS` + giant `JUST LANDED.` bottom-left).
   - As the user scrolls through the section (`useScroll` + `useTransform` on desktop), the banner smoothly contracts from `100%` to `44%` width on the left while a 3×2 grid of 6 New Arrivals (each badged `#050fff` `NEW`) staggers into view on the right! Centered black `SHOP NEW ARRIVALS ↳` pill CTA below.
10. **Made For The Work (3-Frame Photo Block)**:
    - Full-width rounded editorial showcase (`height: 760px` desktop) cycling cleanly between 3 frames (`01 / 03`, `02 / 03`, `03 / 03`) with bottom-left `MADE FOR THE WORK` + `SHOP ALL ↳` and clickable bottom-right `01 / 03` pill counter.
11. **Verified Reviews Carousel (`01 / 05`)**:
    - 2-column editorial layout (`max-width: 1180px` centered): Left portrait athlete photo with `@handle` overlay; Right `34px` quote, hairline divider, author handle + `Verified buyer`, clickable linked product mini-card (thumbnail + title + price), and bottom `01 / 05` counter + bordered `←` `→` controls.
12. **From The Journal (3 Columns)**:
    - Header: `FROM THE JOURNAL` left; underlined `3 NEW THIS MONTH` + `+` link to `/journal` right.
    - 3 portrait dark-gradient editorial cards (`NUTRITION, 5 MIN`, `TRAINING, 4 MIN`, `HOME GYM, 6 MIN`) with top-right white `+`, hover scale `1.04`, linking to full `/journal/[slug]` articles.
13. **Newsletter Signup Banner**:
    - Rounded `#eae8e3` / `#e6ded7` banner with `15% OFF / YOUR FIRST ORDER`, email input + black `SUBSCRIBE ↳` button (interactive validation & confirmation state), privacy microcopy, and full-width 6-athlete group photo seamlessly integrated below.
14. **Footer**:
    - Rounded `#f2f2f0` container with top grid (`FUEL. TRAIN. LIFT.` + tagline left; `SHOP`, `HELP`, `FOLLOW` link columns right), hairline divider, copyright + payment method pills (`VISA`, `MC`, `AMEX`, `PayPal`, `Shop Pay`, `Apple Pay`) + legal links, and giant full-width `chalk.` wordmark (`2582×722`) anchored at the bottom.

---

## 3. Secondary Pages Architecture
- **`/shop` & `/shop/[category]`** (`fuel`, `train`, `lift`, `best-sellers`, `new-arrivals`): Breadcrumb, `SHOP ALL` display heading, category pill filter bar with live counts (`ALL 16`, `FUEL 5`, `TRAIN 6`, `LIFT 5`), subcategory filter drawer/chips, sort dropdown (`Best selling`, `Price: Low to High`, `Price: High to Low`, `Newest`), and 4-column responsive product grid.
- **`/products/[slug]`** (all 16 products): 2×2 studio + lifestyle gallery on left, sticky buy box on right (`Category / Subcategory`, title, rating & review count, `$price`, description, 3 highlight chips, interactive Flavor/Color/Size/Weight/Resistance pill selectors, quantity stepper `− 1 +`, black `Add to cart` button, `#050fff` `Buy it now` button, shipping/guarantee trust rows, expandable `Details`, `How to use / Fit and care / How to train`, `Shipping and returns` accordions), plus `YOU MAY ALSO LIKE` 4-card strip.
- **`/about`**: 4 numbered editorial chapters (`01 / Why`, `02 / Who`, `03 / Numbers`, `04 / How`) with 1:1 editorial photography and metrics.
- **`/journal` & `/journal/[slug]`**: Journal index + full readable long-form articles with "In short" summary box, inline photography, pull quotes, sources, and prev/next navigation.
- **`/faq`**: Interactive category filter tabs (`Fuel`, `Train`, `Lift`, `Orders`), expandable `+ / ×` accordion items, `ASKED ABOUT` featured products sidebar, and `Still stuck?` contact CTA.
- **`/contact`**: Full-bleed dark editorial split with athlete photography on right and minimal underline-input contact form on left (`Name`, `Email`, `Topic`, `Message`, `SEND MESSAGE ↳`, `SUPPORT@CHALK.CO`).
- **`/cart`**: Full cart page with free shipping progress bar (`$60` threshold), line-item variant & quantity controls, order note textarea, live subtotal, express checkout buttons (`Shop Pay`, `Apple Pay`, `G Pay`), and `PAIRS WELL WITH` 4-product recommendations.
- **`/legal`**: Clean single-page `#privacy`, `#shipping`, `#terms` policy sections.

---

## 4. Motion Inventory (Extracted Directly From Framer Runtime Bundles)
| Motion / Interaction | Trigger | Easing / Physics | Duration / Delay | Visual Effect |
|---|---|---|---|---|
| **Scroll Reveal (Headings & Cards)** | `whileInView` (`once: true`, margin `-60px`) | `cubic-bezier(0.16, 1, 0.3, 1)` | `0.6s`, stagger `0.08s` (`0.08, 0.16, 0.24, 0.32, 0.40`) | `opacity: 0 -> 1`, `y: 28px -> 0` |
| **Hero Headline & CTA Entrance** | On mount / slide load | `cubic-bezier(0.16, 1, 0.3, 1)` | `0.9s`, delays `0.15s` (headline), `0.35s` (CTA) | `opacity: 0 -> 1`, `y: 24px -> 0` |
| **Hero 4-Slide Crossfade** | Auto `5.5s` timer or indicator click | `cubic-bezier(0.16, 1, 0.3, 1)` | `0.85s` crossfade + `5.5s` linear bar fill | `opacity: 0 -> 1`, `scale: 1.04 -> 1` |
| **Image Hover Zoom + Dual Swap** | Hover on Product / Category / Journal cards | `cubic-bezier(0.16, 1, 0.3, 1)` | `0.8s` scale, `0.45s` opacity crossfade | Secondary lifestyle image fades in, `scale: 1 -> 1.04` |
| **Standard Card `+` Expand** | Click card or `+` button | `spring (stiffness: 200, damping: 40, mass: 1)` | `0.4s` | `+` rotates `45°`, dark frosted overlay reveals description & badge |
| **Just Landed Full -> Split** | Scroll progress through section (`useScroll` / `useTransform`) | Smooth spring-damped progress (`stiffness: 180, damping: 32`) | Continuous scroll-linked (`0..1`) | Left banner contracts `100% -> 44%`, 6 New Arrival cards reveal & slide in on right |
| **Photo Block 3-Frame Switcher** | Auto `5s` timer or click counter | `cubic-bezier(0.16, 1, 0.3, 1)` | `0.7s` | Smooth crossfade with subtle `scale: 1.03 -> 1` |
| **Reviews 5-Slide Carousel** | `←` / `→` buttons or keyboard arrows | `cubic-bezier(0.25, 0.1, 0.25, 1)` | `0.4s` | Directional fade + slight horizontal slide |
| **Cart Drawer & Mobile Menu** | Click `Cart` / `=` button | `spring (duration: 0.4, bounce: 0.2)` / `cubic-bezier(0.16, 1, 0.3, 1)` | `0.38s` | Drawer slides in `x: 100% -> 0` with backdrop fade |
| **Mega Menu & Accordions** | Hover/click `Shop` or FAQ/PDP accordion rows | `cubic-bezier(0.16, 1, 0.3, 1)` | `0.32s` | Smooth height/opacity reveal |

---

## 5. Curated 16-Product Catalog
Keeping 16 products (respecting the max ~15–16 product scope while maintaining 100% coverage of every homepage slot, Best Seller, New Arrival, Mega Menu, and Cart recommendation):

- **Fuel (5)**: `whey-isolate` ($48, Best Seller), `electrolyte-mix` ($32, Best Seller), `protein-bar-box` ($32, Best Seller), `energy-drink-12-pack` ($34, New), `protein-shake-12-pack` ($36, New)
- **Train (6)**: `training-tee` ($35, Best Seller), `heavyweight-hoodie` ($85, Best Seller + New), `training-shorts` ($45), `sleeveless-tee` ($30), `training-cap` ($28), `insulated-bottle` ($36, New)
- **Lift (5)**: `cast-kettlebell` ($54, Best Seller + New), `hex-dumbbell-pair` ($59, Best Seller), `foam-roller` ($45, Best Seller), `resistance-bands` ($29, New), `training-gloves` ($29, New)

---

## 6. Downloaded Local Assets & Intrinsic Dimensions (`public/images/`)
All **89** assets are stored locally in `public/images/` (zero external hotlinks at runtime):
- **Brand (1)**: `brand/chalk-wordmark.png` (`2582×722`)
- **Hero (4)**: `hero/slide-1.jpg` (`1816×866`), `hero/slide-2.jpg` (`1810×869`), `hero/slide-3.jpg` (`2880×1386`), `hero/slide-4.jpg` (`2880×1386`)
- **Categories (6)**: `categories/{fuel,train,lift}-{primary,hover}.jpg` (all `1161×1354`)
- **Editorial (6)**: `editorial/training-drop.jpg` (`1122×1402`), `editorial/just-landed.jpg` (`2000×1125`), `editorial/photo-block-1.jpg` (`1848×851`), `editorial/photo-block-2.jpg` (`1848×851`), `editorial/photo-block-3.jpg` (`1859×846`), `editorial/newsletter-group.jpg` (`2880×1620`)
- **Standard Cards (4)**: `standard/card-01-90.jpg`, `card-02-3.jpg`, `card-03-280.jpg`, `card-04-10.jpg` (all `1000×1250`)
- **Reviews (5)**: `reviews/review-1-chris.jpg` (`1000×1333`), `review-2-leo.jpg` (`1000×1333`), `review-3-ines.jpg` (`1000×1333`), `review-4-maya.jpg` (`1254×1254`), `review-5-sara.jpg` (`1254×1254`)
- **Journal (6)**: `journal/{protein,sessions,home-gym}-cover.jpg` (`1000×1250`), `journal/{protein,sessions,home-gym}-inline.jpg` (`1536×1024`)
- **Pages (5)**: `pages/about-01-track.jpg`..`about-04-runner.jpg` (`1254×1254`), `pages/contact-hero.jpg` (`1942×809`)
- **Products (52)**: 2 to 4 local high-res studio & lifestyle images per product (`1000×1000`, `1200×1200`, `1254×1254`, `foam-roller-2.jpg` `778×972`).
