#!/usr/bin/env python3
"""
PULLCART A-to-Z SEO, AEO, GEO & Static Sitemap Generator.
Reads the single-source-of-truth CATS catalogue from index.html and generates:
  - /product/<id>/index.html        (112 crawlable product detail pages)
  - /category/<slug>/index.html     (11 crawlable category hub pages)
  - /category/index.html            (all 11 categories index)
  - /about/, /contact/, /faq/, /affiliate-disclosure/, /privacy/, /terms/
  - /404.html
  - /sitemap.xml (sitemapindex) + sitemap-pages.xml + sitemap-categories.xml + sitemap-products.xml
  - /robots.txt
Preserves PULLCART visual identity, --product-bg: #fff7f0, truthful affiliate disclosures,
and never invents prices, ratings, reviews, discounts, or tracking IDs.
"""
import html
import json
import os
import re
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_URL = "https://www.pullcart.store"
TODAY = datetime.now(timezone.utc).strftime("%Y-%m-%d")

SHARED_CSS = """
:root{
  --bg:#fbfbfc;--ink:#111114;--muted:#5d5d67;--orange:#ff6a00;--orange-d:#e65c00;
  --orange-soft:#fff1e6;--line:rgba(17,17,20,.09);--card:#ffffff;
  --product-bg:#fff7f0;
  --product-background:radial-gradient(58% 18% at 50% 90%,rgba(255,106,0,.075),rgba(255,106,0,0) 74%),radial-gradient(115% 102% at 50% 34%,rgba(255,106,0,.075),rgba(255,106,0,.02) 48%,rgba(255,106,0,0) 78%),linear-gradient(180deg,#fffaf6 0%,var(--product-bg) 58%,#fff4ec 100%);
  --product-shadow:drop-shadow(0 7px 7px rgba(84,46,18,.17)) drop-shadow(0 20px 18px rgba(84,46,18,.13));
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:Manrope,Inter,system-ui,sans-serif;font-weight:800;letter-spacing:-.025em;line-height:1.15;margin:0}
a{color:inherit;text-decoration:none}
img{display:block;max-width:100%}
.disc-bar{background:#101013;color:#e9e9ee;font-size:12.5px;text-align:center;padding:8px 16px}
.disc-bar b{color:#ffa25e}
header.site{position:sticky;top:0;z-index:40;background:rgba(251,251,252,.9);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav-in{max-width:1280px;margin:0 auto;padding:12px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.logo{height:34px;width:auto}
.nav-links{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;font-weight:600}
.nav-links a:hover{color:var(--orange)}
.wrap{max-width:1200px;margin:0 auto;padding:28px 24px 64px}
.crumb{display:flex;flex-wrap:wrap;gap:8px;font-size:13.5px;color:var(--muted);margin-bottom:20px}
.crumb a:hover{color:var(--orange)}
.pd-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:40px;align-items:start}
.product-media{background:var(--product-background);border-radius:24px;padding:32px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);position:relative}
.product-image{width:100%;height:100%;object-fit:contain;filter:var(--product-shadow)}
.product-media img.product-image[src*="m.media-amazon.com"],
.p-card-media img.product-image[src*="m.media-amazon.com"]{mix-blend-mode:multiply;filter:none}
.chip-eyebrow{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-d);background:var(--orange-soft);padding:5px 12px;border-radius:999px;margin-bottom:12px}
h1{font-size:clamp(1.75rem,3vw,2.5rem);margin-bottom:14px}
.lede{font-size:1.08rem;color:#2c2c34;margin:0 0 20px}
.acts{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--orange-d);color:#fff;font-weight:700;padding:13px 22px;border-radius:999px;font-size:15px;transition:background .2s}
.btn:hover{background:#141417;color:#fff}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;background:#fff;color:var(--ink);border:1px solid var(--line);font-weight:600;padding:12px 20px;border-radius:999px;font-size:14.5px}
.disc-note{font-size:13px;color:var(--muted);background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin:16px 0}
.sec-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:28px;margin-top:28px}
.sec-card h2{font-size:1.45rem;margin-bottom:12px}
.sec-card h3{font-size:1.1rem;margin:18px 0 8px}
.spec-table{width:100%;border-collapse:collapse;margin-top:12px}
.spec-table th,.spec-table td{padding:11px 12px;border-bottom:1px solid var(--line);text-align:left;font-size:14.5px}
.spec-table th{width:34%;color:var(--muted);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;margin-top:20px}
.p-card{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.p-card-media{background:var(--product-background);padding:20px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center}
.p-card-media.custom-studio,.media-box.custom-studio,.product-media.custom-studio{background:transparent;padding:0}
.p-card-media.custom-studio img,.media-box.custom-studio img,.product-media.custom-studio img{width:100%;height:100%;aspect-ratio:1/1;object-fit:cover;padding:0;mix-blend-mode:normal;filter:none;display:block}
.p-card-body{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}
.p-card-body h3{font-size:1rem}
.p-card-body p{font-size:13.5px;color:var(--muted);margin:0;flex:1}
.faq-item{padding:14px 0;border-bottom:1px solid var(--line)}
.faq-item:last-child{border-bottom:none}
.faq-item h3{font-size:1.02rem;margin:0 0 6px}
.faq-item p{margin:0;color:#2c2c34;font-size:14.5px}
footer.site{background:#101013;color:#d8d8df;padding:36px 24px;font-size:13.5px}
.foot-in{max-width:1200px;margin:0 auto}
.foot-links{display:flex;flex-wrap:wrap;gap:16px;margin-bottom:16px}
.foot-links a:hover{color:#ffa25e}
@media(max-width:820px){.pd-grid{grid-template-columns:1fr;gap:24px}}
"""


