# PULLCART — Prompt 02: Build & Test Commands

- Rebuild static SEO pages & sitemaps: `python scripts/build_seo.py`
- Verify sitemap count: `1,542` product URLs in `sitemap-products.xml`
- Production deploy (only after approval): `npx --yes vercel deploy --prod --yes --archive=tgz`
