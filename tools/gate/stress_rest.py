#!/usr/bin/env python3
"""Stress test delle board, lettura (REST). Nato il 26/09. Complemento di tools/figma/stress-larghezza.js.

    FIGMA_TOKEN=… python3 tools/gate/stress_rest.py --banda=xs,sm --etichetta=basso [--sezioni=id,id] [--base=base]
    FIGMA_TOKEN=… python3 tools/gate/stress_rest.py --banda=xs --confronta=basso --base=base   (senza riscaricare)
--banda accetta più bande (o «tutte»): un solo scaricamento, un file per banda.

Scarica le section indicate (di norma le «… - Esempi» di Pages e «Menu - Esempi»), prende le board appuntate sulla
banda e scrive in scratchpad/stress/<banda>-<etichetta>.json, per board: larghezza, altezza, e l'elenco dei nodi con
larghezza (id → w, sizing, variabile legata). Con --base=<file> confronta con una corsa precedente (di solito la base
della banda) e stampa per pagina:
  - Δ altezza Figma contro Δ altezza del kit fra le stesse due larghezze (scratchpad/ciclo-schermate/kit-bande.json);
  - sbordi: nodi visibili che escono in orizzontale dal primo antenato che ritaglia (la board ritaglia sempre);
  - bloccati: nodi visibili larghi almeno metà board la cui larghezza non è cambiata fra le due corse mentre la board sì,
    raggruppati per variabile legata (è il segno di un `FIXED` o di un token tarato sulla tela).
⚠ La REST legge lo stato salvato: dopo una scrittura si aspetta qualche secondo, e un numero che non torna si rilegge.
"""
import collections, json, os, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
arg = lambda k, d=None: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
FILE = 'QWgXy1MfSjIrA8SHMT6Snk'
TOKEN = os.environ.get('FIGMA_TOKEN') or sys.exit('FIGMA_TOKEN non impostato')
ETI = arg('etichetta')
SEZ = (arg('sezioni') or '17627:23986,17627:23987,17627:23988,18522:39').split(',')
TUTTE = {'xs': '2018:0', 'sm': '2018:1', 'md': '2018:2', 'lg': '2018:3', 'xl': '2018:4', 'xxl': '2018:5'}
BANDE = list(TUTTE) if arg('banda') == 'tutte' else arg('banda').split(',')
DAMODO = {TUTTE[b]: b for b in BANDE}
OUT = os.path.join(ROOT, 'scratchpad', 'stress'); os.makedirs(OUT, exist_ok=True)


def get(u):
    req = urllib.request.Request('https://api.figma.com/v1/' + u, headers={'X-Figma-Token': TOKEN})
    return json.load(urllib.request.urlopen(req, timeout=900))


def box(n):
    return n.get('absoluteBoundingBox') or {}


corse = {b: {} for b in BANDE}
if arg('confronta'):
    corse = {b: json.load(open(os.path.join(OUT, f"{b}-{arg('confronta')}.json"))) for b in BANDE}
    SEZ = []
for sid in SEZ:
    d = get(f'files/{FILE}/nodes?ids={sid}')['nodes'][sid]['document']
    for f in d.get('children', []):
        banda = DAMODO.get((f.get('explicitVariableModes') or {}).get('VariableCollectionId:2018:2'))
        if f.get('type') != 'FRAME' or not banda:
            continue
        fb = box(f)
        nodi, sbordi = {}, []

        def cammina(n, clip, padre=None):
            if n.get('visible') is False:
                return
            b = box(n)
            if b and n is not f:
                bv = (n.get('boundVariables') or {}).get('size', {}).get('x') or (n.get('boundVariables') or {}).get('maxWidth')
                nodi[n['id']] = {'w': round(b['width'], 2), 'n': n.get('name', ''), 's': n.get('layoutSizingHorizontal'),
                                 'v': bv.get('id') if isinstance(bv, dict) else None, 'p': padre,
                                 'a': n.get('layoutPositioning') == 'ABSOLUTE'}
                if clip and (b['x'] < clip[0] - 0.5 or b['x'] + b['width'] > clip[1] + 0.5) and n.get('layoutPositioning') != 'ABSOLUTE':
                    sbordi.append({'id': n['id'], 'n': n.get('name', ''), 'fuori': round(max(clip[0] - b['x'], b['x'] + b['width'] - clip[1]), 1)})
            nc = (b['x'], b['x'] + b['width']) if (n.get('clipsContent') and b) else clip
            for c in n.get('children', []) or []:
                cammina(c, nc, n['id'] if n is not f else '__board__')

        cammina(f, (fb['x'], fb['x'] + fb['width']))
        # fasce: i figli visibili della board (header, footer) e di `main`, con l'altezza, per scomporre un residuo
        fasce = []
        for c in f.get('children', []):
            if c.get('visible') is False or c.get('layoutPositioning') == 'ABSOLUTE':
                continue  # le barre di Safari (status bar e indirizzi) sono assolute: non sono fasce della pagina
            if c.get('name') == 'main':
                for m in c.get('children', []):
                    if m.get('visible') is not False and box(m):
                        fasce.append([m['name'], round(box(m)['height'], 2)])
            elif box(c):
                fasce.append([c['name'], round(box(c)['height'], 2)])
        # l'altezza della pagina è quella della board meno il suo paddingTop: a xs sono i 62 della status bar di Safari,
        # che il kit non ha (CODA 4.376); 'hb' tiene l'altezza della board
        pt = f.get('paddingTop') or 0
        corse[banda][f['name']] = {'w': fb['width'], 'h': fb['height'] - pt, 'hb': fb['height'], 'pt': pt, 'nodi': nodi,
                                   'sbordi': sbordi, 'fasce': fasce}
    print(f'{sid} ok', file=sys.stderr)