def esc(s):
    return html.escape(str(s), quote=True)


def mkt_name(url):
    return "eBay" if "ebay." in (url or "").lower() else "Amazon"


def load_cats():
    cat_js = os.path.join(ROOT, "data", "catalog.js")
    src_path = cat_js if os.path.exists(cat_js) else os.path.join(ROOT, "index.html")
    with open(src_path, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"const CATS\s*=\s*(\[.*?\]);", text, re.S)
    if not m:
        raise RuntimeError("Could not locate const CATS in index.html")
    return json.loads(m.group(1))


def page_shell(title, desc, canonical, og_type, og_image, json_ld, body_html, noindex=False):
    robots = "noindex, follow" if noindex else "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    ld_str = json.dumps(json_ld, ensure_ascii=False)
    return f"""<!doctype html>
<html lang="en">
<head>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N565FMGN"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
</script>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="robots" content="{robots}" />
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}" />
<link rel="canonical" href="{esc(canonical)}" />
<link rel="icon" href="/assets/Pullcart_Symbol_Transparent.png" />
<meta property="og:site_name" content="PULLCART" />
<meta property="og:locale" content="en_US" />
<meta property="og:type" content="{esc(og_type)}" />
<meta property="og:url" content="{esc(canonical)}" />
<meta property="og:title" content="{esc(title)}" />
<meta property="og:description" content="{esc(desc)}" />
<meta property="og:image" content="{esc(og_image)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{esc(title)}" />
<meta name="twitter:description" content="{esc(desc)}" />
<meta name="twitter:image" content="{esc(og_image)}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@700;800&display=swap" rel="stylesheet" />
<script type="application/ld+json">{ld_str}</script>
<style>{SHARED_CSS}</style>
</head>
<body>
<div class="disc-bar"><b>Affiliate disclosure:</b> As an Amazon Associate I earn from qualifying purchases. PULLCART does not sell or ship products; links marked “Check Price” open partner stores at no extra cost to you.</div>
<header class="site">
  <div class="nav-in">
    <a href="/"><img class="logo" src="/assets/Pullcart_Logo_Transparent.png" alt="PULLCART — Your Global Shopping Universe" /></a>
    <nav class="nav-links" aria-label="Primary">
      <a href="/">Home</a>
      <a href="/category/electronics/">Electronics</a>
      <a href="/category/women/">Women's Fashion</a>
      <a href="/category/beauty/">Beauty</a>
      <a href="/category/home/">Home &amp; Living</a>
      <a href="/category/kitchen/">Kitchen</a>
      <a href="/category/toys/">Toys &amp; Hobbies</a>
      <a href="/category/">All 11 Worlds</a>
      <a href="/about/">About</a>
    </nav>
  </div>
</header>
<main class="wrap">
{body_html}
</main>
<footer class="site">
  <div class="foot-in">
    <div class="foot-links">
      <a href="/">Home</a>
      <a href="/category/">All Categories</a>
      <a href="/about/">About PULLCART</a>
      <a href="/contact/">Contact</a>
      <a href="/faq/">FAQ</a>
      <a href="/affiliate-disclosure/">Affiliate Disclosure</a>
      <a href="/privacy/">Privacy Policy</a>
      <a href="/terms/">Terms of Use</a>
    </div>
    <p style="margin:0;color:#9d9da8">© 2026 PULLCART — Your Global Shopping Universe. Curated product discovery across Amazon USA and eBay.</p>
  </div>
</footer>
</body>
</html>
"""


