#!/usr/bin/env python3
"""Albero di una board dalla REST (sizing, padding, legami), fino a una profondità. Uso: albero.py <section> <nome board> [prof]"""
import json, os, sys, urllib.request
T = os.environ['FIGMA_TOKEN']; F = 'QWgXy1MfSjIrA8SHMT6Snk'
sid, nome = sys.argv[1], sys.argv[2]; prof = int(sys.argv[3]) if len(sys.argv) > 3 else 4
cache = f'/tmp/sez-{sid.replace(":", "_")}.json'
if not os.path.exists(cache):
    r = urllib.request.urlopen(urllib.request.Request(f'https://api.figma.com/v1/files/{F}/nodes?ids={sid}', headers={'X-Figma-Token': T}), timeout=900)
    open(cache, 'wb').write(r.read())
d = json.load(open(cache))['nodes'][sid]['document']
V = {}
vp = '/tmp/vars.json'
if not os.path.exists(vp):
    r = urllib.request.urlopen(urllib.request.Request(f'https://api.figma.com/v1/files/{F}/variables/local', headers={'X-Figma-Token': T}), timeout=300)
    open(vp, 'wb').write(r.read())
V = {i: v['name'] for i, v in json.load(open(vp))['meta']['variables'].items()}
f = next(c for c in d['children'] if c['name'] == nome)
def bv(n):
    out = []
    for k, v in (n.get('boundVariables') or {}).items():
        if k == 'size':
            for a, x in v.items(): out.append(f"{'w' if a=='x' else 'h'}={V.get(x['id'], '?')}")
        elif k in ('paddingLeft', 'paddingRight', 'maxWidth', 'minWidth', 'itemSpacing', 'counterAxisSpacing'):
            out.append(f"{k}={V.get(v['id'], '?')}")
    return ' '.join(out)
def giu(n, l):
    if n.get('visible') is False: return
    b = n.get('absoluteBoundingBox') or {}
    pad = f"p{n.get('paddingLeft',0):g}/{n.get('paddingRight',0):g}" if n.get('paddingLeft') or n.get('paddingRight') else ''
    extra = []
    if n.get('minWidth'): extra.append(f"min{n['minWidth']:g}")
    if n.get('maxWidth'): extra.append(f"max{n['maxWidth']:g}")
    print(f"{'  '*l}{n.get('type','')[:4]} {n.get('name','')[:40]!r} w{b.get('width',0):.1f} {n.get('layoutSizingHorizontal','')} {n.get('layoutMode','')[:1]}{'W' if n.get('layoutWrap')=='WRAP' else ''} {n.get('counterAxisAlignItems','')[:3]} {pad} {' '.join(extra)} {bv(n)}")
    if l < prof and n.get('type') != 'INSTANCE':
        for c in n.get('children', []): giu(c, l + 1)
    elif n.get('type') == 'INSTANCE' and l < prof:
        for c in n.get('children', [])[:6]: giu(c, l + 1)
giu(f, 0)
