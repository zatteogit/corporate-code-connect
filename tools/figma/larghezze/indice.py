import json, os, glob
D = 'scratchpad/figma/rest-cache'
N, P = {}, {}
def idx(n, p=None):
    N[n['id']] = n; P[n['id']] = p
    for c in n.get('children', []) or []: idx(c, n['id'])
for f in glob.glob(D + '/*.json'):
    for nd in json.load(open(f))['nodes'].values():
        if nd and nd.get('document'): idx(nd['document'])
V = {i: v['name'] for i, v in json.load(open('/tmp/vars.json'))['meta']['variables'].items()}
def bvs(n):
    out = {}
    for k, v in (n.get('boundVariables') or {}).items():
        if k == 'size':
            for a, x in v.items(): out['width' if a == 'x' else 'height'] = V.get(x['id'])
        elif isinstance(v, dict) and 'id' in v: out[k] = V.get(v['id'])
    return out
