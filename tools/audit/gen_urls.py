"""Generate docs/existing-urls.md and docs/data/redirects.json.

Usage: python -I gen_urls.py <extracted_dir> <out_md> <out_json>
"""
import json
import sys
from pathlib import Path

ex = Path(sys.argv[1])
BASE = "https://www.steamsterilizer.in"

PRODUCT_MAP = {
    "semi-continues-steam-sterllizer": "/products/sterilization-fumigation/semi-continuous-steam-sterilizer/",
    "batch-steam-sterilizer-2": "/products/sterilization-fumigation/batch-steam-sterilizer/",
    "continuous-steam-sterilizer-with-dryer": "/products/sterilization-fumigation/continuous-steam-sterilizer-with-dryer/",
    "retort-steam-sterilizer": "/products/sterilization-fumigation/retort-steam-sterilizer/",
    "eto-sterilizer": "/products/sterilization-fumigation/eto-sterilizer/",
    "mbr-fumigation-machine": "/products/sterilization-fumigation/mbr-fumigation-machine/",
    "mass-ribben-paddle-blender": "/products/mixing-blending-cooking/mass-ribbon-paddle-blender/",
    "cone-mixuture": "/products/mixing-blending-cooking/cone-mixture/",
    "s-s-liquid-mixing": "/products/mixing-blending-cooking/ss-liquid-mixing/",
    "chatni-cooking-kettle": "/products/mixing-blending-cooking/chatni-cooking-kettle/",
    "s-s-centrifugal-pump": "/products/pumps-filling-conveying/ss-centrifugal-pump/",
    "bottle-pouch-filling-machine": "/products/pumps-filling-conveying/bottle-pouch-filling-machine/",
    "materials-packing-conveyers": "/products/pumps-filling-conveying/material-packing-conveyors/",
    "vacuum-dryer": "/products/drying/vacuum-dryer/",
    "continuous-conveyor-dryer": "/products/drying/continuous-conveyor-dryer/",
    "tray-dryer": "/products/drying/tray-dryer/",
    "continues-rotary-dryer": "/products/drying/continuous-rotary-dryer/",
    "fruits-vegetable-cutting-machine": "/products/fruit-vegetable-processing/fruits-vegetable-cutting-machine/",
    "pineapple-skin-remover": "/products/fruit-vegetable-processing/pineapple-skin-remover/",
    "cont-fruit-veg-washer": "/products/fruit-vegetable-processing/continuous-fruit-vegetable-washer/",
    "walk-in-cold-room": "/products/cold-storage/walk-in-cold-room/",
}
KEEP = {  # company pages keep their exact URL
    "home": "/", "about-us": "/about-us/", "mds-desk": "/mds-desk/", "management": "/management/",
    "vision": "/vision/", "mission": "/mission/", "quality": "/quality/", "r-d": "/r-d/",
    "infrastructure": "/infrastructure/", "network": "/network/", "our-clients": "/our-clients/",
    "export": "/export/", "gallery": "/gallery/", "products": "/products/", "contact": "/contact/",
    "feedback": "/feedback/",
}
NOTES = {
    "infrastructure": "Live page says “Coming Soon”. Keep the URL; content needed from client.",
    "network": "Live page says “Coming Soon”. Keep the URL; content needed from client.",
    "gallery": "Live page is empty. The new Gallery uses the 19 images from the homepage grid plus the company video.",
    "products": "Live page is empty and the nav links to “#”. The new site makes this the real product index.",
    "mds-desk": "Not in live menus; the same text appears on the homepage.",
    "feedback": "Contact Form 7 form #1211. Rebuilt as an accessible enquiry/feedback form.",
}

rows, redirects = [], []
summary = json.loads((ex / "_summary.tsv").read_text(encoding="utf-8").split("\n", 1)[0] and "{}")
tsv = (ex / "_summary.tsv").read_text(encoding="utf-8").splitlines()[1:]
info = {}
for line in tsv:
    name, wpid, words, mimg, bg, forms, title = line.split("\t")
    info[name] = (wpid, title)


def add(old, typ, title, target, code, note=""):
    rows.append((old, typ, title, target, code, note))
    if code in ("301", "308") and old != target:
        redirects.append({"source": old, "destination": target, "permanent": True, "note": note or typ})


# Pages
for name, (wpid, title) in sorted(info.items()):
    if name.startswith("here-are") or name.startswith("portfolios_"):
        continue
    old = "/" if name == "home" else f"/{name}/"
    if name in PRODUCT_MAP:
        add(old, "Product page", title, PRODUCT_MAP[name], "301", "Product moves under /products/<category>/ (proposed slug).")
    elif name in KEEP:
        add(old, "Company page" if name != "home" else "Homepage", title, KEEP[name], "keep", NOTES.get(name, "URL unchanged."))
    elif name == "our-service":
        add(old, "Empty page (unlinked)", title, "/products/", "301", "Empty on live and not linked anywhere. Proposal: redirect to the product index (needs approval; alternative: keep as a page if the client supplies content).")
    else:
        add(old, "Page", title, "?", "review", "")
