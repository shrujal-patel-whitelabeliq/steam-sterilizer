"""Generate docs/products-inventory.md from the verbatim content snapshot.

Usage: python -I gen_products_md.py <content-snapshot.json> <media_inventory.json> <out.md>
"""
import json
import sys

snap = json.load(open(sys.argv[1], encoding="utf-8"))
inv = json.load(open(sys.argv[2], encoding="utf-8"))
out_path = sys.argv[3]
media_by_id = {m["id"]: m for m in inv["media"]}

# ---- Proposals (clearly labelled as such in the document) ----
CATS = {
    "sterilization-fumigation": "Sterilization & Fumigation",
    "mixing-blending-cooking": "Mixing, Blending & Cooking",
    "drying": "Drying Equipment",
    "fruit-vegetable-processing": "Fruit & Vegetable Processing",
    "pumps-filling-conveying": "Pumps, Filling & Conveying",
    "cold-storage": "Cold Storage",
}
P = {  # live slug: (proposed category, proposed new slug, proposed display name or None if unchanged)
    "semi-continues-steam-sterllizer": ("sterilization-fumigation", "semi-continuous-steam-sterilizer", "Semi Continuous Steam Sterilizer"),
    "batch-steam-sterilizer-2": ("sterilization-fumigation", "batch-steam-sterilizer", None),
    "continuous-steam-sterilizer-with-dryer": ("sterilization-fumigation", "continuous-steam-sterilizer-with-dryer", "Continuous Steam Sterilizer with Dryer"),
    "retort-steam-sterilizer": ("sterilization-fumigation", "retort-steam-sterilizer", None),
    "eto-sterilizer": ("sterilization-fumigation", "eto-sterilizer", None),
    "mbr-fumigation-machine": ("sterilization-fumigation", "mbr-fumigation-machine", None),
    "mass-ribben-paddle-blender": ("mixing-blending-cooking", "mass-ribbon-paddle-blender", "Mass Ribbon Paddle Blender"),
    "cone-mixuture": ("mixing-blending-cooking", "cone-mixture", "Cone Mixture"),
    "s-s-liquid-mixing": ("mixing-blending-cooking", "ss-liquid-mixing", None),
    "chatni-cooking-kettle": ("mixing-blending-cooking", "chatni-cooking-kettle", None),
    "s-s-centrifugal-pump": ("pumps-filling-conveying", "ss-centrifugal-pump", None),
    "bottle-pouch-filling-machine": ("pumps-filling-conveying", "bottle-pouch-filling-machine", "Bottle Pouch Filling Machine"),
    "materials-packing-conveyers": ("pumps-filling-conveying", "material-packing-conveyors", "Materials & Packing Conveyors"),
    "vacuum-dryer": ("drying", "vacuum-dryer", "Vacuum Dryer"),
    "continuous-conveyor-dryer": ("drying", "continuous-conveyor-dryer", None),
    "tray-dryer": ("drying", "tray-dryer", "Tray Dryer"),
    "continues-rotary-dryer": ("drying", "continuous-rotary-dryer", "Continuous Rotary Dryer"),
    "fruits-vegetable-cutting-machine": ("fruit-vegetable-processing", "fruits-vegetable-cutting-machine", "Fruits & Vegetable Cutting Machine"),
    "pineapple-skin-remover": ("fruit-vegetable-processing", "pineapple-skin-remover", None),
    "cont-fruit-veg-washer": ("fruit-vegetable-processing", "continuous-fruit-vegetable-washer", "Continuous Fruit & Vegetable Washer"),
    "walk-in-cold-room": ("cold-storage", "walk-in-cold-room", "Walk-in Cold Room"),
}
# Verbatim snippets that look like typos / markup artefacts -> proposed correction (NOT applied).
FIXES = {
    "semi-continues-steam-sterllizer": [("Sterllizer / Continues (product name)", "Sterilizer / Continuous"),
                                         ("\"Capacity/Batch: 250 kg, 500 Kg, 750 Kg\" and \"1000 Kg (0.5 Bulk Density)\" are two separate bullets", "possibly one line: confirm")],
    "batch-steam-sterilizer-2": [("Each Food Partical Steriled.", "Each food particle sterilized."), ("Staph qureus", "Staph aureus"),
                                 ("Entero bad", "unclear: possibly \"Enterobacteriaceae\"; confirm"), ("Auto clave", "Autoclave")],
    "continuous-steam-sterilizer-with-dryer": [("Vessel designee pressure 40 PSIG.", "Vessel design pressure 40 PSIG."),
                                               ("S.S. Sieve oscillating Beg", "unclear: possibly \"Bed\"; confirm"),
                                               ("ARE LASO AVAILABLE", "ARE ALSO AVAILABLE")],
    "eto-sterilizer": [("retairing flavour", "retaining flavour")],
    "mbr-fumigation-machine": [("device for dozing", "device for dosing"), ("s2 m x 2 m x 4 m.", "2 m x 2 m x 4 m.")],
    "mass-ribben-paddle-blender": [("Ribben (product name)", "Ribbon"), ("apposite threading", "unclear: possibly \"opposite\"; confirm")],
    "cone-mixuture": [("Mixuture (product name)", "Mixture")],
    "s-s-liquid-mixing": [("S.S. Anchore type and Scraper. s", "S.S. Anchor type and Scraper.")],
    "s-s-centrifugal-pump": [("Floor Rate", "Flow Rate")],
    "vacuum-dryer": [("Suitable to Dry Met material", "unclear: possibly \"Wet\"; confirm")],
    "continuous-conveyor-dryer": [("ompartmental cubical insulated body", "Compartmental cubical insulated body"),
                                  ("Temperature up to 100 0c.", "Temperature up to 100 °C. (the \"0\" is used as a degree sign)")],
    "cont-fruit-veg-washer": [("Flow control value", "Flow control valve"), ("For water correction Tank.", "unclear: possibly \"collection\"; confirm"),
                              ("Self : Ht. Adjustable Perforated", "unclear: possibly \"Shelf\"; confirm"),
                              ("Cont.Fruit & Veg.Washer (product name)", "Continuous Fruit & Vegetable Washer")],
    "materials-packing-conveyers": [("Inter mediate guide rollers", "Intermediate guide rollers"), ("conveyers (product name)", "conveyors")],
    "walk-in-cold-room": [("+ 5 0 c to 8 0 c. & 8 0 c to – 24 0 c.", "+5 °C to 8 °C & 8 °C to –24 °C (\"0\" used as degree sign)"),
                          ("REFREGERATION", "REFRIGERATION"), ("INSULATIONCORE THICHNESS", "INSULATION CORE THICKNESS"),
                          ("38-40 Kgs./M 3", "38–40 kg/m³"), ("0.6mm G.1 Colour coated sheets", "unclear: possibly \"G.I.\" (galvanised iron); confirm"),
                          ("Silicon sealent", "Silicone sealant"), ("Chequard Alumin sheet", "Chequered Aluminium sheet"),
                          ("Gas : R – 22 , 310 , R – 404.", "unclear: \"310\" may be a refrigerant designation; confirm")],
    "continues-rotary-dryer": [("Heating Direct or Indirect.,/li>", "Heating Direct or Indirect. (broken HTML visible on live site)"),
                               ("M.O.C S.S.316/304 contact parts ORM.s.", "unclear: possibly \"or M.S.\" (mild steel); confirm"),
                               ("Continues (product name)", "Continuous")],
}
STATUS = {"tray-dryer": "Coming Soon (no content and no image on the live site)",
          "fruits-vegetable-cutting-machine": "Coming Soon (no content and no image on the live site)"}
