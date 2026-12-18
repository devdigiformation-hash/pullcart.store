# PULLCART — Final Responsive Banner Sizing Audit

**Audit Scope:** Existing PULLCART website (`https://www.pullcart.store/`, `styles/main.css`, `index.html`) — **read-only audit; no website files modified.**

---

## 1. Breakpoints & Global Container Metrics
- **Max Content Width (`.wrap`)**: `1280px` (`padding: 0 24px` desktop -> `1232px` inner width; `padding: 0 18px` at `<= 880px`)
- **Responsive Breakpoints**:
  - **Desktop**: `> 1080px`
  - **Tablet**: `881px – 1080px`
  - **Mobile**: `<= 880px` (compact phone: `<= 430px`)

---

## 2. Live HTML Text vs. Image Artwork Rule
- **All headlines (`<h1>`, `<h2>`), breadcrumbs (`.crumb`), sub-category chips (`.ch-chips`), and CTA buttons (`Check Price`, `Explore the guides`) MUST remain live HTML elements.**
- Never bake text, prices, discounts, or CTA buttons into banner images.
- **Logo Usage**: Use only the original supplied `assets/Pullcart_Logo_Transparent.png` and `assets/Pullcart_Symbol_Transparent.png`. Never recreate, redraw, or add PULLCART watermarks to individual affiliate product images.

---

## 3. Master & Responsive Export Specifications
- **Master Artwork**: Up to **8K** (`7680px` wide for ultra-wide/hero masters; `4096px` wide for split/card masters) saved lossless/archival before export.
- **Web Delivery Formats**: **WebP** (primary) or **AVIF** with `1x`, `2x`, and `3x` `srcset` variants:
  - `1x`: Exact container CSS pixel width
  - `2x`: `2x` Retina/HiDPI
  - `3x`: `3x` mobile HiDPI (capped at `<= 2400px` wide for mobile to keep LCP fast)

---

## 4. Category-Wise & Homepage Banner Sizing Table

| ID | Page / Layout | Desktop (1x) | Tablet <=1080px | Mobile <=880px | Aspect Ratio | `object-fit` / `object-position` | Mobile Variant Required? | Safe Area | Filename |
|---|---|---|---|---|---|---|---|---|---|
| `BAN-HOME-01` | Homepage (Below Hero) | `1232 x 320` | `960 x 280` | `720 x 300` | `3.85:1` / `12:5` | `cover` / `50% 50%` | Yes (`12:5`) | Center 80% W x 75% H | `pullcart-home-discovery-banner.webp` |
| `BAN-HOME-02` | Homepage (Above Rail) | `1232 x 260` | `960 x 240` | `720 x 280` | `4.74:1` / `18:7` | `cover` / `50% 50%` | Yes (`18:7`) | Right 55% for products | `pullcart-home-hot-picks-banner.webp` |
| `BAN-CAT-ELECTRONICS` | Electronics (`.ch-full`) | `1440 x 540` | `1080 x 500` | `760 x 460` | `8:3` / `16:10` | `cover` / `50% 50%` | Yes (`16:10`) | Left 45% clear for live HTML | `pullcart-electronics-banner.webp` |
| `BAN-CAT-GAMING` | PC & Gaming (`.ch-split`) | `640 x 496` | `500 x 388` | `720 x 558` | `4:3.1` | `contain` / `50% 50%` | Optional (square `1:1` at `<=430px`) | Full frame (`contain`) | `pullcart-gaming-banner.webp` |
| `BAN-CAT-HOME` | Home & Living (`.ch-wide`) | `1232 x 499` | `960 x 389` | `720 x 450` | `21:8.5` / `16:10` | `cover` / `50% 50%` | Yes (`16:10`) | Bottom-left clear for `.ch-float` | `pullcart-home-banner.webp` |
| `BAN-CAT-KITCHEN` | Kitchen (`.ch-full`) | `1440 x 540` | `1080 x 500` | `760 x 460` | `8:3` / `16:10` | `contain` / `100% 50%` | Yes (`50% 0%` mobile) | Left 45% dark gradient for text | `pullcart-kitchen-banner.webp` |
| `BAN-CAT-WOMEN` | Women's Fashion (`.ch-split`) | `640 x 496` | `500 x 388` | `720 x 558` | `4:3.1` | `contain` / `50% 50%` | No | Full frame (`contain`) | `pullcart-women-banner.webp` |
| `BAN-CAT-MEN` | Men's Fashion (`.ch-wide`) | `1232 x 499` | `960 x 389` | `720 x 450` | `21:8.5` / `16:10` | `cover` / `50% 50%` | Yes (`16:10`) | Bottom-left clear for `.ch-float` | `pullcart-men-banner.webp` |
| `BAN-CAT-BEAUTY` | Beauty (`.ch-full`) | `1440 x 540` | `1080 x 500` | `760 x 460` | `8:3` / `2:3` | `cover` / `50% 50%` | Yes (portrait `2:3`) | Left 45% clear for live HTML | `pullcart-beauty-banner.webp` |
| `BAN-CAT-FITNESS` | Health & Fitness (`.ch-split`) | `640 x 496` | `500 x 388` | `720 x 558` | `4:3.1` | `cover` / `50% 50%` | Optional (`1:1` at `<=430px`) | Center 80% | `pullcart-fitness-banner.webp` |
| `BAN-CAT-AUTO` | Automotive (`.ch-wide`) | `1232 x 499` | `960 x 389` | `720 x 450` | `21:8.5` / `16:10` | `cover` / `50% 68%` | Yes (`16:10`) | Top-left clear for `.ch-float` | `pullcart-auto-banner.webp` |
| `BAN-CAT-TOYS` | Toys & Hobbies (`.ch-full` grid) | `640 x 560` | `500 x 500` | `720 x 720` | `1:1` | `contain` / `50% 50%` | Yes (`3200x2560` card) | Full frame (`contain`) | `pullcart-toys-banner.webp` |
| `BAN-CAT-SPORTS` | Sports & Outdoors (`.ch-split`) | `640 x 496` | `500 x 388` | `720 x 558` | `4:3.1` | `contain` / `50% 50%` | Yes (wide card) | Full frame (`contain`) | `pullcart-sports-banner.webp` |
| `BAN-CAT-GROCERIES` | Groceries (`.ch-wide`) | `1232 x 499` | `960 x 389` | `720 x 450` | `21:8.5` / `16:10` | `contain` / `50% 50%` | Yes (`16:10` + `5:4`) | Full frame (`contain`) | `pullcart-groceries-banner.webp` |

---

## 5. Implementation Instructions (When Production Begins)
1. Use `<picture>` with `<source media="(max-width: 880px)" srcset="... 1x, ... 2x, ... 3x">` and desktop `srcset` (`1x`, `2x`).
2. Keep `fetchpriority="high"` on above-the-fold category hero banners and `loading="lazy"` on below-the-fold homepage section banners.
3. Preserve all existing `Check Price` links, affiliate disclosures, and live HTML headings.
