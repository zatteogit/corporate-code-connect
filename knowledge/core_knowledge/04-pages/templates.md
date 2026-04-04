---
chapter: "04-pages/templates"
title: "Page Templates — SSI System"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/includes/utilities/head-tag.shtml
  - posteit-digital-corporate/dist/includes/utilities/footer-tag.shtml
  - posteit-digital-corporate/dist/pages/index.shtml
  - posteit-digital-corporate/dist/pages/foglia-comunicati.shtml
  - posteit-digital-corporate/dist/pages/foglia-customerexp.shtml
  - posteit-digital-corporate/dist/pages/sub-sostenibilita.shtml
  - posteit-digital-corporate/dist/pages/comunicati.shtml
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata pagina Template letto via MCP Figma desktop"
figma-nodes:
  pagina-template-id: "4490:7288"
  section-layout-default: "4494:41360"
  layout-default-md: "4504:48900"
  layout-default-sm: "4676:191009"
  layout-default-xs: "4676:192951"
  layout-default-lg: "4504:51040"
  layout-default-xl: "4504:54268"
  layout-default-xxl: "4504:56452"
  section-layout-spalla-sx: "4504:142853"
  layout-spalla-sx-md: "4676:224651"
  layout-spalla-sx-lg: "4676:218473"
  layout-spalla-sx-xl: "4676:216835"
  layout-spalla-sx-xxl: "4645:57231"
  layout-spalla-sx-sm: "4676:223285"
  layout-spalla-sx-xs: "4676:226372"
  section-layout-spalla-dx: "4510:169155"
  layout-spalla-dx-md: "4510:169270"
  layout-spalla-dx-lg: "4648:66270"
  layout-spalla-dx-xl: "4510:180912"
  layout-spalla-dx-xxl: "4648:65288"
  layout-spalla-dx-sm: "4648:67252"
  layout-spalla-dx-xs: "4712:167302"
  section-modale: "9048:81821"
  section-focus-intro: "10688:103956"
---

## Sommario

Il kit HTML di Poste Italiane Corporate usa SSI (Server Side Includes) di Apache per comporre le pagine da frammenti riutilizzabili. Il meccanismo centrale sono due file: `head-tag.shtml` (che gestisce il caricamento condizionale di CSS) e `footer-tag.shtml` (che gestisce il caricamento condizionale di JS). Le variabili SSI `core_resources`, `swiper_resources` e `masonry_resources` — dichiarate in ogni pagina — fungono da flag che accendono o spengono blocchi di risorse vendor e core.

---

## Table of Contents

