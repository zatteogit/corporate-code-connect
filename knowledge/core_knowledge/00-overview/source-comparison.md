---
chapter: "00-overview/source-comparison"
title: "Matrice di Confronto Multi-Sorgente"
subtitle: "Figma · As-Is · To-Be (Kit) · Docs kit · Knowledge Base"
status: complete
priority: high
last-updated: "2026-04-03"
purpose: "Framework operativo per confrontare tutte le sorgenti documentate e rilevare delta actionable."
---

## Sommario

Questo documento definisce le **5 sorgenti canoniche** del progetto, le coordinate di accesso a ciascuna, e fornisce la **matrice di copertura** per ogni componente/area — consentendo di rilevare delta tra design, implementazione, documentazione e produzione.

---

## Table of Contents

1. [Le 5 sorgenti canoniche](#1-le-5-sorgenti-canoniche)
2. [Come accedere a ciascuna sorgente](#2-come-accedere-a-ciascuna-sorgente)
3. [Matrice di copertura per componente](#3-matrice-di-copertura-per-componente)
4. [Matrice di confronto delta](#4-matrice-di-confronto-delta)
5. [Procedura di confronto sistematico](#5-procedura-di-confronto-sistematico)
6. [Segnali di disallineamento](#6-segnali-di-disallineamento)

---

## 1. Le 5 sorgenti canoniche

| ID | Sorgente | Tipo | Autorità |
|----|----------|------|---------|
| **F** | Figma — `UI-Library---Corporate` | Design spec | Design intent (UX/UI) |
| **A** | As-Is — `www.posteitaliane.it` (WCS) | Produzione attuale | Isofunzionalità da rispettare |
| **K** | To-Be Kit — `posteit-digital-corporate/` | HTML/SCSS/JS kit | Fonte di verità implementativa |
| **D** | Docs Kit — `posteit-digital-corporate/docs/` | Documentazione ufficiale | Specifiche comportamentali |
| **C** | Core-Knowledge — `knowledge/core_knowledge/` | Knowledge base Kipi | Sintesi e delta documentali |

> **Gerarchia di autorità:**
> - Per comportamento UI: **K** (kit) è SoT
> - Per intenzione design: **F** (Figma) è SoT
> - Per isofunzionalità: **A** (as-is) è SoT
> - **C** = sintesi documentale di K + F + A + D (non è una sorgente primaria)

---

## 2. Come accedere a ciascuna sorgente

### F — Figma

| Campo | Valore |
|-------|--------|
| **File ID** | `QWgXy1MfSjIrA8SHMT6Snk` |
| **Nome file** | `UI-Library---Corporate` |
| **URL diretto** | `https://www.figma.com/file/QWgXy1MfSjIrA8SHMT6Snk/` |
| **Token API** | `<FIGMA_TOKEN da variabile d'ambiente, mai in chiaro>` |
| **Pagine rilevanti** | `Componenti ⚙️`, `Moduli 📐`, `WIP 🚧`, `Colori & Tipografia` |
| **API base** | `https://api.figma.com/v1/files/{file_id}` |

**Query API utili:**

```bash
# Lista pagine del file
curl -H "X-Figma-Token: <FIGMA_TOKEN da variabile d'ambiente, mai in chiaro>" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk?depth=1"

# Nodo specifico (sostituire NODE_ID)
curl -H "X-Figma-Token: <FIGMA_TOKEN da variabile d'ambiente, mai in chiaro>" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/nodes?ids=NODE_ID"
```

---

### A — As-Is (produzione WCS)

| Campo | Valore |
|-------|--------|
| **URL** | `https://www.posteitaliane.it` |
| **Stack** | OpenText WCS + Vignette CMS |
| **Audit esistente** | `knowledge/core_knowledge/00-overview/asis-audit.md` |
| **Data audit** | 03/04/2026 |
| **Pagine campione** | Homepage, Sub-home Investitori, Foglia comunicati, Foglia educazione finanziaria |

**Pagine campione documentate:**

| Tipologia | URL |
|-----------|-----|
| Homepage | `https://www.posteitaliane.it/` |
| Sub-home | `https://www.posteitaliane.it/it/investitori.html` |
| Foglia | `https://www.posteitaliane.it/it/privacy.html` |

---

### K — To-Be Kit (HTML)

| Campo | Valore |
|-------|--------|
| **Path locale** | `/Users/matteo/dev/corporate/posteit-digital-corporate/` |
| **Struttura** | `dist/` (assets produzione) · `docs/` (documentazione) |
| **Pagine to-be** | `dist/pages/*.shtml` |
| **Componenti SCSS** | `dist/assets/core/scss/dls/_base-element.scss` |
| **Assets** | `dist/assets/core/images/iconset/sprite.svg` |

**Pagine to-be disponibili:**

| Tipologia | File |
|-----------|------|
| Homepage corporate | `dist/pages/index.shtml` |
| Sub-home Investitori | `dist/pages/sub-investitori.shtml` |
| Sub-home Sostenibilità | `dist/pages/sub-sostenibilita.shtml` |
| Foglia comunicati | `dist/pages/foglia-comunicati.shtml` |
| Foglia educazione fin. | `dist/pages/foglia-educazione-finanziaria.shtml` |
| Foglia customer exp. | `dist/pages/foglia-customerexp.shtml` |
| Foglia manager | `dist/pages/foglia-manager.shtml` |
| Comunicati (elenco) | `dist/pages/comunicati.shtml` |
| Menu | `dist/pages/menu.shtml` |
| Footer | `dist/pages/footer.shtml` |

---

### D — Docs Kit (documentazione ufficiale HTML)

| Campo | Valore |
|-------|--------|
| **Path locale** | `/Users/matteo/dev/corporate/posteit-digital-corporate/docs/` |
| **Pagine** | 23 file `.shtml` (vedi elenco sotto) |
| **Code snippet** | `docs/includes/code/*.html` |

**Tutte le pagine docs:**

| File | Componente/Area |
|------|----------------|
| `struttura.shtml` | Gerarchia Layout→Template→Moduli→Componenti |
| `ui-accordion.shtml` | Accordion |
| `ui-cards.shtml` | Tutte le varianti card |
| `ui-carousel.shtml` | Carosello Swiper |
| `ui-content.shtml` | Content, blockquote, sezioni sfondo |
| `ui-contextual.shtml` | Contextual object (menu, share) |
| `ui-form.shtml` | Form, validazione, toggle buttons |
| `ui-masonry.shtml` | Masonry gallery |
| `ui-modal.shtml` | Modal |
| `ui-paths.shtml` | Breadcrumb, Pagination |
| `ui-tabs.shtml` | Tab standard e button-toggle |
| `ui-timeline.shtml` | Timeline |
| `ui-visual.shtml` | Visual object (minimal, multi) |
| `ui-box.shtml` | Box-rack |
| _(altri)_ | Vedere `/docs/` per lista completa |

---

### C — Core-Knowledge (KB Kipi)

| Campo | Valore |
|-------|--------|
| **Path locale** | `/Users/matteo/dev/corporate/knowledge/core_knowledge/` |
| **Indice** | `knowledge/core_knowledge/index.md` |
| **Capitoli** | 40 (al 2026-04-03) |
| **Copertura** | Fondazioni, Layout, Componenti, Pagine, Assets, Docs-site |

---

## 3. Matrice di copertura per componente

✅ = documentato · ⚠️ = parziale · ❌ = assente · 🔍 = da verificare

| Componente/Area | F Figma | A As-Is | K Kit | D Docs | C KB |
|----------------|---------|---------|-------|--------|------|
| **Design Tokens (colori)** | ✅ | ❌ | ✅ | ❌ | ✅ |
| **Typography** | ✅ | ⚠️ | ✅ | ❌ | ✅ |
| **Spacing & Grid** | ✅ | ⚠️ | ✅ | ❌ | ✅ |
| **Border Radius** | ✅ | ❌ | ✅ | ❌ | ✅ |
| **Iconset** | ✅ | ⚠️ | ✅ | ❌ | ✅ |
| **Header / Nav** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Footer** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Grid Layout** | ✅ | ⚠️ | ✅ | ✅ (`struttura`) | ✅ |
| **Struttura Kit** | 🔍 | ❌ | ✅ | ✅ | ✅ |
| **Buttons** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Tags** | ✅ | ⚠️ | ✅ | ❌ | ✅ |
| **Form / Input** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Cards (tutte)** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Carousel / Swiper** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Modal** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Accordion** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Tabs** | ✅ | ⚠️ | ✅ | ✅ | ✅ |
| **Timeline** | ✅ | ❌ | ✅ | ✅ | ✅ |
| **Content / Section** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Breadcrumb** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Pagination** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Visual Object** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Box-Rack** | 🔍 | ❌ | ✅ | ✅ | ✅ |
| **Contextual Object** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Masonry** | 🔍 | ❌ | ✅ | ✅ | ✅ |
| **Tables** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Intestazione Fascia** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Module-Intro** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Modale** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Template pagine** | ✅ | ✅ | ✅ | ✅ (`struttura`) | ✅ |
| **Foglia comunicati** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Foglia manager** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **Sub-home** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **SCSS Architecture** | ❌ | ❌ | ✅ | ❌ | ✅ |
| **JavaScript** | ❌ | ❌ | ✅ | ❌ | ✅ |
| **ECharts** | ❌ | ⚠️ | ✅ | ❌ | ✅ |

---

## 4. Matrice di confronto delta

Questa tabella consolida i delta **già identificati** tra sorgenti. Aggiornare quando si trovano nuovi delta.

### Delta critici (impatto su isofunzionalità)

| # | Componente | F Figma | K Kit | A As-Is | Tipo delta | Priorità |
|---|------------|---------|-------|---------|-----------|---------|
| 1 | Form — stato `warning` | ✅ presente | ❌ assente SCSS | ⚠️ non rilevato | Kit manca implementazione | 🔴 alta |
| 2 | Form — stato `read-only` | ✅ presente | ❌ assente SCSS esplicito | ⚠️ BS default | Kit manca stile dedicato | 🔴 alta |
| 3 | Nav — menu drilldown 3 layer | ✅ | ✅ | ❌ as-is ha overlay diverso | Discontinuità intenzionale | 🟡 media |
| 4 | SEO — redirect 302→301 | N/A | 🔍 da verificare in produzione | ❌ 302 presenti | Bug implementativo | 🔴 alta |
| 5 | Education — iframe scroll | N/A | ⚠️ problema noto | ❓ N/A | Bug `postMessage` mancante | 🟡 media |
| 6 | Card portrait — `size=large` vs `default` | ✅ `size=large` | ✅ `default` | ⚠️ N/A | Naming discrepancy | 🟠 bassa |

### Delta strutturali (naming / classi)

| # | Componente | Figma naming | Kit naming | Azione |
|---|------------|-------------|-----------|--------|
| 1 | Breadcrumb trim | Probabilmente assente | `breadcrumb-sm-trim-a` | Aggiungere variante troncata in Figma |
| 2 | Contextual menu classi | `fs-8` (vecchio) | `fs-11` (v1.2) | Allineare Figma — sostituire classi |
| 3 | Contextual menu title | `h3` (vecchio) | `h4` (v1.2) | Allineare Figma |
| 4 | Form toggle list | `list-unstyled` | `list-toggle` (v1.2) | Allineare Figma |
| 5 | Card icon description | `.card-text` (vecchio) | `.fst-italic` (v1.2) | Allineare Figma |
| 6 | Card titoli | _(tipografia)_ | `.h4` aggiunto (v1.2) | Allineare Figma |
| 7 | Accordion body | senza `.content` | `.content` obbligatorio (v1.2.1) | Allineare Figma annotation |
| 8 | Card simple reactive | `.btn-sm` (vecchio) | rimossa `.btn-sm` (v1.2.1) | Allineare Figma |

### Delta da verificare (🔍 non ancora confermati)

| # | Componente | Ipotesi delta | Come verificare |
|---|------------|--------------|-----------------|
| 1 | Box-rack bollino | Assente in Figma | Cercare in Figma `componenti ⚙️` |
| 2 | Masonry | Non rappresentabile in Figma | Verificare se documento in Figma |
| 3 | Visual minimal — dim. immagine | 1728×400px nel kit | Verificare aspect-ratio Figma |
| 4 | Visual multi — 2 vs 3 colonne | `col-md-6` / `col-xl-4` | Verificare varianti Figma |
| 5 | Nav-tabs gap | `gap: 3rem` nel kit | Verificare spacing in Figma |
| 6 | H1 visually-hidden | Commentato in `foglia-comunicati` + `foglia-manager` | Verificare stato in Kit e Figma |

---

## 5. Procedura di confronto sistematico

Per confrontare un componente tra tutte le sorgenti:

### Step 1 — Trovare il nodo Figma

```bash
# Cerca per nome nel file Figma
curl -H "X-Figma-Token: <FIGMA_TOKEN da variabile d'ambiente, mai in chiaro>" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk?depth=3" \
  | grep -i "NOME_COMPONENTE"
```

### Step 2 — Trovare l'implementazione nel kit

```bash
# Cerca la classe nel kit SCSS
grep -rn ".nome-classe" /Users/matteo/dev/corporate/posteit-digital-corporate/dist/assets/core/scss/

# Trova il markup nelle pagine to-be
grep -rn "nome-classe" /Users/matteo/dev/corporate/posteit-digital-corporate/dist/pages/
```

### Step 3 — Verificare la docs ufficiale

```bash
# Trova la pagina docs corrispondente
ls /Users/matteo/dev/corporate/posteit-digital-corporate/docs/ui-*.shtml
grep -n "COMPONENTE" /Users/matteo/dev/corporate/posteit-digital-corporate/docs/ui-*.shtml
```

### Step 4 — Consultare il KB

```bash
# Cerca nel core-knowledge
grep -rn "nome-componente" /Users/matteo/dev/corporate/knowledge/core_knowledge/
```

### Step 5 — Verificare l'as-is

Navigare `https://www.posteitaliane.it` per la pagina corrispondente e verificare la presenza/comportamento del componente.

---

## 6. Segnali di disallineamento

### Come rilevare che sorgenti sono fuori sync

| Segnale | Sorgente probabile fuori sync | Azione |
|---------|------------------------------|--------|
| Classe CSS nel kit non trovata in Figma | Figma | Aggiungere annotazione o variante Figma |
| Classe CSS in Figma non trovata nel kit SCSS | Kit | Implementare stile mancante |
| Comportamento as-is non replicato nel kit | Kit | Valutare se discontinuità intenzionale o bug |
| Release history kit > ultima nota in KB | KB (knowledge/core_knowledge) | Aggiornare capitolo KB |
| Pagina to-be diversa da pagina docs kit | Docs o Kit | Verificare da quale versione diverge |
| Figma con variante che docs non menziona | Docs | Aggiungere sezione docs o nota KB |

### Changelog tracking

Ogni aggiornamento a questa matrice va committato con prefisso:
```
audit: aggiorna matrice confronto — [componente] [sorgenti coinvolte]
```

---

## Appendice — Node IDs Figma noti

| Componente | Pagina Figma | Node ID |
|------------|-------------|---------|
| Form input (placeholder) | Componenti ⚙️ | `7525:124817` |
| Form input (value) | Componenti ⚙️ | `7525:124816` |
| Form label | Componenti ⚙️ | `7527:10656` |
| _(altri da aggiungere progressivamente)_ | | |

> Per aggiungere nuovi Node IDs: usare Figma inspector (cmd+click sul componente → copia link → estrarre ID dall'URL) oppure API `GET /files/{id}/nodes`.

---

## Appendice B — Figma Audit (2026-04-03)

### Risultati audit API per componenti "da verificare"

Audit eseguito tramite API Figma sul file `QWgXy1MfSjIrA8SHMT6Snk`. Di seguito i risultati per i 3 componenti segnati 🔍 nella matrice.

---

#### Visual Object ✅ TROVATO in Figma

**Pagina Figma:** `Moduli` + sezione `.atoms`

| Node ID | Tipo | Nome Figma | Dimensioni | Note |
|---------|------|-----------|-----------|------|
| `4362:186591` | COMPONENT_SET | `mod-visual-minimal` | 1303×400px | Modulo con 3 varianti |
| `4348:182122` | COMPONENT | `type=single` | 1303×230px | 1 colonna |
| `4362:186561` | COMPONENT | `type=double` | 1303×400px | 2 colonne (652px ciascuna) |
| `4670:120679` | COMPONENT | `type=triple` | 1303×400px | 3 colonne (434px ciascuna) |
| `7127:16334` | COMPONENT_SET | `mod-visual-accent` | 1303×400px | 1 variante `Property 1=Default` |
| `4348:182078` | COMPONENT_SET | `.atom-visual-accent-element` | 1294×1020px | Con breakpoint xs/lg |
| `4348:182107` | COMPONENT | `breakpoint=xs` | 1214×500px | Mobile |
| `4348:182079` | COMPONENT | `breakpoint=lg` | 1214×400px | Desktop |
| `4362:186252` | COMPONENT | `.atom-badge` | 176×176px | Bollino circolare (accent) |
| `4348:182131` | COMPONENT | `.atom-visual-multiple-element` | 476×320px | Colonna multi-visual |

**Struttura interna `mod-visual-accent` (dalla API):**
- Frame `row` [1303×400] → `IMAGE_FILL` (immagine sfondo full-width)
  - Frame `container` [960×400] (centrato nel row)
    - Frame `col` [320×400] → testo (Text + CTAs)
  - Instance `.atom-badge` [176×176] → ELLIPSE bg + 2 TEXT + 1 icona pillastri/998-green

**Delta Kit ↔ Figma (visual):**
- Kit HTML: immagine tramite `background-image` CSS
- Figma: `IMAGE_FILL` sul frame `row` — allineato
- Kit: `.data-pi-overlay` per l'overlay
- Figma: overlay non esplicito (applicato tramite colore layer in Figma)
- Dimensioni frame Figma `breakpoint=lg`: **1214×400px** → Kit usa `min-height: 400px; width: 100%` — ✅ allineato
- Dimensioni `breakpoint=xs`: **1214×500px** — verifica che il Kit abbia un override mobile per l'altezza

---

#### Masonry ✅ TROVATO in Figma (pagina `Moduli`)

| Node ID | Tipo | Nome Figma | Dimensioni | Note |
|---------|------|-----------|-----------|------|
| `7127:17378` | COMPONENT_SET | `mod-masonry-gallery` | 928×1062px | 1 variante `Property 1=Default` |
| `4892:176158` | COMPONENT | `Property 1=Default` | 928×1062px | Layout 3 colonne su frame 928px |

**Struttura interna `mod-masonry-gallery`:**
- `row` [928×80] → `comp-intestazione-fascia` (header sezione con logo + sottotitolo)
- `row` [928×800] → 3 SLOT colonne da 293px ciascuna
  - **Col 1** [293×671]: mix 16:9 (293×165) + 1:1 (293×293) + 16:9 large (440×248)
  - **Col 2** [293×800]: mix 1:1 (293×293) + 1:1 large (440×440) + 16:9 (293×165)
  - **Col 3** [293×671]: mix 16:9 + 1:1 + 1:1 large + 16:9
- `row` [928×38] → `standard-button` CTA (es. "Sfoglia la gallery")

**Delta Kit ↔ Figma (masonry):**
- Figma: layout a **3 colonne** slot da 293px su frame 928px
- Kit: `.masonry` su griglia Bootstrap, larghezze colonne via `col-*`
- Figma mostra mix di aspect-ratio **16:9** (293×165) e **1:1** (293×293 / 440×440)
- **NOTA CTA:** Figma mostra una CTA in fondo alla gallery. Questo **non è un delta**: in architettura Kit, i bottoni (`.btn-container`) sono elementi modulari che possono essere accodati a piacimento alla fine di qualsiasi modulo generico (masonry inclusa).
- Frame totale Figma **928px** → corrisponde a breakpoint `lg` (≥992px con container 960px)

---

#### Box-Rack ⚠️ NON TROVATO come componente autonomo in Figma

Risultato audit: nessun frame/component denominato `box-rack`, `box rack`, `bollino`, `award`, o `rack` trovato nelle pagine `Componenti ⚙️`, `Moduli`, `WIP 🚧`.

**Ipotesi:**
1. Il pattern box-rack è un **layout pattern locale** (solo nel Kit HTML) senza un componente Figma dedicato
2. Il bollino circolare è rappresentato in Figma dall'atom `.atom-badge` (Node `4362:186252`, 176×176px) — ma come componente atomico, non come "box-rack"
3. Il pattern è definito nel **Kit HTML** (`code-html-ui-box-rack.html`) e non ha un corrispettivo Figma come pattern completo

**Delta:** 
- ❌ Box-rack come modulo/sezione → **non in Figma** (da creare come pattern documentation in Figma WIP se necessario)
- ✅ `.atom-badge` bollino circolare → presente in Figma `4362:186252`

---

### Matrice copertura aggiornata (dopo audit)

| Componente/Area | F Figma | Aggiornamento |
|----------------|---------|--------------|
| **Visual Object** | ✅ confermato | Node IDs disponibili: `4362:186591`, `7127:16334`, `4348:182078` |
| **Masonry** | ✅ confermato | Node ID: `7127:17378` — struttura 3 col, 928px |
| **Box-rack** | ❌ pattern assente | Solo `.atom-badge` (`4362:186252`) come componente isolato |

### Node IDs aggiornati

| Componente | Pagina Figma | Node ID |
|------------|-------------|---------|
| Form input (placeholder) | Componenti ⚙️ | `7525:124817` |
| Form input (value) | Componenti ⚙️ | `7525:124816` |
| Form label | Componenti ⚙️ | `7527:10656` |
| mod-visual-minimal | Moduli → sez-principale | `4362:186591` |
| mod-visual-minimal type=single | Moduli | `4348:182122` |
| mod-visual-minimal type=double | Moduli | `4362:186561` |
| mod-visual-minimal type=triple | Moduli | `4670:120679` |
| mod-visual-accent | Moduli → sez-principale | `7127:16334` |
| .atom-visual-accent-element (lg) | .atoms | `4348:182079` |
| .atom-visual-accent-element (xs) | .atoms | `4348:182107` |
| .atom-badge (bollino) | .atoms | `4362:186252` |
| mod-masonry-gallery | Moduli → sez-principale | `7127:17378` |
| mod-masonry-gallery Default | Moduli | `4892:176158` |
| .atom-visual-multiple-element | .atoms | `4348:182131` |

> **Audit eseguito:** 2026-04-03 via API `GET /files/{id}/nodes` con depth 2-5

