#!/usr/bin/env python3
"""
Deduplicate and integrate verified Amazon USA and eBay products from Firecrawl
research outputs into index.html CATS, preserving all existing 112 products,
Shariah compliance, exact specifications, and existing v2-*.webp visuals.
"""
import json
import os
import re
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEPS_DIR = r"C:\Users\user\.gemini\antigravity\brain\5a39c9e2-cd21-4b57-b9d5-03cdff5f69d7\.system_generated\steps"

SHARIAH_BLOCK = re.compile(
    r"\b(alcohol|wine|beer|whiskey|vodka|bourbon|cocktail|barware|flask|wineglass|champagne|"
    r"casino|poker|roulette|gambling|betting|blackjack|slot machine|"
    r"christmas|xmas|santa\s*claus|nativity|advent calendar|ornament|"
    r"tarot|ouija|zodiac|idol|buddha|statue|crucifix|pork|bacon|ham|adult|sexy|lingerie|erotic)\b",
    re.I,
)

# Map Batch 4 call_idx (0..19) -> PULLCART category slug
BATCH4_CAT_MAP = {
    0: "electronics",
    1: "electronics",
    2: "gaming",
    3: "gaming",
    4: "home",
    5: "home",
    6: "kitchen",
    7: "kitchen",
    8: "women",
    9: "women",
    10: "men",
    11: "men",
    12: "beauty",
    13: "beauty",
    14: "fitness",
    15: "fitness",
    16: "auto",
    17: "auto",
    18: "sports",
    19: "home",  # DIY & Tools -> Home & Living / DIY & Tools
}

DEFAULT_VISUAL = {
    "electronics": ("x-airpods", "Electronics & Smart Tech"),
    "gaming": ("x-dualsense", "Gaming & Desk Tech"),
    "home": ("x-levoit-classic-160", "Home, Cleaning & Organization"),
    "kitchen": ("x-instantpot", "Kitchen & Appliances"),
    "women": ("x-coach-tabby-26", "Women's Fashion & Accessories"),
    "men": ("x-casio-gshock-ga2100", "Men's Fashion & Essentials"),
    "beauty": ("x-ceravecream", "Beauty & Skincare"),
    "fitness": ("x-theragun-mini-3", "Fitness & Recovery"),
    "auto": ("x-astroaiinflator", "Automotive & Tools"),
    "toys": ("toys-3", "Toys & Hobbies"),
    "sports": ("x-yeti-rambler-20", "Sports & Outdoor Gear"),
}


def slugify(text, max_len=48):
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:max_len].strip("-") or "item"


def clean_title(title):
    t = re.sub(r"\s+", " ", (title or "")).strip()
    # Keep concise, readable product title without truncating model names
    if len(t) > 110:
        parts = re.split(r"\s*[,\|–—]\s*", t)
        out = parts[0]
        for p in parts[1:]:
            if len(out) + len(p) + 3 <= 105:
                out += " — " + p
            else:
                break
        t = out[:110].strip()
    return t


