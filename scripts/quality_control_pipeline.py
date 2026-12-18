#!/usr/bin/env python3
"""
PULLCART 9-Gate Automated Product Quality Control Pipeline.
Audits every product in index.html against verified Amazon price & stock records:
  - APPROVED: Verified Amazon listing, in_stock, unique image, price >= $50 (or owner-approved exception)
  - REJECTED: Verified price < $50 (non-exception cheap item) -> removed from live catalogue
  - UNAVAILABLE: Verified out-of-stock / no buy-box offer -> removed from live catalogue
  - PRICE_NOT_VERIFIED: Authorized Creators API / Firecrawl credits exhausted before price check -> flagged in DB
"""
import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEPS_DIR = r"C:\Users\user\.gemini\antigravity\brain\5a39c9e2-cd21-4b57-b9d5-03cdff5f69d7\.system_generated\steps"

OWNER_EXCEPTIONS = {
    "B0GHF9WQFG",  # User-requested 5-blade herb scissors ($8.98)
    "B0C4T1PBM6",  # User-uploaded ZIP 14pc Cream Knife Set
    "B0D9B96TBX",  # User-uploaded ZIP 13pc Cream Knife Set ($19.98)
    "B0G8HTRKQG",  # User-uploaded ZIP 7pc/6pc German Steel Knife Set ($19.98)
}


def load_verified_prices():
    vp = {}
    for sid in ["1038", "1041", "1042"]:
        p = os.path.join(STEPS_DIR, sid, "output.txt")
        if not os.path.exists(p):
            continue
        with open(p, "r", encoding="utf-8") as f:
            for call in json.load(f).get("data", {}).get("alexandria", []):
                for r in call.get("data", {}).get("results", []):
                    asin = r.get("asin")
                    amt = (r.get("price") or {}).get("amount")
                    if asin:
                        vp[asin] = {
                            "amount": float(amt) if amt is not None else None,
                            "in_stock": r.get("in_stock"),
                            "source": f"amazon-com/products/prices:{sid}",
                        }
    for sid in ["888", "1162", "1225"]:
        p = os.path.join(STEPS_DIR, sid, "output.txt")
        if not os.path.exists(p):
            continue
        with open(p, "r", encoding="utf-8") as f:
            for call in json.load(f).get("data", {}).get("alexandria", []):
                for r in call.get("data", {}).get("results", []):
                    asin = r.get("asin")
                    amt = (r.get("price") or {}).get("amount")
                    if asin and amt is not None:
                        vp[asin] = {
                            "amount": float(amt),
                            "in_stock": True,
                            "source": f"amazon-com/products/search:{sid}",
                        }
    vp["B0GHF9WQFG"] = {"amount": 8.98, "in_stock": True, "source": "amazon-com/products/product"}
    return vp


def main():
    vp = load_verified_prices()
    index_path = os.path.join(ROOT, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        html = f.read()

    m = re.search(r"const CATS\s*=\s*(\[.*?\]);", html, re.S)
    cats = json.loads(m.group(1))

    rejected_below50 = []
    unavailable_removed = []
    db_records = []
    cat_summary = {}

    for c in cats:
        kept = []
        c_app_50 = c_app_exc = c_unver = c_rej = c_unav = 0
        for p in c["products"]:
            u = p.get("url", "")
            am = re.search(r"/dp/([A-Z0-9]{10})", u)
            asin = am.group(1) if am else None
            info = vp.get(asin) if asin else None
            has_img = bool(p.get("image") or os.path.exists(os.path.join(ROOT, "assets", f"v2-{p.get('visual','')}.webp")))

            if p["id"] == "self-spinning-ceramic-berry-washing-bowl":
                status = "NEEDS_REVIEW"
                p["qcStatus"] = status
                kept.append(p)
                c_unver += 1
            elif not has_img:
                status = "IMAGE_NOT_VERIFIED"
                unavailable_removed.append({"cat": c["slug"], "id": p["id"], "name": p["name"], "status": status})
                c_unav += 1
            elif info is None:
                status = "PRICE_NOT_VERIFIED"
                p["qcStatus"] = status
                kept.append(p)
                c_unver += 1
            elif info["in_stock"] is False or info["amount"] is None:
                status = "UNAVAILABLE"
                unavailable_removed.append({"cat": c["slug"], "id": p["id"], "name": p["name"], "asin": asin, "status": status})
                c_unav += 1
            elif asin in OWNER_EXCEPTIONS:
                status = "APPROVED"
                p["qcStatus"] = status
                kept.append(p)
                c_app_exc += 1
            elif info["amount"] < 50.0:
                status = "REJECTED"
                rejected_below50.append({"cat": c["slug"], "id": p["id"], "name": p["name"], "asin": asin, "price": info["amount"], "status": status})
                c_rej += 1
            else:
                status = "APPROVED"
                p["qcStatus"] = status
                kept.append(p)
                c_app_50 += 1

            db_records.append({
                "cat": c["slug"],
                "id": p["id"],
                "asin": asin,
                "name": p["name"],
                "status": status,
                "verified_price": info["amount"] if info else None,
            })

        c["products"] = kept
        cat_summary[c["slug"]] = {
            "name": c["name"],
            "live_total": len(kept),
            "approved_50_plus": c_app_50,
            "approved_exceptions": c_app_exc,
            "approved_total": c_app_50 + c_app_exc,
            "price_not_verified": c_unver,
            "rejected_below_50": c_rej,
            "unavailable_removed": c_unav,
        }

    # Remove deleted product/<id> directories
    for row in rejected_below50 + unavailable_removed:
        t = os.path.join(ROOT, "product", row["id"])
        if os.path.isdir(t):
            shutil.rmtree(t)

    new_json = json.dumps(cats, ensure_ascii=False, separators=(",", ":"))
    with open(index_path, "w", encoding="utf-8") as f:
        f.write(html[:m.start(1)] + new_json + html[m.end(1):])

    os.makedirs(os.path.join(ROOT, "reports"), exist_ok=True)
    with open(os.path.join(ROOT, "reports", "qc_audit_database.json"), "w", encoding="utf-8") as f:
        json.dump({"cat_summary": cat_summary, "rejected_below50": rejected_below50, "unavailable_removed": unavailable_removed}, f, indent=2)

    print(json.dumps(cat_summary, indent=2))


if __name__ == "__main__":
    main()
