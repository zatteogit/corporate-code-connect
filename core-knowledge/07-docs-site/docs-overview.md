---
chapter: "07-docs-site/docs-overview"
title: "Docs Site Overview"
status: complete
priority: low
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/docs/index.shtml
  - posteit-digital-corporate/docs/overview.shtml
  - posteit-digital-corporate/docs/includes/nav/nav-sidebar-documentazione.html
  - posteit-digital-corporate/docs/viewer/iframe-viewer.shtml
  - posteit-digital-corporate/docs/search/
figma-source: "N/A"
---

## Sommario

Il kit Corporate include un sito di documentazione interno (`/docs/`) separato dalla distribuzione (`/dist/`). La docs è un'applicazione SHTML con navigazione a due livelli (top nav + sidebar), viewer iframe per i componenti e un motore di ricerca locale. Viene servita dallo stesso server Apache con SSI e non ha build pipeline separata.

---

## Table of Contents

- [Struttura directory docs/](#struttura-directory-docs)
- [Differenza docs/ vs dist/](#differenza-docs-vs-dist)
- [Sistema di navigazione](#sistema-di-navigazione)
- [Layout della pagina docs](#layout-della-pagina-docs)
- [Sezione Getting Started](#sezione-getting-started)
- [Sezione Assets & Components](#sezione-assets--components)
- [Sezione Styles](#sezione-styles)
- [Sistema di ricerca](#sistema-di-ricerca)
- [Come avviare la docs in locale](#come-avviare-la-docs-in-locale)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Struttura directory docs/

```
posteit-digital-corporate/docs/
├── index.shtml                          ← entry point (redirect a overview.shtml)
├── overview.shtml                       ← Getting started — Overview del pacchetto
├── installazione.shtml                  ← Getting started — Installazione
├── responsive.shtml                     ← Getting started — Responsive
├── accessibility.shtml                  ← Getting started — Accessibilità
├── struttura.shtml                      ← Getting started — Struttura
├── ui-accordion.shtml                   ← Component — Accordion
├── ui-box.shtml                         ← Component — Box
├── ui-button.shtml                      ← Component — Button
├── ui-cards.shtml                       ← Component — Cards
├── ui-carousel.shtml                    ← Component — Carousel
├── ui-content.shtml                     ← Component — Content e Section
├── ui-contextual.shtml                  ← Component — Contextual
├── ui-form.shtml                        ← Component — Form
├── ui-icons.shtml                       ← Styles — Icons
├── ui-masonry.shtml                     ← Component — Masonry
├── ui-modal.shtml                       ← Component — Modal
├── ui-module.shtml                      ← Component — Module
├── ui-paths.shtml                       ← Component — Paths (breadcrumb, pagination)
├── ui-tabelle.shtml                     ← Component — Tabelle
├── ui-tabs.shtml                        ← Component — Tabs
├── ui-timeline.shtml                    ← Component — Timeline
├── ui-visual.shtml                      ← Component — Visual
├── changelog.txt                        ← Log delle versioni
├── esempi/
│   └── index.shtml                      ← Esempi di pagine
├── viewer/
│   └── iframe-viewer.shtml              ← Viewer iframe per componenti live
├── search/
│   ├── index.json                       ← Indice di ricerca statico
│   ├── search.html                      ← Pagina risultati ricerca
│   └── search.js                        ← Motore di ricerca client-side
├── includes/
│   ├── code/                            ← Snippet HTML/JS per il viewer
│   ├── footer/                          ← Footer della docs
│   ├── header/                          ← Header della docs (abstract-default.html)
│   ├── nav/                             ← Navigazione (main + sidebar + context per pagina)
│   └── utilities/                       ← head-tag.html, footer-tag della docs
└── assets/
    ├── core/                            ← CSS/JS specifici della docs (non del kit)
    └── vendor/                          ← Vendor specifici docs (Bootstrap Icons, ecc.)
```

---

## Differenza docs/ vs dist/

| Aspetto | `docs/` | `dist/` |
|---------|---------|---------|
| Scopo | Documentazione interna per sviluppatori | Kit di produzione da integrare nel sito |
| CSS | CSS specifici della docs (`docs/assets/core/`) | `core.scss` compilato del DS Corporate |
| Componenti | Embedded via `<!--#include virtual="/docs/includes/code/..."-->` | Include `.html`/`.shtml` direttamente |
| Pubblico | Dev team, designer | Sviluppatori web Poste, agenzie |
| Aggiornamento | Manuale con ogni versione del kit | Compilato tramite build pipeline |
| Navigazione | Sidebar two-panel + top nav | N/A — è pura struttura di pagine |

> **Nota critica:** Le pagine della docs caricano il CSS/JS di **produzione** da `/dist/` per mostrare i componenti reali nel viewer (tramite `head-tag.shtml` con le stesse variabili SSI), ma usano un CSS separato per il chrome della docs stessa.

---

## Sistema di navigazione

La navigazione della docs è composta da tre livelli di include SSI:

### 1. Top navigation
`/docs/includes/nav/nav-main-documentazione.html` — barra orizzontale con il titolo "Html kit" e i link principali.

### 2. Sidebar principale
`/docs/includes/nav/nav-sidebar-documentazione.html` — sidebar sinistra con Bootstrap Collapse (`data-bs-toggle="collapse"`), 3 sezioni:
- **Getting started** (5 voci): overview, installazione, responsive, accessibilità, struttura
- **Assets & Components** (15 voci): accordion, button, box, cards, carousel, content, contextual, form, module, masonry, modal, paths, tabs, tabelle, timeline, visual
- **Styles** (1 voce): icons

### 3. Sidebar contestuale per pagina
Ogni pagina include anche `/docs/includes/nav/nav-sidebar-context-documentazione-[page].html` con una navigazione interna alla pagina specifica (ancoraggi agli H2/H3 della pagina corrente).

### Active state
Ogni pagina imposta una variabile JavaScript per highlight dell'item attivo in sidebar:

```javascript
var setDocsActivePage = "Overview";   // valore = data-page-active="" nel nav
```

La sidebar usa `data-page-active` sugli `<a>` per matchare il valore e applicare la classe `.active` via JavaScript.

---

## Layout della pagina docs

```html
<!DOCTYPE html>
<html lang="it">
<head>
    <title>Html kit - [Titolo pagina]</title>
    <!--#include virtual="/docs/includes/utilities/head-tag.html" -->
    <script>var setDocsActivePage = "[Nome pagina]";</script>
</head>
<body tabindex="0">
    <header class="sticky-top">
        <!--#include virtual="/docs/includes/nav/nav-main-documentazione.html" -->
        <!--#include virtual="/docs/includes/header/abstract-default.html" -->
    </header>
    <main>
        <div class="container-fluid">
            <div class="row">
                <!-- SIDEBAR — col-sm-3/lg-2 -->
                <div class="col-sm-3 col-lg-2 border-end border-grey01 border-5">
                    <nav id="nav-sidebar" class="sticky-top">
                        <!--#include virtual="/docs/includes/nav/nav-sidebar-documentazione.html" -->
                    </nav>
                </div>
                <!-- CONTENT — col-sm-9/lg-8 -->
                <div class="col-sm-9 col-lg-8 pt-4 pb-5">
                    <section class="container">
                        <div class="row">
                            <!-- breadcrumb -->
                            <!-- main title (h2.heading.h1) -->
                            <!-- article -->
                            <!-- sidebar contestuale (col-lg-2) -->
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </main>
</body>
</html>
```

**Note strutturali:**
- La docs usa `.container-fluid` per il layout principale (diverso dal `.container` del kit di produzione)
- Il titolo della pagina è `<h2 class="heading h1 fw-normal">` — usa il titolo del DS con sizing h1 ma weight normal
- Il breadcrumb usa il divider SVG inline via CSS custom property `--bs-breadcrumb-divider`
- Non c'è skip-link né `no-js` class nella docs (sono pattern del sito di produzione)

---

## Sezione Getting Started

| Pagina | Percorso | Contenuto |
|--------|---------|-----------|
| Overview del pacchetto | `overview.shtml` | Descrizione del kit, struttura, cosa include |
| Installazione | `installazione.shtml` | Come installare Bootstrap + kit: npm, CDN, o file diretti |
| Responsive | `responsive.shtml` | Breakpoints, griglie, classi Bootstrap responsive |
| Accessibilità | `accessibility.shtml` | ARIA, skip-link, linee guida WCAG per il kit |
| Struttura | `struttura.shtml` | Albero delle directory `dist/`, come è organizzato il kit |

---

## Sezione Assets & Components

Ogni pagina documenta un componente/categoria con:
1. **Descrizione** del componente
2. **Preview live** tramite iframe viewer (`iframe-viewer.shtml?include-id=[ID]`)
3. **Snippet HTML** — il codice copiabile
4. **Opzioni e varianti** documentate

| Pagina | Componenti documentati |
|--------|------------------------|
| `ui-accordion.shtml` | Accordion Bootstrap override |
| `ui-button.shtml` | btn-primary, btn-secondary, btn-cta, btn-icon, btn-sm, dark theme |
| `ui-box.shtml` | Box rack, box frame, box wrap |
| `ui-cards.shtml` | card-simple, comunicato, news, eventi, download, reactive, picture, portrait, icon |
| `ui-carousel.shtml` | Swiper carousel + gallery |
| `ui-content.shtml` | content-evidence, blockquote, content-heading separator |
| `ui-contextual.shtml` | Contextual object menu, share, content |
| `ui-form.shtml` | Form generica, inline, stati, switch |
| `ui-module.shtml` | module-intro concept-boxed/photo, module-display |
| `ui-masonry.shtml` | Masonry grid con Masonry.js |
| `ui-modal.shtml` | Modal Bootstrap base |
| `ui-paths.shtml` | Breadcrumb + pagination |
| `ui-tabs.shtml` | Nav tabs + button toggle |
| `ui-tabelle.shtml` | Tabella con expand/collapse |
| `ui-timeline.shtml` | Timeline verticale |
| `ui-visual.shtml` | Visual object, visual multi |

---

## Sezione Styles

| Pagina | Contenuto |
|--------|-----------|
| `ui-icons.shtml` | Elenco icone sprite, ricerca icone per nome, snippet SVG use |

Questa pagina usa `sprite-viewer.html` (in `/dist/assets/core/images/iconset/`) per mostrare tutte le icone disponibili.

---

## Sistema di ricerca

La ricerca è client-side con indice statico JSON:

```
docs/search/
├── search-index.json   ← indice precalcolato (titoli, path, keywords)
├── search.html         ← pagina SERP della docs
└── search.js           ← motore di ricerca (fuzzy match su search-index.json)
```

**Funzionamento:**
1. Al caricamento di `search.html`, `search.js` scarica `search-index.json`
2. Query dell'utente → ricerca locale nel JSON → risultati renderizzati in pagina
3. L'indice è statico — va rigenerato ad ogni aggiornamento del kit

**Limite:** L'indice non viene aggiornato automaticamente; è necessario rigenerarlo manualmente quando si aggiungono nuove pagine alla docs.

---

## Come avviare la docs in locale

La docs richiede un server Apache con mod_include attivo (per SSI `<!--#include-->`). Non è possibile aprirla direttamente dal filesystem (`file://`).

**Metodo consigliato:** Servire con Apache locale (MAMP, XAMPP, o Apache nativo) con `AllowOverride All` nella DocumentRoot impostata su `posteit-digital-corporate/`.

```
DocumentRoot /path/to/kit_corporate_current
```

Accesso: `http://localhost/docs/`

**Alternative non supportate:**
- `live-server` o `http-server` Node.js → non supporta SSI
- `python -m http.server` → non supporta SSI
- VS Code Live Server → non supporta SSI

---

## Delta Kit ↔ Figma

| # | Area | Kit (Docs) | Figma | Direzione fix | Priorità |
|---|------|-----------|-------|---------------|----------|
| 1 | Docs site | Sito docs completo con 20+ pagine | Figma non ha una sezione docs equivalente | Nessun allineamento necessario — la docs è uno strumento dev | 🟢 bassa |
| 2 | Changelog | `changelog.txt` presente nella docs | Non presente in Figma | Documentare il changelog anche in Figma come "What's new" | 🟢 bassa |
| 3 | Componenti documentati | 15 componenti UI + 5 getting started | Figma documenta gli stessi componenti come frame/page | Verificare che ogni componente Figma corrisponda a una pagina docs | 🟡 media |
| 4 | Esempi di pagine | `docs/esempi/index.shtml` — pagine complete di esempio | Figma ha le UI pages disegnate | Allineare i template di esempio con i frame Figma | 🟡 media |
