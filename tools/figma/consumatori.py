#!/usr/bin/env python3
"""Consumatori di ogni variabile locale del file Figma (REST, sola lettura). CODA 4.257.

Per ogni variabile conta chi la usa, in tre modi:
  - `alias`: altre variabili che la citano come alias in almeno un modo (anche dentro un valore composto
    colore + opacità), contate UNICHE, non per modo;
  - `nodi`: nodi che la legano, su tutte le page. Pages si legge section per section, perché non si apre intera.
    Il legame si cerca in **tutto** il nodo (boundVariables, paint, effetti, spessori per lato, raggi, proprietà
    di componente, override di testo), non in un elenco di campi, così un campo nuovo non sfugge.
    Si divide in `main` (dentro un componente o un set), `istanza` (dentro l'albero di un'istanza: di solito
    ereditato dalla main) e `tela` (legato a mano su un nodo di pagina);
  - `stili`: stili pubblicati che la legano (famiglia, peso, dimensione dei testi; colori; effetti);
  - `proprieta`: istanze che legano la variabile a una **proprietà di componente** (il `breakpoint` legato a una
    STRING, una booleana legata a `BS/is-md-up`). ⚠ La REST non li espone: si raccolgono col plugin
    (`tools/figma/consumatori-proprieta.js`, a lotti) e si passano con `--proprieta=<json>[,<json>…]`.
    Senza, le variabili che guidano solo varianti sembrano orfane.

Le variabili delle library esterne che la REST mescola alle locali (`remote: true`) si escludono, e così quelle già
cancellate ma ancora citate da qualche nodo (`deletedButReferenced`), che si elencano a parte.

Orfana = zero alias, zero nodi, zero stili. Un **semantico** orfano è normale (è superficie d'API, v. CLAUDE.md);
un **primitivo** orfano è peso morto; un token di componente orfano è da guardare.

    FIGMA_TOKEN=… python3 tools/figma/consumatori.py [--file=KEY] [--cache] [--cerca=testo]
                                                   [--proprieta=scratchpad/figma/consumatori-proprieta.json]

Scrive scratchpad/figma/consumatori.tsv (una riga per variabile) e scratchpad/figma/consumatori-dove.json
(per ogni variabile, fino a 30 nodi di esempio con page e percorso). `--cache` riusa i JSON dei nodi già scaricati
in scratchpad/figma/rest-cache/ (non versionati); senza, li riscarica. `--cerca` stampa il dettaglio delle variabili
il cui nome contiene il testo.

⚠ La REST dà il layout salvato: per le geometrie non è un riferimento, per i legami sì (CLAUDE.md, 25/09).
"""
import collections, json, os, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
arg = lambda k, d=None: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
FILE = arg('file', 'QWgXy1MfSjIrA8SHMT6Snk')
CACHE = '--cache' in sys.argv
CERCA = arg('cerca')
PROP = {}
for f in (arg('proprieta', '') or '').split(','):
    if f:
        for k, v in json.load(open(f)).items():
            PROP[k] = PROP.get(k, 0) + v
TOKEN = os.environ.get('FIGMA_TOKEN')
if not TOKEN:
    sys.exit('FIGMA_TOKEN non impostato (va in ambiente, mai su file tracciato)')
OUT = os.path.join(ROOT, 'scratchpad', 'figma')
CDIR = os.path.join(OUT, 'rest-cache')
os.makedirs(CDIR, exist_ok=True)
PAGES_ID = '17348:2023'   # «Pages»: troppo grande per una chiamata, si scarica per section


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
VAR = {i: v for i, v in meta['variables'].items() if not v.get('remote') and not v.get('deletedButReferenced')}
# `deletedButReferenced`: già cancellata, ma qualcosa punta ancora al suo id (un override, un'istanza vecchia):
# non è da contare né da cancellare, si elenca a parte
CANCELLATE = sorted(v['name'] for v in meta['variables'].values() if v.get('deletedButReferenced') and not v.get('remote'))
nome = {i: v['name'] for i, v in VAR.items()}
coll = {i: COL[v['variableCollectionId']]['name'] for i, v in VAR.items()}


def alias_in(x, acc):
    """Raccoglie gli id di variabile citati come alias in una struttura qualunque."""
    if isinstance(x, dict):
        if x.get('type') == 'VARIABLE_ALIAS' and x.get('id'):
            acc.add(x['id'])
        for v in x.values():
            alias_in(v, acc)
    elif isinstance(x, list):
        for v in x:
            alias_in(v, acc)
    return acc


# 1. alias fra variabili (unici)
alias = collections.defaultdict(set)
for i, v in VAR.items():
    for a in alias_in(list(v['valuesByMode'].values()), set()):
        if a != i:
            alias[a].add(i)

