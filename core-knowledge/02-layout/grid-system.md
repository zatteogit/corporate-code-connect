---
chapter: "02-layout/grid-system"
title: "Grid System"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/vendor/bootstrap/scss/_variables.scss
  - posteit-digital-corporate/dist/pages/index.shtml
  - posteit-digital-corporate/dist/pages/foglia-customerexp.shtml
  - posteit-digital-corporate/dist/pages/sub-sostenibilita.shtml
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

Il Design System Corporate di Poste Italiane adotta la griglia Bootstrap 5 standard — 12 colonne, gutter `1.5rem`, breakpoint a 6 soglie — senza modificarne le variabili fondamentali. I soli override definiti in `_variables.scss` riguardano il sistema degli spacer (esteso fino al livello 10), la disabilitazione di RFS, l'abilitazione dei negative margins e la tabella degli aspect ratio (8 valori custom). Il `container-xxl` al massimo larghezza di 1320px è il container in produzione sulle pagine a layout intero.

---

## Table of Contents

- [Breakpoints](#breakpoints)
- [Colonne e Gutter](#colonne-e-gutter)
- [Container Max-Widths](#container-max-widths)
- [Tabella Spacer](#tabella-spacer)
- [Aspect Ratios Custom](#aspect-ratios-custom)
- [Override DLS vs Default Bootstrap 5](#override-dls-vs-default-bootstrap-5)
- [Esempi di Griglia in Produzione](#esempi-di-griglia-in-produzione)
- [Delta Kit vs Figma](#delta-kit--figma)

---

## Breakpoints

I breakpoint sono quelli di default di Bootstrap 5, invariati nel DLS Corporate. Sono definiti in `_variables.scss` del vendor:

| Breakpoint | Prefisso classe | Soglia minima |
|------------|----------------|---------------|
| Extra small | `xs` (nessun prefisso) | 0 |
| Small | `sm` | 576px |
| Medium | `md` | 768px |
| Large | `lg` | 992px |
| Extra large | `xl` | 1200px |
| Extra extra large | `xxl` | 1400px |

La variabile SCSS sorgente è `$grid-breakpoints` in `dist/assets/vendor/bootstrap/scss/_variables.scss` righe 484–491:

```scss
$grid-breakpoints: (
  xs: 0,
  sm: 576px,
  md: 768px,
  lg: 992px,
  xl: 1200px,
  xxl: 1400px
) !default;
```

Non esistono breakpoint custom nel file DLS `_variables.scss`. Il DS non sovrascrive questa mappa.

---

## Colonne e Gutter

Le variabili di griglia effettive, definite in `dist/assets/vendor/bootstrap/scss/_variables.scss`:

```scss
$grid-columns:       12 !default;
$grid-gutter-width:  1.5rem !default;    /* 24px su base 16px */
$grid-row-columns:   6 !default;
$container-padding-x: $grid-gutter-width !default;
```

Nessuno di questi valori viene sovrascritto nel DLS (`_variables.scss` del core non contiene override `$grid-columns` né `$grid-gutter-width`). Il gutter di `1.5rem` (24px) è quindi il gutter effettivo del sistema in produzione.

Le righe usano di default `g-0` (nessun gutter aggiuntivo). Nelle pagine del kit si vede frequentemente `g-4` come valore esplicito:

```html
<div class="row g-4"> <!-- gutter 1.5rem * 1.5 = 2.25rem -->
```

L'utility `g-*` in Bootstrap 5 moltiplica `$spacer` (= `1rem`) per il fattore: `g-4` → `$spacer * 1.5` = `1.5rem`.

---

## Container Max-Widths

Anche `$container-max-widths` è il default Bootstrap 5 non sovrascritto:

| Breakpoint | Max-width container |
|------------|---------------------|
| sm | 540px |
| md | 720px |
| lg | 960px |
| xl | 1140px |
| xxl | 1320px |

```scss
$container-max-widths: (
  sm: 540px,
  md: 720px,
  lg: 960px,
  xl: 1140px,
  xxl: 1320px
) !default;
```

Tutte le pagine del kit (`index.shtml`, `foglia-customerexp.shtml`, `sub-sostenibilita.shtml`, `comunicati.shtml`) usano `<div class="container">` standard — non `container-fluid` né `container-xl`. Il container adattivo di Bootstrap si ferma quindi a 1320px di larghezza massima su schermi `xxl` (>= 1400px viewport).

**Nota pratica:** Il padding orizzontale del container è `$container-padding-x = $grid-gutter-width = 1.5rem` per lato, quindi 3rem totali.

---

## Tabella Spacer

Il DLS sovrascrive `$spacers` di Bootstrap estendendo la mappa da 6 a 11 livelli (0–10). La variabile base `$spacer` rimane `1rem` (16px):

| Chiave | Valore SCSS | Pixel (base 16px) |
|--------|-------------|-------------------|
| 0 | `0` | 0 |
| 1 | `$spacer * .25` | 4px |
| 2 | `$spacer * .5` | 8px |
| 3 | `$spacer` | 16px |
| 4 | `$spacer * 1.5` | 24px |
| 5 | `$spacer * 2` | 32px |
| 6 | `$spacer * 3` | 48px |
| 7 | `$spacer * 4` | 64px |
| 8 | `$spacer * 5` | 80px |
| 9 | `$spacer * 6` | 96px |
| 10 | `$spacer * 7` | 112px |

I livelli 6–10 non esistono in Bootstrap 5 vanilla: sono aggiunte esclusive del DLS Corporate. Questo espande le utility `p-*`, `m-*`, `gap-*` fino a `.gap-10` (112px).

L'override è definito in `dist/assets/core/scss/dls/_variables.scss` righe 15–27.

---

## Aspect Ratios Custom

Il DLS sovrascrive completamente `$aspect-ratios` di Bootstrap. I valori sono 8, inclusi formati panoramici molto larghi (21:5) tipici dei banner hero:

```scss
$aspect-ratios: (
  "1x1":   100%,
  "2x3":   calc(3 / 2 * 100%),
  "4x3":   calc(3 / 4 * 100%),
  "4x5":   calc(5 / 4 * 100%),
  "9x10":  calc(10 / 9 * 100%),
  "16x9":  calc(9 / 16 * 100%),
  "21x9":  calc(9 / 21 * 100%),
  "21x5":  calc(5 / 21 * 100%)
);
```

| Rapporto | Orientamento | Uso tipico |
|----------|--------------|------------|
| `1x1` | Quadrato | Avatar, thumbnail quadrate |
| `2x3` | Portrait | Ritratti, card verticali |
| `4x3` | Landscape classico | Immagini standard |
| `4x5` | Portrait lieve | Card verticali contenuto |
| `9x10` | Portrait leggero | — |
| `16x9` | Widescreen | Video, banner standard |
| `21x9` | Panoramico | Banner hero wide |
| `21x5` | Ultra-panoramico | Header/hero full-width |

Uso in HTML: `<div class="ratio ratio-16x9">…</div>`

Bootstrap 5 vanilla definisce solo: `1x1`, `4x3`, `16x9`, `21x9`. Il DLS aggiunge `2x3`, `4x5`, `9x10`, `21x5`.

---

## Override DLS vs Default Bootstrap 5

Riepilogo completo di quanto il DLS sovrascrive (o meno) rispetto a Bootstrap 5:

| Variabile | BS5 default | DLS Corporate | Override? |
|-----------|-------------|---------------|-----------|
| `$grid-columns` | 12 | 12 | No |
| `$grid-gutter-width` | 1.5rem | 1.5rem | No |
| `$grid-row-columns` | 6 | 6 | No |
| `$container-padding-x` | `$grid-gutter-width` | `$grid-gutter-width` | No |
| `$container-max-widths` | sm:540…xxl:1320 | identico | No |
| `$grid-breakpoints` | xs:0…xxl:1400 | identico | No |
| `$spacer` | 1rem | 1rem | No |
| `$spacers` | 0–5 | 0–10 | **Si** — esteso |
| `$aspect-ratios` | 4 valori | 8 valori | **Si** — esteso |
| `$enable-rfs` | true | **false** | **Si** — disabilitato |
| `$enable-negative-margins` | false | **true** | **Si** — abilitato |

Il DS Corporate non tocca il motore della griglia. Tutte le colonne BS5 standard sono disponibili invariate (`col-*`, `col-sm-*`, `col-md-*`, `col-lg-*`, `col-xl-*`, `col-xxl-*`, con offset e order).

---

## Esempi di Griglia in Produzione

### Layout a singola colonna (homepage)

```html
<!-- index.shtml -->
<div class="container">
  <div class="row g-4">
    <div class="col-12">…</div>
  </div>
</div>
```

### Layout a colonne asimmetriche con offset (foglie)

```html
<!-- foglia-customerexp.shtml — colonna di lettura centrata -->
<div class="container">
  <div class="row">
    <div class="col-12 col-lg-8 offset-lg-2">
      <div class="row g-4">
        <div class="col-12">…</div>
      </div>
    </div>
  </div>
</div>
```

Il pattern `col-12 col-lg-8 offset-lg-2` è ricorrente nelle foglie per la colonna di lettura: da `lg` in su, il testo occupa 8/12 colonne centrate (margine di 2 col per lato).

### Carousel con rientro xl

```html
<!-- sub-sostenibilita.shtml, index.shtml -->
<div class="col-12 offset-xl-1 col-xl-10">
  <!--#include virtual="...carousel-swiper-05b.html" -->
</div>
```

Su `xl` il carousel arretra di 1 colonna per lato, occupando 10/12.

### Griglia 2 colonne (sezione visual)

```html
<!-- index.shtml — section-visual -->
<div class="row g-0">
  <div class="col-12 col-md-6">…</div>
  <div class="col-12 col-md-6">…</div>
</div>
```

Fullwidth su mobile, affiancate da `md` in su. Il `g-0` elimina il gutter per creare un pannello visuale senza separazione.

### Griglia 2 colonne nei filtri (comunicati)

```html
<!-- comunicati.shtml — filtri avanzati -->
<div class="row g-4">
  <div class="col-md-4">…select tipologia…</div>
  <div class="col-md-4">…input dal…</div>
  <div class="col-md-4">…input al…</div>
</div>
```

---

## Delta Kit vs Figma

| # | Area | Kit (fonte di verità) | Figma | Direzione fix | Priorità |
|---|------|-----------------------|-------|---------------|----------|
| 1 | Breakpoints | 6 (xs/sm/md/lg/xl/xxl) invariati BS5 | Da verificare | Aggiornare Figma se mostra valori diversi | 🟡 |
| 2 | Gutter | `1.5rem` (24px) — non sovrascritto | Da verificare | Allineare Figma a 24px | 🟡 |
| 3 | Container max-width | `xxl: 1320px` | Da verificare | Allineare frame Figma a 1320px max | 🟡 |
| 4 | Spacer livelli 6–10 | Presenti (48–112px) | Probabilmente assenti | Aggiungere token in Figma | 🔴 |
| 5 | Aspect ratio `21x5` | Presente | Probabile assenza | Aggiungere frame ratio in Figma | 🟡 |
| 6 | Aspect ratio `9x10`, `4x5`, `2x3` | Presenti | Da verificare | Aggiungere se mancanti | 🟢 |
| 7 | `$enable-rfs: false` | RFS disabilitato | Nessun impatto diretto Figma | Nota documentativa | 🟢 |
