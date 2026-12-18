# PULLCART_AUDIT.md — Website & Codebase Baseline Audit

- **Live Website**: `https://www.pullcart.store/` (Vercel static hosting, `vercel.json`)
- **Repository**: `https://github.com/devdigiformation-hash/pullcart.store` (`main` branch)
- **Architecture**: Zero-build static SPA (`index.html`, `styles/main.css`, `scripts/catalog.js`, `scripts/app.js`, `scripts/muse-shopping.js`).
- **Product Schema & Storage**: Products live in `CATS` JSON array inside `index.html` (`11` categories, `111` live products: `67` Amazon USA, `44` eBay, `0` Daraz). No external database or CMS API; updates are committed to `main` and deployed to Vercel.
- **Categories (11)**: Electronics, Computers & Gaming, Home & Living, Kitchen & Appliances, Women's Fashion, Men's Fashion, Beauty & Personal Care, Health & Fitness, Automotive & Motorbikes, Toys & Hobbies, Sports & Outdoors.
- **SEO & Indexing**: `PULLCART — Your Global Shopping Universe`, `robots.txt`, `sitemap.xml`, canonical URL, Open Graph, Twitter Card, and `WebSite` JSON-LD.
- **Affiliate State**: Non-affiliate / monetization pending (no fabricated tracking IDs; standard canonical Amazon/eBay URLs).