def classify_toy(title):
    tl = title.lower()
    if any(k in tl for k in ["diecast", "die-cast", "maisto", "bburago", "jada", "hot wheels", "matchbox"]):
        if any(k in tl for k in ["truck", "pickup", "semi", "hauler", "tractor", "excavator"]):
            return "Diecast Trucks & Vehicles", "x-maisto-mustang-mach1-118", "Diecast Vehicle Model"
        return "Diecast Cars & Models", "x-maisto-mustang-mach1-118", "Diecast Model Car"
    if any(k in tl for k in ["boat", "submarine", "helicopter", "airplane", "glider", "plane", "drone", "quadcopter"]):
        return "RC Boats & Aircraft", "x-traxxas-slash-4x4-vxl", "RC Vehicle"
    if any(k in tl for k in ["crawler", "rock crawler", "off-road", "off road", "buggy", "4wd", "4x4", "all terrain"]):
        return "RC Off-Road & Crawlers", "x-traxxas-slash-4x4-vxl", "RC Off-Road Vehicle"
    if any(k in tl for k in ["monster truck", "rc truck", "excavator", "dump truck", "rc military truck"]):
        return "RC Trucks & Monster Trucks", "x-traxxas-slash-4x4-vxl", "RC Truck"
    if any(k in tl for k in ["drift", "racing car", "high speed", "brushless", "traxxas", "arrma", "losi"]):
        return "RC Drift & Racing", "x-traxxas-slash-4x4-vxl", "RC Racing Car"
    if any(k in tl for k in ["rc ", "remote control car", "remote control", "stunt car"]):
        return "RC Cars", "x-traxxas-slash-4x4-vxl", "RC Car"
    if any(k in tl for k in ["lego", "building block", "magnetic tile", "magnatiles", "construction", "marble run", "train"]):
        return "Building & Construction", "x-legoalpine", "Building Set"
    if any(k in tl for k in ["stem", "robot", "coding", "science", "microscope", "telescope", "montessori", "educational", "learning"]):
        return "STEM & Educational", "x-magnatiles", "STEM & Learning Toy"
    if any(k in tl for k in ["nerf", "water", "outdoor", "scooter", "blaster", "walkie"]):
        return "Outdoor & Active Toys", "toys-3", "Outdoor Toy"
    if any(k in tl for k in ["play-doh", "slime", "craft", "clay", "magic", "musical", "piano", "drum"]):
        return "Creative & Craft Toys", "x-needoh", "Creative Toy"
    return "Collectibles & Games", "x-flip-7-card-game", "Toy & Collectible"


def classify_other_sub(slug, title, cat_idx=None):
    tl = title.lower()
    if slug == "electronics":
        if any(k in tl for k in ["earbud", "headphone", "speaker", "audio"]):
            return "Audio", "x-airpods", "Audio Device"
        if any(k in tl for k in ["smart", "echo", "plug", "bulb", "doorbell", "camera", "tracker", "airtag"]):
            return "Smart Home", "x-goveebulbs", "Smart Home Device"
        if any(k in tl for k in ["charger", "magsafe", "power bank", "usb", "cable"]):
            return "Gadgets & Accessories", "x-airtag", "Tech Accessory"
        return "Electronics", "x-fire-tv-stick-4k-plus", "Electronics"
    if slug == "gaming":
        if cat_idx == 3 or any(k in tl for k in ["desk", "stand", "organizer", "office", "ergonomic"]):
            return "Office & Productivity", "x-elgato-stream-deck-mk2", "Desk & Office Gear"
        if any(k in tl for k in ["headset", "keyboard", "mouse", "controller"]):
            return "Peripherals", "x-hyperxcloud3", "Gaming Peripheral"
        return "Consoles & VR", "x-dualsense", "Gaming Hardware"
    if slug == "home":
        if cat_idx == 19 or any(k in tl for k in ["screwdriver", "drill", "tool", "wrench", "flashlight"]):
            return "DIY & Tools", "home-13", "DIY Tool"
        if any(k in tl for k in ["mop", "vacuum", "cleaner", "bin", "organizer", "storage", "rack"]):
            return "Cleaning & Organization", "x-carpetcleaner", "Home Organization"
        if any(k in tl for k in ["purifier", "humidifier", "heater", "lamp", "light"]):
            return "Home Comfort", "x-levoit-classic-160", "Home Comfort"
        return "Home & Living", "x-hatch-restore-3", "Home Essential"
    if slug == "kitchen":
        if any(k in tl for k in ["knife", "knives", "chopper", "cutting"]):
            return "Kitchen Knives & Prep", "cuisinart-pink-kitchen-knife-set-blade-guards", "Kitchen Prep"
        if any(k in tl for k in ["coffee", "espresso", "kettle", "keurig"]):
            return "Coffee & Tea", "x-breville-barista-express", "Coffee & Tea"
        if any(k in tl for k in ["organizer", "container", "rack", "storage"]):
            return "Kitchen Organization", "kitchen-3", "Kitchen Organizer"
        return "Appliances", "x-instantpot", "Kitchen Appliance"
    if slug == "women":
        if any(k in tl for k in ["bag", "tote", "crossbody", "purse", "wallet"]):
            return "Bags", "x-coach-tabby-26", "Women's Bag"
        if any(k in tl for k in ["sunglass", "jewelry", "scarf"]):
            return "Accessories", "women-24", "Women's Accessory"
        return "Clothing & Footwear", "x-womenpuffer", "Women's Fashion"
    if slug == "men":
        if any(k in tl for k in ["watch", "g-shock"]):
            return "Watches", "x-casio-gshock-ga2100", "Men's Watch"
        if any(k in tl for k in ["wallet", "belt", "backpack", "sunglass"]):
            return "Accessories & EDC", "men-23", "Men's Accessory"
        return "Clothing", "x-crewneck", "Men's Apparel"
    if slug == "beauty":
        if any(k in tl for k in ["serum", "cream", "moisturizer", "cleanser", "mask", "toner"]):
            return "Skincare", "x-ceravecream", "Skincare"
        if any(k in tl for k in ["hair", "styler", "brush", "dryer"]):
            return "Beauty Tools", "x-dyson-airwrap-refurb", "Beauty Tool"
        return "Makeup & Personal Care", "x-rare-beauty-lip-oil", "Beauty & Care"
    if slug == "fitness":
        if any(k in tl for k in ["massage", "roller", "recovery"]):
            return "Recovery", "x-theragun-mini-3", "Recovery Tool"
        if any(k in tl for k in ["watch", "tracker", "fitbit", "garmin"]):
            return "Tracking", "x-fitbitinspire", "Fitness Tracker"
        return "Strength & Conditioning", "x-powerblock", "Fitness Equipment"
    if slug == "auto":
        if any(k in tl for k in ["dash cam", "camera", "charger", "mount"]):
            return "Car Electronics", "x-garmin-dashcam-mini3", "Car Electronics"
        if any(k in tl for k in ["inflator", "jump starter", "vacuum", "tool"]):
            return "Tools & Emergency", "x-astroaiinflator", "Automotive Tool"
        return "Interior Accessories", "x-bdk-steering-cover", "Car Accessory"
    if slug == "sports":
        if any(k in tl for k in ["tent", "stove", "lantern", "camping"]):
            return "Camping", "x-coleman-533-stove", "Camping Gear"
        if any(k in tl for k in ["tumbler", "bottle", "backpack", "travel"]):
            return "Travel & Hydration", "x-yeti-rambler-20", "Travel & Outdoor"
        return "Adventure Gear", "fitness-6", "Outdoor Gear"
    vis, lab = DEFAULT_VISUAL[slug]
    return slug.title(), vis, lab


