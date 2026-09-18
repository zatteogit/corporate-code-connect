#!/usr/bin/env python3
"""Confronto a blocchi che IGNORA le aree dove il kit ha un segnaposto di foto.

Perche' serve: `eager.mjs` sostituisce ogni foto di `picsum.photos` con un PNG
piatto #DDDDDD (e l'overlay dell'intro lo scurisce, quindi la tinta esatta
varia). In Figma quelle aree hanno la foto vera. Un diff a blocchi normale
accende tutta la fascia e il risultato e' inutilizzabile: su `index` dava dal
36 % al 47 % di blocchi diversi, quasi tutti foto.

La regola del mascheramento: si salta un blocco quando il kit e' PIATTO (scarto
max-min <= 6 per canale) e Figma NON lo e' (deviazione standard > 8). Cioe':
solo dove il kit non ha l'immagine. Un blocco piatto in entrambi (fondo bianco,
una fascia di colore) si confronta normalmente.

USO: blocchi_foto.py kit.png figma.png [soglia] [--mappa=out.png]
"""
import sys
from PIL import Image

def carica(p):
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        im = im.convert('RGBA')
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
        im = Image.alpha_composite(bg, im)
    return im.convert('RGB')

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    opz = [a for a in sys.argv[1:] if a.startswith('--')]
    if len(args) < 2:
        print(__doc__); sys.exit(2)
    soglia = float(args[2]) if len(args) > 2 else 12.0
    mappa_out = None
    for o in opz:
        if o.startswith('--mappa='): mappa_out = o.split('=', 1)[1]

    a, b = carica(args[0]), carica(args[1])
    if a.size != b.size:
        w = min(a.size[0], b.size[0]); h = min(a.size[1], b.size[1])
        print('  scatole diverse: %s vs %s — confronto sul comune %dx%d' % (a.size, b.size, w, h))
        a = a.crop((0, 0, w, h)); b = b.crop((0, 0, w, h))
    W, H = a.size
    pa, pb = a.load(), b.load()
    B = 8
    accesi = []
    mascherati = 0
    totali = 0
    piatti = set(); testurati = set(); grezzi = []
    for by in range(0, H - B + 1, B):
        for bx in range(0, W - B + 1, B):
            totali += 1
            sa = [0, 0, 0]; sb = [0, 0, 0]
            mina = [255, 255, 255]; maxa = [0, 0, 0]
            s2b = 0; s1b = 0
            for y in range(by, by + B):
                for x in range(bx, bx + B):
                    ra, ga, ba_ = pa[x, y]; rb, gb, bb = pb[x, y]
                    sa[0] += ra; sa[1] += ga; sa[2] += ba_
                    sb[0] += rb; sb[1] += gb; sb[2] += bb
                    for i, v in enumerate((ra, ga, ba_)):
                        if v < mina[i]: mina[i] = v
                        if v > maxa[i]: maxa[i] = v
                    lb = (rb + gb + bb) / 3.0
                    s1b += lb; s2b += lb * lb
            n = B * B
            media_kit = sum(sa) / (3.0 * n)
            # un segnaposto e' un GRIGIO piatto: escludo il bianco della pagina
            # (#FDFDFD = 253) e il quasi-bianco, altrimenti il fondo di tutta la
            # pagina diventa una macchia sola e si mangia il confronto.
            piatto_kit = (max(maxa[i] - mina[i] for i in range(3)) <= 6
                          and 30 <= media_kit <= 244
                          and max(sa) - min(sa) <= 6 * n)
            var_b = s2b / n - (s1b / n) ** 2
            testurato_figma = var_b > 64          # sigma > 8
            d = max(abs(sa[i] - sb[i]) / n for i in range(3))
            cx, cy = bx // B, by // B
            if piatto_kit: piatti.add((cx, cy))
            if testurato_figma: testurati.add((cx, cy))
            if d > soglia: grezzi.append((bx, by, d))

    # --- maschera per REGIONI, non per blocco -------------------------------
    # Un segnaposto di foto e' una macchia larga di blocchi piatti nel kit. Se
    # dentro quella macchia Figma ha almeno un blocco testurato, li' c'e' una
    # foto: si maschera tutta la macchia, non i soli blocchi testurati — perche'
    # una foto ha anche zone lisce (un cielo, un fondo sfocato) che altrimenti
    # restano accese contro il grigio del kit.
    visti = set()
    maschera = set()
    MIN_MACCHIA = 36        # 36 blocchi = una macchia di almeno ~48x48 px
    for seme in piatti:
        if seme in visti: continue
        pila = [seme]; visti.add(seme); comp = []
        while pila:
            c = pila.pop(); comp.append(c)
            for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                v = (c[0]+dx, c[1]+dy)
                if v in piatti and v not in visti:
                    visti.add(v); pila.append(v)
        if len(comp) < MIN_MACCHIA: continue
        if not any(c in testurati for c in comp): continue
        for c in comp: maschera.add(c)
    RAGGIO = 2
    dil = set()
    for (cx, cy) in maschera:
        for dx in range(-RAGGIO, RAGGIO + 1):
            for dy in range(-RAGGIO, RAGGIO + 1):
                dil.add((cx + dx, cy + dy))
    NBX = W // B; NBY = H // B
    dil = set(c for c in dil if 0 <= c[0] < NBX and 0 <= c[1] < NBY)
    mascherati = len(dil)
    for (bx, by, d) in grezzi:
        if (bx // B, by // B) in dil: continue
        accesi.append((bx, by, d))

    confrontati = totali - mascherati
    print('  blocchi %d, mascherati (foto del kit) %d = %.1f%%, confrontati %d'
          % (totali, mascherati, 100.0 * mascherati / max(totali, 1), confrontati))
    print('  accesi %d = %.2f%% dei confrontati  (soglia %.1f)'
          % (len(accesi), 100.0 * len(accesi) / max(confrontati, 1), soglia))

    # bande orizzontali contigue
    righe = {}
    for bx, by, d in accesi:
        r = righe.setdefault(by, [0, 0.0, W, 0])
        r[0] += 1
        if d > r[1]: r[1] = d
        if bx < r[2]: r[2] = bx
        if bx > r[3]: r[3] = bx
    ys = sorted(righe)
    bande = []
    for y in ys:
        if bande and y == bande[-1][1] + B:
            b0 = bande[-1]
            b0[1] = y; b0[2] += righe[y][0]
            b0[3] = max(b0[3], righe[y][1])
            b0[4] = min(b0[4], righe[y][2]); b0[5] = max(b0[5], righe[y][3])
        else:
            bande.append([y, y, righe[y][0], righe[y][1], righe[y][2], righe[y][3]])
    bande.sort(key=lambda z: -z[2])
    for y0, y1, n, picco, x0, x1 in bande[:25]:
        print('    y %6d..%-6d blocchi %5d  x %d..%d  picco %.1f' % (y0, y1 + B - 1, n, x0, x1 + B - 1, picco))

    if mappa_out:
        m = b.copy()
        px = m.load()
        for bx, by, d in accesi:
            for y in range(by, by + B):
                for x in range(bx, bx + B):
                    r, g, bl = px[x, y]
                    px[x, y] = (min(255, r + 90), max(0, g - 60), max(0, bl - 60))
        m.save(mappa_out)
        print('  mappa: ' + mappa_out)

main()
