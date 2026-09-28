#!/usr/bin/env python3
"""Fasce di una board (REST, fresco) contro le sezioni del kit alla stessa larghezza. Uso: fasce.py <section> <pagina> <w>"""
import json, os, sys, urllib.request
T = os.environ['FIGMA_TOKEN']; F = 'QWgXy1MfSjIrA8SHMT6Snk'
sid, pag, w = sys.argv[1], sys.argv[2], int(sys.argv[3])
r = urllib.request.urlopen(urllib.request.Request(f'https://api.figma.com/v1/files/{F}/nodes?ids={sid}', headers={'X-Figma-Token': T}), timeout=900)
d = json.load(r)['nodes'][sid]['document']
json.dump(d, open(f'/tmp/sez-{sid.replace(":", "_")}.json', 'w'))
kit = next(x for x in json.load(open('scratchpad/ciclo-schermate/kit-bande.json')) if x['nome'] == pag and x['larghezza'] == w)
for b in d['children']:
    if not b['name'].startswith(pag + ' @') or '—' in b['name']: continue
    main = next((c for c in b['children'] if c['name'] == 'main'), None)
    print(b['name'], 'board', round(b['absoluteBoundingBox']['height'], 2), 'kit doc', kit['doc'], 'main F', round(main['absoluteBoundingBox']['height'], 2), 'kit', kit['main'])
    for c in main['children']:
        if c.get('visible') is False: continue
        print('   F', round(c['absoluteBoundingBox']['height'], 2), c['name'][:70])
    for s in kit['sezioni']:
        print('   K', round(s['h'], 2), s['cls'][:70])
