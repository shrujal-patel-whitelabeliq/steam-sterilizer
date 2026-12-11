"""Package media_inventory.py output as docs/data/media-inventory.json.

Adds the capture note, renames the orphan list for readers, and drops the
page->media `usage` map (each media item already carries its own usage).

Usage: python -I package_media_inventory.py <media_inventory.json> <out.json>
"""
import json
import sys

src = json.load(open(sys.argv[1], encoding="utf-8"))
out = {
    "note": "WordPress media library (REST /wp/v2/media) captured 2026-12-11; 319 of 370 items publicly listed (51 are attached to non-public parents and were not returned).",
    "media": src["media"],
    "used_on_site_but_not_in_library": src["used_not_in_library"],
}
with open(sys.argv[2], "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
