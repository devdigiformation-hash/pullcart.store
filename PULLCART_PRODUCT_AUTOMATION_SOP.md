# PULLCART — Permanent Amazon Product-to-Publish SOP

This document is the permanent, authoritative operating procedure for adding, auditing, and publishing Amazon products on **PULLCART** (`https://www.pullcart.store`).

---

## 1. Standard Input & Automated Execution
When the user provides **one Amazon product URL**, execute the full pipeline independently without asking for details that can be verified from the URL:
1. Extract the **ASIN** and **Amazon marketplace** (`www.amazon.com`).
2. **Duplicate Check:** Check `index.html` (`CATS`) for the ASIN, model number, and normalized product title before doing any work. Never add duplicate listings.
3. **Product & Variant Research:** Verify exact product title, brand, model number, color/size/wattage variants, weight/dimensions, included accessories, specifications, live availability, and price via authorized API (Amazon Creators API `GetItems` / `GetVariations` when credentials are configured) or direct browser inspection.
4. **Never Fabricate Data:** Never invent prices, ratings, review counts, bestseller ranks, sales figures, specifications, or unavailable variants. Never hardcode prices into `index.html` or static HTML pages.

---

## 2. Available Tools & Capabilities (Verified 2026-12-19)
- **Image Generation:** Native Antigravity `image-generator` subagent (Nano Banana). Generates `1024×1024` (1:1 Square) and `756×1344` (9:16 Portrait) outputs; exportable via Python PIL Lanczos to `1080×1080` WebP (standard storefront card/gallery) or `3840×3840` 4K WebP. No external API key required; subject to Antigravity session quota.
- **Browser Inspection:** Native Antigravity `browser` subagent (`playwright`/webview) for verifying live Amazon product pages, variants (`#twister-plus-inline-twister`), specs, and stock status.
- **Amazon Creators API:** **Not currently configured** (`.env.local` contains only `VERCEL_OIDC_TOKEN`). When Creators API credentials (`Credential ID`, `Secret`, `Version`) are added after Associates sales eligibility, use `GetItems`, `GetVariations`, `Images`, `ItemInfo`, and Offer resources.
- **SEO & Publishing Pipeline:** `index.html` (`CATS`) + `scripts/build_seo.py` (generates static `/product/<slug>/`, `/category/<slug>/`, XML sitemaps, `robots.txt`, JSON-LD) + GitHub `main` + Vercel `--archive=tgz` production deploy.

---

## 3. Image Rights & Creative Generation Rules (Mandatory Separation)
- **Amazon Program Content:** Amazon-hosted images (`m.media-amazon.com`) are subject to the Amazon Associates Operating Agreement & IP License. **Do not** locally store, crop, retouch, change backgrounds of, or feed Amazon Program Content into AI image generators for commercial live publishing unless permitted by an active Amazon Creators API license or explicit brand/manufacturer written permission.
- **Authorized Custom PULLCART Creatives:** Only use independently authorized source images (owner-supplied photography, manufacturer-permitted assets, or commercially licensed photography) to generate PULLCART-branded creatives.
- **PULLCART Visual Brand System:**
  - Top-left: Official transparent `Pullcart` logo.
  - Background: Warm cream-peach / sunlit marble lifestyle studio (`#fdf6ee` → `#f7e6d4`) tailored to product contrast (never the same copy-pasted scene for every SKU).
  - Typography: Dark espresso serif headline (`#2c221b`) + warm amber-orange (`#d97724`) swoosh/pill + verified feature badges (`1080×1080` WebP in `assets/gallery/<slug>-{n}.webp`).
  - Bottom-center: `www.pullcart.store`.
  - Storefront rendering: Custom studio creatives in `assets/gallery/` render full-bleed via `.custom-studio` (no extra orange padding box, no overlapping `TYPE VISUAL` badge).
- **Product Accuracy:** Preserve exact hardware, ports, sliders, wheels, scale, colors, and brand markings. Reject and regenerate any creative that alters physical product details.

---

## 4. SEO, Affiliate Linking & Quality Gate
- **Affiliate Link Format:** Always use the authorized Amazon Associates tracking ID **`pullcart-20`**:
  `https://www.amazon.com/dp/<ASIN>?tag=pullcart-20`
  Never use generic `/s?k=` search URLs when a direct `/dp/<ASIN>` exists.
- **Disclosures:** Maintain clear affiliate disclosures on the top bar, product detail pages, and `/page/disclosure`.
- **SEO Completeness:** Every product must have a unique SEO title, meta description, clean URL slug, original paraphrased description, verified specs, FAQs, breadcrumbs, `Product` + `BreadcrumbList` + `FAQPage` JSON-LD, and XML sitemap entry via `python scripts/build_seo.py`.
- **9-Check Quality Gate (All must pass before publishing):**
  1. Product identity & ASIN verified
  2. Availability & live listing verified
  3. Duplicate check passed (`0` duplicates in `CATS`)
  4. Genuine variants mapped to exact ASINs
  5. Image rights & source license verified
  6. Product-image visual accuracy verified
  7. Unique SEO metadata & original copy generated
  8. Affiliate Special Link (`?tag=pullcart-20`) validated
  9. Desktop & mobile rendering verified (if any check fails, mark `NEEDS_REVIEW`)