def write_page(rel_path, content):
    full = os.path.join(ROOT, rel_path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)


def product_faqs(p, c, mkt):
    attrs_str = ", ".join(p.get("attrs", []))
    check0 = c["checks"][0] if c.get("checks") else "seller rating and return terms"
    return [
        (
            f"Where can I check the live price and stock for {p['name']}?",
            f"Click the Check Price on {mkt} button on this page to open the live {mkt} listing, where current pricing, shipping options, seller details, and availability are displayed."
        ),
        (
            f"Does PULLCART sell or fulfil {p['name']} directly?",
            f"No. PULLCART is an independent product-discovery and buying-guide platform. Purchases, payments, shipping, and returns are handled directly by {mkt} and the listing seller."
        ),
        (
            f"What specifications and details should I verify before buying {p['name']}?",
            f"Verify {attrs_str}, along with {check0.lower()}, directly on the {mkt} product page to ensure the exact variant matches your requirements."
        ),
        (
            f"What problem does {p['name']} solve in everyday use?",
            f"{p['note']} It is featured in PULLCART's {c['name']} ({p['sub']}) guide for shoppers comparing practical, everyday options."
        ),
    ]


def prod_img(p):
    if p.get("image"):
        return p["image"]
    gal = p.get("gallery") or []
    if gal:
        g = gal[0]
        return g if g.startswith("http") or g.startswith("/") else f"/{g}"
    return f"/assets/v2-{p['visual']}.webp"


def prod_img_abs(p):
    u = prod_img(p)
    return u if u.startswith("http") else f"{BASE_URL}{u}"


