"""Scompone una fascia di una board: figli a 414 (rest-cache, base) e ora (REST fresco). Uso: scomponi.py <section> <board> <fascia> [prof]"""
import json, urllib.request, os, sys
T = os.environ['FIGMA_TOKEN']; sid, board, fascia = sys.argv[1:4]; prof = int(sys.argv[4]) if len(sys.argv) > 4 else 4
cache = f'/tmp/fresh-{sid.replace(":", "_")}.json'
if not os.path.exists(cache):
    r = urllib.request.urlopen(urllib.request.Request(f'https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/nodes?ids={sid}', headers={'X-Figma-Token': T}), timeout=900)
    open(cache, 'wb').write(r.read())
d = json.load(open(cache))['nodes'][sid]['document']
old = json.load(open(f'scratchpad/figma/rest-cache/{sid.replace(":", "-")}.json'))['nodes'][sid]['document']
def trova(root):
    b = next(c for c in root['children'] if c['name'] == board)
    m = next(c for c in b['children'] if c['name'] == 'main')
    return next(c for c in m['children'] if c['name'].startswith(fascia))
def giu(n, l):
    out = [(l, n['name'][:48], n['absoluteBoundingBox']['height'], n['absoluteBoundingBox']['width'], n.get('layoutSizingHorizontal'))]
    if l < prof:
        for c in n.get('children', []):
            if c.get('visible') is not False: out += giu(c, l + 1)
    return out
for x, y in zip(giu(trova(old), 0), giu(trova(d), 0)):
    dh = y[2] - x[2]
    if abs(dh) > 0.5 or x[0] < 2:
        print('  ' * x[0] + f"{x[1]:48} h {x[2]:7.1f}→{y[2]:7.1f} Δ{dh:+7.1f}   w {x[3]:.0f}→{y[3]:.0f} {y[4]}")
