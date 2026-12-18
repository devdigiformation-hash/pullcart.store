# RESEARCH_AGENT_ARCHITECTURE.md — Modular Agent Design

- `research_agent/source_connectors/` — Firecrawl, Google Search, Shopify JSON, future PA-API/eBay adapters
- `research_agent/trend_research/` — Google Trends, Pinterest, TikTok/YouTube/Reddit signal collectors
- `research_agent/marketplace_research/` — Amazon USA (70%) & eBay (30%) exact-match verifiers
- `research_agent/product_identity/` — GTIN/ASIN/ePID normalization & deduplication
- `research_agent/scoring/` — 100-point transparent opportunity & confidence scorer
- `research_agent/seo_audit/` — SEO, AEO, GEO & JSON-LD validators
- `research_agent/catalogue_export/` — Safe draft JSON/CSV exporter for `index.html` `CATS`
- `reports/` — Audit reports, run logs, and resumable checkpoints