def build_product_pages(cats):
    urls = []
    used_titles = set()
    for c in cats:
        prods = c.get("products", [])
        for idx, p in enumerate(prods):
            pid = p["id"]
            mkt = mkt_name(p.get("url", ""))
            img_url = prod_img_abs(p)
            img_src = prod_img(p)
            canonical = f"{BASE_URL}/product/{pid}/"
            title = f"{p['name']} — {p['sub']} | PULLCART"
            attrs = p.get("attrs", [])
            asin_or_id = next((a for a in attrs if a.startswith("Amazon ASIN:") or a.startswith("eBay Item:")), pid.upper())
            if len(title) > 72:
                title = f"{p['name'][:52].strip()} — {p['sub']} | PULLCART"
            if title in used_titles:
                short_code = asin_or_id.split(":")[-1].strip()
                title = f"{p['name'][:42].strip()} ({short_code}) | PULLCART"
            used_titles.add(title)
            desc = f"{p['name']} ({p['sub']}, {asin_or_id}). {', '.join(attrs[:2])}. Compare in PULLCART's {c['name']} guide on {mkt}."
            if len(desc) > 160:
                desc = f"{p['name'][:85].strip()} ({p['sub']}, {asin_or_id}) — {c['name']} guide & {mkt} link on PULLCART."
            if len(desc) > 160:
                desc = desc[:157].rsplit(" ", 1)[0] + "..."
            faqs = product_faqs(p, c, mkt)
            related = [x for x in prods if x["id"] != pid][:4]
            area_note = next((a[1] for a in c.get("areas", []) if a[0] == p["sub"]), c["guide"][0])

            ld = {
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "Product",
                        "name": p["name"],
                        "description": f"{p['note']} Highlights: {'; '.join(attrs)}.",
                        "image": img_url,
                        "category": f"{c['name']} > {p['sub']}",
                        "url": canonical,
                    },
                    {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{BASE_URL}/"},
                            {"@type": "ListItem", "position": 2, "name": c["name"], "item": f"{BASE_URL}/category/{c['slug']}/"},
                            {"@type": "ListItem", "position": 3, "name": p["name"], "item": canonical},
                        ],
                    },
                    {
                        "@type": "FAQPage",
                        "mainEntity": [
                            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                            for q, a in faqs
                        ],
                    },
                ],
            }

            spec_rows = "".join(
                f"<tr><th scope='row'>Key Detail {i+1}</th><td>{esc(a)}</td></tr>"
                for i, a in enumerate(attrs)
            )
            faq_html = "".join(
                f"<div class='faq-item'><h3>{esc(q)}</h3><p>{esc(a)}</p></div>"
                for q, a in faqs
            )
            rel_html = "".join(
                f"""<article class="p-card">
                  <div class="p-card-media{' custom-studio' if 'assets/gallery/' in prod_img(r) else ''}"><a href="/product/{esc(r['id'])}/"><img class="product-image" src="{esc(prod_img(r))}" alt="{esc(r['name'])} — {esc(r['sub'])}" loading="lazy" /></a></div>
                  <div class="p-card-body">
                    <span style="font-size:12px;color:var(--orange-d);font-weight:700">{esc(r['sub'])}</span>
                    <h3><a href="/product/{esc(r['id'])}/">{esc(r['name'])}</a></h3>
                    <p>{esc(r['note'])}</p>
                    <a class="btn-ghost" href="/product/{esc(r['id'])}/">View Guide →</a>
                  </div>
                </article>"""
                for r in related
            )
            checks_html = "".join(f"<li>{esc(ch)}</li>" for ch in c.get("checks", []))

            gal_list = p.get("gallery") or []
            gal_html = ""
            if gal_list:
                thumbs = "".join(
                    f'<a href="/{esc(g)}" target="_blank" style="display:block;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:{"transparent" if "assets/gallery/" in g else "var(--product-background)"};aspect-ratio:1/1"><img src="/{esc(g)}" alt="{esc(p["name"])} gallery image {gi+1}" style="width:100%;height:100%;object-fit:{"cover" if "assets/gallery/" in g else "contain"};padding:{"0" if "assets/gallery/" in g else "6px"}" loading="lazy" /></a>'
                    for gi, g in enumerate(gal_list)
                )
                gal_html = f'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px;margin-top:14px">{thumbs}</div>'
            body = f"""
<nav class="crumb" aria-label="Breadcrumb">
  <a href="/">Home</a><span>›</span>
  <a href="/category/{esc(c['slug'])}/">{esc(c['name'])}</a><span>›</span>
  <span>{esc(p['sub'])}</span><span>›</span>
  <span>{esc(p['name'])}</span>
</nav>
<section class="pd-grid">
  <div>
    <div class="product-media{' custom-studio' if 'assets/gallery/' in img_src else ''}">
      <img class="product-image" src="{esc(img_src)}" alt="{esc(p['name'])} — {esc(p['sub'])}" title="{esc(p['name'])}" />
    </div>
    {gal_html}
  </div>
  <div>
    <span class="chip-eyebrow">{esc(c['name'])} · {esc(p['sub'])} · {mkt}</span>
    <h1>{esc(p['name'])}</h1>
    <p class="lede">{esc(p['note'])}</p>
    <div class="acts">
      <a class="btn" href="{esc(p['url'])}" target="_blank" rel="sponsored nofollow noopener">Check Price on {mkt} ↗</a>
      <a class="btn-ghost" href="/#/p/{esc(pid)}">Interactive View</a>
    </div>
    <div class="disc-note"><b>Marketplace note:</b> PULLCART does not sell or ship this item. Clicking Check Price opens the live {mkt} listing. Confirm exact variant, seller, delivery, and return terms there.</div>
  </div>
</section>
<section class="sec-card">
  <h2>Product Overview &amp; Specifications</h2>
  <table class="spec-table"><tbody>
    <tr><th scope="row">Product Name</th><td>{esc(p['name'])}</td></tr>
    <tr><th scope="row">Category</th><td><a href="/category/{esc(c['slug'])}/">{esc(c['name'])}</a></td></tr>
    <tr><th scope="row">Sub-category</th><td>{esc(p['sub'])}</td></tr>
    <tr><th scope="row">Destination Store</th><td>{mkt}</td></tr>
    {spec_rows}
  </tbody></table>
</section>
<section class="sec-card">
  <h2>Problem Solved &amp; Practical Use Cases</h2>
  <p>{esc(p['note'])} {esc(area_note)}</p>
  <h3>Benefits &amp; Limitations</h3>
  <p>Stated highlights include {esc(', '.join(attrs))}. Because PULLCART is a discovery platform rather than a direct retailer, live pricing, stock, warranty coverage, and regional shipping eligibility must be confirmed on {mkt}.</p>
  <h3>Buyer Considerations</h3>
  <ul>{checks_html}<li>Confirm exact model, dimensions, and included accessories on the {mkt} listing.</li></ul>
</section>
<section class="sec-card">
  <h2>Frequently Asked Questions</h2>
  {faq_html}
</section>
<section class="sec-card">
  <h2>Related Picks in {esc(c['name'])}</h2>
  <p><a href="/category/{esc(c['slug'])}/" style="color:var(--orange-d);font-weight:700">Browse all {len(prods)} {esc(c['name'])} picks →</a></p>
  <div class="grid">{rel_html}</div>
</section>
"""
            write_page(
                os.path.join("product", pid, "index.html"),
                page_shell(title, desc, canonical, "product", img_url, ld, body),
            )
            urls.append(canonical)
    return urls


