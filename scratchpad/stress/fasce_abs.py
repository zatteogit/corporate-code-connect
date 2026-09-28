import json, sys
eti = sys.argv[1]; W = int(sys.argv[2])
C = json.load(open(f'scratchpad/stress/xs-{eti}.json'))
K = {(x['nome'], x['larghezza']): x for x in json.load(open('scratchpad/ciclo-schermate/kit-bande.json'))}
for nome in sorted(C):
    if '—' in nome or nome.startswith('menu'): continue
    pag = nome.split(' @')[0]; k = K[(pag, W)]
    ks = [s for s in k['sezioni'] if s['cls'] != 'visually-hidden']
    ff = C[nome]['fasce']
    kk = [('header', k['doc']-k['main']-k['footer'])] + [(s['cls'][:30], s['h']) for s in ks] + [('footer', k['footer'])]
    print(f"== {pag} @{W}  F {C[nome]['h']:.1f}  K {k['doc']:.1f}  Δ {C[nome]['h']-k['doc']:+.1f}")
    for i in range(max(len(ff), len(kk))):
        a = ff[i] if i < len(ff) else ('', 0); b = kk[i] if i < len(kk) else ('', 0)
        flag = '  <<' if abs(a[1]-b[1]) > 4 else ''
        print(f"   {a[0][:36]:36} {a[1]:8.1f} | {b[0]:30} {b[1]:8.1f}  {a[1]-b[1]:+7.1f}{flag}")
