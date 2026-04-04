---
chapter: "05-assets/fonts"
title: "Fonts"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_fonts.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_mixins.scss
  - posteit-digital-corporate/dist/assets/core/fonts/inter/
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

Il DS Corporate usa **Inter** come unico typeface, caricato via `@font-face` locale in formato TTF. Sei pesi sono attivi (200–700); tre pesi estremi (100, 800, 900) sono commentati e non caricati. Non ci sono CDN, Google Fonts o web font di terze parti.

---

## Table of Contents

- [Font caricati](#font-caricati)
- [File fisici](#file-fisici)
- [Formato e strategia di caricamento](#formato-e-strategia-di-caricamento)
- [Pesi attivi vs commentati](#pesi-attivi-vs-commentati)
- [Fallback font stack](#fallback-font-stack)
- [Uso nel CSS](#uso-nel-css)

---

## Font caricati

Un unico font-family: **Inter** (sans-serif, disegnato da Rasmus Andersson).

Fonte originale: `https://fonts.google.com/specimen/Inter` (indicato come commento in `_fonts.scss`, ma il caricamento è locale — nessuna dipendenza CDN).

---

## File fisici

**Directory:** `posteit-digital-corporate/dist/assets/core/fonts/inter/`

**Formato unico: TTF** (TrueType). Nessun woff2/woff presente.

| File | Peso | Stato |
|------|------|-------|
| `Inter-Thin.ttf` | 100 | presente su disco, **non caricato** (commentato) |
| `Inter-ExtraLight.ttf` | 200 | attivo |
| `Inter-Light.ttf` | 300 | attivo |
| `Inter-Regular.ttf` | 400 | attivo |
| `Inter-Medium.ttf` | 500 | attivo |
| `Inter-SemiBold.ttf` | 600 | attivo |
| `Inter-Bold.ttf` | 700 | attivo |
| `Inter-ExtraBold.ttf` | 800 | presente su disco, **non caricato** (commentato) |
| `Inter-Black.ttf` | 900 | presente su disco, **non caricato** (commentato) |

Tutti e 9 i file sono fisicamente presenti nella directory. Solo 6 vengono referenziati via `@font-face`.

---

## Formato e strategia di caricamento

### Dichiarazioni `@font-face` in `_fonts.scss`

Ogni peso attivo è dichiarato tramite il mixin `font-face` di `_mixins.scss`:

```scss
// _fonts.scss
//@include font-face("Inter", 100, "/dist/assets/core/fonts/inter/Inter-Thin",       normal);  // commentato
@include font-face("Inter", 200, "/dist/assets/core/fonts/inter/Inter-ExtraLight",    normal);
@include font-face("Inter", 300, "/dist/assets/core/fonts/inter/Inter-Light",         normal);
@include font-face("Inter", 400, "/dist/assets/core/fonts/inter/Inter-Regular",       normal);
@include font-face("Inter", 500, "/dist/assets/core/fonts/inter/Inter-Medium",        normal);
@include font-face("Inter", 600, "/dist/assets/core/fonts/inter/Inter-SemiBold",      normal);
@include font-face("Inter", 700, "/dist/assets/core/fonts/inter/Inter-Bold",          normal);
//@include font-face("Inter", 800, "/dist/assets/core/fonts/inter/Inter-ExtraBold",   normal);  // commentato
//@include font-face("Inter", 900, "/dist/assets/core/fonts/inter/Inter-Black",       normal);  // commentato
```

### Output `@font-face` generato (esempio peso 400)

```css
@font-face {
  font-family: Inter;
  font-style: normal;
  font-weight: 400;
  font-optical-sizing: auto;
  text-rendering: optimizeLegibility;
  font-display: swap;
  src: url('/dist/assets/core/fonts/inter/Inter-Regular.ttf') format('truetype');
}
```

### Proprietà chiave

| Proprietà | Valore | Motivazione |
|-----------|--------|-------------|
| `font-display` | `swap` | Evita FOIT (invisible text durante caricamento); mostra fallback immediatamente |
| `font-optical-sizing` | `auto` | Ottimizzazione ottica automatica |
| `text-rendering` | `optimizeLegibility` | Kerning e hinting migliorati |
| Formato | TTF | Unico formato; nessun woff2/woff nel kit |
| Hosting | Locale (`/dist/...`) | Nessuna dipendenza da CDN o Google Fonts |

### Path assoluto vs relativo

Il path usato è **assoluto dalla root del dominio**: `/dist/assets/core/fonts/inter/Inter-Regular.ttf`. Non è relativo al file SCSS. Questo implica che il percorso `/dist/` deve corrispondere alla struttura di deployment sul server.

---

## Pesi attivi vs commentati

### Pesi attivi (6)

| Peso | Nome | Uso principale nel DS |
|------|------|----------------------|
| 200 | ExtraLight | Disponibile, non usato in componenti standard |
| 300 | Light | `$font-weight-light` — disponibile |
| 400 | Regular | `$font-weight-normal` — body text, base |
| 500 | Medium | `$font-weight-medium` — h3, h4, `.fs-extrasmall` |
| 600 | SemiBold | `$font-weight-semibold` — h5, `.caption`, `strong`, display |
| 700 | Bold | `$font-weight-bold` — h1, h2, `$headings-font-weight` default |

### Pesi commentati (3)

| Peso | Nome | Nota |
|------|------|------|
| 100 | Thin | File presente su disco, dichiarazione commentata |
| 800 | ExtraBold | File presente su disco, dichiarazione commentata |
| 900 | Black | File presente su disco, dichiarazione commentata |

I pesi commentati non vengono caricati dal browser. Per attivarli basta decommentare la riga corrispondente in `_fonts.scss`.

---

## Fallback font stack

In `_variables.scss` / `_base-element.scss`, Inter viene usata come:

```css
font-family: 'Inter', sans-serif;
```

Il fallback generico `sans-serif` viene risolto dal browser con il font sans-serif di sistema (es. Segoe UI su Windows, San Francisco su macOS/iOS, Roboto su Android).

---

## Uso nel CSS

Inter è applicata globalmente su `body`. Tutti gli elementi ereditano il font-family dal body senza dichiarazioni aggiuntive per componente.

```scss
// _base-element.scss
body {
  font-family: 'Inter', sans-serif;
  font-weight: $font-weight-normal;  // 400
  color: $color_neutral_10;
}
```