EXTRA_NOTES = {
    "continues-rotary-dryer": ["Two spec lines (marked ⚠ HIDDEN) exist in the page source but are **not visible on the live site** because of a malformed `<li.` tag. They are recovered verbatim here; restoring them on the new site needs approval."],
    "semi-continues-steam-sterllizer": ["The page embeds the company video `jb_brothers.mp4` (13.6 MB, 1:41), the same video as the homepage “The Gallery” block."],
    "continuous-steam-sterilizer-with-dryer": ["The page states batch-type sterilizers are also available (last paragraph). That is the only product-to-product relationship stated on the live site (→ Batch Steam Sterilizer)."],
    "batch-steam-sterilizer-2": ["The library also holds higher-resolution unused originals of real batch-sterilizer imagery: #2569 batch-steam-sterilizer.jpg (849×725, operator loading trays), #2599 batch-steam-sterilizer-1.png (1171×914), #2603 batch-steam-sterilizer-plan2.png (1196×676), plus #2849 batch-steam-sterilizer1.jpg (500×500)."],
    "retort-steam-sterilizer": ["Higher-resolution unused originals exist: #2619 steam-sterilizer.jpg (1373×989) and #2620 steam-sterilizer-1.jpg (773×831), the same subjects as the displayed 500×500 images."],
    "eto-sterilizer": ["A higher-resolution unused original exists: #2609 eto.jpg (2221×924)."],
    "semi-continues-steam-sterllizer#2": None,
}
EXTRA_NOTES["semi-continues-steam-sterllizer"].append("Unused related originals: #2615 semi-continuous-steam-sterilizer.jpg (1194×1729), #2860/#2861 (500×500), and flow-diagram variants #2621/#3086/#3091 (981×2102), #3093 (700×700), #3100 Untitled-1.jpg (800×1075).")
EXTRA_NOTES["continuous-steam-sterilizer-with-dryer"].append("Unused high-resolution process schematic #2605 continuous-steam-sterilizer.jpg (2089×1401).")
del EXTRA_NOTES["semi-continues-steam-sterllizer#2"]


