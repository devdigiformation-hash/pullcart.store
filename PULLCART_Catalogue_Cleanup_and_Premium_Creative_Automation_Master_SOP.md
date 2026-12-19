# PULLCART — CATALOGUE CLEANUP, PRODUCT RETENTION & PREMIUM CREATIVE AUTOMATION
## Permanent Master SOP for Antigravity / Integravity

**Document status:** Master operating instructions  
**Project:** PULLCART — https://www.pullcart.store/  
**Execution model:** Research first → classify → protect approved products → remove only genuinely worthless products → rebuild retained product creatives one by one → full SEO/AEO/GEO validation.  
**Important:** This SOP authorizes a staged catalogue project, not reckless bulk deletion or unreviewed publishing.

---

## 1. PRIMARY OBJECTIVE
Transform the existing PULLCART catalogue into a carefully researched, commercially worthwhile, visually consistent, search-optimized product-discovery and affiliate catalogue.

- Primary website: `https://www.pullcart.store/`
- Primary markets: USA and UK, with wider international discovery where relevant.
- Marketplace strategy: ~70% Amazon / ~30% eBay (no Daraz or Pakistan-local marketplace logic without authorization).
- PULLCART is an affiliate/product-discovery website, not the manufacturer, retailer, warehouse, seller or fulfilment provider.

---

## 2. NON-NEGOTIABLE PRODUCT PROTECTION RULES

### 2.1 Protected bangles / choodiyan
- **PROTECTED — DO NOT TOUCH.** Never delete, archive, deactivate, replace, rewrite, redesign, regenerate, reassign or overwrite their existing product records or completed creative assets.
- Do not classify them as worthless merely because a marketplace listing has weak data or missing sales figures.

### 2.2 Protected RC Trucks
- **PROTECTED — DO NOT DELETE OR DEACTIVATE.** Preserve their product records, category associations, URLs and existing purchase-link configuration.
- RC Cars and diecast products are not automatically protected by this clause unless separately identified in the protected manifest or explicitly protected by the owner.

### 2.3 Other owner-approved completed assets
- Products that already have complete owner-approved PULLCART-branded creative packages are classified as `EXISTING_CREATIVE_REVIEW` and preserved until separately assessed.

---

## 3. PHASE ZERO — BACKUP, INVENTORY AND SAFETY
1. Inspect the actual production website, source repository, storage and deployment process.
2. Export a complete readable catalogue snapshot (`backups/`).
3. Record current product counts by category and status (`reports/PULLCART_CATALOGUE_BASELINE.md`).
4. Create a protected-products manifest (`reports/PULLCART_PROTECTED_PRODUCTS_MANIFEST.csv`).
5. Create an immutable audit log (`reports/PULLCART_AUDIT_LOG.jsonl`).
6. Do not change the live site until inventory, backup, and classification reports are ready.

---

## 4. PHASES ONE TO THREE — INVENTORY, SCORING & CLASSIFICATION
- Inspect every product across all categories (`index.html` `CATS`).
- Score products transparently on evidence-backed dimensions (demand/search interest, marketplace momentum, brand credibility, value, seller trust, uniqueness, affiliate availability, SEO opportunity). Missing metrics are marked unavailable, not silently scored as zero.
- Classify every product into exactly one primary state:
  - `PROTECTED`
  - `EXISTING_CREATIVE_REVIEW`
  - `KEEP — STRONG`
  - `KEEP — EVERGREEN`
  - `KEEP — NICHE/COLLECTIBLE`
  - `KEEP — SEASONAL`
  - `KEEP — CONTENT OPPORTUNITY`
  - `REMOVE CANDIDATE — NO DEMAND/VALUE`
  - `REMOVE CANDIDATE — LOW QUALITY/TRUST`
  - `REMOVE CANDIDATE — UNAVAILABLE/INVALID`
  - `REVIEW — INSUFFICIENT EVIDENCE`
- Present `reports/PULLCART_REMOVAL_APPROVAL_LIST.md` first. **Do not delete or archive any product without owner approval.**

---

## 5. PHASES FOUR TO TEN — EXECUTION AFTER APPROVAL
- **Phase Four:** Freeze approved retained catalogue, deduplicate proven duplicates, and generate a resumable product work queue.
- **Phase Five:** Research exact product image sources and verify rights (`IMAGE RIGHTS BLOCKED` if uncertain — never feed Amazon Program Content into AI models without license/permission).
- **Phase Six:** Generate 1:1 (`1080×1080`) and 9:16 (`720×1280`+) PULLCART creatives using Nano Banana (`image-generator`), with **pixel-exact overlay of the official transparent PULLCART logo** and strict product-preservation lock.
- **Phase Seven:** Full A–Z SEO, AEO, and GEO optimization (`scripts/build_seo.py`).
- **Phase Eight:** Affiliate link (`?tag=pullcart-20`) and marketplace validation.
- **Phase Nine:** Controlled, resumable one-by-one execution with checkpoints.
- **Phase Ten:** Final website QA and all 12 required verification reports (`reports/`).
