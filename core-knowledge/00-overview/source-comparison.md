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
| **C** | Core-Knowledge — `core-knowledge/` | Knowledge base Kipi | Sintesi e delta documentali |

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
| **Token API** | `***FIGMA-TOKEN-RIMOSSO***` |
| **Pagine rilevanti** | `Componenti ⚙️`, `Moduli 📐`, `WIP 🚧`, `Colori & Tipografia` |
| **API base** | `https://api.figma.com/v1/files/{file_id}` |

**Query API utili:**

```bash
# Lista pagine del file
curl -H "X-Figma-Token: ***FIGMA-TOKEN-RIMOSSO***" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk?depth=1"

# Nodo specifico (sostituire NODE_ID)
curl -H "X-Figma-Token: ***FIGMA-TOKEN-RIMOSSO***" \
  "https://api.figma.com/v1/files/QWgXy1MfSjIrA8SHMT6Snk/nodes?ids=NODE_ID"
```

---

### A — As-Is (produzione WCS)

| Campo | Valore |
|-------|--------|
| **URL** | `https://www.posteitaliane.it` |
| **Stack** | OpenText WCS + Vignette CMS |
| **Audit esistente** | `core-knowledge/00-overview/asis-audit.md` |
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
| **Path locale** | `/Users/matteo/dev/corporate/core-knowledge/` |
| **Indice** | `core-knowledge/index.md` |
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
curl -H "X-Figma-Token: ***FIGMA-TOKEN-RIMOSSO***" \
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
grep -rn "nome-componente" /Users/matteo/dev/corporate/core-knowledge/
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
| Release history kit > ultima nota in KB | KB (core-knowledge) | Aggiornare capitolo KB |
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
