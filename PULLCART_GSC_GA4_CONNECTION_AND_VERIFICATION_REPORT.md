# PULLCART — GSC, GA4 & GTM Connection and Verification Report

**Date:** 2026-12-25  
**Status:** GTM & GSC meta tag **VERIFIED LIVE** · GA4 Measurement ID & DebugView **BLOCKED — OWNER ACTION REQUIRED**

## Verified Findings
- **GTM Container:** `GTM-N565FMGN` present in `index.html` and static product pages.
- **Hardcoded GA4 Measurement ID (`G-...`):** **None found** in `index.html` (`GA4_IDS = []`). GA4 must be configured inside GTM container `GTM-N565FMGN`.
- **GSC Meta Tag:** `<meta name="google-site-verification" content="n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4" />` verified live on `https://www.pullcart.store/`.
- **GSC API / OAuth Access in Antigravity:** Not connected (`NOT VERIFIED — ACCESS UNAVAILABLE`).

## Required GTM Events (Ready to Configure Inside `GTM-N565FMGN`)
1. `view_item` — fire on product detail page view (`/product/<slug>/`), parameters: `product_id`, `item_name`, `category`, `merchant`.
2. `click_amazon` — fire ONLY on clicks matching `a[href*="amazon."]` (exclude `ebay.com` and internal links), parameters: `product_id`, `destination_domain`, `page_location`.
3. `click_ebay` — separate event for `a[href*="ebay.com"]` so eBay clicks are never miscounted as Amazon clicks.

## Owner Action Needed
1. Add the GA4 Measurement ID (`G-XXXXXXXXXX`) inside GTM container `GTM-N565FMGN` and verify `view_item` / `click_amazon` in **GA4 DebugView**.
2. Share read-only GSC query/indexing CSV export (or add least-privilege user access) to complete root-cause analysis.
