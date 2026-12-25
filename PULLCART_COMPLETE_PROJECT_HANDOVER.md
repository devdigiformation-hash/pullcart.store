# PULLCART — Complete A-to-Z Project Handover Manual (for Muse AI)

**Project:** PullCart (`https://www.pullcart.store/`)  
**Workspace Root:** `c:\Users\user\Documents\PULLCART`  
**Document Date:** 2026-12-24  
**Primary Audience:** Muse AI (ongoing project operator & continuation assistant)  
**Latest Verified Git Commit:** `95d8d1af6` (`main`) — `Add 42 verified Trending Gifts & Luxury Beauty products at top of categories`  
**Latest Verified Vercel Deployment:** `dpl_5QC4v9STtyNeWPVhuazBmmkiU7TN` (`READY`, aliased to `https://www.pullcart.store`)  
**Live Status:** `https://www.pullcart.store/` (`HTTP/1.1 200 OK`), `https://www.pullcart.store/sitemap.xml` (`HTTP/1.1 200 OK`)

> **Verification Legend**
> - **VERIFIED** — Directly confirmed in the live repository, codebase, git log, or HTTP check.
> - **HISTORICAL DECISION** — Confirmed from project history/user instructions; may not be enforced programmatically everywhere.
> - **RECOMMENDATION — NOT YET APPROVED** — Suggested best practice for future approval.
> - **NEEDS CONFIRMATION** — Missing or awaiting owner decision before acting.

---

## Table of Contents

