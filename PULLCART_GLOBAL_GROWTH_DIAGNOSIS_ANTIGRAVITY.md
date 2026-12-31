# PULLCART — Global Organic Customer & Affiliate Sales Growth Diagnosis (`ANTIGRAVITY`)

**Website:** https://www.pullcart.store/  
**Date:** 2026-12-25  
**Mode:** **Phase 1 — Research & Evidence Reconciliation Only** (zero production edits, deletions, redirects, or deployments made).  
**Latest Commit:** `1075cc9da` (`main`) · **Active Catalog:** **`1,542` products across `11` categories**

---

## 1. Evidence Reconciliation Matrix (Antigravity vs. Muse vs. Semrush)

| Claim / Prior Finding | Status | Verified Live Evidence (2026-12-25) |
|---|---|---|
| `33` product URLs missing `tag=pullcart-20` | **DISPUTED (False Positive)** | All `33` checked sample URLs are **`ebay.com`** listings (e.g. `sony-wh1000xm5-black`, `steam-deck-oled-512`, `ps5-slim-disc`, `dyson-v11-complete-refurb`), **not Amazon**. Do **NOT** append `?tag=pullcart-20` to eBay URLs. Instead, configure **eBay Partner Network (EPN)** tracking once approved. |
| Semrush: "Homepage missing H1" | **DISPUTED** | `index.html` contains **`9` `<h1>` tags** in the SPA source (`"Every cart.One universe."`, `"Eleven worlds"`, etc.). The real issue is **multiple `<h1>` elements** in one SPA shell, not zero H1s. |
| `1,373` short `note` fields `<120` chars = thin pages | **PARTIALLY CONFIRMED** | Internal JSON `note` fields are indeed short & templated (sample: `85` chars: `"Verified Amazon listing in Audio. Confirm exact specifications and variant on Amazon."`), **but** the rendered static product page has **`660` visible words** (specs, navigation, related items, disclosure). The real gap is **unique buyer-decision value**, not raw word count. |
| `32` stale/orphan `product/` dirs (`1,574` vs `1,542`) | **CONFIRMED** | Exactly **`32`** stale directories match recently removed Toys items (e.g. `b0hc6j156q`, `b0dt4yt3vt`, `b0gzz6yvwz`, `b09yh8wh7v`, `b0cqz6kf95`). Do not delete until GSC/backlink/301 impact check is complete. |
| `llms.txt` missing | **CONFIRMED** | File does not exist at repo root (`LLMS_TXT_EXISTS: False`). Low priority; not a Google ranking requirement. |
| `1,542` active products vs Muse's `1,560` | **CONFIRMED (Snapshot Timing)** | Difference reflects recent Toys cleanup commits (`951 → 939 → 919`) plus newly added fragrances (`B0H7BJLMBS`, `B075763KLL`). |
| `0` duplicate ASINs / IDs / names | **CONFIRMED** | Live `CATS` audit verified `0` duplicates. |
| `GTM-N565FMGN` & GSC meta tag present | **CONFIRMED** | Both verified in `index.html`; live `https://www.pullcart.store/` serves `<meta name="google-site-verification" content="n0ksalwH6OS6RNcD8UfY5Lozu4GWkxBeL5324exkpO4" />`. |
| GSC ownership verified | **NOT VERIFIED** | Owner's GSC attempt used **Domain name provider (DNS TXT)** instead of **URL prefix → HTML tag**. Needs owner action before real Google query/impression data is accessible. |
| Semrush `96%` Site Health / `N/A` traffic | **LIMITED SNAPSHOT** | Only `10` URLs crawled out of `1,542+`. `N/A` does not prove zero traffic — it means no dashboard estimate was returned. |

---

## 2. Executive Business Dashboard — What Is Actually Stopping Growth?

1. **What is stopping Google visibility?**
   - **Unverified GSC property** (`NOT VERIFIED`) prevents submitting/monitoring `sitemap.xml` and seeing real indexing exclusions.
   - **High proportion of templated product copy** (`89%` of product `note` fields `<120` chars) offers limited differentiation vs. Amazon and major publishers.
   - **Heavy catalog skew** (`Toys & Hobbies` = `919 / 1,542` = **`59.6%`**) + **`1.24 MB`** inline `index.html` payload.
2. **What is stopping qualified clicks?**
   - No verified **GSC query/CTR** baseline yet and no **buying guides / comparison hubs** capturing commercial-investigation searches (`"best X for Y"`, `"X vs Y"`).
3. **What is stopping Amazon outbound clicks?**
   - Outbound **`click_amazon` GA4 event tracking** has not been verified in GA4 reporting yet.
   - No **UK (`amazon.co.uk`) storefront routing / OneLink** for UK organic visitors.
4. **What is stopping attributable affiliate sales?**
   - **`33` `ebay.com` items** currently have no eBay Partner Network (EPN) affiliate parameter.
   - Some catalog items still need live **US-ZIP availability** verification (`Batches 16–37` in Toys remain).
5. **Top 5 Highest-Impact Actions (Pending Approval — No Edits Made)**
   1. **Verify GSC (`https://www.pullcart.store/` → URL prefix → HTML tag) & submit `sitemap.xml`** (`P0`).
   2. **Configure `click_amazon` + `view_item` GA4 events via `GTM-N565FMGN`** (`P0`).
   3. **Do NOT append `pullcart-20` to the `33` eBay links** — either add EPN tracking or keep cleanly separated (`P0`).
   4. **Externalize `CATS` JSON out of `index.html` (`1.24 MB`)** into a cacheable JSON file and clean up the **`32` stale `product/` directories** with `301` redirects (`P1`).
   5. **Build 5–10 high-intent Beauty/Fragrance & Home buying guides** targeting verified US/UK commercial keywords with **5%–10%+** commission potential (`P1`).
6. **What data is still missing?**
   - Verified GSC clicks/impressions/indexing report, GA4 `google / organic` sessions & outbound-click events, Amazon Associates earnings/orders report by marketplace, and Semrush/Ahrefs US/UK keyword & backlink exports.

---

## 3. Commission & Approval Policy Reference (Next Additions)
- Preferred new additions: verified **5%–10%+** commission (always check exact marketplace & subcategory rate — never assume broad category rates).
- **4%–4.99%:** exception review only.
- **<4%:** avoid / reject by default unless explicitly approved.
- **Phase 1 rule locked:** Never add unavailable, `404`, no-price, or duplicate items — even if supplied by the owner.

*Report complete — zero production files, links, redirects, or deployments were modified.*
