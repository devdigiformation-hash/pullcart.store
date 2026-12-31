# PULLCART — Master Website SEO, E-Commerce & Affiliate Audit (`ANTIGRAVITY`)

**Website:** https://www.pullcart.store/  
**Brand:** PullCart  
**Business Model:** Amazon Affiliate Product-Discovery Website (not merchant of record)  
**Primary Markets:** United States & United Kingdom (secondary: international English-speaking audiences)  
**Audit Date:** 2026-12-25  
**Audit Environment:** Google Antigravity (local repository + live HTTP/HTML inspection)  
**Audit Mode:** **Read-only, evidence-based audit** — zero edits, deletions, redirects, or deployments made during this audit.  
**Latest Verified Commit:** `1075cc9da` (`main`) · **Latest Vercel Deployment:** `dpl_A1CugzGoLZ2TpnVRcEnvJaPTGAhs` (`READY`)

> **Evidence Labels:** **Verified** (directly observed in code/files/HTTP) · **Tool-estimated** · **Inferred** · **Unknown / Not accessible**

---

## 1. Executive Summary

PullCart is a **static + single-file SPA affiliate catalog** hosting **`1,542` live products across `11` categories and `76` subcategories**, deployed on Vercel with `trailingSlash: true`, `GTM-N565FMGN`, a live Google Search Console HTML verification meta tag, clean XML sitemaps (`1,542` product URLs, `12` category URLs, `7` core pages), **zero duplicate ASINs/IDs/names**, and affiliate disclosure + `rel="sponsored nofollow noopener"` on outbound links.

**Key verified issues discovered in this audit:**
1. **`AFF-001` (High):** **`33` products** inside `index.html` have outbound URLs missing `tag=pullcart-20` (potential lost affiliate commissions).
2. **`PROD-001` (High):** **`1,373` of `1,542` products (`89.0%`)** have `note` descriptions shorter than **120 characters** (average: **`108.0` chars**), creating thin/templated product-page risk.
3. **`TECH-001` (High):** `index.html` is **`1,244,872` bytes (~1.24 MB)** because all `1,542` product records are embedded inline inside `const CATS = [...]`, increasing initial transfer/parse time and harming mobile LCP.
4. **`INDEX-001` (Medium):** **`1,574` static product directories** exist under `product/` while `CATS` and `sitemap-products.xml` contain **`1,542`** — **`32` stale/orphan directories** remain on disk from removed products without `301` redirects.
5. **`INDEX-002` (High):** GSC ownership verification is **still unconfirmed** via DNS TXT (meta tag is live on `https://www.pullcart.store/`, so URL-prefix verification is required).
6. **`PROD-002` (Medium):** Only **`45 / 1,542` (`2.9%`)** products carry a recorded `"bought in past month"` demand signal in `index.html`.
7. **`CAT-001` (Medium):** Severe catalog imbalance — **`Toys & Hobbies` (`919` items)** accounts for **`59.6%`** of the entire website.

---

## 2. Audit Scope, Tools & Access Limitations

- **Tools Used:** Local Python read-only inspection script (`ro_audit.py`), file/directory inspection, Git log verification, prior live `curl` HTTP checks.
- **Accessible:** Full repository (`index.html`, `product/`, `category/`, `robots.txt`, `sitemap*.xml`, `vercel.json`, `scripts/build_seo.py`, SOPs, Git history).
- **Unknown / Not Accessible:** Verified Google Search Console clicks/impressions/CTR/indexed-page counts (GSC property not yet verified), GA4 session data, Semrush/Ahrefs backlink & keyword-volume databases, CrUX field Core Web Vitals, and live Amazon US-ZIP availability for all `1,542` items simultaneously.

---

## 3. Website Inventory — Categories & Products (**Verified**)

| Category Slug | Category Name | Products | Subcategories | Missing `bought` Signal |
|---|---|---:|---:|---:|
| `electronics` | Electronics | 51 | 5 | 51 |
| `gaming` | Computers & Gaming | 38 | 3 | 38 |
| `home` | Home & Living | 88 | 8 | 88 |
| `kitchen` | Kitchen & Appliances | 66 | 7 | 66 |
| `women` | Women's Fashion | 85 | 6 | 85 |
| `men` | Men's Fashion | 72 | 5 | 72 |
| `beauty` | Beauty & Personal Care | 111 | 8 | 111 |
| `fitness` | Health & Fitness | 49 | 5 | 49 |
| `auto` | Automotive & Motorbikes | 36 | 4 | 36 |
| `toys` | Toys & Hobbies | 919 | 21 | 874 |
| `sports` | Sports & Outdoors | 27 | 4 | 27 |
| **TOTAL** | **11 Categories** | **1,542** | **76** | **1,497** |

