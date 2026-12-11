"""Verbatim structured content snapshot of steamsterilizer.in pages.

Usage: python -I content_snapshot.py <pages_dir> <media_inventory.json> <out.json>

For each page: entry-content (or homepage main) -> ordered blocks:
  {"type":"heading","level":n,"text":...}
  {"type":"paragraph","text":...}          (line breaks kept as \n, bold as **x**)
  {"type":"list","ordered":bool,"items":[{"text":...,"children":[...],"flags":[...]}]}
  {"type":"table","rows":[[...],...]}
  {"type":"image",...}, {"type":"video","src":...}
Text is kept exactly as published (entities decoded only). Malformed markup that
hides text in browsers (e.g. "<li.") is recovered and flagged, never silently fixed.
"""
import html
import importlib.util
import json
import re
import sys
from pathlib import Path

spec = importlib.util.spec_from_file_location("xp", str(Path(__file__).with_name("extract_pages.py")))
xp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(xp)

pages_dir, inv_path, out_path = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
inv = json.load(open(inv_path, encoding="utf-8"))
SIZE_RE = re.compile(r"-(\d+)x(\d+)(?=\.[a-z0-9]+$)", re.I)
by_url = {m["url"]: m for m in inv["media"]}

PRODUCTS = [  # live header-menu order
    "semi-continues-steam-sterllizer", "batch-steam-sterilizer-2", "continuous-steam-sterilizer-with-dryer",
    "retort-steam-sterilizer", "eto-sterilizer", "mbr-fumigation-machine", "mass-ribben-paddle-blender",
    "cone-mixuture", "s-s-liquid-mixing", "s-s-centrifugal-pump", "vacuum-dryer", "continuous-conveyor-dryer",
    "tray-dryer", "bottle-pouch-filling-machine", "fruits-vegetable-cutting-machine", "chatni-cooking-kettle",
    "pineapple-skin-remover", "cont-fruit-veg-washer", "materials-packing-conveyers", "walk-in-cold-room",
    "continues-rotary-dryer",
]
COMPANY = ["about-us", "mds-desk", "management", "vision", "mission", "quality", "r-d", "infrastructure",
           "network", "our-clients", "export", "our-service", "gallery", "products", "contact", "feedback"]


def media_for(src):
    orig = SIZE_RE.sub("", src)
    m = by_url.get(orig)
    return {
        "displayed_src": src,
        "original_src": orig,
        "media_id": m["id"] if m else None,
        "original_width": m["width"] if m else None,
        "original_height": m["height"] if m else None,
        "in_media_library": bool(m),
    }


def inline(node):
    """Inline text with **bold**, \n for <br>, entities decoded, whitespace collapsed per line."""
    out = []
    BR = " "  # only <br> creates a line break; source newlines are whitespace

    def rec(n):
        if n.tag == "#text":
            out.append(re.sub(r"\s", " ", n.data)); return
        if n.tag in xp.SKIP or n.tag in ("ul", "ol", "img", "table"):
            return
        if n.tag == "br":
            out.append(BR); return
        if n.tag in ("strong", "b"):
            inner = []
            saved = len(out)
            for c in n.children:
                rec(c)
            txt = "".join(out[saved:])
            del out[saved:]
            if txt.strip():
                lead = " " if txt[:1].isspace() else ""
                trail = " " if txt[-1:].isspace() else ""
                parts = [p.strip() for p in txt.split(BR)]
                out.append(lead + BR.join(f"**{p}**" if p else "" for p in parts) + trail)
            return
        for c in n.children:
            rec(c)

    rec(node)
    s = "".join(out).replace(BR, "\n")
    lines = [re.sub(r"[ \t\r\f\v]+", " ", ln).strip() for ln in s.split("\n")]
    while lines and not lines[0]:
        lines.pop(0)
    while lines and not lines[-1]:
        lines.pop()
    return "\n".join(lines)


def list_items(ul):
    items = []
    for li in ul.children:
        if li.tag != "li":
            # Invalid-but-rendered content placed directly inside <ul> (e.g. <p>/<div> after an <li>):
            # browsers show it right after the previous item, so attach it there as "details".
            if li.tag == "#text" and not li.data.strip():
                continue
            det = blocks_of(li) if li.tag != "#text" else [{"type": "paragraph", "text": re.sub(r"\s+", " ", li.data).strip()}]
            if det:
                if items:
                    items[-1].setdefault("details", []).extend(det)
                else:
                    items.append({"text": "", "details": det})
            continue
        item = {"text": inline(li)}
        sub = [c for c in li.children if c.tag in ("ul", "ol")]
        if sub:
            item["children"] = []
            for s in sub:
                item["children"].extend(list_items(s))
        if li.attrs.get("data-malformed-source"):
            item["flags"] = ["hidden-on-live-site: malformed '<li.' tag in page source; text recovered verbatim"]
        imgs = [n for n in li.walk() if n.tag == "img"]
        if imgs:
            item["images"] = [media_for(xp.img_src(i)) for i in imgs]
        items.append(item)
    return items


