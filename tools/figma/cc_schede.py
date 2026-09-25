#!/usr/bin/env python3
"""Schede dei componenti per Code Connect, rigenerate dal file Figma (REST, sola lettura).

Per ogni template in code-connect/*.figma.ts legge il node-id dall'intestazione `// url=` e scrive
scratchpad/code-connect-schede/<file>.json con: nome Figma, url, componentPropertyDefinitions (nomi esatti,
tipi, opzioni), nomi delle varianti e albero dei livelli della prima variante (nomi, testi, istanze annidate
con la loro main, `refs` = quale proprietà governa quale layer).

Le schede sono il termine di paragone di `cc_collaudo.py`: si rigenerano **nello stesso commit** di ogni
modifica alle proprietà dei componenti in Figma, altrimenti il collaudo confronta il codice con una foto vecchia.

    FIGMA_TOKEN=… python3 tools/figma/cc_schede.py [--file=QWgXy1MfSjIrA8SHMT6Snk] [--extra=ID:nome,…]

`--extra` aggiunge componenti che non hanno ancora un template (per scriverlo).
"""
import json, os, re, sys, glob, urllib.request, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
arg = lambda k, d=None: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
FILE = arg('file', 'QWgXy1MfSjIrA8SHMT6Snk')
TOKEN = os.environ.get('FIGMA_TOKEN')
if not TOKEN:
    sys.exit('FIGMA_TOKEN non impostato (va in ambiente, mai su file tracciato)')
OUT = os.path.join(ROOT, 'scratchpad', 'code-connect-schede')
os.makedirs(OUT, exist_ok=True)

targets = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'code-connect', '*.figma.ts'))):
    m = re.search(r'node-id=(\d+)-(\d+)', open(f).read())
    if m:
        targets[f'{m[1]}:{m[2]}'] = os.path.basename(f)[:-len('.figma.ts')]
for pair in filter(None, (arg('extra', '') or '').split(',')):
    a, b, name = pair.split(':', 2)
    targets[f'{a}:{b}'] = name


def get(url):
    req = urllib.request.Request(url, headers={'X-Figma-Token': TOKEN})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.load(r)


data = get(f'https://api.figma.com/v1/files/{FILE}/nodes?ids={",".join(targets)}')['nodes']
comps = {}
for v in data.values():
    if v:
        comps.update(v.get('components', {}))
        comps.update({k: dict(s, _set=True) for k, s in v.get('componentSets', {}).items()})


def tree(n, dep=0, maxd=7):
    t = {'name': n['name'], 'type': n['type']}
    if n['type'] == 'TEXT':
        t['text'] = n.get('characters', '')[:120]
    if n['type'] == 'INSTANCE':
        c = comps.get(n.get('componentId'), {})
        s = comps.get(c.get('componentSetId'), {})
        t['main'] = (s.get('name', '') + ' / ' if s else '') + c.get('name', n.get('componentId', ''))
        if n.get('componentProperties'):
            t['props'] = {k.split('#')[0]: p.get('value') for k, p in n['componentProperties'].items()}
    if n.get('visible') is False:
        t['hidden'] = True
    if n.get('componentPropertyReferences'):
        t['refs'] = {k: v.split('#')[0] for k, v in n['componentPropertyReferences'].items()}
    if dep < maxd and n['type'] != 'INSTANCE':
        t['children'] = [tree(c, dep + 1, maxd) for c in n.get('children', [])]
    return t


stamp = datetime.date.today().isoformat()
for nid, name in targets.items():
    node = (data.get(nid) or {}).get('document')
    if not node:
        print('MANCA', nid, name)
        continue
    out = {
        'generata': stamp,
        'figmaName': node['name'],
        'nodeId': nid,
        'url': f'https://www.figma.com/design/{FILE}/UI-Library---Corporate?node-id={nid.replace(":", "-")}',
        'type': node['type'],
        'componentPropertyDefinitions': {
            k: {kk: vv for kk, vv in v.items() if kk in ('type', 'defaultValue', 'variantOptions')}
            for k, v in node.get('componentPropertyDefinitions', {}).items()
        },
        'description': node.get('description', ''),
    }
    if node['type'] == 'COMPONENT_SET':
        out['variants'] = [c['name'] for c in node['children']]
        out['layerTreeOfFirstVariant'] = tree(node['children'][0])
    else:
        out['layerTree'] = tree(node)
    json.dump(out, open(os.path.join(OUT, name + '.json'), 'w'), ensure_ascii=False, indent=1)
print(len(targets), 'schede in', os.path.relpath(OUT, ROOT))
