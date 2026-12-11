"""Minimal PNG decoder (8-bit, non-interlaced; RGB/RGBA/Gray/GrayA/Palette) + colour stats.

Usage: python -I png_colors.py <file.png> [...]
Prints dimensions, colour type, dominant opaque colours (quantised), and the
vertical extent of non-transparent rows (to estimate stroke thickness).
"""
import struct
import sys
import zlib
from collections import Counter


def decode(path):
    data = open(path, "rb").read()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", "not png"
    pos, idat, plte, trns = 8, b"", None, None
    while pos < len(data):
        ln, typ = struct.unpack(">I4s", data[pos:pos + 8])
        chunk = data[pos + 8:pos + 8 + ln]
        if typ == b"IHDR":
            w, h, bd, ct, _, _, il = struct.unpack(">IIBBBBB", chunk)
        elif typ == b"PLTE":
            plte = [tuple(chunk[i:i + 3]) for i in range(0, len(chunk), 3)]
        elif typ == b"tRNS":
            trns = chunk
        elif typ == b"IDAT":
            idat += chunk
        elif typ == b"IEND":
            break
        pos += 12 + ln
    assert bd == 8 and il == 0, f"unsupported bd={bd} il={il}"
    ch = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[ct]
    raw = zlib.decompress(idat)
    stride = w * ch
    rows, prev, i = [], bytearray(stride), 0
    for _ in range(h):
        f = raw[i]; i += 1
        line = bytearray(raw[i:i + stride]); i += stride
        for x in range(stride):
            a = line[x - ch] if x >= ch else 0
            b = prev[x]
            c = prev[x - ch] if x >= ch else 0
            if f == 1: line[x] = (line[x] + a) & 255
            elif f == 2: line[x] = (line[x] + b) & 255
            elif f == 3: line[x] = (line[x] + ((a + b) >> 1)) & 255
            elif f == 4:
                p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                line[x] = (line[x] + pr) & 255
        rows.append(bytes(line)); prev = line
    px = []
    for r in rows:
        out = []
        for x in range(w):
            s = r[x * ch:(x + 1) * ch]
            if ct == 6: out.append(tuple(s))
            elif ct == 2: out.append((*s, 255))
            elif ct == 0: out.append((s[0], s[0], s[0], 255))
            elif ct == 4: out.append((s[0], s[0], s[0], s[1]))
            elif ct == 3:
                rgb = plte[s[0]]
                al = trns[s[0]] if trns and s[0] < len(trns) else 255
                out.append((*rgb, al))
        px.append(out)
    return w, h, ct, px


for p in sys.argv[1:]:
    w, h, ct, px = decode(p)
    cnt = Counter()
    for row in px:
        for (r, g, b, a) in row:
            if a >= 250 and not (r > 245 and g > 245 and b > 245):
                cnt[(r, g, b)] += 1
    total = sum(cnt.values())
    print(f"== {p.rsplit('/',1)[-1]}  {w}x{h} colortype={ct} opaque-nonwhite px={total}")
    for (r, g, b), n in cnt.most_common(8):
        print(f"   #{r:02x}{g:02x}{b:02x}  rgb({r},{g},{b})  {100*n/total:5.1f}%")