def extract_verified_attrs(title, brand=None, badges=None, asin=None, ebay_id=None):
    attrs = []
    if brand:
        attrs.append(f"Brand: {brand}")
    if asin:
        attrs.append(f"Amazon ASIN: {asin}")
    elif ebay_id:
        attrs.append(f"eBay Item: {ebay_id}")
    scale_m = re.search(r"\b(1\s*[:/]\s*(?:6|8|10|12|14|16|18|20|24|28|32|36|43|50|64|400))\b", title)
    if scale_m:
        attrs.append(f"Scale: {scale_m.group(1).replace(' ', '')}")
    tl = title.lower()
    if "4wd" in tl or "4x4" in tl:
        attrs.append("4WD drivetrain")
    if "brushless" in tl:
        attrs.append("Brushless motor")
    if "waterproof" in tl:
        attrs.append("Waterproof design")
    if "2.4ghz" in tl or "2.4 ghz" in tl:
        attrs.append("2.4GHz radio control")
    if badges:
        for b in badges[:2]:
            if b and b not in attrs:
                attrs.append(b)
    if not attrs:
        attrs.append("Verified marketplace listing")
    return attrs[:5]


def extract_ebay_id(url):
    m = re.search(r"/itm/(?:[^/]+/)?(\d{9,15})", url or "")
    return m.group(1) if m else None


