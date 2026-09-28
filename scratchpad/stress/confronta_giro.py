import json, sys
# uso: python3 confronta_giro.py <banda> '<json altezze dal giro>'  → Δ rispetto alla base (altezza della board)
b = sys.argv[1]; A = json.loads(sys.argv[2])
B = json.load(open(f'scratchpad/stress/{b}-base.json'))
for n, w, h in A:
    base = B.get(n)
    if not base: print(f'{n:50} manca in base'); continue
    hb = base.get('hb', base['h'])
    print(f'{n:50} {w:5} {h:10.2f} base {hb:10.2f}  Δ {h-hb:+7.2f}')
