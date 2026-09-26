import json, sys
eti = sys.argv[1]; W = int(eti)
B = json.load(open('scratchpad/stress/xs-base.json')); C = json.load(open(f'scratchpad/stress/xs-{eti}.json'))
K = {(x['nome'], x['larghezza']): x for x in json.load(open('scratchpad/ciclo-schermate/kit-bande.json'))}
for nome in sorted(C):
    if '—' in nome or nome.startswith('menu'): continue
    pag = nome.split(' @')[0]
    fb, fc = B[nome]['fasce'], C[nome]['fasce']
    k0, k1 = K[(pag, 414)], K[(pag, W)]
    ks0 = [s for s in k0['sezioni'] if s['cls'] != 'visually-hidden']; ks1 = [s for s in k1['sezioni'] if s['cls'] != 'visually-hidden']
    print(f"== {pag}  totale ΔF {C[nome]['h']-B[nome]['h']:+.1f}  ΔK {k1['doc']-k0['doc']:+.1f}")
    ff = [(a[0], b[1] - a[1]) for a, b in zip(fb, fc)]
    kk = [('header', (k1['doc']-k1['main']-k1['footer']) - (k0['doc']-k0['main']-k0['footer']))] + \
         [(s0['cls'][:34], s1['h'] - s0['h']) for s0, s1 in zip(ks0, ks1)] + [('footer', k1['footer'] - k0['footer'])]
    n = max(len(ff), len(kk))
    for i in range(n):
        a = ff[i] if i < len(ff) else ('', 0); b = kk[i] if i < len(kk) else ('', 0)
        flag = '  <<' if abs(a[1] - b[1]) > 8 else ''
        print(f"   {a[0][:38]:38} {a[1]:+8.1f}   | {b[0]:34} {b[1]:+8.1f}{flag}")
