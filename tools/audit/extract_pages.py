"""Structured extractor for the downloaded steamsterilizer.in pages.

Usage: python -I extract_pages.py <out_dir> <page.html> [<page.html> ...]
Writes <out_dir>/<name>.json per page and <out_dir>/_summary.tsv.
Uses only the standard library (mini DOM on html.parser).
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "param", "source", "track", "wbr"}
SKIP = {"script", "style", "noscript", "svg", "template"}
BLOCK = {"p", "div", "section", "article", "header", "footer", "main", "aside",
         "figure", "figcaption", "blockquote", "ul", "ol", "dl", "dt", "dd",
         "address", "nav", "form", "fieldset", "pre", "center"}
BASE = "https://www.steamsterilizer.in"


class Node:
    __slots__ = ("tag", "attrs", "children", "parent", "data")

    def __init__(self, tag, attrs=None, parent=None, data=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.children = []
        self.parent = parent
        self.data = data

    def cls(self):
        return (self.attrs.get("class") or "").split()

    def walk(self):
        yield self
        for c in self.children:
            if c.tag != "#text":
                yield from c.walk()


class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root")
        self.stack = [self.root]

    # Browser-like implied end tags (subset of the HTML parsing algorithm) so that
    # invalid-but-rendered markup (unclosed <li>, stray </p>) keeps its visual structure.
    SCOPE = {"div", "ul", "ol", "li", "td", "th", "table", "tr", "body", "html", "section", "article",
             "main", "header", "footer", "aside", "nav", "blockquote", "form", "#root", "button", "figure"}
    CLOSES_P = {"p", "div", "ul", "ol", "h1", "h2", "h3", "h4", "h5", "h6", "table", "section", "article",
                "blockquote", "pre", "form", "hr", "header", "footer", "aside", "nav", "figure", "dl", "address"}

    def _close_open(self, tag, boundaries):
        for i in range(len(self.stack) - 1, 0, -1):
            t = self.stack[i].tag
            if t == tag:
                del self.stack[i:]
                return True
            if t in boundaries:
                return False
        return False

    def handle_starttag(self, tag, attrs):
        if tag == "li":
            self._close_open("li", {"ul", "ol"} | (self.SCOPE - {"li"}))
        elif tag in ("dt", "dd"):
            self._close_open("dt", {"dl"}) or self._close_open("dd", {"dl"})
        if tag in self.CLOSES_P:
            self._close_open("p", self.SCOPE)
        n = Node(tag, [(k, v if v is not None else "") for k, v in attrs], self.stack[-1])
        self.stack[-1].children.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        n = Node(tag, [(k, v if v is not None else "") for k, v in attrs], self.stack[-1])
        self.stack[-1].children.append(n)

    def handle_endtag(self, tag):
        if tag == "p":
            self._close_open("p", self.SCOPE)  # stray </p> outside scope is ignored
            return
        if tag == "li":
            self._close_open("li", {"ul", "ol"} | (self.SCOPE - {"li"}))
            return
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(Node("#text", parent=self.stack[-1], data=data))


def parse(text):
    b = Builder()
    b.feed(text)
    b.close()
    return b.root


def find(node, pred):
    for n in node.walk():
        if pred(n):
            return n
    return None


def find_all(node, pred):
    return [n for n in node.walk() if pred(n)]


def by_id(node, i):
    return find(node, lambda n: n.attrs.get("id") == i)


def has_cls(n, c):
    return c in n.cls()


def inline_text(node):
    out = []

    def rec(n):
        if n.tag == "#text":
            out.append(n.data)
            return
        if n.tag in SKIP:
            return
        if n.tag == "br":
            out.append(" ")
        for c in n.children:
            rec(c)

    rec(node)
    return re.sub(r"\s+", " ", "".join(out)).strip()


def absu(u):
    if not u:
        return u
    u = html.unescape(u.strip())
    if u.startswith("//"):
        return "https:" + u
    if u.startswith("/"):
        return BASE + u
    return u


def to_md(node):
    """Linearise a subtree to markdown-ish text preserving content order."""
    out = []

    def nl(k=1):
        out.append("\n" * k)

    def rec(n):
        if n.tag == "#text":
            out.append(re.sub(r"\s+", " ", n.data))
            return
        t = n.tag
        if t in SKIP:
            return
        if t in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            txt = inline_text(n)
            if txt:
                nl(2); out.append("#" * int(t[1]) + " " + txt); nl(2)
            for img in find_all(n, lambda x: x.tag == "img"):
                out.append(img_md(img))
            return
        if t == "br":
            nl(); return
        if t == "img":
            out.append(img_md(n)); return
        if t == "iframe":
            nl(); out.append(f"[IFRAME {absu(n.attrs.get('src',''))}]"); nl(); return
        if t in ("video", "audio"):
            srcs = [absu(n.attrs.get("src", ""))] + [absu(s.attrs.get("src", "")) for s in find_all(n, lambda x: x.tag == "source")]
            nl(); out.append(f"[{t.upper()} " + " ".join(s for s in srcs if s) + f" poster={absu(n.attrs.get('poster',''))}]"); nl(); return
        if has_cls(n, "vc_grid-container") and n.attrs.get("data-vc-grid-settings"):
            nl(); out.append("[VC_GRID (AJAX-loaded) settings=" + n.attrs.get("data-vc-grid-settings", "")[:160] + "]"); nl()
        if t == "table":
            nl(2)
            for tr in find_all(n, lambda x: x.tag == "tr"):
                cells = [inline_text(c) for c in tr.children if c.tag in ("td", "th")]
                out.append("| " + " | ".join(cells) + " |"); nl()
            nl(); return
        if t == "li":
            nl(); out.append("- ")
            for c in n.children:
                rec(c)
            return
        if t in ("strong", "b"):
            txt = inline_text(n)
            if txt:
                out.append(f" **{txt}** ")
            for img in find_all(n, lambda x: x.tag == "img"):
                out.append(img_md(img))
            return
        if t == "a":
            href = absu(n.attrs.get("href", ""))
            inner_imgs = find_all(n, lambda x: x.tag == "img")
            txt = inline_text(n)
            if inner_imgs:
                for img in inner_imgs:
                    out.append(img_md(img) + (f"(→{href})" if href and href != "#" else ""))
                if txt:
                    out.append(f"[{txt}]({href})")
                return
            if txt:
                out.append(f"[{txt}]({href})" if href and href not in ("#", "") else txt)
            return
        if t in ("input", "select", "textarea", "button"):
            return
        is_block = t in BLOCK or t in ("tr", "td", "th")
        if is_block:
            nl()
        for c in n.children:
            rec(c)
        if is_block:
            nl()

    rec(node)
    text = "".join(out)
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in text.split("\n")]
    res, blank = [], 0
    for ln in lines:
        if not ln:
            blank += 1
            if blank <= 1:
                res.append("")
        else:
            blank = 0
            res.append(ln)
    return "\n".join(res).strip()


def img_src(n):
    a = n.attrs
    for k in ("data-lazyload", "data-src", "data-lazy-src", "data-original", "src"):
        v = a.get(k)
        if v and not v.startswith("data:") and "dummy.png" not in v:
            return absu(v)
    return absu(a.get("src", ""))


def img_md(n):
    return f"![{n.attrs.get('alt','')}]({img_src(n)})"


def img_record(n, where):
    a = n.attrs
    return {
        "where": where,
        "src": img_src(n),
        "alt": a.get("alt", ""),
        "title": a.get("title", ""),
        "width": a.get("width", ""),
        "height": a.get("height", ""),
        "srcset": a.get("srcset", ""),
        "class": a.get("class", ""),
    }


def menu_tree(ul):
    items = []
    for li in [c for c in ul.children if c.tag == "li"]:
        a = next((c for c in li.children if c.tag == "a"), None)
        sub = next((c for c in li.children if c.tag == "ul"), None)
        items.append({
            "text": inline_text(a) if a else inline_text(li),
            "href": absu(a.attrs.get("href", "")) if a else "",
            "id": li.attrs.get("id", ""),
            "children": menu_tree(sub) if sub else [],
        })
    return items


BG_RE = re.compile(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)")


def extract(path):
    raw = Path(path).read_text(encoding="utf-8", errors="replace")
    root = parse(raw)
    head = find(root, lambda n: n.tag == "head") or root
    body = find(root, lambda n: n.tag == "body") or root
    rec = {"file": Path(path).name}
    t = find(head, lambda n: n.tag == "title")
    rec["title"] = inline_text(t) if t else ""
    metas = {}
    for m in find_all(head, lambda n: n.tag == "meta"):
        k = m.attrs.get("name") or m.attrs.get("property")
        if k:
            metas[k] = m.attrs.get("content", "")
    rec["meta"] = metas
    links = {}
    for l in find_all(head, lambda n: n.tag == "link"):
        rel = l.attrs.get("rel", "")
        if rel in ("canonical", "shortlink", "icon", "apple-touch-icon", "alternate"):
            links.setdefault(rel, []).append(absu(l.attrs.get("href", "")))
    rec["head_links"] = links
    rec["body_class"] = body.attrs.get("class", "")
    m = re.search(r"page-id-(\d+)|postid-(\d+)", rec["body_class"])
    rec["wp_id"] = (m.group(1) or m.group(2)) if m else ""

    header = find(body, lambda n: n.tag == "header" or n.attrs.get("id") == "header")
    rec["header_md"] = to_md(header) if header else ""
    topbar = find(body, lambda n: has_cls(n, "themesflat-top") or n.attrs.get("id") == "top-bar" or has_cls(n, "top"))
    rec["topbar_md"] = to_md(topbar) if topbar else ""

    menus = {}
    for ul in find_all(body, lambda n: n.tag == "ul" and (n.attrs.get("id", "").startswith("menu-"))):
        menus[ul.attrs["id"]] = menu_tree(ul)
    rec["menus"] = menus

    page_title = find(body, lambda n: has_cls(n, "page-title"))
    rec["page_title_md"] = to_md(page_title) if page_title else ""

    main = by_id(body, "main") or by_id(body, "primary") or by_id(body, "content") or body
    rec["main_md"] = to_md(main)
    rec["main_words"] = len(re.findall(r"\w+", re.sub(r"\(http[^)]*\)", "", rec["main_md"])))
    rec["headings"] = [(n.tag, inline_text(n)) for n in find_all(main, lambda n: n.tag in ("h1", "h2", "h3", "h4", "h5", "h6"))]

    sidebar = by_id(body, "secondary")
    rec["sidebar_md"] = to_md(sidebar) if sidebar else ""

    footer = find(body, lambda n: n.tag == "footer" or n.attrs.get("id") == "footer")
    rec["footer_md"] = to_md(footer) if footer else ""
    bottom = find(body, lambda n: has_cls(n, "bottom") or n.attrs.get("id") == "bottom")
    rec["bottom_md"] = to_md(bottom) if bottom else ""

    imgs = []
    for n in find_all(body, lambda n: n.tag == "img"):
        anc, where = n.parent, "body"
        while anc is not None:
            if anc is main:
                where = "main"; break
            if anc is header:
                where = "header"; break
            if anc is footer:
                where = "footer"; break
            anc = anc.parent
        imgs.append(img_record(n, where))
    rec["images"] = imgs

    bgs = []
    for n in body.walk():
        st = n.attrs.get("style", "")
        for u in BG_RE.findall(st):
            bgs.append({"tag": n.tag, "class": n.attrs.get("class", ""), "url": absu(u)})
        for k in ("data-vc-parallax-image", "data-bg", "data-background", "data-image-src"):
            if n.attrs.get(k):
                bgs.append({"tag": n.tag, "class": n.attrs.get("class", ""), "url": absu(n.attrs[k]), "attr": k})
    rec["bg_images"] = bgs

    rec["links_main"] = [{"text": inline_text(a), "href": absu(a.attrs.get("href", ""))}
                         for a in find_all(main, lambda n: n.tag == "a" and n.attrs.get("href"))]
    rec["file_links"] = sorted({absu(a.attrs.get("href", "")) for a in find_all(body, lambda n: n.tag == "a")
                                if re.search(r"\.(pdf|docx?|xlsx?|zip|jpe?g|png|gif|webp)(\?|$)", a.attrs.get("href", ""), re.I)})
    forms = []
    for f in find_all(body, lambda n: n.tag == "form"):
        fields = []
        for i in find_all(f, lambda n: n.tag in ("input", "textarea", "select")):
            if i.attrs.get("type") == "hidden":
                continue
            fields.append({"tag": i.tag, "type": i.attrs.get("type", ""), "name": i.attrs.get("name", ""),
                           "placeholder": i.attrs.get("placeholder", ""), "required": "aria-required" in i.attrs or "required" in i.attrs,
                           "options": [inline_text(o) for o in i.children if o.tag == "option"]})
        forms.append({"action": f.attrs.get("action", ""), "class": f.attrs.get("class", ""),
                      "cf7": " ".join(n.attrs.get("value", "") for n in find_all(f, lambda n: n.tag == "input" and n.attrs.get("name") == "_wpcf7")),
                      "fields": fields, "text": to_md(f)[:600]})
    rec["forms"] = forms
    rec["iframes"] = [absu(n.attrs.get("src", "")) for n in find_all(body, lambda n: n.tag == "iframe")]
    rec["media"] = [absu(n.attrs.get("src", "")) for n in find_all(body, lambda n: n.tag in ("video", "audio", "source", "embed") and n.attrs.get("src"))]
    rec["vc_grids"] = [n.attrs.get("data-vc-grid-settings", "") for n in find_all(body, lambda n: has_cls(n, "vc_grid-container"))]
    rec["revslider"] = bool(find(body, lambda n: (n.attrs.get("id") or "").startswith("rev_slider_")))
    return rec


def main():
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    rows = []
    for p in sys.argv[2:]:
        r = extract(p)
        (out / (Path(p).stem + ".json")).write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
        nm = sum(1 for i in r["images"] if i["where"] == "main")
        rows.append(f"{Path(p).stem}\t{r['wp_id']}\t{r['main_words']}\t{nm}\t{len(r['bg_images'])}\t{len(r['forms'])}\t{r['title']}")
    (out / "_summary.tsv").write_text("name\twp_id\twords\tmain_imgs\tbg_imgs\tforms\ttitle\n" + "\n".join(rows), encoding="utf-8")
    print("\n".join(rows))


if __name__ == "__main__":
    main()