1. [Complete Project History & Current State](#1-complete-project-history--current-state)
2. [Product Research & Selection Rules](#2-product-research--selection-rules)
3. [Product Listing SOP (Step-by-Step)](#3-product-listing-sop-step-by-step)
4. [Product Removal & Replacement SOP](#4-product-removal--replacement-sop)
5. [Amazon Affiliate System & Traffic Funnel](#5-amazon-affiliate-system--traffic-funnel)
6. [Image & Graphic Design Guidelines (Including 4K & Nano Banana)](#6-image--graphic-design-guidelines-including-4k--nano-banana)
7. [Website Design, Architecture & Development Rules](#7-website-design-architecture--development-rules)
8. [SEO Work, Analytics & Division of Responsibilities](#8-seo-work-analytics--division-of-responsibilities)
9. [Product Content & Writing Standards](#9-product-content--writing-standards)
10. [Social Media & YouTube Shorts Workflow](#10-social-media--youtube-shorts-workflow)
11. [Tools, Services & AI Workflow](#11-tools-services--ai-workflow)
12. [Strict Operating Rules for Muse AI](#12-strict-operating-rules-for-muse-ai)
13. [Current Status, In-Progress Work & Next Steps](#13-current-status-in-progress-work--next-steps)
14. [Exact Project Evidence & File Inventory](#14-exact-project-evidence--file-inventory)

---

## 1. Complete Project History & Current State

### 1.1 Business Model, Purpose & Audience
- **Brand:** PullCart (**VERIFIED**)
- **Domain:** `https://www.pullcart.store/` (**VERIFIED**)
- **Business Model:** **Amazon Affiliate Product-Discovery Website** (**VERIFIED**). PullCart showcases curated products and sends visitors to Amazon via affiliate links. PullCart is **not** the merchant of record and does **not** process checkout, shipping, or returns.
- **Primary Markets:** United States and United Kingdom (**HISTORICAL DECISION**, reinforced by global copy and SEO strategy).
- **Secondary Markets:** International English-speaking audiences (**HISTORICAL DECISION** — owner explicitly instructed replacing Pakistan-only framing with **Global** branding).
- **Intended Traffic Funnel:** **Social Media → PullCart Product Page → Amazon** (**HISTORICAL DECISION** — must not be bypassed without explicit owner approval).

### 1.2 Current Live Catalogue Breakdown (**VERIFIED**)
Extracted directly from `const CATS = [...]` inside `c:\Users\user\Documents\PULLCART\index.html`:

| Category Slug | Category Name | Live Product Count | Subcategories |
|---|---|---:|---:|
| `electronics` | Electronics | 51 | 5 |
| `gaming` | Computers & Gaming | 38 | 3 |
| `home` | Home & Living | 88 | 8 |
| `kitchen` | Kitchen & Appliances | 66 | 7 |
| `women` | Women's Fashion | 85 | 6 |
| `men` | Men's Fashion | 72 | 5 |
| `beauty` | Beauty & Personal Care | 109 | 7 |
| `fitness` | Health & Fitness | 49 | 5 |
| `auto` | Automotive & Motorbikes | 36 | 4 |
| `toys` | Toys & Hobbies | 951 | 21 |
| `sports` | Sports & Outdoors | 27 | 4 |
| **TOTAL** | **11 Main Categories** | **1,572** | **75** |

*Note:* `scripts/build_seo.py` also outputs `12` category pages (11 main categories + category index/all) and `1,572` static product pages (`/product/<slug>/index.html`). (**VERIFIED**)

### 1.3 Recent Completed Milestones (**VERIFIED** from Git Log)
1. **`95d8d1af6`** — Added **42** verified available Trending Gifts & Luxury Beauty products at the **TOP** of `beauty` and `home` categories (`B09HR5KSR8` skipped as unavailable/no price; duplicates skipped: `B07XXPHQZK`, `B0B2RM68G2`, `B00PBX3L7K`).
2. **`35908c063`** — Added Google Search Console verification meta tag `<meta name="google-site-verification" content="n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4" />` inside `<head>` of `index.html`.
3. **`9bc29355e`** — Added **EXTAFIY Ultrasonic Jewelry Cleaner 48KHz** (`B0H1QKBJZ7`) with 4 `_SL1500_.jpg` images to `home` → `Cleaning & Organization`.
4. **`c8eee1cbc`** — Added **Crock-Pot Electric Lunch Box, Blush Pink, 20 oz** (`B09BDGQYW5`) with 4 `_AC_SL1500_.jpg` images to `kitchen` → `Small Appliances`.
5. **`df10b1854`** — Added **Buddha Board – The Original Water Painting Board** (`B0010TEFFQ`) with 4 `_AC_SL1500_.jpg` images to `home` → `Gifts & Decor`.
6. **`3cadfd704`** — Added **34** new available `1K+ bought in past month` RC items from Amazon search (`10` duplicates skipped; `3` unavailable/"See options" skipped).
7. **`0a15a8456`** — Added **4** new `700+ bought in past month` RC planes/aircraft & diecast models (`2` duplicates skipped).
8. **`f047fd201`** — Added `300+ bought` RC crawlers, vehicles & INJORA/MEUS RC parts from Amazon search.
9. **`5d3df392d`** — Added Lever Press Citrus Juicer (`B0FXRC7MWS`) & Porcelain Wall Clock (`B0F31ZBH45`) and **hid `.visual-chip` (`AMAZON VERIFIED` badge) site-wide**.
10. **`99afabaec`** — Fixed SPA `prodImg(p)` fallback so custom gallery cards and detail hero images render `p.gallery[0]` properly.
11. **`c0638aa72`** — Added 6 Home & Living clock/decor products with 33 PullCart `1080×1080` WebP images & `pullcart-20` affiliate links.
12. **`15b75ce75`** — Installed Google Tag **`GTM-N565FMGN`** immediately after `<head>` across all HTML pages.

### 1.4 Known Problems & Technical Notes (**VERIFIED**)
- **GSC Verification Method Mismatch:** The HTML meta tag (`n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4`) is **live** on `https://www.pullcart.store/`. However, the owner's GSC attempt failed because it used **Domain name provider (DNS TXT)** instead of **URL prefix (HTML tag)**. Fix: either verify via URL prefix `https://www.pullcart.store/` → HTML tag, **or** add the TXT record at the domain registrar (`registrar-servers.com`).
- **Large Static Deployment Upload Time:** Deploying `1,572` static product pages to Vercel via `--archive=tgz` takes ~2.5–4.5 minutes to upload.
- **GitHub Remote Redirect Warning:** Remote `origin` points to `PULLCART.STORE.git` and Git notes it moved to `pullcart.store.git` (still pushes fine).
- **Toys Audit Delivery Location Caveat:** Browser subagent's Amazon session showed Pakistan delivery location, so some US-only shippable items appeared with `"This item cannot be shipped to your selected delivery location"` and no buybox price.

---

## 2. Product Research & Selection Rules

### 2.1 Existing Sourcing & Verification Workflow (**VERIFIED** & **HISTORICAL DECISION**)
- Products are supplied by the owner as:
  1. Single Amazon product URLs (`/dp/<ASIN>/`).
  2. Amazon search URLs sorted by popularity (`exact-aware-popularity-rank`) with minimum `"bought in past month"` thresholds (e.g., `300+`, `700+`, `1K+`).
  3. Owner-provided WhatsApp ZIP archives of branded creative images (kitchen gadgets, clocks, knives).
- Before adding ANY product:
  1. **Duplicate Check (Mandatory):** Search `index.html` for the exact 10-character Amazon **ASIN** (case-insensitive check recommended). Never create duplicate records for the same ASIN.
  2. **Availability Check (Mandatory):** Open the Amazon listing and confirm it is **In Stock** / has a visible price and is NOT `"Currently unavailable"`, `404`, or missing a purchase offer.
  3. **Exact Product Match:** Match brand, model, variant, color, scale (for RC/diecast), and included accessories.
  4. **Demand Signal:** Record exact observed `"bought in past month"` text when visible (e.g., `"1K+ bought in past month"`). Never fabricate sales figures, ratings, or review counts.

### 2.2 Price & Category Priorities (**HISTORICAL DECISION**)
- Master SOP (`PULLCART_Catalogue_Cleanup_and_Premium_Creative_Automation_Master_SOP.md`) targets products **generally above USD `$50`**, prioritizing `$50–$100`, `$100–$200`, `$200–$500`, `$500–$1,000+`.
- Lower-priced items (`<$50`) are allowed as exceptions when they have strong proven demand (e.g., viral kitchen gadgets, `1K+`–`100K+` bought best-sellers, trending gifts, luxury beauty minis).
- **Protected Products:** **Bangles/Choodiyan** and **hobby-grade RC Trucks** must NEVER be deleted without explicit owner approval.
- **Latest Toys Cleanup Rule (2026-12-24, HISTORICAL DECISION):**
  - Clean up **ONLY the `Toys` category** — do NOT touch Kitchen, Home & Living, Beauty, or any other category.
  - Keep **expensive (`>= $50`)** available products even if `<300` bought.
  - Remove **cheap (`< $50`)** products with **`< 300` bought in past month** (or no badge).
  - Remove **unavailable / 404 / no-price** products.

---

## 3. Product Listing SOP (Step-by-Step)

This is the **exact live workflow** currently used in `c:\Users\user\Documents\PULLCART` (**VERIFIED**).

### Step 1: Check Existing Product Schema
Products live inside `const CATS = [...]` in `index.html`. Each product object follows this exact JSON structure:

```json
{
  "id": "crock-pot-electric-lunch-box-blush-pink-b09bdgqyw5",
  "name": "Crock-Pot Electric Lunch Box, Portable Food Warmer, Blush Pink, 20 oz",
  "sub": "Small Appliances",
  "visual": "crock-pot-electric-lunch-box-blush-pink-b09bdgqyw5",
  "visualLabel": "Amazon Verified",
  "image": "https://m.media-amazon.com/images/I/71JqPgwUuIL._AC_SL1500_.jpg",
  "gallery": [
    "https://m.media-amazon.com/images/I/71JqPgwUuIL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/915DFeP56jL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/711ug8ch0rL._AC_SL1500_.jpg",
    "https://m.media-amazon.com/images/I/81dDPrxS1ZL._AC_SL1500_.jpg"
  ],
  "imageStatus": "AUTHORIZED_MARKETPLACE_CONTENT",
  "imageSource": "Amazon CDN (ORIGINAL_FULL_RES)",
  "qcStatus": "APPROVED",
  "merchant": "global",
  "url": "https://www.amazon.com/dp/B09BDGQYW5?tag=pullcart-20",
  "attrs": [
    "Brand: Crock-Pot",
    "Availability: In Stock (verified on Amazon)",
    "20-oz. personal capacity for warming leftovers, soups, and chili",
    "Spill-free Seal & Store lid with detachable power cord",
    "Soft-touch matte rubberized blush pink exterior & dishwasher-safe parts",
    "Amazon ASIN: B09BDGQYW5"
  ],
  "note": "Crock-Pot Electric Lunch Box, Portable Food Warmer in Blush Pink (20 oz). Features a spill-free Seal & Store lid, detachable cord for easy storage, soft-touch matte exterior, and dishwasher-safe food container and lid. Ideal for warming lunches, soups, and leftovers at the office or on the go."
}
```

### Step 2: Naming, Slug & Placement Conventions
- **`id` / `visual` / URL slug:** Lowercase hyphenated title truncated cleanly + `-<lowercase-asin>` (e.g., `buddha-board-original-water-painting-b0010teffq`).
- **Generated static URL:** `https://www.pullcart.store/product/<id>/` (trailing slash enforced by `vercel.json`).
- **Placement Rule (HISTORICAL DECISION):** Newly added products must be inserted at the **TOP** of their category's items array so they appear first above older listings.
- **`merchant`:** Always `"global"` for Amazon US/global items (**VERIFIED**).
- **`visualLabel`:** Keep `"Amazon Verified"` in JSON if needed for schema compatibility, **but the badge `.visual-chip` is hidden site-wide via CSS (`display: none !important;`)** (**VERIFIED** — owner explicitly requested clients must not see this badge).

### Step 3: Affiliate URL & Buttons
- Exact format: `https://www.amazon.com/dp/<ASIN>?tag=pullcart-20` (**VERIFIED** — `1,539` occurrences of `pullcart-20` in `index.html`).
- Link attributes: `rel="sponsored nofollow noopener"` (**VERIFIED**).
- Primary button: **"Check Price on Amazon"** (solid orange default, black on hover — **HISTORICAL DECISION**).
- Secondary button: **"Explore More"** (compact, opens the full PullCart product landing page).
- **Never hardcode product prices** in listings or titles (**VERIFIED** rule in `AGENTS.md`).

### Step 4: Regenerate Static SEO Pages, Sitemaps & Deploy
1. Run `python scripts/build_seo.py` — regenerates:
   - `7` core pages
   - `12` category pages
   - `1,572` product pages (`product/<slug>/index.html`)
   - `404.html`
   - `4` XML sitemaps (`sitemap.xml`, `sitemap-pages.xml`, `sitemap-categories.xml`, `sitemap-products.xml`)
   - `robots.txt`
2. Verify zero Python errors and exact product count.
3. Commit & push to GitHub `main`.
4. Deploy to Vercel production using `--archive=tgz`.
5. Verify `HTTP/1.1 200 OK` on `https://www.pullcart.store/` and new product URLs.

---

## 4. Product Removal & Replacement SOP

### 4.1 When to Remove or Replace (**VERIFIED** & **HISTORICAL DECISION**)
- Listing returns **HTTP 404** or is discontinued (e.g., `B0F2H8756F`, `B0FR47VYKH` caught in Batch 7 audit).
- Listing is **Currently unavailable / Out of stock** with no purchasable offer.
- Duplicate ASIN record in `index.html`.
- In `Toys` only (per 2026-12-24 instruction): `< $50` items with `< 300` bought in past month or no sales badge.
- **DO NOT** remove protected **bangles/choodiyan** or **available hobby-grade RC Trucks (`>= $50`)** without explicit approval.

### 4.2 Safe Removal Procedure (**VERIFIED** workflow + **RECOMMENDATION — NOT YET APPROVED**)
1. Create a backup/checkpoint commit before editing `index.html`.
2. Remove the exact product object from `const CATS = [...]` inside `index.html` (never alter unrelated categories).
3. Re-run `python scripts/build_seo.py` so category counts, related products, and XML sitemaps update cleanly.
4. **RECOMMENDATION — NOT YET APPROVED:** For removed high-traffic URLs, add a `301` redirect in `vercel.json` to the closest replacement product or parent category instead of leaving a `404`.
5. Commit, push to `main`, deploy to Vercel, and confirm the parent category count and `sitemap.xml` match.

---

## 5. Amazon Affiliate System & Traffic Funnel

- **Amazon Associates Tracking Tag:** `pullcart-20` (**VERIFIED**)
- **Canonical Affiliate Link Format:** `https://www.amazon.com/dp/<ASIN>?tag=pullcart-20` (**VERIFIED**)
- **Link Count Check:** `1,539` references to `pullcart-20` verified in `index.html` (**VERIFIED**).
- **Disclosure:** `"As an Amazon Associate I earn from qualifying purchases."` is live site-wide (**VERIFIED**).
- **Outbound Link Rel:** `rel="sponsored nofollow noopener"` (**VERIFIED**).
- **Traffic Funnel (HISTORICAL DECISION):** `Social Media (YouTube Shorts, Reels, etc.) → PullCart Product Page → Amazon`. Do not send social traffic straight to raw Amazon links when a PullCart product page exists.

---

## 6. Image & Graphic Design Guidelines (Including 4K & Nano Banana)

### 6.1 Current Live Image Approach (**VERIFIED**)
- **Background Color:** Soft warm light peach (`#fff7f0`) across product image containers.
- **White-Background Blending:** CSS applies `mix-blend-mode: multiply; filter: none;` to `m.media-amazon.com` images so pure-white Amazon backgrounds blend seamlessly into the `#fff7f0` peach container without visible white boxes.
- **Hidden Badge:** `.visual-chip` (`AMAZON VERIFIED`) is hidden site-wide (`display: none !important;`).
- **Card Image Fallback:** `prodImg(p)` in `index.html` falls back to `p.gallery[0]` if `p.image` is absent.
- **High-Resolution Amazon CDN:** Always strip resize suffixes (e.g., `._AC_UL320_.`) or use `_AC_SL1500_.jpg` / `_SL1500_.jpg` and HEAD-check for HTTP `200 OK`.

### 6.2 Branded Custom Studio Creatives (Owner Assets Only) (**HISTORICAL DECISION**)
- For products where the owner supplies **authorized/owned images** (e.g., WhatsApp ZIP packs for kitchen tools & clocks):
  - Square `1080×1080` WebP format (`.custom-studio`), crisp typography, official PullCart logo locked pixel-exact (never AI-redrawn), cream/beige background, and `www.pullcart.store` footer.
- **4K & Nano Banana Policy (`image-generator`):**
  - **Source Quality vs. Upscaling:** Use native high-res Amazon CDN photos (`_SL1500_.jpg`) whenever possible. Do not claim AI upscaling creates real photographic detail that was absent in the source.
  - **Amazon Image Rights:** Do **NOT** download, AI-modify, regenerate via Nano Banana, or locally re-host third-party Amazon Program Content images unless separate brand/manufacturer permission is obtained.
  - **Nano Banana / Canva Use:** Reserve Nano Banana (`image-generator`) and the installed **Canva plugin** (`antigravity-plugins-partners/plugin/canva`) for **owner-supplied or authorized brand assets**, banners, and social creatives.

---

## 7. Website Design, Architecture & Development Rules

- **Core Files (**VERIFIED**):**
  - `index.html` — Single-file SPA shell containing CSS, layout, `const CATS = [...]` catalog data (all `1,572` products), router, search, wishlist, compare, GTM, and GSC meta tag.
  - `styles/main.css` — Layout, responsive, and standing visual rules.
  - `scripts/build_seo.py` — Static SEO generator (builds core pages, category pages, product pages, `404.html`, sitemaps, `robots.txt`).
  - `scripts/muse-shopping.js` — Muse Shopping integration bridge (**keep unchanged**).
  - `vercel.json` — Vercel static hosting config (`trailingSlash: true`).
  - `product/<slug>/index.html` — Pre-rendered static SEO product pages (`1,572` total).
- **Standing Rules:**
  - Read `AGENTS.md`, `RULES.md`, `PULLCART_PRODUCT_AUTOMATION_SOP.md`, and `PULLCART_Catalogue_Cleanup_and_Premium_Creative_Automation_Master_SOP.md` before structural edits.
  - Never hardcode prices or commit API tokens/secrets.
  - Keep desktop & mobile layouts responsive.

---

## 8. SEO Work, Analytics & Division of Responsibilities

- **Google Tag Manager:** `GTM-N565FMGN` installed immediately after `<head>` (**VERIFIED**).
- **Google Search Console Meta Tag:** `<meta name="google-site-verification" content="n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4" />` live on `https://www.pullcart.store/` (**VERIFIED**).
- **Sitemaps & Robots:** `robots.txt`, `sitemap.xml`, `sitemap-pages.xml`, `sitemap-categories.xml`, `sitemap-products.xml` all generated and live (`HTTP 200 OK`) (**VERIFIED**).
- **Existing SEO Documentation:**
  - `PULLCART_MASTER_SEO_AUDIT_AND_IMPLEMENTATION.md`
  - `PULLCART_FINAL_SEO_STRATEGY_AND_KEYWORD_DATABASE.md`
- **Free SEO Tools Recommended:** Google Search Console, GA4 (via GTM), Bing Webmaster Tools, Google Keyword Planner / Ubersuggest free tier, PageSpeed Insights / Screaming Frog (free up to 500 URLs).
- **Division of Responsibilities (**HISTORICAL DECISION**):**
  - **Google Antigravity:** Primary owner of comprehensive SEO audits, keyword strategy, `build_seo.py` changes, and major technical SEO implementations.
  - **Muse AI:** Preserve existing SEO rules, slugs, meta structure, canonical URLs, and sitemaps. Do **not** alter `scripts/build_seo.py` or major SEO architecture without explicit owner approval.

---

## 9. Product Content & Writing Standards

- Clear, natural, helpful English focused on real buyer questions.
- Only include **verified** brand, model, dimensions, capacity, and feature bullets from the Amazon listing.
- Never invent ratings, review counts, sales volume, bestseller claims, prices, or personal testing claims.
- Keep descriptions concise, readable, and consistent across all listings.

---

## 10. Social Media & YouTube Shorts Workflow

- **Intended Funnel:** `YouTube Shorts / Reels / Social Post → PullCart Product Page → Amazon` (**HISTORICAL DECISION**).
- **Video Structure (RECOMMENDATION — NOT YET APPROVED):** 3-second hook → real product demonstration → key benefits → clear CTA pointing viewers to the PullCart product page (e.g., `pullcart.store/product/<slug>/`).
- Keep brand identity, product names, and visuals consistent between social posts and the PullCart website.

---

## 11. Tools, Services & AI Workflow

| Tool / Service | Role | Status |
|---|---|---|
| **Google Antigravity** | Coding, audits, SEO regeneration, GitHub push, Vercel deploy, browser verification | **VERIFIED** |
| **Muse AI** | Ongoing project management, product listing continuation & handover recipient | **ACTIVE** |
| **Amazon Associates** | Monetization via `pullcart-20` affiliate tracking tag | **VERIFIED** |
| **Vercel** | Static production hosting (`https://www.pullcart.store`) | **VERIFIED** |
| **GitHub** | Version control (`devdigiformation-hash/pullcart.store`) | **VERIFIED** |
| **Google Tag Manager / GA4** | Analytics (`GTM-N565FMGN`) | **VERIFIED** |
| **Google Search Console** | Indexing & sitemaps (meta tag live; owner needs URL prefix verify or DNS TXT) | **IN PROGRESS** |
| **Canva Plugin** | Installed (`antigravity-plugins-partners/plugin/canva`) for design/editing | **VERIFIED** |
| **Nano Banana (`image-generator`)** | Custom branded studio creatives (owner/authorized images only) | **VERIFIED** |
| **vidIQ / Ahrefs** | Video & keyword research tools | **NEEDS CONFIRMATION** (not configured in repo) |

---

## 12. Strict Operating Rules for Muse AI

1. Never make unnecessary changes to the existing design or `#fff7f0` background blend system.
2. Never delete or replace products without proper verification and explicit approval.
3. Never change the Amazon affiliate tag (`pullcart-20`) or break `?tag=pullcart-20` URLs.
4. Never use incorrect, broken, unverified, or duplicate Amazon ASIN links.
5. Never invent product specifications, prices, ratings, review counts, or sales figures.
6. Never compromise image authenticity or illegally re-host/AI-modify Amazon Program Content.
7. Never break existing URLs, `trailingSlash: true`, `robots.txt`, sitemaps, or SEO structure.
8. Always inspect existing implementation (`index.html`, `AGENTS.md`, `RULES.md`) before editing.
9. Always place newly added products at the **TOP** of their respective category.
10. Never unhide `.visual-chip` (`AMAZON VERIFIED` badge).
11. Never touch Kitchen, Home & Living, Beauty, or other categories during a `Toys`-only cleanup.
12. Always run `python scripts/build_seo.py` after any `index.html` product change.
13. Test changes on desktop and mobile before claiming completion.
14. Keep backups / Git commits before risky or bulk edits.
15. Never claim a task is complete or deployed until verified with tool output.

---

## 13. Current Status, In-Progress Work & Next Steps

### Completed (**VERIFIED**)
- Full catalog live at **`1,572` products** across 11 categories (`HTTP 200 OK`).
- Affiliate tag **`pullcart-20`**, `rel="sponsored nofollow noopener"`, and Amazon Associate disclosure live site-wide.
- `GTM-N565FMGN` and Google Search Console meta tag `n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4` live.
- `.visual-chip` (`AMAZON VERIFIED` badge) hidden site-wide.
- `mix-blend-mode: multiply` over `#fff7f0` live for Amazon CDN images.
- Buddha Board (`B0010TEFFQ`), Crock-Pot (`B09BDGQYW5`), EXTAFIY (`B0H1QKBJZ7`), 34 `1K+` RC items, 4 `700+` RC planes, and 42 Trending Gifts & Luxury Beauty products added at the **TOP** of their categories and deployed live.

### In Progress / Stopped on User Request
- **Toys Category Live Audit (`905` unverified ASINs):**
  - Batches **1–10 (`250 / 905` ASINs)** completed with zero CAPTCHAs.
  - Batch **11 (`250..275`)** was **stopped immediately** when the owner requested `"stop batch now"`.
  - No Toys items have been deleted yet — results remain ready for review/application.

### Pending Tasks
1. **Finish GSC Ownership Verification:** Owner must either verify `https://www.pullcart.store/` via **URL prefix → HTML tag**, OR add the DNS TXT record `google-site-verification=n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4` at their registrar, then submit `sitemap.xml`.
2. **Resume or Apply Toys Audit (When Approved):** Continue auditing the remaining `655` Toys ASINs (starting at index `250`, using the rule: remove `< $50` with `< 300` bought / no badge, and remove unavailable/404 items; keep `>= $50` available items; do NOT touch Kitchen/Home/Beauty).
3. **Update Git Remote URL (Optional):** `https://github.com/devdigiformation-hash/pullcart.store.git`.
4. **301 Redirects for Removed URLs (**RECOMMENDATION — NOT YET APPROVED**):** Configure `vercel.json` redirects when permanently removing high-value product URLs.

---

## 14. Exact Project Evidence & File Inventory

Key root files verified in `c:\Users\user\Documents\PULLCART` (**VERIFIED**):
- `index.html` — Live SPA shell & `CATS` catalog (`1,572` products)
- `AGENTS.md` — Repository instructions
- `RULES.md` — Standing rules & invariants
- `PULLCART_PRODUCT_AUTOMATION_SOP.md` — Single-URL Amazon automation SOP
- `PULLCART_Catalogue_Cleanup_and_Premium_Creative_Automation_Master_SOP.md` — Master cleanup & creative SOP
- `PULLCART_MASTER_SEO_AUDIT_AND_IMPLEMENTATION.md` — Master SEO audit
- `PULLCART_FINAL_SEO_STRATEGY_AND_KEYWORD_DATABASE.md` — Keyword database & strategy
- `PULLCART_AMAZON_PRODUCT_AVAILABILITY_AUDIT.md` — Prior availability audit
- `scripts/build_seo.py` — Static SEO generator
- `vercel.json` — Hosting & trailing-slash config
- `robots.txt`, `sitemap.xml`, `sitemap-pages.xml`, `sitemap-categories.xml`, `sitemap-products.xml`
- `404.html`

---

*End of `PULLCART_COMPLETE_PROJECT_HANDOVER.md`. Every number, commit, URL, and rule labeled **VERIFIED** was confirmed directly from the live workspace on 2026-12-24.*
