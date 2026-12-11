"""Build a media inventory from WP REST media JSON + extracted page JSON.

Usage: python -I media_inventory.py <api_dir> <extracted_dir> <out_json>
"""
import glob
import html
import json
import os
import re
import sys

api_dir, ex_dir, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
GALLERY_IDS = [2847, 2848, 2853, 2849, 2850, 2851, 2852, 2854, 2855, 2856, 2857, 2858,
               2859, 2860, 2861, 2862, 2865, 2864, 2863]

media = []
for f in sorted(glob.glob(os.path.join(api_dir, "media-*.json"))):
    if f.endswith(".headers"):
        continue
    media.extend(json.load(open(f, encoding="utf-8")))

SIZE_RE = re.compile(r"-(\d+)x(\d+)(?=\.[a-z0-9]+$)", re.I)


def base_of(url):
    url = url.split("?")[0]
    return SIZE_RE.sub("", url)


# usage map from extracted pages
usage = {}
for f in glob.glob(os.path.join(ex_dir, "*.json")):
    name = os.path.basename(f)[:-5]
    if name.startswith("_"):
        continue
    r = json.load(open(f, encoding="utf-8"))
    urls = [(i["src"], i["where"]) for i in r["images"]]
    urls += [(b["url"], "bg") for b in r["bg_images"]]
    urls += [(u, "media") for u in r.get("media", [])]
    urls += [(u, "head-icon") for k in ("icon", "apple-touch-icon") for u in r["head_links"].get(k, [])]
    for u, where in urls:
        if "wp-content/uploads" not in u:
            continue
        usage.setdefault(base_of(u), set()).add(f"{name}:{where}:{u.rsplit('/',1)[-1]}")

rows = []
for m in media:
    md = m.get("media_details") or {}
    src = m.get("source_url", "")
    sizes = md.get("sizes") or {}
    rows.append({
        "id": m["id"],
        "date": m.get("date", "")[:10],
        "title": html.unescape((m.get("title") or {}).get("rendered", "")),
        "alt": m.get("alt_text", ""),
        "caption": re.sub(r"<[^>]+>", "", html.unescape((m.get("caption") or {}).get("rendered", ""))).strip(),
        "mime": m.get("mime_type", ""),
        "url": src,
        "width": md.get("width"),
        "height": md.get("height"),
        "filesize": md.get("filesize"),
        "parent": m.get("post"),
        "sizes": sorted(sizes.keys()),
        "used_on": sorted(usage.get(base_of(src), [])),
        "in_home_grid": m["id"] in GALLERY_IDS,
        "folder": "/".join(src.split("/wp-content/uploads/")[-1].split("/")[:2]) if "/uploads/" in src else "",
    })

# images used on pages but not present in media library
lib_bases = {base_of(r["url"]) for r in rows}
orphans = sorted(b for b in usage if b not in lib_bases)

json.dump({"media": rows, "used_not_in_library": orphans, "usage": {k: sorted(v) for k, v in usage.items()}},
          open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

sys.stdout.reconfigure(encoding="utf-8")
print("library items:", len(rows))
from collections import Counter
print("by folder:", sorted(Counter(r["folder"] for r in rows).items()))
print("by mime:", Counter(r["mime"] for r in rows))
print("used on site:", sum(1 for r in rows if r["used_on"]))
print("home grid items found:", sum(1 for r in rows if r["in_home_grid"]), "of", len(GALLERY_IDS))
print("used but not in library:", len(orphans))
for o in orphans:
    print("   ORPHAN", o, sorted(usage[o])[:3])