### Catalog Field Quality (**Verified** on all `1,542` products)
- **Missing URL:** `0`
- **Missing `tag=pullcart-20`:** **`33`** *(see `AFF-001`)*
- **Duplicate ASINs / IDs / Names:** **`0` / `0` / `0`**
- **Custom Multi-Image `gallery`:** `24` products
- **Missing `image` & `gallery` JSON fields:** `74` products (`PULLCART Cutout` relying on `v2-<visual>.webp`)
- **Image Sources:** `Amazon CDN (ORIGINAL_FULL_RES)`: `1,427` · `PULLCART Cutout`: `74` · `Amazon CDN`: `16` · `PULLCART Studio`: `14` · `PULLCART 4K Render`: `5` · `Amazon.com`: `4` · `Amazon CDN (AC_SL1500)`: `2`
- **Average `note` length:** `108.0` chars · **Under 120 chars:** **`1,373` (`89.0%`)**

### XML Sitemaps (**Verified**)
- `sitemap.xml`: `3` child sitemaps
- `sitemap-pages.xml`: `7` URLs
- `sitemap-categories.xml`: `12` URLs
- `sitemap-products.xml`: `1,542` URLs (exact match to `CATS`)

---

## 4. Product-Selection Rules Found (**Verified** vs **Inferred**)

- **Explicit Existing Rules (from `AGENTS.md`, `RULES.md`, SOPs, and owner instructions):**
  1. Never hardcode product prices.
  2. Always use `?tag=pullcart-20` and `rel="sponsored nofollow noopener"`.
  3. Zero duplicate ASINs.
  4. Never add unavailable / out-of-stock / `404` products.
  5. Protect **bangles/choodiyan** and **hobby-grade RC Trucks** (`>=$50`).
  6. Toys-only cleanup rule (2026-12-24): remove `<$50` items with `<300` bought or no badge, plus unavailable/404 items; do not touch Kitchen/Home/Beauty.
  7. Newly added products go at the **TOP** of their category; famous branded perfumes/clones stay at the **TOP** of `beauty` → `Fragrances`.
  8. Hide `.visual-chip` (`AMAZON VERIFIED` badge) from clients.
- **Inferred Rules:** High-volume viral Amazon products (`300+` to `100K+` bought) are accepted below `$50` as exceptions alongside `$50+` core products.

---

## 5. Technical SEO, On-Page, Schema & International Findings

- **Index Shell (`index.html`):** GTM `GTM-N565FMGN` (**Verified**), GSC meta tag `n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4` (**Verified**), `rel="canonical"` (**Verified**), JSON-LD (**Verified**), `mix-blend-mode: multiply` over `#fff7f0` (**Verified**), size **`1,244,872` bytes** (**Issue: `TECH-001`**).
- **Sample Static Product Page (`1-10-brushless-carbon-fiber-rc-rally-cars-b0drc6m55b/index.html`):** Canonical, meta description, JSON-LD, GTM, Amazon Associate disclosure, and `rel="sponsored"` all **Verified present**.
- **Orphan Product Folders:** `1,574` dirs in `product/` vs `1,542` active products (**`32` stale dirs — `INDEX-001`**).
- **International Readiness:** `merchant: "global"` used across Amazon listings; copy updated to Global framing. However, **UK storefront routing (`amazon.co.uk`) and localized currency/availability disclaimers are not implemented** (**`INTL-001`**).

---

## 6. 100-Point Provisional Website Scorecard

| Audit Area | Weight | Score | Confidence | Key Deductions / Notes |
|---|---:|---:|---|---|
| Technical SEO & crawlability | 15 | 11 | High | `1.24 MB` inline `index.html`, `32` orphan `product/` dirs |
| Indexation & Google visibility | 10 | **Not Assessed** | Low | GSC ownership not yet verified (`INDEX-002`) |
| On-page SEO & metadata | 10 | 7 | High | Canonical/meta/GTM present; templated short descriptions |
| Product & category SEO/content quality | 15 | 7 | High | `89%` notes `<120` chars; `97.1%` lack demand signal |
| Keyword strategy & search intent | 10 | **Not Assessed** | Low | No live Semrush/GSC query data connected |
| E-commerce UX & affiliate conversion | 10 | 7 | High | `33` products missing `pullcart-20` tag (`AFF-001`) |
| Content quality, trust & E-E-A-T | 10 | 6 | Medium | Disclosure live; needs richer buying guides & methodology |
| Site architecture & internal linking | 5 | 4 | High | Clean 11-category hierarchy; `Toys` dominates at `59.6%` |
| Backlinks & authority | 5 | **Not Assessed** | Low | Backlink database not accessible in Antigravity |
| International SEO readiness | 5 | 3 | Medium | Global framing live; no UK `amazon.co.uk` routing |
| Performance & mobile experience | 5 | 3 | Medium | `1.24 MB` HTML payload hurts initial parse/LCP (lab not run) |
| **Assessed Subtotal** | **75** | **48 / 75 (64%)** | — | **Maturity: Developing** *(25 pts Not Assessed — GSC/KW/Backlinks)* |