def build_category_pages(cats):
    urls = []
    # /category/ index
    cat_index_canonical = f"{BASE_URL}/category/"
    cat_cards = "".join(
        f"""<article class="p-card">
          <div class="p-card-body">
            <span style="font-size:12px;color:var(--orange-d);font-weight:700">{len(c.get('products', []))} PICKS</span>
            <h3><a href="/category/{esc(c['slug'])}/">{esc(c['name'])}</a></h3>
            <p>{esc(c['desc'])}</p>
            <a class="btn-ghost" href="/category/{esc(c['slug'])}/">Open Guide →</a>
          </div>
        </article>"""
        for c in cats
    )
    idx_ld = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "All 11 Shopping Categories & Buying Guides | PULLCART",
        "url": cat_index_canonical,
        "mainEntity": {
            "@type": "ItemList",
            "itemListElement": [
                {"@type": "ListItem", "position": i + 1, "name": c["name"], "url": f"{BASE_URL}/category/{c['slug']}/"}
                for i, c in enumerate(cats)
            ],
        },
    }
    write_page(
        os.path.join("category", "index.html"),
        page_shell(
            "All 11 Shopping Categories & Buying Guides | PULLCART",
            "Browse all eleven curated PULLCART shopping categories with buying guides, checklists, and verified Amazon & eBay picks.",
            cat_index_canonical,
            "website",
            f"{BASE_URL}/assets/Pullcart_Logo_Transparent.png",
            idx_ld,
            f"<nav class='crumb'><a href='/'>Home</a><span>›</span><span>All 11 Worlds</span></nav><h1>Eleven Worlds — PULLCART Buying Guides</h1><p class='lede'>Explore curated products and practical buying checklists across eleven categories.</p><div class='grid'>{cat_cards}</div>",
        ),
    )
    urls.append(cat_index_canonical)

    for c in cats:
        prods = c.get("products", [])
        canonical = f"{BASE_URL}/category/{c['slug']}/"
        title = f"{c['name']} Buying Guide & Top Picks | PULLCART"
        desc = f"{c['desc']} Explore {len(prods)} curated {c['name'].lower()} picks with buying checks and direct Amazon & eBay links."
        if len(desc) > 160:
            desc = desc[:157].rsplit(" ", 1)[0] + "..."
        ld = {
            "@context": "https://schema.org",
            "@graph": [
                {"@type": "CollectionPage", "name": title, "url": canonical, "description": desc},
                {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{BASE_URL}/"},
                        {"@type": "ListItem", "position": 2, "name": c["name"], "item": canonical},
                    ],
                },
                {
                    "@type": "ItemList",
                    "itemListElement": [
                        {"@type": "ListItem", "position": i + 1, "name": p["name"], "url": f"{BASE_URL}/product/{p['id']}/"}
                        for i, p in enumerate(prods)
                    ],
                },
            ],
        }
        cards_html = "".join(
            f"""<article class="p-card">
              <div class="p-card-media{' custom-studio' if 'assets/gallery/' in prod_img(p) else ''}"><a href="/product/{esc(p['id'])}/"><img class="product-image" src="{esc(prod_img(p))}" alt="{esc(p['name'])} — {esc(p['sub'])}" loading="lazy" /></a></div>
              <div class="p-card-body">
                <span style="font-size:12px;color:var(--orange-d);font-weight:700">{esc(p['sub'])} · {mkt_name(p.get('url',''))}</span>
                <h3><a href="/product/{esc(p['id'])}/">{esc(p['name'])}</a></h3>
                <p>{esc(p['note'])}</p>
                <a class="btn" style="padding:10px 16px;font-size:13.5px;justify-content:center" href="{esc(p['url'])}" target="_blank" rel="sponsored nofollow noopener">Check Price on {mkt_name(p.get('url',''))} ↗</a>
              </div>
            </article>"""
            for p in prods
        )
        areas_html = "".join(
            f"<div class='faq-item'><h3>{esc(a[0])}</h3><p>{esc(a[1])}</p></div>"
            for a in c.get("areas", [])
        )
        checks_html = "".join(f"<li>{esc(ch)}</li>" for ch in c.get("checks", []))
        body = f"""
<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/category/">All Worlds</a><span>›</span><span>{esc(c['name'])}</span></nav>
<span class="chip-eyebrow">{len(prods)} Curated Picks · Buying Guide</span>
<h1>{esc(c['name'])}</h1>
<p class="lede">{esc(c['desc'])}</p>
<div class="acts">
  <a class="btn" href="/#/c/{esc(c['slug'])}">Open Interactive {esc(c['name'])} View →</a>
</div>
<section class="sec-card">
  <h2>{esc(c['guideTitle'])}</h2>
  {"".join(f"<p>{esc(g)}</p>" for g in c.get("guide", []))}
  <h3>Before You Buy</h3>
  <ul>{checks_html}</ul>
</section>
<section class="sec-card">
  <h2>{esc(c['name'])} Picks ({len(prods)})</h2>
  <div class="grid">{cards_html}</div>
</section>
<section class="sec-card">
  <h2>Sub-category Guidance</h2>
  {areas_html}
</section>
"""
        write_page(
            os.path.join("category", c["slug"], "index.html"),
            page_shell(title, desc, canonical, "website", f"{BASE_URL}/assets/Pullcart_Logo_Transparent.png", ld, body),
        )
        urls.append(canonical)
    return urls


