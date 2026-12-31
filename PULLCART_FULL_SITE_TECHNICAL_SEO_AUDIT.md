# PULLCART — Prompt 05: Full-Site Technical SEO Audit

**Date:** 2026-12-31 | **Repository Scope:** `1542` active products, `11` categories, `1574` `product/` dirs
- `sitemap-products.xml`: `1,542` URLs (exact match to active `CATS`).
- Stale `product/` directories: **`32`** (`PULLCART_REDIRECT_AND_404_REGISTER.csv`).
- Duplicate ASINs/IDs: **`0`**.
- `index.html` size on `feat/externalize-cats-json`: **`164,391` bytes** (`-87%` vs `1.24 MB` on `main`).
- Multiple `<h1>` tags in SPA source: **`9`** (should render one clear `<h1>` per active route).
- External live HTTP crawl of all `1,542` URLs: **Not run** (repo-level check complete).