---

## 7. Phased Implementation Roadmap (For Approval Only — No Edits Made)

- **Phase 1 — Critical Fixes:** Fix the **`33` URLs missing `tag=pullcart-20` (`AFF-001`)**; verify GSC via **URL prefix → HTML tag** and submit `sitemap.xml` (`INDEX-002`).
- **Phase 2 — Technical Foundations:** Clean up **`32` stale `product/` directories** and add `301` redirects in `vercel.json` (`INDEX-001`); externalize `CATS` JSON out of `index.html` into a cacheable `data/catalog.json` (`TECH-001`).
- **Phase 3 — Product & Category Optimization:** Expand descriptions on top-priority products from `<120` chars to helpful 300+ char buying summaries (`PROD-001`); continue Toys cleanup (`Batches 16–37`) using US ZIP code; diversify non-Toys categories (`CAT-001`).
- **Phase 4 — Keyword & Content Growth:** Connect GSC + Semrush/Ahrefs to build buying guides, comparison hubs, and category landing pages.
- **Phase 5 — Authority & International Growth:** Add UK-storefront (`amazon.co.uk`) OneLink/localization evaluation (`INTL-001`) and earn editorial product-roundup links.
- **Phase 6 — Measurement:** Track outbound Amazon clicks as GA4 events via `GTM-N565FMGN` and monitor monthly 404s/availability.

---

## 8. Finding Register

| Finding ID | Area | URL / File | Issue or Opportunity | Evidence | Severity | Confidence | Recommended Action |
|---|---|---|---|---|---|---|---|
| `AFF-001` | Affiliate | `index.html` (`CATS`) | `33` products missing `tag=pullcart-20` | Python audit (2026-12-25) | **High** | High | Audit & append `?tag=pullcart-20` (after approval) |
| `INDEX-002` | Indexation | GSC / `pullcart.store` | GSC ownership unverified (DNS TXT mismatch) | Owner error + live `curl` (2026-12-24) | **High** | High | Verify via URL prefix → HTML tag & submit `sitemap.xml` |
| `PROD-001` | Content | `index.html` (`CATS`) | `1,373 / 1,542` (`89%`) notes `<120` chars (avg `108`) | Python audit (2026-12-25) | **High** | High | Enrich high-priority product descriptions & buying guides |
| `TECH-001` | Performance | `index.html` | `1.24 MB` inline HTML payload | Python audit (2026-12-25) | **High** | High | Split `CATS` into cacheable JSON file |
| `INDEX-001` | Indexation | `product/` vs `sitemap-products.xml` | `32` stale/orphan dirs (`1,574` vs `1,542`) | Python audit (2026-12-25) | Medium | High | Remove stale dirs & add `301` redirects in `vercel.json` |
| `UX-001` | Images | `index.html` (`CATS`) | `74` `PULLCART Cutout` items lack `image`/`gallery` fields | Python audit (2026-12-25) | Medium | High | Verify `v2-<visual>.webp` assets render with HTTP `200` |
| `PROD-002` | Data | `index.html` (`CATS`) | Only `45 / 1,542` (`2.9%`) have recorded `bought` signal | Python audit (2026-12-25) | Medium | High | Continue US-ZIP batched verification |
| `CAT-001` | Architecture | `index.html` (`toys`) | `Toys` = `919 / 1,542` (`59.6%`) of total catalog | Python audit (2026-12-25) | Medium | High | Balance growth in Beauty, Home, Kitchen, Electronics |
| `INTL-001` | International | Outbound links | No UK `amazon.co.uk` storefront routing | Code inspection (2026-12-25) | Low | Medium | Evaluate Amazon OneLink for UK traffic |

*Audit complete — no website files, products, redirects, or deployments were modified.*
