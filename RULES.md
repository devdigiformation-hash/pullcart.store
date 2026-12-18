# PULLCART — Standing Rules & Owner Directives

This document preserves every standing rule, architectural invariant, and owner directive cloned from `PULLCART.html` so all future catalog updates, product additions, and layout changes strictly conform to PULLCART's standards.

---

## 1. Standing Product-Image Rule (Owner Directive — 14 Dec 2026)

> **Owner Directive (verbatim):**
> *Har product ki main picture ka background hamesha yahi ek PULLCART background hoga: hero banner jaisi bohat halki warm white, us mein sirf minor sa orange touch. Product ki asal tasveer source se original render ho sakti hai, lekin background hamara ek hi chalega — kahin black aur kahin white nahi, aur har jagah sequence same rahegi.*

### Mandatory Implementation Requirements
1. **Single Shared Background Token**:
   - All product media containers (`.product-media`, `.p-media`, `.f-media`, `.pd-media`, `.collection-media`, `.sugg-media`, `.vs-card img`) MUST use `--product-bg: #fff7f0` and `--product-background`:
     ```css
     --product-bg: #fff7f0;
     --product-background:
       radial-gradient(58% 18% at 50% 90%,rgba(255,106,0,.075),rgba(255,106,0,0) 74%),
       radial-gradient(115% 102% at 50% 34%,rgba(255,106,0,.075),rgba(255,106,0,.02) 48%,rgba(255,106,0,0) 78%),
       linear-gradient(180deg,#fffaf6 0%,var(--product-bg) 58%,#fff4ec 100%);
     ```
2. **Transparent Cutouts Only**:
   - Every current and future product asset (`p.visual` -> `assets/v2-<visual>.webp` or local asset) MUST be a transparent cutout of the original product.
   - **Cutout Quality Addendum (14 Dec 2026)**: *"har cutout A-to-Z saaf ho — koi white patch, halo, ghost piece ya adhoora kinara nahi, ek ek kona check kar ke."*
   - **Never** bake a shadow, white background, or black background into the image asset itself.
3. **Unified Ground Shadow**:
   - Every product image inherits `--product-shadow` (or `--product-shadow-sm` in compact search suggestions) through `.product-image` so it rests naturally on the warm-white background rather than floating.
4. **No Cropping or Zooming**:
   - Always display the full product inside its frame using `object-fit: contain; object-position: center;` (`img.product-image`).
   - Never crop from top, bottom, left, or right, and never add hover or hero zoom transforms on `.product-image`.
5. **Category Scenes & Hero Orbit Tiles Exception**:
   - Approved category scenes and the circling hero tiles (`HERO_TILES`) are separate artwork and keep their own studio scenes and original backgrounds (with per-category responsive framing rules in `styles/main.css`).

---

## 2. Standing Product-Page Completeness Rule (Owner Directive — 14 Dec 2026)

1. **Source Listing Fidelity (Amazon, eBay, Daraz)**:
   - When adding or completing a real product taken from Amazon, eBay, or Daraz, bring everything on the source listing as-it-is onto the PULLCART product page:
     - All 4–5 product pictures (transparent cutout rule applies to main display treatment).
     - All variants (color, size, storage, edition, pack count, etc.).
     - Specifications and full listing details so the visitor can explore everything on PULLCART first.
2. **Never Write Prices on PULLCART**:
   - Do **not** hardcode or display product prices, invented ratings, discount percentages, or stock claims on PULLCART pages.
   - The **"Check Price"** CTA redirects directly (`target="_blank" rel="noopener"`) to the exact source product URL (`p.url`), where the visitor checks live price, seller, delivery, and returns.
3. **Existing Catalogue**:
   - The initial cloned catalogue keeps its single product visuals until individual listings are enriched under this rule.

---

## 3. Region Visibility Rules

