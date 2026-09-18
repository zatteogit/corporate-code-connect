#!/usr/bin/env python3
"""Montaggio affiancato kit|figma di una banda orizzontale, per la verifica visiva.

USO: affianca.py kit.png figma.png y0 y1 out.png [larghezza_max]

⚠ La riduzione inganna: quello che si vede qui va sempre misurato prima di
chiamarlo difetto (v. la fascia filtri di `comunicati`).
"""
import sys
from PIL import Image, ImageDraw

def carica(p):
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA'):
        im = im.convert('RGBA')
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
        im = Image.alpha_composite(bg, im)
    return im.convert('RGB')

k, f, y0, y1, out = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
maxw = int(sys.argv[6]) if len(sys.argv) > 6 else 1400
a, b = carica(k), carica(f)
y1 = min(y1, a.size[1], b.size[1])
ca = a.crop((0, y0, a.size[0], y1))
cb = b.crop((0, y0, b.size[0], y1))
W = ca.size[0] + cb.size[0] + 12
H = max(ca.size[1], cb.size[1])
m = Image.new('RGB', (W, H + 18), (255, 0, 255))
m.paste(ca, (0, 18)); m.paste(cb, (ca.size[0] + 12, 18))
d = ImageDraw.Draw(m)
d.text((4, 4), 'KIT  y %d..%d' % (y0, y1), fill=(0, 0, 0))
d.text((ca.size[0] + 16, 4), 'FIGMA', fill=(0, 0, 0))
if m.size[0] > maxw:
    r = maxw / m.size[0]
    m = m.resize((maxw, max(1, int(m.size[1] * r))), Image.LANCZOS)
m.save(out)
print(out, m.size)
