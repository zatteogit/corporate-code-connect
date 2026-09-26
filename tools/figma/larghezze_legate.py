#!/usr/bin/env python3
"""Censimento dei legami di larghezza (REST, sola lettura). Nato il 26/09 per la migrazione delle board.

Regola (decisione dell'utente, 26/09): un valore tarato su una larghezza particolare è sbagliato. Le larghezze le dà
il layout (FILL, HUG, wrap); una variabile di `Responsive` su una larghezza è legittima solo come **tetto** che il kit
dichiara (container, `max-width` di una card), non come misura della tela.

Per ogni nodo di ogni page (Pages si legge per section) raccoglie i legami a variabili di `Responsive` su `width`,
`minWidth`, `maxWidth`, `paddingLeft`, `paddingRight`, e li divide per variabile, proprietà, page e tipo di nodo
(main / istanza / tela). Una variabile è **della tela** se almeno uno dei suoi valori per modo dipende dalla larghezza
della board: a xs (banda fluida) qualunque larghezza che non sia un tetto, e in ogni modo gli scarti dal container
(`inset-*`). La lista è scritta a mano in TELA e si rilegge a ogni censimento: è un giudizio, non un calcolo.

    FIGMA_TOKEN=… python3 tools/figma/larghezze_legate.py [--cache] [--cerca=nome]

Scrive scratchpad/figma/larghezze-legate.tsv (una riga per variabile × proprietà), -dove.json (esempi di nodi) e
-tutti.json: ogni consumatore delle variabili della tela, col contesto che serve alla conversione (genitore: layout,
wrap, allineamento, fratelli nel flusso; il nodo: sizing, se sta in una main, in un'istanza, in uno slot).
"""
import collections, json, os, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
arg = lambda k, d=None: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
FILE = 'QWgXy1MfSjIrA8SHMT6Snk'
CACHE = '--cache' in sys.argv
TOKEN = os.environ.get('FIGMA_TOKEN') or sys.exit('FIGMA_TOKEN non impostato')
OUT = os.path.join(ROOT, 'scratchpad', 'figma')
CDIR = os.path.join(OUT, 'rest-cache')
os.makedirs(CDIR, exist_ok=True)
PAGES_ID = '17348:2023'
PROP = ('width', 'minWidth', 'maxWidth', 'paddingLeft', 'paddingRight')
# Variabili che portano una misura della tela (in almeno un modo). Il resto delle larghezze è un tetto del kit.
TELA_PREFISSI = ('BS/col/', 'BS/col-inner/', 'page/body-column/', 'page/row-content-width', 'mod-cardset/carousel/slide-width/',
                 'page/manager-grid/', 'page/search-filters/', 'page/glossary/', 'mod-intro/abstract/', 'mod-intro/headings/')
TELA = {'BS/container/default-width', 'BS/container/inset-x', 'mod-drilldown-menu/inset-left', 'mod-drilldown-menu/strip-width',
        'mod-drilldown-menu/layer-width', 'mod-side-offcanvas/width', 'mod-intro/photo/col-width', 'comp-intro/card-overlay/width',
        'mod-modal/dialog-width', 'mod-visual/minimal/text-width', 'comp-card/icon/width-in-md-6-lg-4', 'mod-v-steps/max-width',
        'comp-card/default/card-max-width', 'BS/viewport/default-width'}


def get(u):
    req = urllib.request.Request('https://api.figma.com/v1/' + u, headers={'X-Figma-Token': TOKEN})
    return json.load(urllib.request.urlopen(req, timeout=900))


def nodi(ids, etichetta):
    f = os.path.join(CDIR, etichetta.replace(':', '-') + '.json')
    if CACHE and os.path.exists(f):
        return json.load(open(f))
    d = get(f'files/{FILE}/nodes?ids={ids}')
    json.dump(d, open(f, 'w'))
    return d


meta = get(f'files/{FILE}/variables/local')['meta']
COL = meta['variableCollections']
RESP = next(i for i, c in COL.items() if c['name'] == 'Responsive')
VAR = {i: v for i, v in meta['variables'].items() if v['variableCollectionId'] == RESP and not v.get('remote')}
della_tela = lambda n: n in TELA or n.startswith(TELA_PREFISSI)

