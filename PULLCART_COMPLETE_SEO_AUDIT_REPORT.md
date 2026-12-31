# PULLCART.STORE — Complete A–Z SEO, Technical & Organic Traffic Diagnostic Audit

**Website:** https://www.pullcart.store/  
**Audit Date:** 2026-12-31  
**Audit Mode:** **AUDIT ONLY — zero website files modified, zero deploys, zero rewrites.**  
**Local Working Branch:** `feat/externalize-cats-json` (based on `main` commit `1075cc9da`, not yet merged/deployed to production)  
**Live Production Status:** `https://www.pullcart.store/` (`HTTP/1.1 200 OK`), `sitemap.xml` (`HTTP/1.1 200 OK`), `robots.txt` (`HTTP/1.1 200 OK`)

---

## 1. Executive Summary

PullCart is a static + single-file SPA Amazon affiliate catalog (**`1,542` active products**, **`11` categories**, **`76` subcategories**) hosted on Vercel with clean XML sitemaps, `robots.txt`, canonicals, JSON-LD, `GTM-N565FMGN`, a live GSC HTML verification meta tag, Amazon Associate disclosure, `rel="sponsored nofollow noopener"`, and **`0` duplicate ASINs/IDs/names**.

**Why organic search traffic is likely low/absent (Confirmed vs. Unverified):**
1. **Confirmed:** Production `index.html` (`main` branch) still embeds the **`1.24 MB` inline `CATS` JSON** (already reduced **-87%** to `164 KB` on the unmerged local branch `feat/externalize-cats-json` via `data/catalog.js`).
2. **Confirmed:** **`32` stale/orphan `product/` directories** (`1,574` dirs on disk vs `1,542` active products) remain without `301` redirects.
3. **Confirmed:** **`1,373 / 1,542` (`89.0%`)** product JSON `note` fields are `<120` chars (avg `108` chars; rendered static pages average `~660` words via template boilerplate), creating weak buyer-decision differentiation vs. Amazon & major publishers.
4. **Confirmed:** **No hardcoded GA4 Measurement ID (`G-...`)** exists in `index.html`; `click_amazon` and `view_item` outbound-click events are **not verified** in GA4 DebugView.
5. **Confirmed:** **`33` outbound links are `ebay.com`** (correctly NOT tagged with `pullcart-20`, but lacking eBay Partner Network tracking).
6. **Confirmed:** **Severe category imbalance** — `Toys & Hobbies` (`919` items) represents **`59.6%`** of the catalog.
7. **Confirmed:** **No UK (`amazon.co.uk`) storefront routing / OneLink** or localized buying guides yet.
8. **Not Verified (Access Unavailable):** Live **GSC** clicks/impressions/indexing exclusions, **GA4** organic sessions, **Semrush/Ahrefs** full-site backlink/keyword databases, and **CrUX field Core Web Vitals**.

---

## 2. Website & Codebase Overview

- **Architecture:** Static pre-rendered HTML pages (`scripts/build_seo.py` → `product/<slug>/index.html`, `category/<slug>/index.html`, `sitemap*.xml`, `robots.txt`, `404.html`) paired with a single-file SPA shell (`index.html`).
- **Hosting:** Vercel static hosting (`vercel.json` with `trailingSlash: true`).
- **Data Source:** `const CATS = [...]` — inline in `main` (`1,244,872` bytes `index.html`), externalized to `data/catalog.js` (`1,082,957` bytes) on branch `feat/externalize-cats-json` (`164,391` bytes `index.html`).
- **Affiliate System:** `https://www.amazon.com/dp/<ASIN>?tag=pullcart-20` on Amazon links (`1,509 / 1,509` compliant); `33` `ebay.com` links without Amazon tags.

---

## 3. URL Inventory & Technical SEO Snapshot (**Verified**)

- **Active Products:** `1,542` (`sitemap-products.xml`: `1,542` URLs)
- **Categories:** `11` main categories (`sitemap-categories.xml`: `12` URLs incl. index)
- **Core Pages:** `7` URLs (`sitemap-pages.xml`: `7`)
- **Stale `product/` Directories:** `32` (`1,574` dirs vs `1,542` active products)
- **Canonical / Meta / Schema / Disclosure / `rel="sponsored"`:** Verified present on inspected static product template (`1-10-brushless-carbon-fiber-rc-rally-cars-b0drc6m55b/index.html`).
- **Homepage `<h1>`:** `9` `<h1>` elements in SPA source (`index.html`) — Semrush's "missing H1" warning was a false positive; real issue is multiple H1s in the SPA shell.
- **Duplicates:** `0` duplicate ASINs, `0` duplicate IDs, `0` duplicate names.
- **`llms.txt`:** Absent (low priority; not a Google ranking requirement).