def md_text(t):
    """Verbatim text -> markdown: keep line breaks as hard breaks."""
    return t.replace("\n", "  \n")


def render_items(items, depth=0):
    lines = []
    pad = "  " * depth
    for it in items:
        txt = it["text"]
        flag = " ⚠ HIDDEN on live site (malformed `<li.` tag)" if it.get("flags") else ""
        first, *rest = txt.split("\n") if txt else [""]
        lines.append(f"{pad}- {first}{'  ' if rest else ''}{flag}")
        for r in rest:
            lines.append(f"{pad}  {r}  ")
        for b in it.get("details", []):
            if b["type"] == "list":
                lines.extend(render_items(b["items"], depth + 1))
            elif b["type"] == "paragraph":
                ps = b["text"].split("\n")
                lines.append(f"{pad}  - {ps[0]}" + ("  " if len(ps) > 1 else ""))
                for r in ps[1:]:
                    lines.append(f"{pad}    {r}  ")
        if it.get("children"):
            lines.extend(render_items(it["children"], depth + 1))
    return lines


def render_blocks(blocks):
    out = []
    for b in blocks:
        t = b["type"]
        if t == "heading":
            out.append(f"**{b['text']}** _(live heading, h{b['level']})_")
            out.append("")
        elif t == "paragraph":
            out.append(md_text(b["text"]))
            out.append("")
        elif t == "list":
            out.extend(render_items(b["items"]))
            out.append("")
        elif t == "table":
            for r in b["rows"]:
                out.append("| " + " | ".join(r) + " |")
            out.append("")
        elif t == "image":
            out.append(f"_[image in content flow: {b['original_src'].rsplit('/uploads/', 1)[-1]}]_")
            out.append("")
        elif t == "video":
            out.append(f"_[video: {b['src'].rsplit('/uploads/', 1)[-1]}]_")
            out.append("")
    return out


L = []
w = L.append
prods = snap["products"]
w("# Products Inventory: JB Brothers (steamsterilizer.in)")
w("")
w(f"Captured from the live site on {snap['captured']}. Generated from `docs/data/content-snapshot.json`, which holds the verbatim, structured copy of each page.")
w("")
w("**Rules applied:** every product on the live site is listed. Text is reproduced **verbatim**: spelling, spacing, capitalisation and punctuation are as published, with HTML entities decoded. Bold is shown as `**…**` and line breaks as in the source. Nothing has been shortened, merged, summarised or invented. Typos and markup artefacts are **not corrected** here. Proposed corrections are listed separately per product and need client approval.")
w("")
w("**Proposals are labelled.** The live site has **no product categories**: all 21 products sit in one flat “Products” drop-down. Category groupings, new URLs and corrected display names below are proposals for the redesign, pending approval.")
w("")
w("## Summary")
w("")
w(f"- Products on live site: **{len(prods)}**. All appear in the header “Products” drop-down and as WordPress pages.")
w("- Products with full content: **19**. Two show only “Coming Soon”, with no specifications and no image: **Tray dryer** and **Fruits & vegetable Cutting machine**.")
w("- No product has a meta description. HTML titles follow `<Product> – JB Brothers`.")
w("- Product images on the live pages are 270×270 crops. Originals in the media library are mostly **500×500**. A few higher-resolution originals exist but are unused (noted per product).")
w("- No product has alt text on its images (`alt=\"\"`).")
w("- There are no product PDFs, brochures, prices, model numbers or certifications anywhere on the live site.")
w("- An image pair labelled **“vaccum-kettle”** (#2838, #2865, 500×500) exists in the media library and in the homepage gallery grid's image list, but there is **no Vacuum Kettle product page**. It is not added as a product; it's an open question for the client.")
w("")
w("### At a glance")
w("")
w("| # | Live product name (verbatim) | Live URL | Status | Images on page | Proposed category | Proposed new URL |")
w("|---|---|---|---|---|---|---|")
for i, p in enumerate(prods, 1):
    cat, nslug, disp = P[p["slug"]]
    n_img = sum(1 for b in p["blocks"] if b["type"] == "image")
    status = "Coming Soon" if p["slug"] in STATUS else "Complete"
    w(f"| {i} | {p['page_title']} | `/{p['slug']}/` | {status} | {n_img} | {CATS[cat]} | `/products/{cat}/{nslug}/` |")
