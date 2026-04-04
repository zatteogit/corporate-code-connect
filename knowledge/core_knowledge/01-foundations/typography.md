---
chapter: "01-foundations/typography"
title: "Typography"
status: complete
priority: high
last-updated: "2026-04-03"
figma-read: "2026-04-03 — variabili lette via MCP Figma desktop"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_typography.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_fonts.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

Il sistema tipografico del DS Corporate usa **Inter** come unico typeface, una scala numerica di 13 dimensioni (`.fs-1` → `.fs-13`) + 5 alias semantici, headings h1–h5, display classes e un set di utility semantiche (`.heading`, `.caption`, `.lead`). RFS è **disabilitato** (`$enable-rfs: false`) — le dimensioni sono fisse, non responsive automaticamente.

---

## Table of Contents

- [Font Family](#font-family)
- [Scala dimensioni (font-size)](#scala-dimensioni-font-size)
- [Font Weight](#font-weight)
- [Headings (h1–h6)](#headings-h1h6)
- [Display Classes](#display-classes)
- [Utility semantiche](#utility-semantiche)
- [Body e Content](#body-e-content)
- [Link](#link)
- [Dark Mode](#dark-mode)
- [Responsive overrides](#responsive-overrides)
- [Figma — variabili e text styles](#figma--variabili-e-text-styles)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Font Family

**Inter** — unico typeface, caricato via `@font-face` locale.

```scss
// _fonts.scss
@include font-face("Inter", 200, "…/Inter-ExtraLight", normal);
@include font-face("Inter", 300, "…/Inter-Light",      normal);
@include font-face("Inter", 400, "…/Inter-Regular",    normal);
@include font-face("Inter", 500, "…/Inter-Medium",     normal);
@include font-face("Inter", 600, "…/Inter-SemiBold",   normal);
@include font-face("Inter", 700, "…/Inter-Bold",       normal);
// Peso 100 (Thin), 800 (ExtraBold), 900 (Black) — commentati, non caricati
```

File fisici: `dist/assets/core/fonts/inter/` — woff2/woff.

---

## Scala dimensioni (font-size)

Base: `$font-size-base: 1rem` (16px con default browser).

### Variabili named

| Variabile SCSS | Multiplo | Valore px | Alias semantico |
|----------------|----------|-----------|-----------------|
| `$font-size-xs` | ×0.75 | 12px | — |
| `$font-size-sm` | ×0.875 | 14px | — |
| `$font-size-base` | ×1 | 16px | — |
| `$font-size-default` | ×1.125 | 18px | testo corpo |
| `$font-size-lg` | ×1.25 | 20px | — |

### Mappa utility `.fs-*`

Genera le classi Bootstrap `.fs-1` → `.fs-13` (tutte con `line-height: 1.3`).

| Classe | Multiplo | Valore px |
|--------|----------|-----------|
| `.fs-1` | ×3.75 | 60px |
| `.fs-2` | ×3.25 | 52px |
| `.fs-3` | ×2.75 | 44px |
| `.fs-4` | ×2.5 | 40px |
| `.fs-5` | ×2.25 | 36px |
| `.fs-6` | ×2 | 32px |
| `.fs-7` | ×1.75 | 28px |
| `.fs-8` | ×1.5 | 24px |
| `.fs-9` | ×1.25 | 20px |
| `.fs-10` | ×1.125 | 18px |
| `.fs-11` | ×1 | 16px |
| `.fs-12` | ×0.875 | 14px |
| `.fs-13` | ×0.75 | 12px |

```scss
$font-sizes: (
  1: $font-size-base * 3.75,
  2: $font-size-base * 3.25,
  3: $font-size-base * 2.75,
  4: $font-size-base * 2.5,
  5: $font-size-base * 2.25,
  6: $font-size-base * 2,
  7: $font-size-base * 1.75,
  8: $font-size-base * 1.5,
  9: $font-size-base * 1.25,
  10: $font-size-base * 1.125,
  11: $font-size-base * 1,
  12: $font-size-base * .875,
  13: $font-size-base * .75
);
```

### Classi semantiche named (`_typography.scss`)

| Classe | Font-size | Line-height | Letter-spacing | Weight |
|--------|-----------|-------------|----------------|--------|
| `.fs-base` | 1rem (16px) | 1.5 | 0.048px | — |
| `.fs-default` | 1.125rem (18px) | 1.4 | 0.054px | — |
| `.fs-large` | 1.25rem (20px) | 1.5 | — | — |
| `.fs-small` | 0.875rem (14px) | 1.55 | 0.042px | — |
| `.fs-extrasmall` | 0.75rem (12px) | 1.4 | 0.036px | medium (500) |

---

## Font Weight

| Variabile SCSS | Valore |
|----------------|--------|
| `$font-weight-lighter` | `lighter` |
| `$font-weight-light` | 300 |
| `$font-weight-normal` | 400 |
| `$font-weight-medium` | 500 |
| `$font-weight-semibold` | 600 |
| `$font-weight-bold` | 700 |
| `$font-weight-bolder` | `bolder` |

Usati nel tema: **400** (body), **500** (h3, h4, `.fw-medium`), **600** (h5, display, strong, `.caption`, `.fw-semibold`), **700** (h1/h2, headings default, `.fw-bold`).

---

## Headings (h1–h6)

```scss
$headings-font-weight:   $font-weight-bold;   // 700 — default
$headings-line-height:   130%;
$headings-margin-bottom: $spacer * .5;

$h1-font-size: $font-size-base * 2.25;  // 36px
$h2-font-size: $font-size-base * 1.75;  // 28px  (override intro → 2rem/32px)
$h3-font-size: $font-size-base * 1.5;   // 24px
$h4-font-size: $font-size-base * 1.25;  // 20px
$h5-font-size: $font-size-base;         // 16px
$h6-font-size: $font-size-base;         // 16px — not in use
```

Override di peso per livello:

| Livello | Peso | Note |
|---------|------|------|
| h1, h2 | 700 (bold) | default `$headings-font-weight` |
| h3, h4 | 500 (medium) | override in `_typography.scss` |
| h5 | 600 (semibold) | override in `_typography.scss` |
| h6 | 700 (bold) | definito ma non in uso |

Colore base: `$color_neutral_10`.
Classe `.heading` aggiunge `color: $color_primary_25` (blu corporate) — usata su h2 di sezione.

---

## Display Classes

Usate per grandi titoli hero.

```scss
$display-font-weight: $font-weight-semibold;  // 600
$display-line-height: $headings-line-height;  // 130%

$display-font-sizes: (
  1: 5rem,     // 80px — not in use
  2: 4.5rem,   // 72px — not in use
  3: 4rem,     // 64px — not in use
  4: 3.75rem,  // 60px ✓
  5: 3.25rem,  // 52px ✓
  6: 2.75rem   // 44px ✓
);
```

`.display-5` ha `line-height: 1.25` come override in `_typography.scss`.

---

## Utility semantiche

### `.heading`
```scss
.heading { color: $color_primary_25; }
// dark mode:
.heading { color: $color_neutral_100; }
```
Titolo di sezione (blu Poste). Applicato su `<h2 class="heading">` nei moduli e su `<span class="card-title heading">`.

### `.caption`
```scss
.caption {
  color: $color_neutral_30;
  font-weight: $font-weight-semibold;  // 600
  font-size: $font-size-base;          // 16px
  line-height: 1.25;
  letter-spacing: 0.16px;
  text-transform: uppercase;
}
// In .contextual-object:
.contextual-object .caption { color: $color_neutral_40; }
```
Usata come soprattitolo/etichetta sopra i titoli modulo: `<span class="caption">Dal 1862 a oggi</span>`.

### `.lead`
```scss
$lead-font-size: $font-size-base * 1.25;  // 20px
$lead-font-weight: $font-weight-normal;

// Override in _typography.scss:
.lead {
  font-size: $font-size-lg;          // 20px
  font-weight: $font-weight-normal;  // 400
  line-height: 1.4;
}
```

---

## Body e Content

```scss
html, body {
  font-size: $font-size-base;  // 1rem / 16px
  line-height: 1.5;
}

body {
  font-family: 'Inter', sans-serif;
  font-weight: $font-weight-normal;  // 400
  color: $color_neutral_10;
}

// Testo contenuto editoriale
.content, .card-text, .accordion-body {
  font-size: $font-size-default;  // 1.125rem / 18px
  line-height: 1.4;
  color: $color_neutral_30;
}

// Contesti secondari
.contextual-object          { color: $color_neutral_30; }
.contextual-object h1–h6    { color: $color_neutral_30; }

strong { font-weight: $font-weight-semibold; }  // 600
```

---

## Link

```scss
a {
  color: $color_primary_33;
  &:hover, &:focus {
    color: $color_primary_50;
    text-decoration: underline;
  }
}
```

---

## Dark Mode

```scss
@include color-mode(dark) {
  h1–h6, .h1–.h6  { color: $color_neutral_100; }
  .heading         { color: $color_neutral_100; }
}
```

---

## Responsive overrides

RFS è **disabilitato** — nessun font-size responsive automatico. L'unico override media query nel file:

```scss
@media (min-width: 768px) {
  .module-intro .module-heading h2,
  .module-intro .module-heading .h2 {
    font-size: 2rem;  // 32px — upgrade del default h2 (28px) per gli intro-boxed da tablet in su
  }
}
```

---

## Figma — variabili e text styles

### Struttura token
I token tipografici del file corporate sono **ereditati dalla libreria "UI Library - Poste.it"** (retail) tramite Figma library linking. Il corporate non ridefinisce i primitivi tipografici.

### Variabili primitive (collezione "Primitives")

**Font size** — `primitive/typography/size/1` → `/14` (14 step numerici — scope: FONT_SIZE)

**Line height** — `primitive/typography/line-height/1` → `/11` (11 step — scope: LINE_HEIGHT)

**Font weight** — 4 variabili (scope: FONT_STYLE):
| Token Figma | Valore | SCSS corrispondente |
|-------------|--------|---------------------|
| `primitive/typography/weight/regular` | 400 | `$font-weight-normal` |
| `primitive/typography/weight/medium` | 500 | `$font-weight-medium` |
| `primitive/typography/weight/semibold` | 600 | `$font-weight-semibold` |
| `primitive/typography/weight/bold` | 700 | `$font-weight-bold` |

### Text styles (da "UI Library - Poste.it")

**Heading:**
| Style Figma | Mapping SCSS presunto |
|-------------|----------------------|
| `heading/extralarge` | display-4/5 |
| `heading/large` | h1 (36px / bold) |
| `heading/medium` | h2 (28–32px) |
| `heading/small` | h3–h4 (24–20px / medium) |
| `heading/extrasmall` | h5 (16px / semibold) |
| `heading/small-hover` | h3–h4 stato hover |

**Body:**
| Style Figma | Mapping SCSS |
|-------------|-------------|
| `body/small/regular` | `.fs-small` 14px / 400 |
| `body/small/strong` | `.fs-small` 14px / 600 |

**Component (WIP):**
| Style Figma | Uso |
|-------------|-----|
| `component (WIP)/content-heading/medium` | `.content-heading` — titoli di sezione modulo |
| `component (WIP)/abstract/hero-heading` | heading grandi in intro |
| `component (WIP)/accordion/heading-checked` | label accordion attivo |

---

## Delta Kit ↔ Figma

| # | Area | Kit (SCSS) | Figma | Direzione fix | Priorità |
|---|------|-----------|-------|---------------|----------|
| 1 | Scale dimensioni | 13 step `.fs-1`→`.fs-13` | 14 step `size/1`→`size/14` | Verificare `/14`: se non ha corrispondente SCSS rimuovere da Figma, oppure aggiungere il token mancante | 🟡 media |
| 2 | Body styles | 5 classi named (`fs-base`, `fs-default`, `fs-large`, `fs-small`, `fs-extrasmall`) | Confermati: `body/body-default` (18px/400/lh1.4/ls0.3px), `body/body-small` (16px/400/lh1.5/ls0.3px), `body/body-default-strong` (18px/600), `body/body-default-link` (18px/400), `body/body-small-link` (16px/400). Mancano ancora alias `body/base` e `body/large` (20px). | `body/large` (20px) va aggiunto in Figma. Gli altri token base sono allineati ✓ | 🟡 media |
| 3 | Caption | `.caption` (uppercase + semibold + ls 0.16px) | ✅ CONFERMATO: `label/caption` esiste — SemiBold 600, 16px, lh 1.25, ls **1px** | ⚠️ discrepanza letter-spacing: SCSS usa 0.16px, Figma usa 1px → allineare SCSS a 1px o viceversa | 🔴 alta |
| 4 | Lead | `.lead` (20px / 400 / lh 1.4) | Non trovato `lead` nelle variabili. Il valore 20px è coperto da `utility/rem/1,25`. | Aggiungere `body/lead` come alias in Figma se il componente viene usato | 🟡 media |
| 5 | Display classes Bootstrap | `display-4` (60px), `-5` (52px), `-6` (44px) — classi BS | Figma ha `heading/display-5` (32px) e `heading/display-6` (28px) — **nomi coincidono ma valori diversi**: sono heading-level token, non le classi BS5 display. | ⚠️ naming collision: rinominare i token Figma in `heading/heading-display-*` per evitare confusione con le classi Bootstrap display | 🔴 alta |
| 6 | Font weight | 7 variabili SCSS (incl. `light` 300, `lighter`, `bolder`) | ✅ 4 variabili Figma: `text/font-weight/regular`, `medium`, `semibold`, `bold` — coerente. 300/lighter/bolder non servono token separati | Nessun fix necessario | 🟢 bassa |
| 7 | Pesi h3/h4/h5 | h3/h4 → weight 500, h5 → weight 600 | ✅ CONFERMATO via variabili: `heading/heading-3` = Medium 500 ✓, `heading/heading-4` = Medium 500 ✓, `heading/heading-5` = SemiBold 600 ✓ | Allineato — nessun fix necessario | 🟢 bassa |
| 8 | h2 intro responsive | `.module-intro h2` → 32px a ≥768px | `heading/display-5` (Figma) = 32px ma è un token heading-level diverso dall'h2 standard (28px). Il responsive override non è rappresentato in Figma. | Annotare nel componente `mod-intro` in Figma che h2 diventa 32px su ≥768px | 🟡 media |
| 9 | `.heading` colore | SCSS: `color_primary_25` = #03338f | Figma: `base-text/primary` = **#00297a**, `comp-intestazione/primary` = **#00297a** — valore diverso! | ⚠️ discrepanza colore blu heading: SCSS #03338f ≠ Figma #00297a → vedere delta in color-system.md | 🔴 alta |
| 10 | `body/body-note` e `body/body-note-strong` | SCSS: fs-13 = 12px | ✅ Confermati in Figma: `body/body-note` = Medium 500 / 12px / lh 1.40 / ls 0.3px, `body/body-note-strong` = Bold 700 / 12px / lh 1.40 / ls 0.3px | Allineato | 🟢 bassa |
| 11 | `body/body-extrasmall-strong` | SCSS: fs-12 = 14px / SemiBold 600 | ✅ Confermato in Figma: SemiBold 600 / 14px / lh 1.55 / ls 0.3px | Allineato | 🟢 bassa |
