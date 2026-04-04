---
chapter: "06-build-dist/build-pipeline"
title: "Build Pipeline"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/core.scss
  - posteit-digital-corporate/dist/changelog.txt
figma-source: "N/A"
---

## Sommario

Il kit Corporate **non include un build tool configurato** (nessun `package.json`, `Gruntfile`, `gulpfile`, `Makefile` o `.npmrc` nella root `posteit-digital-corporate/`). La cartella distribuisce direttamente i file gia' compilati in `dist/`. La compilazione SCSS e' gestita esternamente all'IDE o da uno script separato non versionato nel kit.

---

## Table of Contents

- [Tool di build](#tool-di-build)
- [Compilazione SCSS to CSS](#compilazione-scss-to-css)
- [Gestione vendor](#gestione-vendor)
- [File JS](#file-js)
- [Versionamento e changelog](#versionamento-e-changelog)

---

## Tool di build

### Situazione attuale

```
posteit-digital-corporate/
├── dist/      ← solo output gia' compilato
├── docs/      ← documentazione HTML
└── (nessun package.json, Gruntfile, gulpfile, Makefile, .npmrc)
```

**Nessun build tool configurato nel kit.** La compilazione del SCSS e' esterna al repository del kit: lo sviluppatore usa il proprio ambiente locale (es. compilatore SCSS da terminale, plugin IDE come Live Sass Compiler per VS Code, o pipeline CI/CD esterna).

Questa scelta e' coerente con la natura del kit come "distribuzione": il kit viene consegnato gia' compilato e chi lo integra usa `core.min.css` direttamente, senza dover compilare nulla.

### Implicazioni pratiche

| Scenario | Approccio |
|----------|-----------|
| Uso standard del kit (integrazione in CMS/server) | Si usano `core.min.css` e i vendor gia' compilati — nessuna compilazione necessaria |
| Modifica del tema SCSS | Richiede un compilatore SCSS esterno (dart-sass, node-sass, IDE plugin) |
| Aggiunta di nuove DLS partial | Modificare `core.scss` e ricompilare localmente |

---

## Compilazione SCSS to CSS

### Entry point

```
dist/assets/core/scss/core.scss
```

### Ordine di import in `core.scss`

```scss
// 1. Override variabili — PRIMA di Bootstrap
@import "dls/variables";

// 2. Bootstrap SCSS source (inclusa in vendor/bootstrap/scss/)
@import "../../vendor/bootstrap/scss/functions";
@import "../../vendor/bootstrap/scss/variables";
@import "../../vendor/bootstrap/scss/variables-dark";
@import "../../vendor/bootstrap/scss/maps";
@import "../../vendor/bootstrap/scss/mixins";
@import "../../vendor/bootstrap/scss/utilities";

// Layout & components Bootstrap (root, reboot, type, images,
// containers, grid, tables, forms, buttons, transitions,
// dropdown, button-group, nav, navbar, card, accordion,
// breadcrumb, pagination, badge, alert, progress, list-group,
// close, toasts, modal, tooltip, popover, carousel,
// spinners, offcanvas, placeholders, helpers, utilities/api)

// 3. Layer DLS custom — DOPO Bootstrap
@import "dls/mixins";
@import "dls/fonts";
@import "dls/typography";
@import "dls/utilities";
@import "dls/base-element";
```

### Partial DLS (`dist/assets/core/scss/dls/`)

| File | Contenuto |
|------|-----------|
| `_variables.scss` | Override token Bootstrap + variabili custom (colori, spacing, ecc.) |
| `_mixins.scss` | Mixin SCSS custom (es. `font-face`) |
| `_fonts.scss` | Dichiarazioni `@font-face` per Inter (woff2/woff, pesi 200–700) |
| `_typography.scss` | Override heading, body, link, scala `.fs-*`, utility semantiche (`.heading`, `.caption`, `.lead`) |
| `_utilities.scss` | Utility classes aggiuntive rispetto a Bootstrap |
| `_base-element.scss` | Override e stili base per elementi HTML fondamentali |

### Output CSS

| File | Metodo |
|------|--------|
| `core.css` | Compilazione senza minificazione, con source map |
| `core.min.css` | Compilazione con minificazione (`--style=compressed` in dart-sass), con source map |

---

## Gestione vendor

I vendor sono distribuiti gia' compilati in `dist/assets/vendor/`. **Non sono gestiti tramite npm/yarn**: i file sono copiati manualmente nella cartella vendor al momento dell'aggiornamento del kit.

| Vendor | Cosa e' incluso | Note |
|--------|-----------------|------|
| Bootstrap | CSS pre-built (tutte le varianti), JS (bundle + standalone + ESM), SCSS sorgenti | Le SCSS servono per la compilazione di `core.scss` |
| jQuery | Solo `jquery.min.js` | Uso opzionale, non caricato automaticamente via SSI |
| Swiper | `swiper-bundle.min.css`, `swiper-corporate.css` (tema custom), `swiper-bundle.min.js` | Il tema CSS custom e' parte del kit Corporate |
| Masonry | `masonry.pkgd.min.js` + `imagesloaded.pkgd.min.js` | Disattivato di default, abilitabile via SSI |

### Caricamento condizionale via SSI

Il caricamento di CSS/JS vendor e' controllato da variabili SSI dichiarate in ogni pagina:

```html
<!--#set var="core_resources"    value="on"  -->  <!-- Bootstrap JS + core JS + core CSS -->
<!--#set var="swiper_resources"  value="on"  -->  <!-- Swiper CSS + JS -->
<!--#set var="masonry_resources" value="off" -->  <!-- Masonry JS (default off) -->
```

---

## File JS

Il kit include tre file JS custom in `dist/assets/core/js/`, caricati in sequenza da `footer-tag.shtml` (se `core_resources = "on"`):

| File | Caricamento | Ruolo |
|------|-------------|-------|
| `utilita.js` | sincrono | Helper generici, polyfill leggeri |
| `poste-it.js` | sincrono | Comportamenti tema Corporate (componenti interattivi, init plugin) |
| `start-script.js` | sincrono | Entry point: avvia il tema dopo il DOM ready |

Le istanze Swiper sono inizializzate **inline nelle pagine** (via `<script>` nel `<footer>`) per consentire la personalizzazione per-pagina dei parametri (breakpoints, pagination, navigation, thumbs, ecc.).

---

## Versionamento e changelog

Il kit usa un versioning manuale documentato in `dist/changelog.txt`.

**Versione corrente: 1.2** (02/03/2026)

Esempi di voci dalla release 1.2:

```
[1.2] # Release - 02/03/2026
- Rimosso margine inferiore per fascia module, bg e visual se :last-child
- Aggiornata gestione module-intro in carosello
- Aggiunta config ratio-9x10 a card-portrait
- Fix css su dimensioni logo (mediaquery min-width 768px)
- Fix dimensione testo module-display
- Integrazione Tipografia (css e markup)
```

Nessun `CHANGELOG.md` automatizzato ne' versioning npm (`package.json`): il changelog e' un file di testo manuale.