- `detectPakistan()` inspects browser timezone (`Asia/Karachi`) and locale (`*-PK`).
- **Global picks** (`merchant: "global"`): visible in both Pakistan and International views.
- **Pakistan-marketplace picks** (`merchant: "pk"`): visible in Pakistan view only, unless explicitly flagged `overseas: true`.
- Merchant codes (`"pk"`, `"global"`) are internal metadata.
- Region-excluded product links show a graceful `"Not shown in this view"` state rather than broken pages.

---

## 4. Category Menu Bar & Navigation Rules

- **12 Core Worlds**: `electronics`, `women`, `beauty`, `home`, `toys`, `gaming`, `kitchen`, `men`, `fitness`, `auto`, `sports`, `groceries`.
- **Menu Ordering (`MENU_ITEMS`)**:
  1. `Electronics`
  2. `Women's Fashion`
  3. `Beauty`
  4. `Home & Living`
  5. `Toys & Hobbies` *(Diecast Models remains under Toys)*
  6. `Hobby Cars` *(featured orange stop `hot` -> `#/c/toys/rc-vehicles`)*
  7. `PC & Gaming`, `Kitchen`, `Men's Fashion`, `Fitness`, `Automotive`, `Sports`, `Groceries`
- Desktop category bar dynamically measures available width (`layoutCatMenu()`) and moves overflow items (with their active regional sub-categories) into the **More** dropdown; no menu stop may ever lead to an empty page.
- Clicking a sub-category stop scrolls directly to `.filterbar` below the sticky header.
- Mobile (`<= 880px`) uses the Categories burger accordion panel + quick links (`Electronics`, `Women`, `Hobby Cars`).

---

## 5. Affiliate & Platform Boundaries

- **Discovery Only**: PULLCART is a product-discovery and affiliate platform; it never sells, stocks, fulfils, ships, or collects payment/account data.
- **Client-Side State Only**: Wishlist (`wish`), Comparison (`compare`, max 3 items), and Search run strictly in browser memory for the current visit.
- **Photography & Editorial Integrity**: Labels (`TYPE VISUAL`, `CATEGORY VISUAL`, `GUIDE`) clearly identify visuals as product-type or category visuals; guides and buying notes remain honest and independent.
- **Muse Shopping Bridge**: Preserve `scripts/muse-shopping.js` unchanged (`/opt/muse/assets/artifacts/references/product-cards.md` compatibility). Outside Muse host environments, product links open directly in a new tab.

---

## 6. Hero Composition & Per-Category Artwork Rules

- **Orbit Hero**: 8 circling tiles (`4` front, `4` back) orbit smoothly around the central logo (`HERO_TILES`), respecting `prefers-reduced-motion: reduce`, pausing smoothly on hover/focus, and scaling cleanly into a circular stage on mobile (`<= 880px`).
- **Per-Category Responsive Rules** (`styles/main.css`):
  - Keep existing image framing overrides intact for `pullcart-toys-rc-studio`, `pullcart-beauty-hero-v2`, `pullcart-auto-garage-v2`, `pullcart-gaming-hero-v2`, `pullcart-fitness-hero-v2`, `pullcart-women-hero-v3`, `pullcart-sports-hero-v2`, `pullcart-groceries-hero-v2`, and `pullcart-kitchen-hero-v2`.

---

## 7. Standing Custom-Branded Product Gallery Workflow (18 Dec 2026)

- **Owner-Supplied ZIP Renders**: Future products supplied by the owner arrive as 4–7 PULLCART-branded high-resolution showcase images per product.
- **4K Preservation & Gallery**: Convert/upscale to `3840px` WebP without degrading quality, set the primary showcase image on the card (`assets/v2-<slug>.webp`) and all 4–7 slides in `gallery` (`assets/gallery/<slug>-{1..N}.webp`).
- **Dual Card CTAs & Full Landing Page**: Keep `Check Price` (Amazon / eBay / Etsy) alongside `Explore More` on every card, opening the full product landing page with all gallery images, verified specifications, A–Z SEO/AEO/GEO metadata, and updated XML sitemaps.
