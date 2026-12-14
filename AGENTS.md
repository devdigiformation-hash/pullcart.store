# PULLCART Repository Instructions

Before making any change to this repository, read [RULES.md](./RULES.md) in full.

## Project Structure
- `index.html` — Main HTML document shell (cloned from `PULLCART.html`)
- `styles/main.css` — All layout, responsive, and standing visual-rule styles
- `scripts/muse-shopping.js` — Muse Shopping integration bridge (keep unchanged)
- `scripts/catalog.js` — `CATS` (12 categories, 227 picks), `PRODUCTS`, `CAT_ALT`, `HERO_TILES`, `COLLECTIONS`
- `scripts/app.js` — Region filtering, category menu layout, views, search, wishlist, compare, hash router, and graceful missing-asset fallback
- `assets/media/` — Extracted logo, favicon, hero orbit tiles, and category hero artwork
- `assets/` — Drop-in location for `v2-<visual>.webp` product cutouts and remaining category hero images
- `PULLCART.html` — Original source HTML snapshot provided by the owner
- `vercel.json` — Vercel static hosting headers & config

## Update Workflow
1. Preserve all CSS/JS rule comments and `RULES.md` invariants.
2. When adding real product listings from Amazon, eBay, or Daraz, follow both **Standing Product-Image Rule** and **Standing Product-Page Completeness Rule** in `RULES.md`.
3. Never hardcode product prices or commit API tokens/secrets.
4. Test locally across desktop and mobile viewports before pushing to `main` (which deploys automatically via Vercel GitHub integration).
