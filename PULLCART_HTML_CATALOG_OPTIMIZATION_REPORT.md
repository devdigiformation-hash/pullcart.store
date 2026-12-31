# PULLCART — HTML Catalog Optimization Report

**Date:** 2026-12-25  
**Branch (Isolated Test):** `feat/externalize-cats-json` *(NOT merged to `main`, NOT deployed to Vercel)*  
**Status:** **IMPLEMENTED & TESTED IN ISOLATION — AWAITING OWNER APPROVAL FOR DEPLOYMENT**

## 1. Original vs. Proposed Architecture
- **Original:** `const CATS = [...];` (`1,082,878` bytes) was embedded inline inside `index.html` (`1,244,872` bytes), forcing browsers to re-download and re-parse the entire catalog on every homepage load without separate asset caching.
- **Proposed:** Extracted `CATS` verbatim into **`/data/catalog.js`** loaded synchronously right before the main inline app script via `<script src="/data/catalog.js"></script>`. Zero async race conditions, zero blank-page risk, and Vercel CDN can independently cache & Brotli/Gzip-compress `/data/catalog.js`.

## 2. Before / After File Sizes (**Verified**)
| File | Before | After | Change |
|---|---:|---:|---|
| `index.html` | **`1,244,872` bytes** (~1.24 MB) | **`162,060` bytes** (~162 KB) | **`-87.0%` (`-1,082,812` bytes)** |
| `data/catalog.js` | *(did not exist)* | **`1,082,955` bytes** (~1.08 MB) | New cacheable JS asset |

## 3. Files Changed (On Isolated Branch `feat/externalize-cats-json`)
1. `data/catalog.js` — Created with verbatim `const CATS = [...];` (`11` categories, `1,542` products).
2. `index.html` — Removed inline `CATS` JSON and added `<script src="/data/catalog.js"></script>` immediately before the enclosing `<script>` block.
3. `scripts/build_seo.py` — Updated loader to read `data/catalog.js` when present (with safe fallback to `index.html`).

## 4. Product, Category & SEO Prerender Integrity Verification (**Verified**)
- **Categories preserved:** **`11 / 11`**
- **Products preserved:** **`1,542 / 1,542`** (`100%` identical JSON payload)
- **`scripts/build_seo.py` output:**
  `Generated: 7 pages, 12 category pages, 1542 product pages, 404.html, 4 XML sitemaps, robots.txt`
- **URLs, canonicals, JSON-LD, `pullcart-20` tags, `GTM-N565FMGN`, GSC meta tag:** **100% unchanged**.

## 5. Rollback Instructions
If anything ever needs to be reverted:
```powershell
git checkout main
git branch -D feat/externalize-cats-json
```
Zero production state was affected because `main` was untouched and Vercel was not deployed.

## 6. Final Recommendation
**APPROVE FOR MERGE & DEPLOY** — This change reduces `index.html` by **`87.0%`** with zero functional changes, zero risk to static SEO pages, and instant rollback. Note: confirm `git merge feat/externalize-cats-json` + Vercel deploy only after owner approval.