# Demo posts / portfolios
for name, (wpid, title) in sorted(info.items()):
    if name.startswith("here-are"):
        add(f"/{name}/", "Theme demo blog post (Lorem ipsum)", title, "/", "301", "Theme demo content; not JB content. Alternative: 410 Gone.")
    elif name.startswith("portfolios_"):
        slug = name[len("portfolios_"):]
        add(f"/portfolios/{slug}/", "Theme demo portfolio (Lorem ipsum)", title, "/gallery/", "301", "Theme demo content; nearest real section is Gallery. Alternative: 410 Gone.")
# Taxonomy archives (from sitemaps)
tax = {
    "category": ["life-style", "business", "entertainment", "fashion-trend", "photography", "real-life"],
    "tag": ["fashion-trend", "real-life", "image", "quote", "tag", "video", "psd-teplates", "business", "portfolio", "construction", "one-page"],
    "type": ["video", "gallery"],
    "portfolios_category": ["builder", "electric", "hammer"],
    "portfolios_tag": ["test"],
}
for base, slugs in tax.items():
    tgt = "/gallery/" if base.startswith("portfolios") else "/"
    for s in slugs:
        add(f"/{base}/{s}/", f"Demo taxonomy archive ({base})", "—", tgt, "301", "Theme demo archive.")
# WordPress system URLs (patterns)
patterns = [
    ("/portfolios/", "Demo portfolio archive", "/gallery/", "301", "Post-type archive."),
    ("/feed/", "RSS feed", "/", "301", "No blog on the new site."),
    ("/comments/feed/", "Comments feed", "/", "301", "No comments on the new site."),
    ("/wp-sitemap.xml", "Sitemap index", "/sitemap.xml", "301", "Replaced by the Next.js sitemap."),
    ("/wp-sitemap-:name.xml", "Sub-sitemaps (pattern)", "/sitemap.xml", "301", "Replaced by the Next.js sitemap."),
    ("/author/:slug/", "Author archives (pattern)", "/", "301", "No author pages on the new site."),
    ("/page/:n/", "Paginated home (pattern)", "/", "301", ""),
    ("/?s=:q", "WordPress search (query)", "/products/?q=:q", "301", "Search is redirected to the product finder."),
    ("/wp-content/uploads/:path*", "Uploaded media (pattern)", "/media/:path*", "301", "Only for media migrated to the new site with the same year/month/filename. Others return 404."),
]
for old, typ, tgt, code, note in patterns:
    rows.append((old, typ, "—", tgt, code, note))
    redirects.append({"source": old, "destination": tgt, "permanent": True, "note": note or typ, "pattern": True})

L = []
w = L.append
w("# Existing URLs and Redirect Map")
w("")
w("Captured 2026-12-11 from the live sitemaps and pages of https://www.steamsterilizer.in. Every URL in the live sitemaps is listed, plus the WordPress system URL patterns.")
w("")
w("**Policy (proposal, for approval):**")
w("")
w("- **Company pages keep their exact URL**, so no redirect is needed.")
w("- **Product pages** move to `/products/<category>/<product>/` with a **301**.")
w("- **Theme demo content** (Lorem-ipsum posts, portfolios and archives) is retired with a **301** to the closest real page. 410 Gone is the alternative if preferred.")
w("- Trailing slashes are preserved (`trailingSlash: true`), matching the live URL style.")
w("- The same map is stored as [data/redirects.json](data/redirects.json) and will drive `next.config` redirects in Stage 4.")
w("")
counts = {}
for r in rows:
    counts[r[4]] = counts.get(r[4], 0) + 1
w(f"**Totals:** {len(rows)} rows · keep: {counts.get('keep',0)} · 301: {counts.get('301',0)} · needs review: {counts.get('review',0)}")
w("")
sections = [
    ("Pages kept at the same URL", lambda r: r[4] == "keep"),
    ("Product pages (301 to new product URLs)", lambda r: r[1] == "Product page"),
    ("Other pages", lambda r: r[1].startswith("Empty page")),
    ("Theme demo posts and portfolios (301)", lambda r: r[1].startswith("Theme demo")),
    ("Theme demo taxonomy archives (301)", lambda r: r[1].startswith("Demo taxonomy")),
    ("WordPress system URLs and patterns (301)", lambda r: r[2] == "—" and not r[1].startswith("Demo taxonomy")),
]
for title, pred in sections:
    sel = [r for r in rows if pred(r)]
    if not sel:
        continue
    w(f"## {title} ({len(sel)})")
    w("")
    w("| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |")
    w("|---|---|---|---|---|---|")
    for old, typ, ttl, tgt, code, note in sel:
        w(f"| `{old}` | {typ} | {ttl} | `{tgt}` | {code} | {note} |")
    w("")
w("## Not redirected")
w("")
w("- `/wp-admin/`, `/wp-login.php` and `/wp-json/` return 404 on the new site. There's no CMS, so these shouldn't be redirected.")
w("- Image files that aren't migrated, mainly the theme-demo media from 2016–2017, return 404.")
w("")
w("## Verification plan (Stage 6)")
w("")
w("A Playwright test requests every `source` in `redirects.json` and asserts a single 301/308 hop to the expected `destination`, with no chains and no loops. The new sitemap must contain every kept URL and every new product and category URL.")

Path(sys.argv[2]).write_text("\n".join(L), encoding="utf-8")
Path(sys.argv[3]).write_text(json.dumps({"generated": "2026-12-11", "status": "proposal — pending approval", "redirects": redirects}, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(rows), "rows;", len(redirects), "redirects;", counts)