def load_amazon_toys():
    items = []
    # step 888
    p888 = os.path.join(STEPS_DIR, "888", "output.txt")
    with open(p888, "r", encoding="utf-8") as f:
        d = json.load(f)
    items.extend(d["data"]["alexandria"][0]["data"]["results"])
    for sid in ["899", "901", "906", "908", "915", "917"]:
        p = os.path.join(STEPS_DIR, sid, "output.txt")
        with open(p, "r", encoding="utf-8") as f:
            d = json.load(f)
        items.extend(json.loads(d["data"]["alexandria"][0]["data"]["stdout"]))
    return items


def load_amazon_other():
    items = []
    for sid in ["925", "927"]:
        p = os.path.join(STEPS_DIR, sid, "output.txt")
        with open(p, "r", encoding="utf-8") as f:
            d = json.load(f)
        items.extend(json.loads(d["data"]["alexandria"][0]["data"]["stdout"]))
    return items


def load_ebay_items():
    items = []
    for sid, cat_slug in [("930", "toys"), ("931", "electronics"), ("932", "home"), ("933", "women"), ("934", "auto")]:
        p = os.path.join(STEPS_DIR, sid, "output.txt")
        if not os.path.exists(p):
            continue
        with open(p, "r", encoding="utf-8") as f:
            d = json.load(f)
        for row in d.get("data", {}).get("web", []):
            row["_cat"] = cat_slug
            items.append(row)
    return items