def blocks_of(container):
    blocks = []

    def emit_para(n):
        t = inline(n)
        if t:
            blocks.append({"type": "paragraph", "text": t})

    def rec(n):
        if n.tag == "#text":
            t = re.sub(r"\s+", " ", n.data).strip()
            if t:
                blocks.append({"type": "paragraph", "text": t})
            return
        if n.tag in xp.SKIP or n.tag in ("form",):
            return
        if n.tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            t = inline(n)
            if t:
                blocks.append({"type": "heading", "level": int(n.tag[1]), "text": t})
            for i in [x for x in n.walk() if x.tag == "img"]:
                blocks.append({"type": "image", **media_for(xp.img_src(i)), "alt": i.attrs.get("alt", "")})
            return
        if n.tag in ("ul", "ol"):
            blocks.append({"type": "list", "ordered": n.tag == "ol", "items": list_items(n)})
            return
        if n.tag == "table":
            rows = []
            for tr in [x for x in n.walk() if x.tag == "tr"]:
                rows.append([inline(c) for c in tr.children if c.tag in ("td", "th")])
            blocks.append({"type": "table", "rows": rows})
            return
        if n.tag == "img":
            blocks.append({"type": "image", **media_for(xp.img_src(n)), "alt": n.attrs.get("alt", ""),
                           "displayed_width": n.attrs.get("width"), "displayed_height": n.attrs.get("height")})
            return
        if n.tag in ("video", "audio"):
            srcs = [n.attrs.get("src")] + [s.attrs.get("src") for s in n.walk() if s.tag == "source"]
            blocks.append({"type": "video", "src": next(s for s in srcs if s)})
            return
        if n.tag == "p":
            # paragraphs may contain images; split them out in order
            has_img = any(x.tag in ("img", "video") for x in n.walk())
            if not has_img:
                emit_para(n); return
            buf = xp.Node("p")
            for c in n.children:
                if c.tag in ("img", "video") or (c.tag != "#text" and any(x.tag in ("img", "video") for x in c.walk())):
                    if buf.children:
                        emit_para(buf); buf = xp.Node("p")
                    rec(c)
                else:
                    buf.children.append(c)
            if buf.children:
                emit_para(buf)
            return
        if n.tag in ("strong", "b", "span", "em", "a", "br"):
            # stray inline at block level
            t = inline(n)
            if t:
                blocks.append({"type": "paragraph", "text": t})
            return
        for c in n.children:
            rec(c)

    rec(container)
    # merge consecutive stray paragraph fragments produced by text nodes split around inline tags
    return blocks


def entry_root(raw):
    raw = raw.replace("<li.", '<li data-malformed-source="1">')  # recover text hidden by malformed tag
    root = xp.parse(raw)
    ec = xp.find(root, lambda n: xp.has_cls(n, "entry-content"))
    return root, ec


snap = {"source": "https://www.steamsterilizer.in", "captured": "2026-12-11", "products": [], "pages": []}
for slug in PRODUCTS + COMPANY:
    f = pages_dir / f"{slug}.html"
    raw = f.read_text(encoding="utf-8", errors="replace")
    root, ec = entry_root(raw)
    title = xp.inline_text(xp.find(root, lambda n: n.tag == "title"))
    h1 = xp.find(root, lambda n: xp.has_cls(n, "page-title-heading"))
    banner = re.findall(r"\.page-title *\{ *background-image: *url\(([^)]*)\)", raw)
    body = xp.find(root, lambda n: n.tag == "body")
    rec = {
        "slug": slug,
        "url": f"https://www.steamsterilizer.in/{slug}/",
        "wp_id": re.search(r"page-id-(\d+)", body.attrs.get("class", "")).group(1),
        "html_title": title,
        "page_title": xp.inline_text(h1) if h1 else "",
        "meta_description": None,
        "header_banner": banner[-1] if banner else None,
        "blocks": blocks_of(ec) if ec else [],
    }
    md = xp.find(root, lambda n: n.tag == "meta" and n.attrs.get("name") == "description")
    if md:
        rec["meta_description"] = md.attrs.get("content")
    (snap["products"] if slug in PRODUCTS else snap["pages"]).append(rec)

json.dump(snap, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
sys.stdout.reconfigure(encoding="utf-8")
for r in snap["products"] + snap["pages"]:
    kinds = [b["type"] for b in r["blocks"]]
    print(f"{r['slug'][:38]:38} id={r['wp_id']} blocks={len(kinds):2} imgs={kinds.count('image')} lists={kinds.count('list')} title={r['page_title']!r}")