def build_essential_pages():
    pages = [
        ("about", "About PULLCART", "Learn how PULLCART curates eleven global shopping worlds and buying guides across Amazon USA and eBay.", "AboutPage",
         "<h1>About PULLCART</h1><p class='lede'>PULLCART is a global product-discovery and buying-guide platform.</p><section class='sec-card'><h2>What We Do</h2><p>We publish eleven category guides and curated product lists selected for everyday utility and shopper demand.</p><h2>What We Don't Do</h2><p>PULLCART does not sell, stock, fulfil, or ship products directly. Every Check Price button opens a partner-store listing on Amazon or eBay.</p></section>"),
        ("contact", "Contact PULLCART", "How to reach PULLCART for editorial corrections and partner-store support guidance.", "ContactPage",
         "<h1>Contact PULLCART</h1><p class='lede'>Orders, shipping, and returns are handled by the partner store you purchased from.</p><section class='sec-card'><h2>Editorial Corrections</h2><p>When reporting a guide or specification note, include the exact product name and page URL. All specifications and pricing are governed by the partner-store listing.</p></section>"),
        ("faq", "Frequently Asked Questions | PULLCART", "Answers to common questions about PULLCART's buying guides, marketplace links, pricing, and product visuals.", "FAQPage",
         "<h1>Frequently Asked Questions</h1><section class='sec-card'><div class='faq-item'><h3>Does PULLCART sell these products?</h3><p>No. We publish buying guides and link directly to Amazon and eBay listings.</p></div><div class='faq-item'><h3>Why is there no price displayed on PULLCART?</h3><p>Prices and availability change continuously. Use Check Price to view live pricing on Amazon or eBay.</p></div><div class='faq-item'><h3>Do you earn money from links?</h3><p>PULLCART may earn a commission on qualifying purchases made through affiliate links, at no extra cost to you.</p></div></section>"),
        ("affiliate-disclosure", "Affiliate Disclosure | PULLCART", "Read PULLCART's plain-language affiliate disclosure explaining how partner-store links work.", "WebPage",
         "<h1>Affiliate Disclosure</h1><p class='lede'>PULLCART is an independent affiliate product-discovery platform.</p><section class='sec-card'><p>As an Amazon Associate I earn from qualifying purchases. Links marked Check Price open specific listings on Amazon or eBay at no extra cost to you. We do not fabricate prices, ratings, reviews, or stock levels.</p></section>"),
        ("privacy", "Privacy Policy | PULLCART", "Read PULLCART's privacy policy. No accounts, no checkout, and no personal data collection on this site.", "WebPage",
         "<h1>Privacy Policy</h1><p class='lede'>This site asks for nothing and keeps nothing.</p><section class='sec-card'><p>There are no PULLCART accounts, forms collecting personal data, or checkouts. Wishlist and comparison items stay in your browser session only. Partner stores apply their own privacy policies when you click through.</p></section>"),
        ("terms", "Terms of Use | PULLCART", "Terms of Use for browsing PULLCART's buying guides and outbound marketplace links.", "WebPage",
         "<h1>Terms of Use</h1><p class='lede'>PULLCART provides buying guides and outbound marketplace links, not direct retail sales.</p><section class='sec-card'><p>No contract of sale is formed with PULLCART. Always verify exact specifications, variants, pricing, warranty, and return terms on Amazon or eBay before ordering.</p></section>"),
    ]
    urls = [f"{BASE_URL}/"]
    for slug, title, desc, schema_type, body in pages:
        canonical = f"{BASE_URL}/{slug}/"
        ld = {"@context": "https://schema.org", "@type": schema_type, "name": title, "url": canonical, "description": desc}
        write_page(
            os.path.join(slug, "index.html"),
            page_shell(f"{title} | PULLCART" if "PULLCART" not in title else title, desc, canonical, "website", f"{BASE_URL}/assets/Pullcart_Logo_Transparent.png", ld, f"<nav class='crumb'><a href='/'>Home</a><span>›</span><span>{esc(title)}</span></nav>{body}"),
        )
        urls.append(canonical)

    # 404.html
    write_page(
        "404.html",
        page_shell(
            "Page Not Found | PULLCART",
            "The requested page could not be found on PULLCART.",
            f"{BASE_URL}/404.html",
            "website",
            f"{BASE_URL}/assets/Pullcart_Logo_Transparent.png",
            {"@context": "https://schema.org", "@type": "WebPage", "name": "404 Not Found"},
            "<h1>Page not found</h1><p class='lede'>That orbit does not exist. Explore our eleven curated shopping worlds instead.</p><div class='acts'><a class='btn' href='/'>Back to Home</a><a class='btn-ghost' href='/category/'>Browse All 11 Worlds</a></div>",
            noindex=True,
        ),
    )
    return urls


