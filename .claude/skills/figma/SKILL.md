---
name: figma
description: "Figma REST API skill for the Poste Italiane Corporate Design System. Reads files, components, styles, and variables from Figma via REST API. Use when you need to inspect the Figma source of truth, verify component properties, extract design tokens, or audit kit↔Figma deltas. Requires a personal access token."
argument-hint: "[inspect | components | styles | variables | node <nodeId> | export <nodeId>]"
---

# Figma — REST API Skill

## Purpose

Interroga la **Figma REST API** per accedere al file sorgente del DS Corporate e confrontarlo con il kit HTML. Risolve il gap "Delta Kit ↔ Figma" presente in ogni capitolo della `core-knowledge/`.

## File di progetto noti

| File Figma | ID | Ruolo |
|-----------|-----|-------|
| **UI-Library---Corporate** | `QWgXy1MfSjIrA8SHMT6Snk` | Libreria componenti attiva — fonte di verità per UI |
| **DLS-Library---Corporate** | `TsCKq704PWLBmc8mXPXHha` | Design Language System originale (allegato al RU) |

## Prerequisito: Personal Access Token

La Figma REST API richiede autenticazione. Prima di usare questa skill, verifica che il token sia disponibile:

```bash
# Controlla se è già impostato nell'ambiente
echo $FIGMA_ACCESS_TOKEN

# Oppure cercalo nel file .env locale
cat /Users/matteo/dev/corporate/.env 2>/dev/null | grep FIGMA
```

Se non è impostato, chiedi all'utente di fornirlo. Si ottiene da:
`Figma → Account Settings → Personal access tokens → Generate new token`

Scope necessario: **File Content** (read-only).

## Endpoint principali

### Base URL
```
https://api.figma.com/v1
```

### Header di autenticazione
```
X-Figma-Token: {FIGMA_ACCESS_TOKEN}
```

---

## Comandi (argomenti)

### `inspect` — Panoramica file
Recupera i metadati del file e la struttura di primo livello:

```bash
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk?depth=1" \
  | python3 -m json.tool
```

Mostra: nome file, ultima modifica, pagine disponibili, versione.

---

### `components` — Lista completa componenti
Recupera tutti i componenti pubblicati nella libreria:

```bash
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/components" \
  | python3 -m json.tool
```

Ogni componente include: `key`, `name`, `description`, `node_id`, `containing_frame`.

**Filtrare per nome** (es. tutte le Card):
```bash
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/components" \
  | python3 -c "
import json, sys
data = json.load(sys.stdin)
cards = [c for c in data['meta']['components'] if 'card' in c['name'].lower()]
for c in cards:
    print(c['node_id'], c['name'])
"
```

---

### `styles` — Design tokens / stili pubblicati
Recupera tutti gli stili di colore, tipografia, effetti e griglie:

```bash
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/styles" \
  | python3 -m json.tool
```

Ogni stile include: `key`, `name`, `style_type` (FILL / TEXT / EFFECT / GRID), `node_id`.

**Solo colori:**
```bash
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/styles" \
  | python3 -c "
import json, sys
data = json.load(sys.stdin)
fills = [s for s in data['meta']['styles'] if s['style_type'] == 'FILL']
for s in fills:
    print(s['node_id'], s['name'])
"
```

---

### `variables` — Variabili Figma (design tokens)
Recupera le variabili definite nel file (token system avanzato):

```bash
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/variables/local" \
  | python3 -m json.tool
```

Restituisce: collezioni di variabili, modalità (light/dark), valori per ogni modalità.

---

### `node <nodeId>` — Ispezione nodo specifico
Recupera i dettagli completi di un nodo per `node_id`:

```bash
# Sostituire NODE_ID con l'id del nodo (es. "4292:50148" per mod-header)
NODE_ID="4292:50148"
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/nodes?ids=${NODE_ID}" \
  | python3 -m json.tool
```

Nodi noti del progetto (da `core-knowledge/02-layout/header.md`):
- `4292:50148` → `mod-header`

---

### `export <nodeId>` — Esporta nodo come immagine

```bash
NODE_ID="4292:50148"
curl -s -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" \
  "https://api.figma.com/v1/images/QWgXy1MfSjIrA8SHMT6Snk?ids=${NODE_ID}&format=png&scale=1" \
  | python3 -m json.tool
# Output: { "images": { "NODE_ID": "https://..." } }
```

---

## Workflow consigliato: audit Delta Kit ↔ Figma

Per ogni sezione "Delta Kit ↔ Figma" nei capitoli `core-knowledge/`:

1. **Identifica** i componenti rilevanti con `figma components`
2. **Ispeziona** il nodo del componente con `figma node <nodeId>`
3. **Confronta** le proprietà Figma (colori, padding, tipografia) con i valori SCSS in `_variables.scss`
4. **Aggiorna** la sezione "Delta" nel capitolo `core-knowledge/` corrispondente con `kipi update`

## Integrazione con Kipi

Dopo ogni audit Figma che rivela delta, eseguire:

> 📚 **Kipi update suggested:** run `kipi update` per aggiornare le sezioni "Delta Kit ↔ Figma" nei capitoli di `core-knowledge/`.

## Limitazioni note

| Limitazione | Dettaglio |
|-------------|-----------|
| **Rate limits** | 60 req/min per token — non parallelizzare chiamate massivamente |
| **Variabili** | Solo disponibili su piani Enterprise/Professional con Variables API abilitata |
| **Accesso libreria** | La libreria deve essere accessibile all'account del token — verificare il workspace |
| **Nodi profondi** | `GET /files/:key` con `depth` alto può essere lento su file grandi — usare `nodes` per nodi specifici |
