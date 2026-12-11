"""Parse WordPress core sub-sitemaps passed as arguments.
Prints every <loc>/<lastmod> per file. For the users sitemap, prints only
whether it is XML and how many <url> entries it has (no usernames).
"""
import re
import sys
from pathlib import Path

LOC_RE = re.compile(r"<url>\s*<loc>(.*?)</loc>(?:\s*<lastmod>(.*?)</lastmod>)?", re.S)

for arg in sys.argv[1:]:
    p = Path(arg)
    raw = p.read_bytes()
    text = raw.decode("utf-8", errors="replace")
    name = p.name
    is_xml = text.lstrip().startswith("<?xml") or "<urlset" in text[:2000]
    entries = LOC_RE.findall(text)
    print(f"=== {name}  bytes={len(raw)}  xml={is_xml}  urls={len(entries)}")
    if "users" in name:
        # PII guard: do not print usernames / author slugs
        head = text[:300].replace("\n", " ")
        print("    (users sitemap: entries not listed; first chars type check)",
              "html" if "<html" in head.lower() else "xml-ish" if is_xml else "other")
        continue
    for loc, lastmod in entries:
        print(f"    {loc}\t{lastmod or '-'}")
