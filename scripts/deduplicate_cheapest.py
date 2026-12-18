#!/usr/bin/env python3
"""
Consolidates all detected duplicate/multi-seller product groups in index.html
to the single cheapest verified in-stock Amazon/eBay offer using live
amazon-com products/prices results, removes duplicate product records,
interleaves type visuals to prevent adjacent identical cards, and logs
every change to reports/dedup_audit_log.json.
"""
import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEPS_DIR = r"C:\Users\user\.gemini\antigravity\brain\5a39c9e2-cd21-4b57-b9d5-03cdff5f69d7\.system_generated\steps"


def load_live_prices():
    prices = {}
    for sid in ["1038", "1041", "1042"]:
        p = os.path.join(STEPS_DIR, sid, "output.txt")
        with open(p, "r", encoding="utf-8") as f:
            d = json.load(f)
        for call in d.get("data", {}).get("alexandria", []):
            for row in call.get("data", {}).get("results", []):
                asin = row.get("asin")
                if not asin:
                    continue
                pr = row.get("price") or {}
                amt = pr.get("amount")
                in_stock = row.get("in_stock")
                seller = row.get("seller")
                prices[asin] = {
                    "amount": float(amt) if amt is not None else None,
                    "in_stock": in_stock,
                    "seller": seller,
                }
    return prices


def main():
    prices = load_live_prices()
    print(f"Loaded live prices for {len(prices)} ASINs")

    with open(os.path.join(ROOT, "reports", "dup_audit_groups.json"), "r", encoding="utf-8") as f:
        groups = json.load(f)

    remove_ids = set()
    group_decisions = []

    for g in groups:
        scored = []
        for row in g:
            m = re.search(r"/dp/([A-Z0-9]{10})", row["url"])
            asin = m.group(1) if m else None
            info = prices.get(asin, {}) if asin else {}
            amt = info.get("amount")
            in_stock = info.get("in_stock")
            # Sort key: in_stock True first, then lowest verified price, then price present before None
            stock_rank = 0 if in_stock is True else (1 if in_stock is None else 2)
            price_rank = amt if amt is not None else 999999.0
            scored.append((stock_rank, price_rank, asin, info.get("seller"), row))

        scored.sort(key=lambda x: (x[0], x[1]))
        winner = scored[0]
        losers = scored[1:]
        for l in losers:
            remove_ids.add(l[4]["id"])

        group_decisions.append({
            "kept": {
                "id": winner[4]["id"],
                "name": winner[4]["name"],
                "url": winner[4]["url"],
                "asin": winner[2],
                "verified_price_usd": winner[1] if winner[1] < 999999.0 else None,
                "in_stock": prices.get(winner[2], {}).get("in_stock") if winner[2] else None,
                "seller": winner[3],
            },
            "removed": [
                {
                    "id": l[4]["id"],
                    "name": l[4]["name"],
                    "url": l[4]["url"],
                    "asin": l[2],
                    "verified_price_usd": l[1] if l[1] < 999999.0 else None,
                }
                for l in losers
            ],
        })

    # Update index.html CATS
    index_path = os.path.join(ROOT, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        html = f.read()
    m = re.search(r"const CATS\s*=\s*(\[.*?\]);", html, re.S)
    cats = json.loads(m.group(1))

    before_total = sum(len(c["products"]) for c in cats)
    for c in cats:
        kept = [p for p in c["products"] if p["id"] not in remove_ids]
        # Interleave by visual so adjacent cards don't repeat the same TYPE VISUAL
        buckets = {}
        order = []
        for p in kept:
            v = p.get("visual", "")
            if v not in buckets:
                buckets[v] = []
                order.append(v)
            buckets[v].append(p)
        interleaved = []
        while True:
            added = False
            for v in order:
                if buckets[v]:
                    interleaved.append(buckets[v].pop(0))
                    added = True
            if not added:
                break
        c["products"] = interleaved

    after_total = sum(len(c["products"]) for c in cats)
    new_json = json.dumps(cats, ensure_ascii=False, separators=(",", ":"))
    with open(index_path, "w", encoding="utf-8") as f:
        f.write(html[:m.start(1)] + new_json + html[m.end(1):])

    # Remove stale product/<id> directories before rebuilding
    prod_dir = os.path.join(ROOT, "product")
    removed_dirs = 0
    for rid in remove_ids:
        target = os.path.join(prod_dir, rid)
        if os.path.isdir(target):
            shutil.rmtree(target)
            removed_dirs += 1

    # Compute exact Toys & overall stats
    amz = sum(1 for c in cats for p in c["products"] if "amazon." in p.get("url", ""))
    ebay = sum(1 for c in cats for p in c["products"] if "ebay." in p.get("url", ""))
    toys_subs = {}
    for c in cats:
        if c["slug"] == "toys":
            for p in c["products"]:
                toys_subs[p["sub"]] = toys_subs.get(p["sub"], 0) + 1

    audit_log = {
        "before_total": before_total,
        "after_total": after_total,
        "removed_count": before_total - after_total,
        "removed_product_dirs": removed_dirs,
        "groups_consolidated": len(group_decisions),
        "amazon_count": amz,
        "amazon_pct": round(amz / after_total * 100, 1),
        "ebay_count": ebay,
        "ebay_pct": round(ebay / after_total * 100, 1),
        "per_category": {c["slug"]: len(c["products"]) for c in cats},
        "toys_subcategories": toys_subs,
        "decisions": group_decisions,
    }
    with open(os.path.join(ROOT, "reports", "dedup_audit_log.json"), "w", encoding="utf-8") as f:
        json.dump(audit_log, f, indent=2)

    print(f"Before: {before_total} | After: {after_total} | Removed: {before_total - after_total}")
    print(f"Amazon: {amz} ({audit_log['amazon_pct']}%) | eBay: {ebay} ({audit_log['ebay_pct']}%)")
    print("Per category:", audit_log["per_category"])
    print("Toys subcategories:", toys_subs)


if __name__ == "__main__":
    main()