def write_urlset(filename, urls, changefreq, priority):
    items = "\n".join(
        f"  <url><loc>{esc(u)}</loc><lastmod>{TODAY}</lastmod><changefreq>{changefreq}</changefreq><priority>{priority}</priority></url>"
        for u in urls
    )
    xml = f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{items}\n</urlset>\n'
    write_page(filename, xml)


def main():
    cats = load_cats()
    prod_urls = build_product_pages(cats)
    cat_urls = build_category_pages(cats)
    page_urls = build_essential_pages()

    write_urlset("sitemap-pages.xml", page_urls, "weekly", "0.9")
    write_urlset("sitemap-categories.xml", cat_urls, "weekly", "0.8")
    write_urlset("sitemap-products.xml", prod_urls, "weekly", "0.7")

    sitemap_index = f"""<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>{BASE_URL}/sitemap-pages.xml</loc><lastmod>{TODAY}</lastmod></sitemap>
  <sitemap><loc>{BASE_URL}/sitemap-categories.xml</loc><lastmod>{TODAY}</lastmod></sitemap>
  <sitemap><loc>{BASE_URL}/sitemap-products.xml</loc><lastmod>{TODAY}</lastmod></sitemap>
</sitemapindex>
"""
    write_page("sitemap.xml", sitemap_index)

    robots = f"User-agent: *\nAllow: /\nSitemap: {BASE_URL}/sitemap.xml\n"
    write_page("robots.txt", robots)

    print(f"Generated: {len(page_urls)} pages, {len(cat_urls)} category pages, {len(prod_urls)} product pages, 404.html, 4 XML sitemaps, robots.txt")


if __name__ == "__main__":
    main()
