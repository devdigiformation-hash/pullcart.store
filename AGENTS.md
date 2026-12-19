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
2. Follow [PULLCART_Catalogue_Cleanup_and_Premium_Creative_Automation_Master_SOP.md](./PULLCART_Catalogue_Cleanup_and_Premium_Creative_Automation_Master_SOP.md) as the master operating policy for catalogue cleanup, protected-product retention (bangles/choodiyan & RC Trucks), evidence-based classification, image-rights separation, pixel-exact logo lock, and resumable reporting.
3. For every new Amazon product URL, also read and follow [PULLCART_PRODUCT_AUTOMATION_SOP.md](./PULLCART_PRODUCT_AUTOMATION_SOP.md) in full (duplicate check, `pullcart-20` Special Link format, image-rights separation, `1080×1080` WebP `.custom-studio` standard, and `scripts/build_seo.py` regeneration).
3. When adding real product listings from Amazon, eBay, or Daraz, follow both **Standing Product-Image Rule** and **Standing Product-Page Completeness Rule** in `RULES.md`.
4. Never hardcode product prices or commit API tokens/secrets.
5. Test locally across desktop and mobile viewports before pushing to `main` (which deploys automatically via Vercel GitHub integration).
