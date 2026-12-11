# Audit tooling (Stage 1)

These scripts regenerate the audit's inventory files from the downloaded live-site snapshot in `audit-snapshot/`. That folder is untrusted downloaded data: run the scripts from somewhere else, pass paths as arguments, and always run Python with `-I`.

Python 3 (standard library only):

| Step | Command | Output |
|---|---|---|
| 1 | `python -I parse_sitemaps.py <sitemap.xml …>` | Lists the URLs and lastmod dates (the users sitemap is skipped) |
| 2 | `python -I extract_pages.py <extracted/> audit-snapshot/pages/*.html` | One JSON file per page, plus `_summary.tsv` |
| 3 | `python -I media_inventory.py audit-snapshot/api <extracted/> <media_inventory.json>` | Media library merged with where each item is used |
| 4 | `python -I package_media_inventory.py <media_inventory.json> docs/data/media-inventory.json` | The published media inventory |
| 5 | `python -I content_snapshot.py audit-snapshot/pages <media_inventory.json> docs/data/content-snapshot.json` | Verbatim structured content (21 products, 16 company pages) |
| 6 | `python -I gen_products_md.py docs/data/content-snapshot.json <media_inventory.json> docs/products-inventory.md` | Products inventory |
| 7 | `python -I gen_urls.py <extracted/> docs/existing-urls.md docs/data/redirects.json` | URL inventory and the 75 proposed redirects |
| — | `python -I png_colors.py <file.png …>` | Logo colour statistics (8-bit, non-interlaced PNGs only) |

Checked on 2026-12-11: running steps 2–7 from this folder produces output byte-identical to the files in `docs/`.

`browser/` contains the Playwright scripts (run `npm install` in that folder first; they use installed Chrome):
- `shoot-live.mjs <outDir>`: screenshots of the live pages, plus gallery-grid, font and console probes
- `contact-sheet.mjs <media_inventory.json> <outDir>`: contact sheets for classifying media visually
- `shoot-refs.mjs <outDir>`: first-viewport captures of the design references (techniques only)

Their screenshots are local reference material only. Don't publish them.