---

## 4. Product, Category, International & Affiliate Findings

- **Product Distribution:** `electronics` (`51`), `gaming` (`38`), `home` (`88`), `kitchen` (`66`), `women` (`85`), `men` (`72`), `beauty` (`111`), `fitness` (`49`), `auto` (`36`), `toys` (`919` — **`59.6%`**), `sports` (`27`).
- **Product Quality Gaps:** `1,373` short JSON `note` fields (`<120` chars); `74` `PULLCART Cutout` items lack `image`/`gallery` fields in JSON (relying on local `v2-<visual>.webp`); only `45 / 1,542` (`2.9%`) have a recorded `"bought in past month"` signal.
- **International (US/UK):** Global copy live, but no UK `amazon.co.uk` storefront routing / OneLink / localized `hreflang` pages.
- **Affiliate Compliance:** `pullcart-20` verified on all `1,509` Amazon URLs; `"As an Amazon Associate I earn from qualifying purchases."` live site-wide; `33` `ebay.com` links need EPN (never `pullcart-20`).

---

## 5. Tools & Data Access Limitations

- **Accessible & Used:** Local repo inspection, Python automated checks on all `1,542` products & `1,574` `product/` dirs, Git inspection, live `curl` HTTP status checks (`2026-12-31`).
- **Not Accessible (`Not verified`):** Google Search Console Search Analytics & Page Indexing API, GA4 live sessions & DebugView, Semrush/Ahrefs full-site backlink & US/UK keyword volume databases, CrUX field Core Web Vitals, and live Amazon Associates commission reports.

---

## 6. Priority Action Table

| Priority | Issue | Classification | Evidence | Affected URLs / Files | Recommended Fix | Verification |
|---|---|---|---|---|---|---|
| **Critical** | GA4 Measurement ID & `click_amazon` / `view_item` unverified | Confirmed | `GA4_IDS = []` in `index.html`; `GTM-N565FMGN` live | `index.html`, GTM container | Configure GA4 tag + `click_amazon` / `click_ebay` / `view_item` inside `GTM-N565FMGN` | GA4 DebugView + Realtime test |
| **High** | `1.24 MB` inline `CATS` JSON on live `main` | Confirmed | `main`: `1,244,872` B vs branch `feat/externalize-cats-json`: `164,391` B | `index.html`, `data/catalog.js` | Approve & merge `feat/externalize-cats-json` + deploy to Vercel | Live transfer size + rendering test |
| **High** | Thin/templated product `note` fields (`89% <120` chars) | Confirmed | Python audit (`avg 108` chars; `1,373` items) | `CATS` & `product/*/index.html` | Enrich priority Beauty/Fragrance/Home pages with unique buyer value | Manual + GSC CTR/engagement review |
| **High** | No buying guides / comparison hubs | Confirmed | Repo audit (`0` editorial guides) | `/guides/` (proposed) | Build US/UK commercial buying guides from real keyword data | GSC impressions & outbound clicks |
| **High** | `33` `ebay.com` links unmonetized | Confirmed | Python audit (`33` non-Amazon URLs) | Electronics/Gaming/Home/etc. | Set up EPN tracking (never add `pullcart-20`) | Click destination & EPN report |
| **Medium** | `32` stale `product/` directories | Confirmed | `1,574` dirs vs `1,542` active | `product/*/` (listed in `PULLCART_STALE_PRODUCT_URL_REDIRECT_AUDIT.md`) | Review GSC/backlinks, then `301` redirect or remove | HTTP `301` / `404` check |
| **Medium** | Multiple `<h1>` elements in SPA shell | Confirmed | `9` `<h1>` tags in `index.html` | `index.html` | Ensure one primary `<h1>` per rendered view | Live DOM inspection |
| **Medium** | `Toys` over-concentration (`59.6%`) | Confirmed | `919 / 1,542` items in `toys` | `toys` category | Continue Toys audit (`Batches 16–37`) + expand Beauty/Home/Kitchen | Category distribution check |
| **Medium** | No UK `amazon.co.uk` routing / OneLink | Confirmed | Code audit | Outbound Amazon links | Evaluate Amazon OneLink for UK visitors | UK destination test |
| **Low** | Live GSC/GA4/backlink data unavailable | Not verified | No API/OAuth access | External accounts | Export GSC/GA4 CSVs or grant read-only access | Baseline report update |

*Audit complete — zero website files, metadata, links, redirects, or deployments were modified.*
