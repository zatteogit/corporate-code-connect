#!/usr/bin/env python3
"""Copertura Code Connect (sola lettura, REST): FIGMA_TOKEN=… python3 tools/figma/cc_copertura.py [--anche-pages]

Porting di `tools/copertura_cc.mjs` di Poste.it (28/09). `cc_collaudo.py` controlla i template che ESISTONO contro le
schede; per costruzione non vede un componente nuovo senza template, che è il modo in cui la copertura si perde.
Questo censisce i COMPONENT_SET e i COMPONENT sciolti vivi del file e li incrocia con le intestazioni `// url=` dei
template in code-connect/.

Esiti:
  scoperti pubblici   componenti vivi senza template e pubblicabili (nome senza `.` o `_` in testa): la lacuna vera;
  scoperti privati    `.atom-*`, `.doc/*` e simili senza template: non si pubblicano, e un template serve solo se
                      l'atomo compare dentro lo snippet di chi lo contiene (lo si decide caso per caso);
  orfani              template che puntano a un nodo che non è più un componente vivo.

Le page si leggono SENZA `depth` (con `depth` Poste.it perdeva i componenti annidati senza errori). «Pages» non si
legge di serie: è troppo grande per la REST in un colpo e ospita telai, non main (`--anche-pages` la legge per section).
«.Backup» è archivio: i suoi componenti si contano a parte. Fotografia di un file che altri scrivono: porta l'ora.
"""
import glob, json, os, re, sys, time, urllib.request

FILE = 'QWgXy1MfSjIrA8SHMT6Snk'
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TOKEN = os.environ.get('FIGMA_TOKEN') or sys.exit('manca FIGMA_TOKEN')
PAGES_ID = '17348:2023'


def api(path, tent=4):
    for i in range(tent):
        try:
            req = urllib.request.Request('https://api.figma.com/v1' + path, headers={'X-Figma-Token': TOKEN})
            return json.load(urllib.request.urlopen(req, timeout=120))
        except Exception as e:  # 429/5xx: si ritenta, poi ci si rifiuta invece di contare meno
            if i == tent - 1:
                sys.exit(f'lettura fallita su {path}: {e} — il censimento si rifiuta')
            time.sleep(2 ** (i + 1))


citati = {}
for f in glob.glob(os.path.join(ROOT, 'code-connect', '**', '*.figma.ts'), recursive=True):
    m = re.search(r'^//\s*url=\S*node-id=(\d+)[-:](\d+)', open(f).read(), re.M)
    if m:
        citati[f'{m[1]}:{m[2]}'] = os.path.relpath(f, ROOT)

pagine = [p for p in api(f'/files/{FILE}?depth=1')['document']['children'] if p['type'] == 'CANVAS']
if not pagine:
    sys.exit('nessuna page letta: mi rifiuto invece di riportare zero')

vivi = []


def scendi(n, page, dentro_set=False):
    if n['type'] == 'COMPONENT_SET':
        vivi.append({'id': n['id'], 'name': n['name'], 'type': n['type'], 'page': page})
        return
    if n['type'] == 'COMPONENT' and not dentro_set:
        vivi.append({'id': n['id'], 'name': n['name'], 'type': n['type'], 'page': page})
    for c in n.get('children', []):
        scendi(c, page)


saltate = []
for p in pagine:
    if p['id'] == PAGES_ID and '--anche-pages' not in sys.argv:
        saltate.append(p['name'])
        continue
    if p['id'] == PAGES_ID:
        sezioni = api(f'/files/{FILE}/nodes?ids={p["id"]}&depth=1')['nodes'][p['id']]['document'].get('children', [])
        for s in sezioni:
            doc = api(f'/files/{FILE}/nodes?ids={s["id"]}')['nodes'][s['id']]['document']
            scendi(doc, p['name'])
        continue
    doc = api(f'/files/{FILE}/nodes?ids={p["id"]}')['nodes'][p['id']]['document']
    for c in doc.get('children', []):
        scendi(c, p['name'])
    sys.stderr.write('.')
sys.stderr.write('\n')

ids = {v['id'] for v in vivi}
archivio = lambda v: v['page'].strip().startswith('.')
privato = lambda v: v['name'][:1] in '._'
scoperti = [v for v in vivi if v['id'] not in citati and not archivio(v)]
pubblici = [v for v in scoperti if not privato(v)]
privati = [v for v in scoperti if privato(v)]
in_archivio = [v for v in vivi if v['id'] not in citati and archivio(v)]
orfani = [{'id': i, 'file': f} for i, f in citati.items() if i not in ids]

esito = {'quando': time.strftime('%Y-%m-%dT%H:%M:%S'), 'fileKey': FILE, 'page_saltate': saltate,
         'vivi': len(vivi), 'citati': len(citati), 'scoperti_pubblici': pubblici, 'scoperti_privati': privati,
         'in_archivio': in_archivio, 'orfani': orfani}
os.makedirs(os.path.join(ROOT, 'scratchpad'), exist_ok=True)
json.dump(esito, open(os.path.join(ROOT, 'scratchpad', 'cc-copertura.json'), 'w'), ensure_ascii=False, indent=1)

print(f'page lette: {len(pagine) - len(saltate)} (saltate: {", ".join(saltate) or "nessuna"}) · '
      f'componenti e set vivi: {len(vivi)} · template: {len(citati)}')
for titolo, lista in (('SCOPERTI PUBBLICI (la lacuna)', pubblici), ('SCOPERTI PRIVATI (da giudicare)', privati),
                      ('IN ARCHIVIO', in_archivio)):
    print(f'{titolo}: {len(lista)}')
    for v in sorted(lista, key=lambda v: (v['page'], v['name'])):
        print(f"  {v['page'][:20]:20} {v['id']:14} {v['name']}")
print(f'ORFANI (template senza componente vivo): {len(orfani)}')
for o in orfani:
    print(f"  {o['id']:14} {o['file']}")
sys.exit(1 if pubblici or orfani else 0)
