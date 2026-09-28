#!/usr/bin/env python3
"""Collaudo delle guide di famiglia (sola lettura, REST): FIGMA_TOKEN=… python3 tools/figma/guide/collaudo.py

Per ogni section delle page dei componenti (Action, Display, Input, Navigation, Overlays):
  1. figli sovrapposti nella section, e guide che non stanno nella colonna di sinistra (x 160);
  2. nomi citati nei testi delle guide e delle anatomie (`.atom-*`, `comp-*`, `mod-*`) che non esistono come
     componente o set (dal 28/09 i set stanno dentro `pair › block — <TIER>`, due livelli sotto la section);
  3. valori da inspect rimasti nei testi: esadecimali, misure in px, «alto N», «raggio N», nomi di stile
     (regola dell'utente del 28/09: nelle guide solo ciò che l'inspect non dice).
Il punto 3 è un filtro, non un giudizio: i numeri che contano (quante volte il kit usa una forma) passano.
"""
import json, os, re, sys, urllib.request

FILE = 'QWgXy1MfSjIrA8SHMT6Snk'
PAGES = {'17941:16836': 'Action', '17941:16838': 'Display', '17941:16839': 'Input', '13194:219962': 'Navigation', '18459:201': 'Overlays'}
TOKEN = os.environ.get('FIGMA_TOKEN') or sys.exit('manca FIGMA_TOKEN')


def get(path):
    req = urllib.request.Request('https://api.figma.com/v1/' + path, headers={'X-Figma-Token': TOKEN})
    return json.load(urllib.request.urlopen(req))


names = set()
for kind in ('components', 'component_sets'):
    for c in get(f'files/{FILE}/{kind}')['meta'][kind]:
        names.add(c['name'])


def sets(n):
    # i set stanno sciolti nella section oppure dentro «pair · …» › «block — <TIER> · …»: non si scende nei set
    for c in n.get('children', []):
        if c['type'] in ('COMPONENT', 'COMPONENT_SET'):
            names.add(c['name'])
        elif c['type'] in ('SECTION', 'FRAME'):
            sets(c)


# i componenti non pubblicati (col punto davanti) non stanno nelle liste REST: si prendono dalle page
doc = get(f'files/{FILE}/nodes?ids={",".join(PAGES)}&depth=4')['nodes']
for v in doc.values():
    sets(v['document'])
# più i moduli di Content sections, citati dalle guide
sets(get(f'files/{FILE}/nodes?ids=4292:29517&depth=4')['nodes']['4292:29517']['document'])

INSPECT = [
    (r'#[0-9A-Fa-f]{6}\b', 'esadecimale'),
    (r'\b\d+(?:[.,]\d+)?\s?px\b', 'misura in px'),
    (r'\b(alt[oa]|raggio|padding|margine)\s+\d', 'misura dichiarata'),
    (r'\b\d+\s?×\s?\d+\b', 'dimensioni'),
    (r'\b(heading|body|label|utility)/[a-z-]+', 'nome di stile'),
    (r'\.component/[a-z/-]+', 'nome di stile'),
]
CITED = re.compile(r'(?<![\w/-])((?:\.atom|comp|mod)-[a-z0-9-]+)')

rep = []
for pid, pname in PAGES.items():
    secs = doc[pid]['document'].get('children', [])
    for sec in secs:
        sb = sec['absoluteBoundingBox']
        kids = [(c['name'], c['absoluteBoundingBox']) for c in sec.get('children', [])]
        for i, (a, ba) in enumerate(kids):
            for b, bb in kids[i + 1:]:
                if ba['x'] < bb['x'] + bb['width'] and bb['x'] < ba['x'] + ba['width'] and ba['y'] < bb['y'] + bb['height'] and bb['y'] < ba['y'] + ba['height']:
                    rep.append(f'{pname} › {sec["name"]}: «{a}» e «{b}» si sovrappongono')
        guides = [c for c in sec.get('children', []) if c['name'].startswith('guide · ')]
        # i blocchi di documentazione delle anatomie seguono la stessa regola dei testi (le misure a vista sono istanze)
        docs = [b for c in sec.get('children', []) if c['name'].startswith('pair · ')
                for b in c.get('children', []) if b['name'].startswith('block — DOCUMENTATION')]
        if not guides and not sec['name'].startswith('.'):
            rep.append(f'{pname} › {sec["name"]}: nessuna guida')
        for g in guides:
            if round(g['absoluteBoundingBox']['x'] - sb['x']) != 160:
                rep.append(f'{pname} › {g["name"]}: non sta nella colonna di sinistra')
        if guides or docs:
            full = get(f'files/{FILE}/nodes?ids={",".join(g["id"] for g in guides + docs)}')['nodes']
            for gid, v in full.items():
                g = v['document']
                texts = []
                def walk(n, inst=False):
                    if n['type'] == 'TEXT' and not inst:
                        texts.append(n['characters'])
                    for c in n.get('children', []):
                        walk(c, inst or (n['type'] == 'INSTANCE' and not n['name'].startswith(('.doc/', 'guide-'))))
                walk(g)
                for t in texts:
                    for m in CITED.findall(t):
                        if m not in names and m.rstrip('-') not in names:
                            rep.append(f'{g["name"]}: cita «{m}», che non esiste')
                    for rx, why in INSPECT:
                        for m in re.finditer(rx, t):
                            rep.append(f'{g["name"]}: {why} «{m.group(0)}» in «{t[:70]}…»')
print('\n'.join(rep) if rep else 'nessun rilievo')
print(f'-- {len(rep)} rilievi')
