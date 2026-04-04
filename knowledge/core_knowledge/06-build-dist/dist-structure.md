---
chapter: "06-build-dist/dist-structure"
title: "Dist Structure"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/
figma-source: "N/A"
---

## Sommario

La cartella `posteit-digital-corporate/dist/` e' la distribuzione pronta all'uso del Design System Corporate. Contiene il CSS compilato (`core.css` / `core.min.css`), i bundle vendor, i frammenti HTML inclusi via SSI e le pagine di esempio `.shtml`. Non e' presente alcun build tool nella root del kit: la compilazione SCSS e' gestita esternamente (vedi `build-pipeline.md`).

---

## Table of Contents

- [Albero directory](#albero-directory)
- [CSS output](#css-output)
- [Vendor bundle](#vendor-bundle)
- [Includes: struttura sottocartelle](#includes-struttura-sottocartelle)
- [Pages: elenco .shtml](#pages-elenco-shtml)
- [Pattern SSI](#pattern-ssi)

---

## Albero directory

```
posteit-digital-corporate/
├── dist/
│   ├── assets/
│   │   ├── core/
│   │   │   ├── css/                    ← CSS compilato output
│   │   │   │   ├── core.css
│   │   │   │   ├── core.css.map
│   │   │   │   ├── core.min.css
│   │   │   │   └── core.min.css.map
│   │   │   ├── fonts/
│   │   │   │   └── inter/              ← Typeface Inter (woff2/woff, pesi 200-700)
│   │   │   ├── images/
│   │   │   │   ├── iconset/            ← SVG sprite + singole icone (.svg) + sprite-viewer.html
│   │   │   │   ├── loghi/              ← Logo Poste Italiane varianti
│   │   │   │   ├── generic/            ← Immagini generiche (placeholder chart, bg pattern, ecc.)
│   │   │   │   └── app/                ← Immagini per app / store badges
│   │   │   ├── js/
│   │   │   │   ├── utilita.js          ← Utility JS custom
│   │   │   │   ├── poste-it.js         ← JS principale tema Corporate
│   │   │   │   └── start-script.js     ← Script di inizializzazione (entry point)
│   │   │   └── scss/
│   │   │       ├── core.scss           ← Entry point SCSS (importa Bootstrap + DLS layers)
│   │   │       └── dls/                ← Partial DLS custom
│   │   │           ├── _variables.scss
│   │   │           ├── _mixins.scss
│   │   │           ├── _fonts.scss
│   │   │           ├── _typography.scss
│   │   │           ├── _utilities.scss
│   │   │           └── _base-element.scss
│   │   └── vendor/
│   │       ├── bootstrap/
│   │       │   ├── css/                ← CSS Bootstrap (full, grid, reboot, utilities + RTL)
│   │       │   ├── js/                 ← JS Bootstrap (bundle, esm, min)
│   │       │   └── scss/               ← Sorgenti Bootstrap per compilazione core.scss
│   │       ├── jquery/
│   │       │   └── jquery.min.js
│   │       ├── swiper/
│   │       │   ├── css/
│   │       │   │   ├── swiper-bundle.min.css
│   │       │   │   └── swiper-corporate.css  ← Tema Corporate personalizzato
│   │       │   └── js/
│   │       │       └── swiper-bundle.min.js
│   │       └── masonry/
│   │           └── js/
│   │               ├── masonry.pkgd.min.js
│   │               └── imagesloaded.pkgd.min.js
│   ├── includes/
│   │   ├── header/                     ← Frammenti HTML header (fedbar, navbar)
│   │   ├── footer/                     ← Frammenti HTML footer (info, info-with-image, extra)
│   │   ├── navigation/                 ← Frammenti navigazione (drilldown-menu)
│   │   ├── object/                     ← Moduli e componenti (card, carousel, intro, ecc.)
│   │   └── utilities/                  ← head-tag.shtml e footer-tag.shtml
│   ├── pages/                          ← Pagine di esempio .shtml
│   └── changelog.txt
├── docs/                               ← Documentazione interna (overview, ui-*, accessibility)
├── favicon.ico
├── index.shtml
└── licenza.txt
```

---

## CSS output

| File | Uso |
|------|-----|
| `core.css` | CSS non minificato — sviluppo / debug |
| `core.css.map` | Source map per `core.css` |
| `core.min.css` | CSS minificato — produzione |
| `core.min.css.map` | Source map per `core.min.css` |

Il file sorgente e' `dist/assets/core/scss/core.scss`. La compilazione segue questo ordine:

1. Override variabili DLS (`_variables.scss`) — **prima** di Bootstrap, per permettere l'override dei token
2. Import stack Bootstrap completo (functions → variables → maps → mixins → utilities → tutti i componenti → helpers → utilities/api)
3. Layer DLS aggiuntivi: mixins, fonts, typography, utilities, base-element

La versione dichiarata nell'header CSS e': **Pack 1.2.0** (last modified 02/03/2026).

---

## Vendor bundle

### Bootstrap (`assets/vendor/bootstrap/`)

Bootstrap 5.x distribuito in forma completa:

- **CSS**: varianti full (`bootstrap.min.css`), grid-only, reboot-only, utilities-only — tutte con variante RTL e relative source map
- **JS**: `bootstrap.bundle.min.js` (include Popper integrato), `bootstrap.min.js` (standalone), varianti ESM
- **SCSS sorgenti**: tutta la libreria SCSS inclusa nel vendor (`_variables.scss`, `_mixins/`, `forms/`, ecc.) — necessaria per la compilazione di `core.scss`

Caricato via SSI condizionale in `footer-tag.shtml`: `bootstrap.bundle.min.js` (se `core_resources = "on"`).

### jQuery (`assets/vendor/jquery/`)

- `jquery.min.js` — unico file, nessuna variante ESM

Non caricato automaticamente via SSI; uso manuale opzionale nelle pagine.

### Swiper (`assets/vendor/swiper/`)

- **CSS**: `swiper-bundle.min.css` (core Swiper, senza stili frecce/pagination) + `swiper-corporate.css` (tema Corporate: frecce, pagination, play/stop)
- **JS**: `swiper-bundle.min.js`

Abilitato via `<!--#set var="swiper_resources" value="on"-->` — carica sia il CSS in `head-tag.shtml` sia il JS in `footer-tag.shtml`.

### Masonry (`assets/vendor/masonry/`)

- `masonry.pkgd.min.js` — layout masonry isotope-style
- `imagesloaded.pkgd.min.js` — plugin per ritardare il calcolo del layout fino al caricamento immagini

Abilitato via `<!--#set var="masonry_resources" value="on"-->`. Di default disattivato (`"off"`) in tutte le pagine di esempio correnti.

---

## Includes: struttura sottocartelle

### `includes/header/`

| File | Descrizione |
|------|-------------|
| `header-section-fedbar.html` | Fedbar (barra superiore federata — identita' di gruppo Poste) |
| `navbar-section-default.html` | Navbar principale con logo e navigazione primaria orizzontale |

### `includes/footer/`

| File | Descrizione |
|------|-------------|
| `footer-section-info.html` | Sezione footer informativa standard (colonne link, indirizzo, copy) |
| `footer-section-info-with-image.html` | Variante footer con immagine decorativa |
| `footer-section-extra.html` | Sezione footer extra (copyright, note legali, social icon, link privacy) |

### `includes/navigation/`

| File | Descrizione |
|------|-------------|
| `drilldown-menu.html` | Menu drilldown multi-livello (usato solo in `menu.shtml`) |

### `includes/utilities/`

| File | Descrizione |
|------|-------------|
| `head-tag.shtml` | Frammento `<head>`: meta charset/viewport + CSS condizionale (core.min.css, swiper CSS) |
| `footer-tag.shtml` | Frammento pre-`</body>`: JS condizionale (bootstrap.bundle, swiper JS, masonry, core JS) |

### `includes/object/`

Contiene tutti i moduli e componenti riutilizzabili. File `.shtml` supportano variabili SSI; file `.html` sono statici.

| Categoria | File principali |
|-----------|-----------------|
| **Module Intro** | `module-intro-01.html` (minimal), `module-intro-boxed-01.html`, `module-intro-boxed-02.html`, `module-intro-boxed-minimal-01.html`, `module-intro-photo-01.html` (con overlay foto) |
| **Module Display** | `module-display-photo-01.html` |
| **Carousel Swiper** | `carousel-swiper-00` a `carousel-swiper-06` (+ varianti `a/b/c`) + `-opt.html` (configurazione JS inline) |
| **Cards semplici** | `card-simple-01.shtml`, `card-simple-comunicato-01.shtml`, `card-simple-evento-01.shtml`, `card-simple-reactive-01.shtml`, `card-simple-reactive-02.shtml` |
| **Cards icon/portrait/download** | `card-icon-01/02.html`, `card-icon-03.shtml`, `card-portrait-01.shtml`, `card-download-01.shtml` |
| **Content evidence** | `content-evidence-01.html`, `content-evidence-02.html`, `content-evidence-dark-01.html` |
| **Visual / Gallery / Tabelle** | `visual-object-01.html`, `swiper-gallery-01.html`, `tabelle.html` |

---

## Pages: elenco .shtml

```
dist/pages/
├── index.shtml                          ← Homepage
├── sub-sostenibilita.shtml              ← Sub-home: Sostenibilita'
├── sub-investitori.shtml                ← Sub-home: Investitori / Relazioni Investitori
├── comunicati.shtml                     ← Foglia applicativa: lista comunicati stampa
├── foglia-comunicati.shtml              ← Foglia contenuto: singolo comunicato stampa
├── foglia-customerexp.shtml             ← Foglia 1col centrata: Customer Experience / Sostenibilita'
├── foglia-educazione-finanziaria.shtml  ← Foglia 2col (nav sinistra + main): Educazione finanziaria
├── foglia-manager.shtml                 ← Foglia 2col (extra destra + main): Scheda manager
├── menu.shtml                           ← Showcase drilldown menu
└── footer.shtml                         ← Showcase footer (entrambe le varianti)
```

---

## Pattern SSI

Le pagine `.shtml` usano **Apache Server Side Includes (SSI)** per la composizione modulare.

### Variabili di configurazione risorse (`<!--#set-->`)

Dichiarate nel `<head>` della pagina, prima dell'include di `head-tag.shtml`:

```html
<!--#set var="core_resources"    value="on"  -->
<!--#set var="swiper_resources"  value="on"  -->
<!--#set var="masonry_resources" value="off" -->
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
```

`head-tag.shtml` e `footer-tag.shtml` le leggono con `<!--#if expr='v("...") = "on"'-->` per decidere quali CSS/JS iniettare.

### Include di frammenti (`<!--#include virtual="..."-->`)

Tutti i path sono assoluti dalla radice `/`:

```html
<!--#include virtual="/dist/includes/header/header-section-fedbar.html" -->
<!--#include virtual="/dist/includes/header/navbar-section-default.html" -->
<!--#include virtual="/dist/includes/object/carousel-swiper-01.html" -->
<!--#include virtual="/dist/includes/footer/footer-section-info.html" -->
<!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
```

### Variabili di personalizzazione componenti

I componenti `.shtml` in `object/` leggono variabili passate dalla pagina chiamante via `<!--#set-->`:

```html
<!-- Seleziona quale variante dati mostrare nel componente -->
<!--#set var="card_simple_var" value="001" -->
<!--#include virtual="/dist/includes/object/card-simple-evento-01.shtml" -->

<!-- Suffisso per differenziare set di dati in un carousel -->
<!--#set var="suffix_var" value="-comunic" -->
<!--#include virtual="/dist/includes/object/carousel-swiper-03a.html" -->

<!-- Override stile: rimuove ombra dalla card -->
<!--#set var="card_shadow" value=" shadow-none" -->
```

`head-tag.shtml` imposta il default `<!--#set var="suffix_var" value="-foobar"-->` come fallback.
