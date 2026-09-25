#!/usr/bin/env python3
"""Collaudo dei template Code Connect contro le schede dei componenti (sola lettura, niente rete).

Né `figma connect parse` né `publish --dry-run` confrontano le proprietà lette dal template con quelle che il
componente dichiara: un template che legge una proprietà cancellata passa la validazione e rende `undefined`.
Questo script lo fa, contro scratchpad/code-connect-schede/*.json (rigenerate con `cc_schede.py`).

Controlli, per ogni code-connect/*.figma.ts:
  1. il node-id dell'intestazione `// url=` ha una scheda, e `// component=` è il nome Figma della scheda;
  2. ogni proprietà letta su `instance` (= figma.selectedInstance; le letture sulle istanze annidate
     riguardano un altro componente e non si controllano qui) esiste
     con quel nome esatto, e il metodo corrisponde al tipo (getEnum ↔ VARIANT, getSlot ↔ SLOT, …);
  3. ogni `getEnum` mappa **tutte** le opzioni della variante;
  4. le proprietà del componente che il template non legge (avviso: si possono escludere, con un commento);
  5. `id` = nome del file (i template si citano per id).

    python3 tools/figma/cc_collaudo.py [--severo]   # --severo: esce con 1 anche sugli avvisi
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SCHEDE = os.path.join(ROOT, 'scratchpad', 'code-connect-schede')
METODO = {'getEnum': 'VARIANT', 'getBoolean': 'BOOLEAN', 'getString': 'TEXT', 'getSlot': 'SLOT',
          'getInstanceSwap': 'INSTANCE_SWAP', 'getPropertyValue': None}
errori, avvisi = [], []

schede = {}
for f in glob.glob(os.path.join(SCHEDE, '*.json')):
    s = json.load(open(f))
    schede[s['nodeId']] = s
date = sorted({s.get('generata', '?') for s in schede.values()})
print('schede:', len(schede), '· generate il', ', '.join(date))

for f in sorted(glob.glob(os.path.join(ROOT, 'code-connect', '*.figma.ts'))):
    nome = os.path.basename(f)[:-len('.figma.ts')]
    src = open(f).read()
    codice = re.sub(r'//.*', '', src)
    m = re.search(r'node-id=(\d+)-(\d+)', src)
    if not m:
        errori.append(f'{nome}: manca // url= con node-id'); continue
    nid = f'{m[1]}:{m[2]}'
    s = schede.get(nid)
    if not s:
        errori.append(f'{nome}: nessuna scheda per {nid} (rigenerare con cc_schede.py)'); continue
    comp = re.search(r'//\s*component=(.*)', src)
    if not comp or comp[1].strip() != s['figmaName']:
        errori.append(f'{nome}: // component={comp[1].strip() if comp else "?"} ma il nodo è {s["figmaName"]}')
    defs = {k.split('#')[0]: v for k, v in s['componentPropertyDefinitions'].items()}
    letti = set()
    for metodo, prop, resto in re.findall(r"\binstance\.(get\w+)\(\s*['\"]([^'\"]+)['\"]\s*(,?[^)]*)", codice):
        if metodo not in METODO:
            continue
        letti.add(prop)
        d = defs.get(prop)
        if not d:
            errori.append(f'{nome}: legge «{prop}» che il componente non dichiara'); continue
        atteso = METODO[metodo]
        if atteso and d['type'] != atteso:
            errori.append(f'{nome}: {metodo}(«{prop}») ma la proprietà è {d["type"]}')
    for prop, corpo in re.findall(r"\binstance\.getEnum\(\s*['\"]([^'\"]+)['\"]\s*,\s*\{(.*?)\}\s*\)", codice, re.S):
        d = defs.get(prop)
        if not d or d['type'] != 'VARIANT':
            continue
        chiavi = set(re.findall(r"(?:^|[,{\s])(?:['\"]([^'\"]+)['\"]|([A-Za-z_$][\w$]*))\s*:", corpo))
        chiavi = {a or b for a, b in chiavi}
        mancanti = [o for o in d.get('variantOptions', []) if o not in chiavi]
        if mancanti:
            errori.append(f'{nome}: getEnum(«{prop}») non mappa {mancanti}')
    for prop in defs:
        if prop not in letti and not re.search(re.escape(prop), src):
            avvisi.append(f'{nome}: non legge «{prop}» e non la cita in un commento')
    idm = re.search(r"\bid:\s*['\"]([^'\"]+)['\"]", codice)
    if not idm or idm[1] != nome:
        errori.append(f'{nome}: id={idm[1] if idm else "?"} diverso dal nome del file')

for e in errori:
    print('ERRORE ·', e)
for a in avvisi:
    print('avviso ·', a)
print(f'{len(errori)} errori, {len(avvisi)} avvisi')
sys.exit(1 if errori or ('--severo' in sys.argv and avvisi) else 0)