# 2. nodi, su tutte le page
doc = get(f'files/{FILE}?depth=1')['document']
pagine = [(p['id'], p['name']) for p in doc['children'] if p['id'] != PAGES_ID]
sec = get(f'files/{FILE}/nodes?ids={PAGES_ID}&depth=1')['nodes'][PAGES_ID]['document']
bersagli = [(pid, pn, pid) for pid, pn in pagine] + [(c['id'], 'Pages', c['id']) for c in sec.get('children', [])]

uso = collections.defaultdict(lambda: {'main': set(), 'istanza': set(), 'tela': set(), 'pagine': set()})
esempi = collections.defaultdict(list)


def cammina(n, pagina, percorso, in_main, in_ist):
    proprio = {k: v for k, v in n.items() if k != 'children'}
    ids = alias_in(proprio, set())
    if ids:
        dove = 'main' if in_main and not in_ist else 'istanza' if in_ist else 'tela'
        for a in ids:
            if a not in VAR:
                continue   # variabile di una library esterna
            u = uso[a]
            u[dove].add(n['id'])
            u['pagine'].add(pagina)
            if len(esempi[a]) < 30:
                esempi[a].append({'page': pagina, 'dove': dove, 'nodo': n['id'], 'percorso': ' > '.join(percorso[-4:] + [n.get('name', '')])})
    t = n.get('type')
    figli_main = in_main or t in ('COMPONENT', 'COMPONENT_SET')
    figli_ist = in_ist or t == 'INSTANCE'
    for c in n.get('children', []) or []:
        cammina(c, pagina, percorso + [n.get('name', '')], figli_main, figli_ist)


for bid, pn, etichetta in bersagli:
    d = nodi(bid, etichetta)
    for nd in d['nodes'].values():
        if nd and nd.get('document'):
            cammina(nd['document'], pn, [], False, False)
    print(f'{pn} ({bid}) ok', file=sys.stderr)

# 3. stili pubblicati
stili = collections.defaultdict(set)
lista = get(f'files/{FILE}/styles')['meta']['styles']
for k in range(0, len(lista), 50):
    blocco = lista[k:k + 50]
    d = get(f'files/{FILE}/nodes?ids=' + ','.join(s['node_id'] for s in blocco))
    for s in blocco:
        nd = d['nodes'].get(s['node_id'])
        if nd and nd.get('document'):
            for a in alias_in({kk: vv for kk, vv in nd['document'].items() if kk != 'children'}, set()):
                stili[a].add(s['name'])

# uscita
righe = []
for i, v in sorted(VAR.items(), key=lambda kv: (coll[kv[0]], kv[1]['name'])):
    u = uso.get(i, {'main': set(), 'istanza': set(), 'tela': set(), 'pagine': set()})
    n_alias, n_st = len(alias.get(i, ())), len(stili.get(i, ()))
    n_nodi = len(u['main']) + len(u['istanza']) + len(u['tela'])
    n_prop = PROP.get(i, 0)
    orfana = 'sì' if not (n_alias or n_nodi or n_st or n_prop) else ''
    righe.append([coll[i], v['name'], v['resolvedType'], str(n_alias), str(n_nodi), str(len(u['main'])),
                  str(len(u['istanza'])), str(len(u['tela'])), str(n_st), str(n_prop), orfana, ', '.join(sorted(u['pagine'])), i])
testa = ['collection', 'variabile', 'tipo', 'alias', 'nodi', 'main', 'istanza', 'tela', 'stili', 'proprieta', 'orfana', 'pagine', 'id']
open(os.path.join(OUT, 'consumatori.tsv'), 'w').write('\n'.join('\t'.join(r) for r in [testa] + righe) + '\n')
json.dump({nome[i]: {'alias': sorted(nome[a] for a in alias.get(i, ())), 'stili': sorted(stili.get(i, ())), 'nodi': esempi.get(i, [])}
           for i in VAR}, open(os.path.join(OUT, 'consumatori-dove.json'), 'w'), indent=1, ensure_ascii=False)

per = collections.Counter(r[0] for r in righe)
orf = collections.Counter(r[0] for r in righe if r[10])
print(f'{len(righe)} variabili in {len(per)} collection')
for c in sorted(per):
    print(f'  {c:12} {per[c]:4}  orfane {orf.get(c, 0)}')
print('orfane:')
for r in righe:
    if r[10]:
        print(f'  {r[0]:12} {r[1]}')
if CANCELLATE:
    print('già cancellate ma ancora citate: ' + ', '.join(CANCELLATE))
if not PROP:
    print('⚠ senza --proprieta: le variabili che guidano solo proprietà di componente risultano orfane', file=sys.stderr)
if CERCA:
    dove = json.load(open(os.path.join(OUT, 'consumatori-dove.json')))
    for r in righe:
        if CERCA in r[1]:
            print(f'\n{r[0]} / {r[1]}: alias {r[3]} · nodi {r[4]} (main {r[5]}, istanza {r[6]}, tela {r[7]}) · stili {r[8]} · proprietà {r[9]}')
            print(json.dumps(dove[r[1]], ensure_ascii=False, indent=1)[:1500])