doc = get(f'files/{FILE}?depth=1')['document']
pagine = [(p['id'], p['name']) for p in doc['children'] if p['id'] != PAGES_ID]
sec = get(f'files/{FILE}/nodes?ids={PAGES_ID}&depth=1')['nodes'][PAGES_ID]['document']
bersagli = [(pid, pn, pid) for pid, pn in pagine] + [(c['id'], 'Pages', c['id']) for c in sec.get('children', [])]

conta = collections.defaultdict(lambda: collections.Counter())
esempi = collections.defaultdict(list)
tutti = []


def cammina(n, pagina, percorso, in_main, in_ist, padre=None):
    bv = dict(n.get('boundVariables') or {})
    # ⚠ la REST scrive la larghezza legata come `size.x` (e l'altezza come `size.y`), non come `width`
    if isinstance(bv.get('size'), dict) and 'x' in bv['size']:
        bv['width'] = bv['size']['x']
    for p in PROP:
        b = bv.get(p)
        if isinstance(b, dict) and b.get('id') in VAR:
            nome = VAR[b['id']]['name']
            dove = 'main' if in_main and not in_ist else 'istanza' if in_ist else 'tela'
            conta[(nome, p)][dove] += 1
            conta[(nome, p)]['page:' + pagina] += 1
            if della_tela(nome):
                fr = [c for c in (padre or {}).get('children', []) if c.get('visible') is not False and c.get('layoutPositioning') != 'ABSOLUTE']
                tutti.append({'var': nome, 'prop': p, 'page': pagina, 'dove': dove, 'nodo': n['id'], 'nome': n.get('name', ''),
                              'tipo': n.get('type'), 'sizing': n.get('layoutSizingHorizontal'), 'lm': n.get('layoutMode'),
                              'w': round((n.get('absoluteBoundingBox') or {}).get('width', 0), 2), 'visibile': n.get('visible', True),
                              'padre': (padre or {}).get('id'), 'padre_lm': (padre or {}).get('layoutMode'),
                              'padre_wrap': (padre or {}).get('layoutWrap'), 'padre_tipo': (padre or {}).get('type'),
                              'padre_allinea': (padre or {}).get('counterAxisAlignItems'), 'fratelli': len(fr),
                              'percorso': ' > '.join(percorso[-4:] + [n.get('name', '')])})
            if len(esempi[(nome, p)]) < 12:
                esempi[(nome, p)].append({'page': pagina, 'dove': dove, 'nodo': n['id'], 'sizing': n.get('layoutSizingHorizontal'),
                                          'percorso': ' > '.join(percorso[-3:] + [n.get('name', '')])})
    t = n.get('type')
    for c in n.get('children', []) or []:
        cammina(c, pagina, percorso + [n.get('name', '')], in_main or t in ('COMPONENT', 'COMPONENT_SET'), in_ist or t == 'INSTANCE', n)


for bid, pn, et in bersagli:
    d = nodi(bid, et)
    for nd in d['nodes'].values():
        if nd and nd.get('document'):
            cammina(nd['document'], pn, [], False, False)
    print(f'{pn} ({bid}) ok', file=sys.stderr)

righe = []
for (nome, p), c in sorted(conta.items(), key=lambda kv: (not della_tela(kv[0][0]), kv[0])):
    tot = c['main'] + c['istanza'] + c['tela']
    pag = ', '.join(f"{k[5:]} {v}" for k, v in sorted(c.items()) if k.startswith('page:'))
    righe.append(['tela' if della_tela(nome) else 'tetto', nome, p, str(tot), str(c['main']), str(c['istanza']), str(c['tela']), pag])
open(os.path.join(OUT, 'larghezze-legate.tsv'), 'w').write(
    '\n'.join('\t'.join(r) for r in [['tipo', 'variabile', 'proprieta', 'nodi', 'main', 'istanza', 'tela', 'pagine']] + righe) + '\n')
json.dump({f'{n}|{p}': e for (n, p), e in esempi.items()}, open(os.path.join(OUT, 'larghezze-legate-dove.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(tutti, open(os.path.join(OUT, 'larghezze-legate-tutti.json'), 'w'), ensure_ascii=False)
for r in righe:
    print('\t'.join(r[:7]))
if arg('cerca'):
    for (n, p), e in esempi.items():
        if arg('cerca') in n:
            print(n, p, json.dumps(e, ensure_ascii=False, indent=1)[:1500])
