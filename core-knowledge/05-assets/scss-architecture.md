---
chapter: "05-assets/scss-architecture"
title: "SCSS Architecture"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/core.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_mixins.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_fonts.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_typography.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_utilities.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
figma-source: "N/A"
---

## Sommario

Il sistema SCSS del DS Corporate è organizzato attorno a un unico entry point (`core.scss`) che orchestra tre strati in sequenza obbligata: variabili DLS → Bootstrap completo → layer custom DLS. Tutti i file custom risiedono fisicamente in `dls/` (non `css/`). Il kit è basato su Bootstrap 5 con override tramite variabili SCSS prima della compilazione.

---

## Table of Contents

- [Struttura directory](#struttura-directory)
- [Ordine import in core.scss](#ordine-import-in-corescss)
- [File DLS — descrizione e ruolo](#file-dls--descrizione-e-ruolo)
- [Mixin definiti in _mixins.scss](#mixin-definiti-in-_mixinsscss)
- [Mappe colore in _mixins.scss](#mappe-colore-in-_mixinsscss)
- [Note critiche](#note-critiche)

---

## Struttura directory

```
posteit-digital-corporate/dist/assets/core/scss/
├── core.scss                   ← entry point unico
└── dls/
    ├── _variables.scss         ← override Bootstrap + token DLS (colori, spaziature, tipografia)
    ├── _mixins.scss            ← mixin custom + mappa colori per classi utility
    ├── _fonts.scss             ← dichiarazioni @font-face Inter
    ├── _typography.scss        ← override heading, body, utility semantiche
    ├── _utilities.scss         ← focus management, helper classi, responsive helpers
    └── _base-element.scss      ← reset elementi HTML, dark mode, componenti di base
```

Il vendor Bootstrap si trova separatamente in:
```
posteit-digital-corporate/dist/assets/vendor/bootstrap/scss/
```

---

## Ordine import in core.scss

L'ordine è **critico** e non deve essere alterato:

```scss
// 1. VARIABILI DLS — devono precedere Bootstrap per permettere l'override
@import "dls/variables";

// 2. BOOTSTRAP COMPLETO
//    Configuration
@import "../../vendor/bootstrap/scss/functions";
@import "../../vendor/bootstrap/scss/variables";
@import "../../vendor/bootstrap/scss/variables-dark";
@import "../../vendor/bootstrap/scss/maps";
@import "../../vendor/bootstrap/scss/mixins";
@import "../../vendor/bootstrap/scss/utilities";

//    Layout & components
//    (root, reboot, type, images, containers, grid, tables, forms, buttons,
//     transitions, dropdown, button-group, nav, navbar, card, accordion,
//     breadcrumb, pagination, badge, alert, progress, list-group, close,
//     toasts, modal, tooltip, popover, carousel, spinners, offcanvas, placeholders)

//    Helpers + Utilities API
@import "../../vendor/bootstrap/scss/helpers";
@import "../../vendor/bootstrap/scss/utilities/api";

// 3. LAYER CUSTOM DLS — dopo Bootstrap, possono override classi generate
@import "dls/mixins";
@import "dls/fonts";
@import "dls/typography";
@import "dls/utilities";
@import "dls/base-element";
```

**Regola chiave:** `_variables.scss` deve stare *prima* di `bootstrap/variables` perché Bootstrap usa `!default` — le variabili DLS già definite non vengono sovrascritte. I file custom DLS stanno *dopo* il bootstrap completo per potere applicare override a cascata sulle classi generate.

---

## File DLS — descrizione e ruolo

### `_variables.scss`

Override delle variabili Bootstrap e definizione dei token colore del DS Corporate.

**Sezione override Bootstrap (`$enable-*`, spacer, border, tipografia):**
- `$enable-rfs: false` — RFS disabilitato, font-size fissi ovunque
- `$enable-negative-margins: true` — abilita utilità `-m-*`
- `$spacer: 1rem` — mappa estesa a 11 step (0–10, da 0 a `7rem`)
- `$border-widths`: 4 step (0 / 0.5px / 1px / 2px)
- `$border-radius-*`: da `.25rem` a `2rem` + `$border-radius-pill: 50rem`
- `$font-size-base`, `$font-size-xs/sm/default/lg`
- `$font-weight-lighter/light/normal/medium/semibold/bold/bolder`
- `$font-sizes`: mappa 13 step (`.fs-1` → `.fs-13`)
- `$headings-*`, `$h1`–`$h6`, `$display-font-sizes` (6 step)
- `$aspect-ratios`: 8 formati custom (1x1, 2x3, 4x3, 4x5, 9x10, 16x9, 21x9, 21x5)
- `$card-*`, `$box-shadow`, `$lead-*`

**Sezione token DLS:**
- `$color_base: #FDFDFD`
- `$color_overlay_light_80/90` — overlay bianchi semitrasparenti
- Palette **neutral**: 13 step (`$color_neutral_0: #000` → `$color_neutral_100: #fff`)
- Palette **primary**: 8 step (`$color_primary_20: #00297a` → `$color_primary_97: #f2f8ff`); `$color_primary_33: #0047bb` = blu primario default
- Palette **secondary**: 3 step giallo (`$color_secondary_87: #eedc00` = giallo default)
- Palette **success** (green), **evidence** (orange), **error** (red): 4 step ciascuna
- `$color_outline_onlight: #E47701` — focus ring arancio

### `_mixins.scss`

Definisce i mixin custom e la mappa `$all-colors` per generare le classi `bg-*`. Importato per primo nel layer DLS perché gli altri file DLS ne dipendono.

### `_fonts.scss`

Carica Inter con 6 pesi attivi tramite `@include font-face()`. Dettagli completi in `fonts.md`.

### `_typography.scss`

Override tipografico e utility semantiche:
- Override peso `h3`/`h4` → 500 medium, `h5` → 600 semibold (vs. default bold Bootstrap)
- Classi `.fs-base`, `.fs-default`, `.fs-large`, `.fs-small`, `.fs-extrasmall`
- Override `.lead` (20px / 400 / lh 1.4)
- `.heading` (color `$color_primary_25`), `.caption` (uppercase + semibold + ls 0.16px)
- Dark mode: `h1`–`h6`, `.heading` → `$color_neutral_100`
- Responsive override: `.module-intro h2` → 32px a ≥768px

### `_utilities.scss`

Utility trasversali di accessibilità, layout e animazioni:
- `@include same-height()` + varianti responsive sm/md/lg/xl/xxl
- `::selection` con `$color_secondary_87` (giallo)
- Gestione focus completa: `.focus-visible`, pattern `:focus` / `:focus:not(:focus-visible)` / `:focus-visible` per tutti gli elementi interattivi; colore `$color_outline_onlight`, outline 3px solid
- `.pi-collapse` / `.pi-show` — collapse custom (non Bootstrap)
- `#skiplink`, `.visually-hidden-focusable-abs` — accessibilità link rapidi
- `.seo-element` — testo off-screen (`text-indent: -9999px`)
- `.scroll-content-x` / `.scroll-content-center` — scroll orizzontale liste
- `.stretched-link` override con hover border (3px `$color_primary_50`)
- `.ripple` — effetto click animato con `@keyframes pulse`
- `.visually-{bp}-hidden` e `.visually-{bp}-hidden-focusable` per tutti i breakpoint

### `_base-element.scss`

Reset e stili strutturali di base per tutta la pagina e i componenti fondamentali:
- `$color-mode-type: data` — dark mode attivata via attributo `data-bs-theme="dark"` (non media query)
- Reset `html` / `body` (`background-color: $color_base`, `overflow: auto`)
- `p { margin-bottom: 0 }` — override Bootstrap
- `.separator` — barra decorativa gialla via `@include pseudo-elements-obj` (3rem × 0.5rem, `$color_secondary_87`)
- `.container-fluid { padding: 0 }`
- `.content` — gestione margini interni nei contesti `.module` e `.contextual-object`
- Stili heading su body, `.contextual-object`
- Dark mode per testi, card, accordion e altri componenti
- Override e personalizzazioni di: card, accordion, breadcrumb, form, input, badge, alert, button, navbar, modal, tab, pagination, swiper e altri pattern DS

---

## Mixin definiti in `_mixins.scss`

### `font-face`

```scss
@mixin font-face($font-name, $font-weight, $font-path, $font-style)
```

Genera un blocco `@font-face`. Note:
- Formato: solo **TTF** (`format('truetype')`) — non woff2/woff
- `font-optical-sizing: auto`
- `text-rendering: optimizeLegibility`
- `font-display: swap`

Uso: `@include font-face("Inter", 400, "/dist/assets/core/fonts/inter/Inter-Regular", normal);`

---

### `same-height`

```scss
@mixin same-height($breakpoint: null)
```

Genera `.same-height` (o `.same-height-{breakpoint}`) per equalizzare l'altezza di card in griglia. Usa CSS `:has(>.card)` per applicare `display: flex` al parent e `flex: 1 auto` alla card.

```scss
@include same-height();     // → .same-height
@include same-height(md);   // → .same-height-md
```

---

### `pseudo-elements-obj`

```scss
@mixin pseudo-elements-obj(
  $peo-width, $peo-height,
  $peo-top, $peo-right, $peo-bottom, $peo-left,
  $peo-color, $peo-border-radius,
  $peo-center: false
)
```

Genera un pseudo-elemento con posizionamento assoluto completo. Se `$peo-center: true` → `left: 50%; transform: translateX(-50%)`.

Uso tipico: barra decorativa `.separator::after`.

---

### `standardOverlay`

```scss
@mixin standardOverlay($overlay-color: #000, $overlay-opacity: 0.4)
```

Overlay assoluto a piena copertura (100%×100%) con `transition: opacity 0.5s`. Internamente chiama `pseudo-elements-obj` con `$peo-center: true`.

---

### `breadcrumb-trim`

```scss
@mixin breadcrumb-trim($breakpoint: null)
```

Troncamento breadcrumb con ellissi (`...`) sugli elementi intermedi; al hover/focus ripristina il testo completo. Classe generata: `.breadcrumb-trim-a` (o `.breadcrumb-{bp}-trim-a`).

---

### `generate-all-bg-colors`

```scss
@mixin generate-all-bg-colors
```

Itera sulla mappa `$all-colors` e genera le classi `bg-{famiglia}-{step}`:

```css
.bg-neutral-10   { background-color: #1a1c1e; }
.bg-primary-33   { background-color: #0047bb; }
.bg-secondary-87 { background-color: #eedc00; }
/* … */
```

---

## Mappe colore in `_mixins.scss`

La mappa `$all-colors` aggrega tutte le palette per la generazione delle classi `bg-*`:

| Famiglia | Step disponibili |
|----------|-----------------|
| `neutral` | 0, 10, 20, 30, 40, 60, 80, 90, 95, 97, 98, 99, 100 |
| `primary` | 20, 25, 33, 50, 60, 90, 95, 97 |
| `secondary` | 87, 90, 95 |
| `success` | 40, 60, 90, 95 |
| `evidence` | 20, 40, 90, 95 |
| `error` | 40, 90, 95 |

---

## Note critiche

1. **Path reale dei file:** tutti i partial custom sono in `dls/` — non `css/` come indicato nei placeholder storici del repository.

2. **Formato font TTF:** il mixin `font-face` usa solo `.ttf`. Non ci sono woff2/woff nel kit attuale.

3. **Dark mode via attributo:** `$color-mode-type: data` attiva il tema scuro con `data-bs-theme="dark"` sull'elemento radice, non con `@media (prefers-color-scheme: dark)`.

4. **RFS disabilitato globalmente:** `$enable-rfs: false` — tutti i font-size sono fissi; i breakpoint tipografici sono override manuali espliciti.

5. **Bootstrap completo:** il kit importa tutti i moduli Bootstrap senza tree-shaking a livello SCSS.