w("")
w("### Proposed categories (for approval)")
w("")
w("| Proposed category | Slug | Products | Basis |")
w("|---|---|---|---|")
basis = {
    "sterilization-fumigation": "Product names (sterilizer / fumigation). The homepage features 3 sterilizers together.",
    "mixing-blending-cooking": "Product names and specs: blender, cone mixer, liquid mixing vessel, jacketed cooking kettle.",
    "drying": "Product names (dryer).",
    "fruit-vegetable-processing": "Product names (fruit / vegetable cutting, peeling, washing).",
    "pumps-filling-conveying": "Product names (pump, filling machine, conveyors).",
    "cold-storage": "Product name (cold room).",
}
for c, name in CATS.items():
    members = [pp["page_title"] for pp in prods if P[pp["slug"]][0] == c]
    w(f"| {name} | `{c}` | {len(members)}: {'; '.join(members)} | {basis[c]} |")
w("")
w("Total across categories: " + str(sum(1 for pp in prods)) + " (every product assigned exactly once).")
w("")
w("---")
w("")
for i, p in enumerate(prods, 1):
    cat, nslug, disp = P[p["slug"]]
    w(f"## {i}. {p['page_title']}")
    w("")
    w("| Field | Value |")
    w("|---|---|")
    w(f"| Live URL | {p['url']} |")
    w(f"| WordPress page ID | {p['wp_id']} |")
    w(f"| Live nav position | Header ▸ Products ▸ item {i} of {len(prods)} |")
    w(f"| HTML title (verbatim) | {p['html_title']} |")
    w(f"| Meta description | {'none' if not p['meta_description'] else p['meta_description']} |")
    w(f"| Content status | {STATUS.get(p['slug'], 'Complete')} |")
    w(f"| Live page-header banner | `{(p['header_banner'] or 'none').rsplit('/uploads/', 1)[-1]}` (generic stock image, not product imagery) |")
    w(f"| Proposed category | {CATS[cat]} _(proposal)_ |")
    w(f"| Proposed display name | {disp + ' _(proposal; live spelling kept until approved)_' if disp else 'unchanged'} |")
    w(f"| Proposed new URL | `/products/{cat}/{nslug}/` (301 from the live URL) |")
    w("")
    w("### Content (verbatim, in live order)")
    w("")
    if not p["blocks"]:
        w("_No content._")
        w("")
    L.extend(render_blocks(p["blocks"]))
    imgs = [b for b in p["blocks"] if b["type"] == "image"]
    w("### Images")
    w("")
    if imgs:
        w("| # | Shown on live page | Original file (media library) | Original size | Media ID |")
        w("|---|---|---|---|---|")
        for k, b in enumerate(imgs, 1):
            w(f"| {k} | `{b['displayed_src'].rsplit('/', 1)[-1]}` | `{b['original_src'].rsplit('/uploads/', 1)[-1]}` | {b['original_width']}×{b['original_height']} | {b['media_id']} |")
    else:
        w("**Missing:** no product image on the live site. Do not substitute stock or AI imagery; request a real photo from the client.")
    w("")
    notes = EXTRA_NOTES.get(p["slug"], [])
    if notes:
        w("### Notes")
        w("")
        for n in notes:
            w(f"- {n}")
        w("")
    fx = FIXES.get(p["slug"], [])
    if fx:
        w("### Proposed corrections (not applied; need client approval)")
        w("")
        w("| Verbatim on live site | Proposed |")
        w("|---|---|")
        for a, b in fx:
            w(f"| {a} | {b} |")
        w("")
    w("---")
    w("")

open(out_path, "w", encoding="utf-8").write("\n".join(L))
print("wrote", out_path, len(L), "lines")