- [Struttura File .shtml vs .html](#struttura-file-shtml-vs-html)
- [Pattern SSI — Variabili e Direttive](#pattern-ssi--variabili-e-direttive)
- [head-tag.shtml — Caricamento CSS](#head-tagshtml--caricamento-css)
- [footer-tag.shtml — Caricamento JS](#footer-tagshtml--caricamento-js)
- [Vendor Load Order](#vendor-load-order)
- [Struttura Include di una Pagina](#struttura-include-di-una-pagina)
- [Catalogo Template Foglia](#catalogo-template-foglia)
- [Struttura Accessibilità](#struttura-accessibilit)
- [Classe `no-js` e Progressive Enhancement](#classe-no-js-e-progressive-enhancement)
- [Delta Kit vs Figma](#delta-kit--figma)

---

## Struttura File .shtml vs .html

Il kit distingue due estensioni di file con ruoli diversi:

| Estensione | Cartella | Ruolo | Processato da |
|------------|----------|-------|---------------|
| `.shtml` | `/dist/pages/` | Pagina completa con SSI, variabili e include | Apache `mod_include` (SSI) |
| `.html` | `/dist/includes/` | Frammento riutilizzabile (componente, sezione) | Incluso via `<!--#include virtual="...">` |

I file `.html` degli include non contengono direttive SSI proprie: sono puro HTML. Solo i file `.shtml` dichiarano variabili e usano `<!--#if ... -->` per la logica condizionale.

Eccezione: `head-tag.shtml` e `footer-tag.shtml` sono utility `.shtml` che contengono la logica condizionale `<!--#if-->`. Non sono pagine ma orchestratori di risorse riusati da tutte le pagine.

---

## Pattern SSI — Variabili e Direttive

### Direttiva `#set` — dichiarazione variabile

```html
<!--#set var="core_resources" value="on" -->
<!--#set var="swiper_resources" value="on" -->
<!--#set var="masonry_resources" value="off" -->
```

- Il nome della variabile è libero (stringa)
- Il valore è sempre una stringa: `"on"` oppure `"off"` in questo sistema
- Le variabili devono essere dichiarate **prima** dell'`<!--#include-->` che le legge

### Direttiva `#include` — inclusione file

```html
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
<!--#include virtual="/dist/includes/header/header-section-fedbar.html" -->
<!--#include virtual="/dist/includes/object/module-intro-photo-01.html" -->
<!--#include virtual="/dist/includes/footer/footer-section-info.html" -->
<!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
```

Il path è sempre assoluto dalla root del server (`/dist/...`). Apache risolve il percorso relativo al `DocumentRoot` configurato.

### Direttiva `#if` — condizionale su variabile

```html
<!--#if expr='v("core_resources") = "on"' -->
  <link rel="stylesheet" href="…">
<!--#endif -->
```

La sintassi usa `v("nome_variabile")` per leggere una variabile precedentemente dichiarata con `#set`. Il confronto è con stringa (`= "on"`).

### Variabile `suffix_var` (interna a head-tag.shtml)

`head-tag.shtml` dichiara internamente:
```html
<!--#set var="suffix_var" value="-foobar" -->
```
Questa variabile non è usata nelle pagine del kit ma è predisposta come hook per eventuali suffissi di versioning nei path degli asset (cache-busting). Non produce effetti nei file attuali.

---

## head-tag.shtml — Caricamento CSS

File: `/dist/includes/utilities/head-tag.shtml`

Contenuto completo (16 righe):

```html
<!--#set var="suffix_var" value="-foobar" -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

<!--#if expr='v("core_resources") = "on"' -->
    <!-- Stili base -->
    <link type="text/css" rel="stylesheet" href="/dist/assets/core/css/core.min.css">
<!--#endif -->
<!--#if expr='v("swiper_resources") = "on"' -->
    <!-- swiper carousel core css (no arrows, no pagination, ... css) -->
    <link rel="stylesheet" href="/dist/assets/vendor/swiper/css/swiper-bundle.min.css">

    <!-- swiper carousel posteitaliane.it theme css (arrows, pagination, play/stop ... css) -->
    <link rel="stylesheet" href="/dist/assets/vendor/swiper/css/swiper-corporate.css">
<!--#endif -->
```

### Meta tag sempre presenti

Indipendentemente dai flag, `head-tag.shtml` inietta sempre:
- `<meta charset="utf-8">`
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`

`viewport-fit=cover` è necessario per gestire correttamente i dispositivi con notch / safe area (iPhone con Dynamic Island, ecc.).

### Risorse condizionali CSS

| Flag | File CSS caricato | Ruolo |
|------|------------------|-------|
| `core_resources = "on"` | `/dist/assets/core/css/core.min.css` | Foglio principale del DS (Bootstrap 5 + tutti gli override corporate compilati) |
| `swiper_resources = "on"` | `/dist/assets/vendor/swiper/css/swiper-bundle.min.css` | Swiper JS — stili core (layout slider, senza tema) |
| `swiper_resources = "on"` | `/dist/assets/vendor/swiper/css/swiper-corporate.css` | Tema Swiper corporate (frecce, paginazione, play/stop, stile PI) |

Lo Swiper richiede **due** file CSS: il bundle ufficiale di Swiper e il tema custom corporate. `masonry_resources` non gestisce CSS — Masonry è una libreria JS-only, nessun CSS vendor necessario.

### Posizione dell'include in `<head>`

Per convenzione nei file del kit, `head-tag.shtml` è incluso **prima** del `<meta name="description">`:

```html
<head>
  <title>PosteItaliane.it</title>

  <!--#set var="..." -->
  <!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->

  <meta name="description" content="…">
</head>
```

I meta tag iniettati da `head-tag.shtml` (charset, viewport) precedono quindi il description. Questo garantisce che `charset` sia dichiarato il prima possibile nel documento.

---

## footer-tag.shtml — Caricamento JS

File: `/dist/includes/utilities/footer-tag.shtml`

Contenuto completo (19 righe):

```html
<!-- Vendor -->
<!--#if expr='v("core_resources") = "on"' -->
<script src="/dist/assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
<!--#endif -->
<!--#if expr='v("swiper_resources") = "on"' -->
<script defer src="/dist/assets/vendor/swiper/js/swiper-bundle.min.js"></script>
<!--#endif -->
<!--#if expr='v("masonry_resources") = "on"' -->
<script src="/dist/assets/vendor/masonry/js/masonry.pkgd.min.js"></script>
<script src="/dist/assets/vendor/masonry/js/imagesloaded.pkgd.min.js"></script>
<!--#endif -->

<!-- Altri -->

<!--#if expr='v("core_resources") = "on"' -->
<script src="/dist/assets/core/js/utilita.js"></script>
<script src="/dist/assets/core/js/poste-it.js"></script>
<script src="/dist/assets/core/js/start-script.js"></script>
<!--#endif -->
```

### Risorse condizionali JS

| Flag | File JS caricato | Attributo | Ruolo |
|------|-----------------|-----------|-------|
| `core_resources = "on"` | `vendor/bootstrap/js/bootstrap.bundle.min.js` | sincrono | Bootstrap 5 JS + Popper (bundle) |
| `swiper_resources = "on"` | `vendor/swiper/js/swiper-bundle.min.js` | `defer` | Swiper JS |
| `masonry_resources = "on"` | `vendor/masonry/js/masonry.pkgd.min.js` | sincrono | Masonry layout |
| `masonry_resources = "on"` | `vendor/masonry/js/imagesloaded.pkgd.min.js` | sincrono | ImagesLoaded (helper Masonry) |
| `core_resources = "on"` | `core/js/utilita.js` | sincrono | Utility JS del DS |
| `core_resources = "on"` | `core/js/poste-it.js` | sincrono | Script principale corporate |
| `core_resources = "on"` | `core/js/start-script.js` | sincrono | Script di avvio (rimuove `no-js`, inizializza) |

### Posizione nel DOM

`footer-tag.shtml` è incluso come ultimo elemento dentro `<footer>`, subito prima della chiusura `</footer>`:

```html
<footer id="footer">
  <section class="section section-footer section-footer-info">…</section>
  <section class="section section-footer section-footer-extra">…</section>
  <!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
</footer>
```

Il caricamento dei JS a fine body è la strategia di default: il DOM è già parsato quando gli script vengono eseguiti, riducendo il rischio di errori su elementi non ancora presenti.

---

## Vendor Load Order

L'ordine di caricamento dei vendor nel footer è significativo per le dipendenze:

```
1. bootstrap.bundle.min.js    ← dipendenza base (Popper incluso nel bundle)
2. swiper-bundle.min.js       ← [defer] — carousel, non dipende da Bootstrap
3. masonry.pkgd.min.js        ← layout griglia, autonomo
4. imagesloaded.pkgd.min.js   ← dipende da Masonry (o usato in parallelo)
5. utilita.js                 ← utility PI, può usare Bootstrap
6. poste-it.js                ← script principale PI, dipende da Bootstrap + Swiper
7. start-script.js            ← inizializzazione finale, dipende da tutto il resto
```

`swiper-bundle.min.js` usa l'attributo `defer` (gli altri sono sincroni). Questo significa che Swiper viene eseguito dopo il parsing completo del documento ma in parallelo al download degli altri script sincroni. `poste-it.js` (sincrono, dopo) deve quindi gestire l'inizializzazione Swiper in modo robusto rispetto all'ordine di esecuzione (di fatto i componenti Swiper sono inizializzati in `start-script.js`).

---

## Struttura Include di una Pagina

Una pagina `.shtml` tipica usa i seguenti percorsi di include:

```
/dist/includes/utilities/head-tag.shtml          ← CSS condizionali
/dist/includes/header/header-section-fedbar.html ← Barra federata
/dist/includes/header/navbar-section-default.html← Navbar con logo e hamburger
/dist/includes/object/{modulo}.html              ← Moduli di contenuto
/dist/includes/footer/footer-section-info.html   ← Footer info
/dist/includes/footer/footer-section-extra.html  ← Footer extra (cookie, legal)
/dist/includes/utilities/footer-tag.shtml        ← JS condizionali
```

La nomenclatura degli include di oggetto segue il pattern `{tipo}-{variante}-{numero}.html`, ad esempio:
- `module-intro-photo-01.html`
- `module-intro-boxed-02.html`
- `module-intro-boxed-minimal-01.html`
- `carousel-swiper-00.html`, `carousel-swiper-00-opt.html`
- `content-evidence-dark-01.html`
- `card-icon-01.html`

Per ogni carousel Swiper esistono due file: il principale (`carousel-swiper-XX.html`) e le opzioni (`carousel-swiper-XX-opt.html`). Il secondo contiene la configurazione JS del carousel (breakpoints responsive, loop, autoplay, ecc.).

---

## Catalogo Template Foglia

Il kit include template `.shtml` completi per le principali tipologie di foglia (pagine di dettaglio a contenuto editoriale). Tutti condividono lo stesso scheletro SSI (header → main → footer) ma differiscono nella struttura del `<main>`.

### `foglia-comunicati.shtml` — Comunicato stampa _(aggiunto 2026-04-03)_

**Uso:** Pagina comunicato stampa / investor relations.

**Struttura `<main>`:**

```
main
├── section.module-intro          ← module-intro-01.html (intestazione articolo)
└── section.section               ← container col-12 → offset-xl-1 col-xl-10
    ├── Intestazione articolo     ← content-heading.separator con pattern flex+order responsive
    │   ├── .d-flex.order-md-1    ← Caption/data (appare prima su md+)
    │   ├── .d-flex.order-md-3    ← h1 titolo (appare terzo su md+, ma secondo nel DOM)
    │   └── .d-flex.order-md-2   ← Azioni share/download (top-right su md, tra data e titolo)
    ├── section.section           ← Corpo testo (.content) + tabella dati
    ├── section.section           ← Blockquote citazione AD
    └── section.section           ← Dettagli evento (webcast, conference call, calendario)
footer
└── section.section-footer-info  ← (solo footer-info, senza footer-main)
```

**Pattern unico — intestazione con `order-md-*`:**
```html
<div class="content-heading separator">
  <div class="d-flex flex-column">
    <div class="d-flex order-md-1">       <!-- data -->
      <span class="caption">Roma, 21 Febbraio 2025 - 11:30</span>
    </div>
    <div class="d-flex order-md-3 mt-2 mt-md-3 mb-1">  <!-- h1 -->
      <h1 class="heading h2 fw-medium">Titolo comunicato</h1>
    </div>
    <div class="d-flex order-md-2 flex-row justify-content-md-end mt-3 mt-md-n5">
      <!-- Azioni share + download (top-right su desktop) -->
      <button class="btn btn-icon btn-link btn-sm me-3" aria-labelledby="extend-infoshare-01">
        <span class="icon"><svg><!-- #077a-share-m --></svg></span>
        <span class="d-block">Condividi</span>
      </button>
      <a class="btn btn-icon btn-link btn-sm" href="#" aria-labelledby="extend-infodownload-01">
        <span class="icon"><svg><!-- #017a-file-download-m --></svg></span>
        <span class="d-block">Scarica in PDF</span>
      </a>
    </div>
  </div>
</div>
```

> **Nota WCAG:** `foglia-comunicati.shtml` ha `<h1 class="visually-hidden">` **commentato** — bug noto da correggere (vedi Delta #5).

**Footer:** usa solo `footer-section-info` (nessun `footer-section-main`).

**Swiper:** `carousel-swiper-03b` + `carousel-swiper-03-opt` in coda al main.

---

### `foglia-customerexp.shtml` — Pagina foglia editoriale lunga _(aggiunto 2026-04-03)_

**Uso:** Pagina foglia a contenuto editoriale lungo (es. Customer Experience, Sostenibilità, Governance).

**Struttura `<main>`:**

```
main
├── h1.visually-hidden            ← "PosteItaliane.it - Customer Experience"
├── section.module-intro.concept-boxed   ← module-intro-boxed-02.html
├── section.section-bg.bg-primary ← content-evidence-dark-01.html (dark theme)
├── section.section               ← col-lg-8.offset-lg-2 — testo editoriale + content-heading.separator
├── section.section-context       ← tabella governance con tbody-light + figure-extra-bordered
├── section.section-bg.bg-pattern ← sfondo immagine + content-heading.separator dark
├── section.section               ← testo editoriale + list-file
├── section.section               ← testo editoriale aggiuntivo
├── section.module-display        ← module-display-photo-01.html (data-pi-overlay)
├── section.section               ← testo editoriale fs-base + fs-small
└── section.swiper-container      ← carousel-swiper-05c + carousel-swiper-05-opt
footer
└── footer-section-info + footer-section-extra
```

**Classi notevoli usate:**
- `section-context` — sezione con contesto/dati strutturati (tabella governance)
- `section-bg.bg-pattern` con `style="background-image: url('...')"` — sezione a sfondo immagine
- `data-pi-overlay="primary-accent"` su `section.module-display` — overlay giallo su foto
- `col-lg-8.offset-lg-2` — colonna centrata 2/3 larghezza da lg in su

---

## Struttura Accessibilità

### Skiplink

Il blocco `<nav id="skiplink">` è il primo elemento dentro `<body>`, prima dell'`<header>`. È identico su tutte le pagine:

```html
<nav id="skiplink" aria-label="Navigazione di pagina">
  <ul>
    <li><a tabindex="0" class="skip-link visually-hidden-focusable-abs"
           href="#accessibility-anchor">Passa al contenuto principale</a></li>
    <li><a class="skip-link visually-hidden-focusable-abs"
           href="#footer">Passa al footer di pagina</a></li>
  </ul>
</nav>
```

Il primo link ha `tabindex="0"` esplicito (ridondante ma non dannoso). I link usano `visually-hidden-focusable-abs` — classe custom che porta `position: absolute` — per non spostare il layout quando appaiono al focus.

### Anchor del contenuto principale

`<main id="accessibility-anchor">` — questo ID è il target del primo skiplink. Scelto il nome `accessibility-anchor` invece del più comune `main-content` per generalità.

### `h1` nascosto

```html
<main id="accessibility-anchor">
  <h1 class="visually-hidden">PosteItaliane.it - {titolo pagina}</h1>
  …
</main>
```

Ogni `<main>` apre con un `<h1 class="visually-hidden">` che descrive la pagina per gli screen reader. Il titolo visivo della pagina è sempre un `<h2>` nel modulo intro. Questa scelta garantisce conformità WCAG 2.1 (criterio 1.3.1 — Info and Relationships) senza alterare la gerarchia visiva.

**Eccezione:** `foglia-comunicati.shtml` e `foglia-manager.shtml` commentano l'`h1` nel codice (`<!--<h1 class="visually-hidden">…</h1>-->`). Si tratta di una svista da correggere, non di una scelta deliberata.

---

## Classe `no-js` e Progressive Enhancement

```html
<body id="..." class="no-js">
```

La classe `no-js` è presente su `<body>` al caricamento. `start-script.js` (ultimo script caricato in `footer-tag.shtml`) la rimuove non appena JavaScript è disponibile ed eseguibile. Questo permette di scrivere CSS condizionale:

```css
/* Visibile solo se JS non disponibile */
.no-js .elemento-js-only { display: none; }

/* Visibile solo se JS è attivo */
body:not(.no-js) .elemento-no-js { display: none; }
```

Nel DLS Corporate questa tecnica è usata principalmente per gestire la visibilità di elementi che richiedono JavaScript attivo (carousel, menu animati, comportamenti sticky).

---

## Figma — Struttura template confermata (2026-04-03)

La pagina **Template** (`4490:7288`) contiene 3 layout × 6 breakpoints:

| Layout | Breakpoints disponibili |
|--------|------------------------|
| **Layout default** (foglie standard) | xs, sm, md, lg, xl, xxl |
| **Layout con spalla sx** (sidebar sinistra) | xs, sm, md, lg, xl, xxl |
| **Layout con spalla dx** (sidebar destra) | xs, sm, md, lg, xl, xxl |

Sezioni aggiuntive trovate:
- **Modale** (`9048:81821`) — 8+ varianti xl → ⚠️ non documentato in templates.md né in utilities-components.md
- **Focus intro** (`10688:103956`) — varianti xs/sm/lg → ⚠️ non documentato

## Delta Kit vs Figma

| # | Area | Kit (fonte di verità) | Figma | Direzione fix | Priorità |
|---|------|-----------------------|-------|---------------|----------|
| 1 | SSI flag pattern | 3 variabili (`core`, `swiper`, `masonry`) | Non rappresentabile in Figma | Solo documentazione | 🟢 |
| 2 | `viewport-fit=cover` | Presente in `head-tag.shtml` | Non rilevante per Figma | Nota documentativa | 🟢 |
| 3 | Due file CSS Swiper | Bundle ufficiale + tema corporate | Non rilevante per Figma | Documentare per implementatori | 🟡 |
| 4 | `defer` su `swiper-bundle.min.js` | Solo Swiper è `defer`, gli altri sincroni | Non rilevante per Figma | Documentare per implementatori | 🟡 |
| 5 | `h1 visually-hidden` commentato in 2 foglie | Bug da correggere (`foglia-comunicati`, `foglia-manager`) | Nessun impatto Figma | Fix nel kit HTML | 🔴 |
| 6 | `suffix_var` in `head-tag.shtml` | Dichiarata ma inutilizzata — hook predisposto | Nessun impatto Figma | Solo nota documentativa | 🟢 |
| 7 | `skiplink` con `visually-hidden-focusable-abs` | Classe custom (non BS5 vanilla) | Aggiungere in Figma come annotation accessibilità | Documentare come requisito WCAG | 🟡 |
| 8 | Breakpoints template | Kit: probabilmente xs→xl | ✅ Figma: 6 breakpoints (xs/sm/md/lg/xl/xxl) per tutti e 3 i layout | Allineato — nessun fix | 🟢 |
| 9 | Modale | Non trovato nel kit HTML come componente standalone | Figma: sezione Modale (`9048:81821`) con 8+ varianti | Verificare e documentare il componente modale nel kit | 🔴 alta |