def main():
    index_path = os.path.join(ROOT, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        html_text = f.read()

    m = re.search(r"const CATS\s*=\s*(\[.*?\]);", html_text, re.S)
    if not m:
        raise RuntimeError("CATS not found in index.html")
    cats = json.loads(m.group(1))
    cat_by_slug = {c["slug"]: c for c in cats}

    seen_ids = set()
    seen_asins = set()
    seen_ebay = set()
    seen_titles = set()
    dup_skipped = 0
    shariah_skipped = 0

    for c in cats:
        for p in c.get("products", []):
            seen_ids.add(p["id"])
            u = p.get("url", "")
            am = re.search(r"/dp/([A-Z0-9]{10})", u)
            if am:
                seen_asins.add(am.group(1))
            ei = extract_ebay_id(u)
            if ei:
                seen_ebay.add(ei)
            seen_titles.add(re.sub(r"[^a-z0-9]+", "", p["name"].lower())[:60])

    added_counts = {c["slug"]: 0 for c in cats}

    # 1. Integrate Amazon Toys
    for raw in load_amazon_toys():
        asin = (raw.get("asin") or "").strip().upper()
        title_raw = raw.get("title") or ""
        if not asin or not title_raw:
            continue
        if SHARIAH_BLOCK.search(title_raw):
            shariah_skipped += 1
            continue
        tkey = re.sub(r"[^a-z0-9]+", "", title_raw.lower())[:60]
        if asin in seen_asins or tkey in seen_titles:
            dup_skipped += 1
            continue
        seen_asins.add(asin)
        seen_titles.add(tkey)
        name = clean_title(title_raw)
        sub, vis, vlab = classify_toy(title_raw)
        pid = f"{slugify(name, 42)}-{asin.lower()}"
        while pid in seen_ids:
            pid += "-x"
        seen_ids.add(pid)
        brand = raw.get("brand")
        attrs = extract_verified_attrs(title_raw, brand=brand, badges=raw.get("badges"), asin=asin)
        cat_by_slug["toys"]["products"].append({
            "id": pid,
            "name": name,
            "sub": sub,
            "visual": vis,
            "visualLabel": vlab,
            "merchant": "global",
            "url": f"https://www.amazon.com/dp/{asin}",
            "attrs": attrs,
            "note": f"Verified Amazon listing in {sub}. Check exact variant, scale, and included items on Amazon.",
            "overseas": True,
        })
        added_counts["toys"] += 1

    # 2. Integrate Amazon Other 10 Categories
    for raw in load_amazon_other():
        asin = (raw.get("asin") or "").strip().upper()
        title_raw = raw.get("title") or ""
        cidx = raw.get("cat_idx")
        slug = BATCH4_CAT_MAP.get(cidx)
        if not asin or not title_raw or slug not in cat_by_slug:
            continue
        if SHARIAH_BLOCK.search(title_raw):
            shariah_skipped += 1
            continue
        tkey = re.sub(r"[^a-z0-9]+", "", title_raw.lower())[:60]
        if asin in seen_asins or tkey in seen_titles:
            dup_skipped += 1
            continue
        seen_asins.add(asin)
        seen_titles.add(tkey)
        name = clean_title(title_raw)
        sub, vis, vlab = classify_other_sub(slug, title_raw, cat_idx=cidx)
        pid = f"{slugify(name, 42)}-{asin.lower()}"
        while pid in seen_ids:
            pid += "-x"
        seen_ids.add(pid)
        attrs = extract_verified_attrs(title_raw, brand=raw.get("brand"), badges=raw.get("badges"), asin=asin)
        cat_by_slug[slug]["products"].append({
            "id": pid,
            "name": name,
            "sub": sub,
            "visual": vis,
            "visualLabel": vlab,
            "merchant": "global",
            "url": f"https://www.amazon.com/dp/{asin}",
            "attrs": attrs,
            "note": f"Verified Amazon listing in {sub}. Confirm exact specifications and variant on Amazon.",
            "overseas": True,
        })
        added_counts[slug] += 1

    # 3. Integrate verified eBay listings
    for raw in load_ebay_items():
        u = raw.get("url") or ""
        eid = extract_ebay_id(u)
        title_raw = re.sub(r"\s*\|\s*eBay\s*$", "", raw.get("title") or "", flags=re.I).strip()
        slug = raw.get("_cat", "toys")
        if not eid or not title_raw or slug not in cat_by_slug:
            continue
        if SHARIAH_BLOCK.search(title_raw):
            shariah_skipped += 1
            continue
        tkey = re.sub(r"[^a-z0-9]+", "", title_raw.lower())[:60]
        if eid in seen_ebay or tkey in seen_titles:
            dup_skipped += 1
            continue
        seen_ebay.add(eid)
        seen_titles.add(tkey)
        name = clean_title(title_raw)
        if slug == "toys":
            sub, vis, vlab = classify_toy(title_raw)
        else:
            sub, vis, vlab = classify_other_sub(slug, title_raw)
        pid = f"{slugify(name, 42)}-ebay-{eid[-6:]}"
        while pid in seen_ids:
            pid += "-x"
        seen_ids.add(pid)
        attrs = extract_verified_attrs(title_raw, ebay_id=eid)
        cat_by_slug[slug]["products"].append({
            "id": pid,
            "name": name,
            "sub": sub,
            "visual": vis,
            "visualLabel": vlab,
            "merchant": "global",
            "url": f"https://www.ebay.com/itm/{eid}",
            "attrs": attrs,
            "note": f"Verified eBay listing in {sub}. Confirm item condition, seller rating, and shipping on eBay.",
            "overseas": True,
        })
        added_counts[slug] += 1

    new_cats_json = json.dumps(cats, ensure_ascii=False, separators=(",", ":"))
    updated_html = html_text[:m.start(1)] + new_cats_json + html_text[m.end(1):]

    with open(index_path, "w", encoding="utf-8") as f:
        f.write(updated_html)

    total = sum(len(c["products"]) for c in cats)
    amz = sum(1 for c in cats for p in c["products"] if "amazon." in p.get("url", ""))
    ebay = sum(1 for c in cats for p in c["products"] if "ebay." in p.get("url", ""))

    audit = {
        "total_products": total,
        "amazon_count": amz,
        "amazon_pct": round(amz / total * 100, 1),
        "ebay_count": ebay,
        "ebay_pct": round(ebay / total * 100, 1),
        "duplicates_skipped": dup_skipped,
        "shariah_skipped": shariah_skipped,
        "added_per_category": added_counts,
        "final_per_category": {c["slug"]: len(c["products"]) for c in cats},
    }
    os.makedirs(os.path.join(ROOT, "reports"), exist_ok=True)
    with open(os.path.join(ROOT, "reports", "expansion_audit.json"), "w", encoding="utf-8") as f:
        json.dump(audit, f, indent=2)
    print(json.dumps(audit, indent=2))


if __name__ == "__main__":
    main()