if not arg('confronta'):
    for b, corsa in corse.items():
        dest = os.path.join(OUT, f'{b}-{ETI}.json')
        json.dump(corsa, open(dest, 'w'))
        print(f'{len(corsa)} board → {dest}', file=sys.stderr)

base = arg('base')
if base:
    kit = {}
    for e in json.load(open(os.path.join(ROOT, 'scratchpad', 'ciclo-schermate', 'kit-bande.json'))):
        kit[(e['nome'], e['larghezza'])] = e.get('doc')
    V = {i: v['name'] for i, v in get(f'files/{FILE}/variables/local')['meta']['variables'].items()}
    for banda, corsa in corse.items():
      B = json.load(open(os.path.join(OUT, f'{banda}-{base}.json')))
      print(f'── {banda}')
      for nome, c in sorted(corsa.items()):
          pag = nome.split(' @')[0]
          coda = nome.split(' @')[1].split(' ', 1)[1] if ' ' in nome.split(' @')[1] else ''
          b = next((x for k, x in B.items() if ' @' in k and k.split(' @')[0] == pag
                    and (k.split(' @')[1].split(' ', 1)[1] if ' ' in k.split(' @')[1] else '') == coda), None)
          if not b:
              continue
          dF = c['h'] - b['h']
          k0, k1 = kit.get((pag, round(b['w']))), kit.get((pag, round(c['w'])))
          dK = (k1 - k0) if (k0 and k1) else None
          # bloccato «alla radice»: la larghezza non cambia mentre quella del genitore sì (o il genitore è la board)
          bloc, esempi = collections.Counter(), collections.defaultdict(list)
          for i, x in c['nodi'].items():
              y = b['nodi'].get(i)
              if not y or x.get('a') or abs(x['w'] - y['w']) >= 0.5 or abs(c['w'] - b['w']) <= 1:
                  continue
              p = x.get('p')
              if p == '__board__' or (p in c['nodi'] and p in b['nodi'] and abs(c['nodi'][p]['w'] - b['nodi'][p]['w']) >= 0.5):
                  k = V.get(x['v'], x['s'] or '?')
                  bloc[k] += 1
                  if len(esempi[k]) < 3:
                      esempi[k].append(f"{x['n'][:28]} {y['w']:.0f}")
          res = (dF - dK) if dK is not None else None
          print(f"{nome:34} w {b['w']:.0f}→{c['w']:.0f}  ΔFigma {dF:+8.1f}  Δkit {dK if dK is None else f'{dK:+8.1f}'}  resto {res if res is None else f'{res:+7.1f}'}"
                f"  sbordi {len(c['sbordi'])}  bloccati {sum(bloc.values())}")
          if banda == 'xs':
              for k, v in bloc.most_common(6):
                  print(f"      {v:4} {k:50} es. {'; '.join(esempi[k])}")
          else:
              # nelle bande a container fisso il kit non cambia larghezza sotto il container: qui il difetto è il
              # contrario, un nodo non a tutta tela che cede con la board (il primo livello sotto una fascia al vivo)
              ced = []
              for i, x in c['nodi'].items():
                  y = b['nodi'].get(i); p = x.get('p')
                  if not y or x.get('a') or abs(x['w'] - y['w']) < 0.5 or abs(x['w'] - c['w']) < 1:
                      continue
                  if p == '__board__' or (p in c['nodi'] and abs(c['nodi'][p]['w'] - c['w']) < 1):
                      ced.append(f"{x['n'][:30]} {y['w']:.0f}→{x['w']:.0f} [{V.get(x['v'], x['s'])}]")
              for e in ced[:6]:
                  print(f"      cede: {e}")
          for e in c['sbordi'][:4]:
              print(f"      sborda: {e['n'][:40]} di {e['fuori']}")
