---
chapter: "01-foundations/design-tokens"
title: "Design Tokens"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/core/scss/core.scss
figma-source: "UI-Library---Corporate · variabili Figma (node: 4292:29517)"
figma-read: "2026-04-03 — variabili lette via MCP Figma desktop, lettura diretta completa"
---

## Summary

I design token sono la fonte di verità condivisa tra Figma e il codice SCSS. Definiscono colori, tipografia, spaziatura, bordi, shadow e griglia del Design System posteitaliane.it. Sono organizzati in due livelli: **token primitivi** (valori grezzi, es. `#0047bb`) e **token semantici** (alias con significato d'uso, es. `comp-card/surface/default`). Lato codice, tutti i token primitivi risiedono in `_variables.scss` come override Bootstrap 5, caricati prima di qualsiasi import BS5.

## Table of Contents

- [Architettura dei token](#architettura-dei-token)
- [Colori](#colori)
- [Tipografia](#tipografia)
- [Spaziatura](#spaziatura)
- [Bordi](#bordi)
- [Shadow ed Elevazione](#shadow-ed-elevazione)
- [Griglia e Layout](#griglia-e-layout)
- [Token di Componente](#token-di-componente)
- [Note e Discrepanze](#note-e-discrepanze)

---

## Architettura dei token

Il DS usa due sorgenti sincronizzate:

| Sorgente | Ruolo | File |
|----------|-------|------|
| **Figma Variables** | Fonte di verità visiva, usata in design e handoff | UI-Library---Corporate (node 4292:29517) |
| **SCSS Variables** | Implementazione codice, override Bootstrap 5 | `dist/assets/core/scss/dls/_variables.scss` |

L'ordine di import in `core.scss` garantisce che le variabili DLS sovrascrivano i default Bootstrap prima della compilazione:

```scss
// 1. Override DLS (PRIMA di Bootstrap)
@import "dls/variables";

// 2. Bootstrap 5 completo
@import "../../vendor/bootstrap/scss/functions";
@import "../../vendor/bootstrap/scss/variables";
// ... tutti i moduli BS5 ...

// 3. DLS custom (DOPO Bootstrap)
@import "dls/mixins";
@import "dls/fonts";
@import "dls/typography";
@import "dls/utilities";
@import "dls/base-element";
```

> **Nota strutturale:** `core.scss` importa `dls/mixins`, `dls/fonts`, ecc., ma i file fisici corrispondenti si trovano nella cartella `css/` (es. `scss/css/_mixins.scss`). I path di import assumono che la cartella `css/` sia risolvibile come `dls/` — verificare la configurazione del compilatore SCSS se si aggiungono nuovi file.

---

## Colori

### Colori Brand

I due colori identitari di Poste Italiane. Ogni uso deve rispettare le linee guida brand.

| Token Figma | Variabile SCSS | Valore | Note |
|-------------|----------------|--------|------|
| `colors/brand/blu-poste` | `$color_primary_33` | `#0047bb` | Blu istituzionale principale |
| `colors/brand/giallo-poste` | `$color_secondary_87` | `#eedc00` | Giallo accento, pantone 102 U |
| `🎨 Brand/PosteItaliane/pantone-2728-c` | `$color_primary_33` | `#0047bb` | Alias Figma del blu brand |

### Scala Neutri

La scala neutri è usata per testi, sfondi, bordi e superfici. I valori crescono da scuro (0) a chiaro (100).

| Token Figma | Variabile SCSS | Valore | Uso tipico |
|-------------|----------------|--------|------------|
| `colors/neutral/10` | `$color_neutral_10` | `#1a1c1e` | Testo scurissimo, label darker |
| — | `$color_neutral_20` | `#2f3337` | Uso secondario |
| — | `$color_neutral_30` | `#46474a` | Testo body default (`base-text/default`) |
| `colors/neutral/40` | `$color_neutral_40` | `#5d5e61` ⚠️ | Vedi nota discrepanza |
| — | `$color_neutral_60` | `#909194` | Testo disabilitato |
| — | `$color_neutral_80` | `#c6c6c9` | Bordi, icone disabilitate |
| `colors/neutral/90` | `$color_neutral_90` | `#e2e2e6` | Bordi default (`$border-color`) |
| — | `$color_neutral_95` | `#f3f3f3` | Sfondo alternativo (`body/background/alt`) |
| `colors/neutral/97` | `$color_neutral_97` | `#f5f5f7` | Sfondo card border |
| — | `$color_neutral_98` | `#fafafa` | Superficie heading col intro |
| — | `$color_neutral_99` | `#fdfdfd` | Base color (`$color_base`) |
| `colors/neutral/100` | `$color_neutral_100` | `#ffffff` | Sfondo default, testo invertito |

### Scala Primaria (Blu)

| Token Figma | Variabile SCSS | Valore | Uso tipico |
|-------------|----------------|--------|------------|
| — | `$color_primary_20` | `#00297a` | Blu scuro — testo primary, CTA, accent |
| — | `$color_primary_25` | `#03338f` | Hover state |
| `colors/primary/33` | `$color_primary_33` | `#0047bb` | Blu brand principale |
| — | `$color_primary_50` | `#4270e4` | Icone active (`atom/icon/active`) |
| — | `$color_primary_60` | `#c5cee1` | Primario basic |
| — | `$color_primary_90` | `#dae2ff` | Uso decorativo |
| — | `$color_primary_95` | `#eef0ff` | Sfondo chiaro |
| — | `$color_primary_97` | `#f2f8ff` | Sfondo leggerissimo |

### Scala Secondaria (Giallo)

| Token Figma | Variabile SCSS | Valore | Uso tipico |
|-------------|----------------|--------|------------|
| `colors/brand/giallo-poste` | `$color_secondary_87` | `#eedc00` | Accento, CTA surface, separatori |
| — | `$color_secondary_90` | `#f2e865` | Tono medio |
| `colors/secondary/95` (implicito) | `$color_secondary_95` | `#fff47e` | Menu icon bg, comp-header/icon/background |

### Colori Semantici

| Token Figma | Variabile SCSS | Valore | Uso |
|-------------|----------------|--------|-----|
| `atom-pill/positive` | `$color_green_40` | `#006d36` | Stato positivo / success |
| — | `$color_green_60` | `#00a751` | Success chiaro |
| — | `$color_green_90` | `#ccebc3` | Sfondo success |
| — | `$color_orange_40` | `#df7400` | Evidence / warning |
| — | `$color_red_40` | `#ba1b1b` | Errore |
| — | `$color_outline_onlight` | `#E47701` | Outline su sfondo chiaro |

### Overlay

| Variabile SCSS | Valore | Uso |
|----------------|--------|-----|
| `$color_overlay_light_80` | `#ffffffcc` (80% opacity) | Overlay chiaro |
| `$color_overlay_light_90` | `#ffffffe6` (90% opacity) | Overlay quasi opaco |

---

## Tipografia

### Font Family

| Token Figma | Valore |
|-------------|--------|
| `text/font-family/default` | `Inter` |

Inter è l'unico font del sistema. Non esistono font alternativi per tipologie di contenuto diverse.

### Font Weight

| Token Figma | Variabile SCSS | Valore numerico |
|-------------|----------------|-----------------|
| `text/font-weight/regular` | `$font-weight-normal` | `400` |
| `text/font-weight/medium` | `$font-weight-medium` | `500` |
| `text/font-weight/semibold` | `$font-weight-semibold` | `600` |
| `text/font-weight/bold` | `$font-weight-bold` | `700` |
| — | `$font-weight-light` | `300` |

### Font Size — Scala primitiva

La scala SCSS usa moltiplicatori di `$font-size-base` (1rem = 16px).

| Token Figma | Variabile SCSS | Valore rem | Valore px |
|-------------|----------------|------------|-----------|
| `text/font-size/13` | `$font-sizes: (13: ...)` | `0.75rem` | `12px` |
| `text/font-size/12` | `$font-sizes: (12: ...)` | `0.875rem` | `14px` |
| `text/font-size/11` / `utility/rem/1` | `$font-size-base` / `$font-sizes: (11: ...)` | `1rem` | `16px` |
| `text/font-size/10` | `$font-sizes: (10: ...)` | `1.125rem` | `18px` |
| `utility/rem/1,25` | `$font-sizes: (9: ...)` | `1.25rem` | `20px` |
| `text/font-size/8` | `$font-sizes: (8: ...)` | `1.5rem` | `24px` |
| `text/font-size/7` | `$font-sizes: (7: ...)` | `1.75rem` | `28px` |
| `text/font-size/6` | `$font-sizes: (6: ...)` | `2rem` | `32px` |
| — | `$font-sizes: (5: ...)` | `2.25rem` | `36px` |
| — | `$font-sizes: (4: ...)` | `2.5rem` | `40px` |
| — | `$font-sizes: (3: ...)` | `2.75rem` | `44px` |
| — | `$font-sizes: (2: ...)` | `3.25rem` | `52px` |
| — | `$font-sizes: (1: ...)` | `3.75rem` | `60px` |

### Font Size — Variabili named

Variabili SCSS con nome semantico, usabili direttamente:

| Variabile SCSS | Valore | px |
|----------------|--------|----|
| `$font-size-xs` | `0.75rem` | 12px |
| `$font-size-sm` | `0.875rem` | 14px |
| `$font-size-base` | `1rem` | 16px |
| `$font-size-default` | `1.125rem` | 18px ← testo body default |
| `$font-size-lg` | `1.25rem` | 20px |

### Heading sizes (H1–H6)

| Tag | Variabile SCSS | Valore rem | px |
|-----|----------------|------------|----|
| H1 | `$h1-font-size` | `2.25rem` | 36px |
| H2 | `$h2-font-size` | `1.75rem` | 28px (override nei moduli intro: 2rem / 32px) |
| H3 | `$h3-font-size` | `1.5rem` | 24px |
| H4 | `$h4-font-size` | `1.25rem` | 20px |
| H5 | `$h5-font-size` | `1rem` | 16px |
| H6 | `$h6-font-size` | `1rem` | 16px (non in uso) |

Proprietà comuni headings:
- `$headings-font-weight: 700` (bold)
- `$headings-line-height: 130%`
- `$headings-margin-bottom: 0.5rem`

### Display sizes

| Variabile SCSS | Valore | px | Note |
|----------------|--------|----|------|
| `$display-font-sizes: (4: ...)` | `3.75rem` | 60px | — |
| `$display-font-sizes: (5: ...)` | `3.25rem` | 52px | Token Figma: `heading/display-5` |
| `$display-font-sizes: (6: ...)` | `2.75rem` | 44px | Token Figma: `heading/display-6` |

Display comuni: `$display-font-weight: 600` (semibold), `$display-line-height: 130%`.

### Stili di testo Figma (compositi)

Stili tipografici completi definiti in Figma come alias di token primitivi:

| Token Figma | Family | Weight | Size | Line-Height | Letter-Spacing |
|-------------|--------|--------|------|-------------|----------------|
| `heading/display-5` | Inter | Bold 700 | 32px | 1.30 | 0 |
| `heading/display-6` | Inter | Bold 700 | 28px | 1.30 | 0 |
| `heading/heading-2` | Inter | Medium 500 | 28px | 1.30 | 0 |
| `heading/heading-3` | Inter | Medium 500 | 24px | 1.32 | 0 |
| `heading/heading-4` | Inter | Medium 500 | 20px | 1.30 | 0 |
| `heading/heading-5` | Inter | SemiBold 600 | 16px | 1.30 | 0 |
| `body/body-default` | Inter | Regular 400 | 18px | 1.40 | 0.3px |
| `body/body-default-strong` | Inter | SemiBold 600 | 18px | 1.40 | 0.3px |
| `body/body-default-link` | Inter | Regular 400 | 18px | 1.40 | 0.3px |
| `body/body-small` | Inter | Regular 400 | 16px | 1.50 | 0.3px |
| `body/body-small-link` | Inter | Regular 400 | 16px | 1.50 | 0.3px |
| `body/body-note` | Inter | Medium 500 | 12px | 1.40 | 0.3px |
| `body/body-note-strong` | Inter | Bold 700 | 12px | 1.40 | 0.3px |
| `body/body-extrasmall-strong` | Inter | SemiBold 600 | 14px | 1.55 | 0.3px |
| `label/label-large` | Inter | Medium 500 | 20px | 1.50 | 0.5px |
| `label/label-default` | Inter | SemiBold 600 | 18px | 1.50 | 0.5px |
| `label/label-small` | Inter | SemiBold 600 | 16px | 1.50 | 0.5px |
| `label/caption` | Inter | SemiBold 600 | 16px | 1.25 | 1px |

---

## Spaziatura

### Spacer Scale (Bootstrap override)

`$spacer` base = `1rem` = 16px. I valori sono generati con moltiplicatori.

| Token Figma | Variabile SCSS | Moltiplicatore | Valore px |
|-------------|----------------|----------------|-----------|
| `BS/spacer/0` | `$spacers: (0: ...)` | × 0 | 0px |
| `BS/spacer/1` | `$spacers: (1: ...)` | × 0.25 | 4px |
| `BS/spacer/2` | `$spacers: (2: ...)` | × 0.5 | 8px |
| `BS/spacer/3` | `$spacers: (3: ...)` | × 1 | 16px |
| — | `$spacers: (4: ...)` | × 1.5 | 24px |
| `BS/spacer/5` | `$spacers: (5: ...)` | × 2 | 32px ⚠️ |
| `BS/spacer/6` | `$spacers: (6: ...)` | × 3 | 48px ⚠️ |
| `BS/spacer/7` | `$spacers: (7: ...)` | × 4 | 64px ⚠️ |
| — | `$spacers: (8: ...)` | × 5 | 80px |
| — | `$spacers: (9: ...)` | × 6 | 96px |
| — | `$spacers: (10: ...)` | × 7 | 112px |

> ⚠️ **Nota:** I token Figma `BS/spacer/5=24px`, `/6=32px`, `/7=48px` non corrispondono ai valori calcolati SCSS (/5=32px, /6=48px, /7=64px). In Figma la numerazione scala è sfasata di un indice. Usare il valore px come riferimento definitivo.

### Spaziatura Semantica

| Token Figma | Valore px | Uso |
|-------------|-----------|-----|
| `global/default-spacer` | 24px | Spaziatura default generica |
| `section/section-spacer` | 48px | Gap tra sezioni di pagina |
| `base-text/default-p-spacing` | 24px | Margin-bottom dei paragrafi |
| `mod-intro/boxed/col-spacing` | 48px | Padding colonne nel modulo intro boxed |
| `comp-card/default/card-spacer` | 24px | Padding interno delle card |
| `atom-button/CTA-spacer` | 24px | Spaziatura interna bottoni CTA |

---

## Bordi

### Border Width

| Token Figma | Variabile SCSS | Valore |
|-------------|----------------|--------|
| `border/default` | `$border-width` / `$border-widths: (2: ...)` | 1px |
| `border/medium` | `$border-widths: (3: ...)` | 2px |
| — | `$border-widths: (1: ...)` | 0.5px |
| — | `$border-widths: (0: ...)` | 0 |
| `stroke/2` | — | 1px (token Figma solo) |

### Border Color

| Token Figma | Variabile SCSS | Valore |
|-------------|----------------|--------|
| `colors/neutral/90` | `$border-color` | `#e2e2e6` |
| `atom-separator/default` | → `$border-color` | `#e2e2e6` |

### Border Radius

| Token Figma | Variabile SCSS | Valore rem | px | Uso tipico |
|-------------|----------------|------------|----|------------|
| `corner/streight` | — | `0` | 0 | Elementi a spigolo vivo |
| `corner/rounded` | `$border-radius` | `0.25rem` | 4px | Radius default BS |
| — | `$border-radius-sm` | `0.5rem` | 8px | Small |
| `corner/smooth` | `$border-radius-lg` | `1rem` | 16px | Card, moduli principali |
| — | `$border-radius-xl` | `1.5rem` | 24px | — |
| `corner/full` | `$border-radius-xxl` | `2rem` | 32px | Elementi arrotondati |
| — | `$border-radius-pill` | `50rem` | — | Pill/badge |

Token di componente:
- `comp-card/border/corner` = 16px → `$border-radius-lg` = `$card-border-radius`

---

## Shadow ed Elevazione

### Card Shadow (default)

```scss
$card-box-shadow: 0px 3px 24px 0px rgba(0, 0, 0, 0.12);
$box-shadow:      0px 3px 24px 0px rgba(0, 0, 0, 0.12);
```

Token Figma equivalenti:

| Token Figma | Valore |
|-------------|--------|
| `comp-card/default/elevation/x` | 0 |
| `comp-card/default/elevation/y` | 3px |
| `comp-card/default/elevation/blur` | 24px |
| `comp-card/default/elevation/spread` | 0 |
| `comp-card/default/elevation/color` | `#0000001f` (≈ 12% black) |
| `card-shadow` | DROP_SHADOW con i valori sopra |

La stessa ombra è usata anche per `$content-pills-box-shadow`.

---

## Griglia e Layout

| Token Figma | Variabile SCSS | Valore | Note |
|-------------|----------------|--------|------|
| `BS/grid/column-count` | — (Bootstrap default) | 12 | — |
| `BS/grid/gutter` | `$grid-gutter-width` (override implicito) | 24px | — |
| `BS/container/max-width` | `$container-max-widths` (override) | 960px | Desktop target |
| `BS/container/min-width` | — | 960px | — |
| `BS/container/margin` | — | 12px | Margin laterale container |
| `BS/viewport/min-width` | Bootstrap breakpoint `lg` | 992px | Breakpoint minimo target |
| `BS/viewport/max-width` | Bootstrap breakpoint `xl` | 1199px | Breakpoint massimo target |
| `BS/col/4` | — | 320px | Larghezza colonna 4/12 calcolata |
| `BS/col-inner/3` | — | 216px | Larghezza interna col 3/12 |
| `BS/col-inner/4` | — | 296px | Larghezza interna col 4/12 |

Flag BS5 abilitati nel DLS:
- `$enable-rfs: false` — responsive font scaling **disabilitato**, dimensioni fisse
- `$enable-negative-margins: true` — margini negativi **abilitati** (utility `-m-*`)

### Aspect Ratios

Definite in SCSS come override BS5 `$aspect-ratios`:

| Ratio | Padding-top |
|-------|-------------|
| `1x1` | 100% |
| `2x3` | 150% |
| `4x3` | 75% |
| `4x5` | 125% |
| `9x10` | 111.1% |
| `16x9` | 56.25% |
| `21x9` | 42.86% |
| `21x5` | 23.81% |

---

## Token di Componente

Token semantici Figma per i componenti principali. Non hanno una variabile SCSS dedicata ma si mappano sui valori primitivi usati nelle regole CSS dei componenti.

### Header

| Token Figma | Valore | Note |
|-------------|--------|------|
| `comp-header/main/logo-width` | 185px | Larghezza logo SVG |
| `comp-header/main/logo-height` | 25px | Altezza logo SVG |
| `comp-header/main/container-height` | 64px | Altezza barra header principale |
| `comp-header/main/menu-icon-bg` | `#fff47e` (`$color_secondary_95`) | Sfondo icona hamburger |
| `comp-header/icon/background-default` | `#fff47e` | Sfondo icone header |
| `comp-header/text/default` | `#1a1c1e` (`$color_neutral_10`) | Testo header |
| `comp-header/icon/default` | `#1a1c1e` | Colore icone header |
| `comp-header/top/show-nav-collapsed` | `true` | Boolean: mostra nav collassata |
| `comp-header/top/show-PST` | `true` | Boolean: mostra valore PST |
| `comp-header/main/show-label-menu` | `true` | Boolean: mostra label "Menu" |

### Card

| Token Figma | Valore | SCSS equivalente |
|-------------|--------|------------------|
| `comp-card/surface/default` | `#ffffff` | `$card-spacer-y/x` |
| `comp-card/border/default` | `#f5f5f7` (`$color_neutral_97`) | `$card-border-width: 0` |
| `comp-card/border/corner` | 16px | `$card-border-radius: $border-radius-lg` |
| `comp-card/default/card-spacer` | 24px | `$card-spacer-x/y: 1rem` (24px) |
| `comp-card/text/primary` | `#00297a` (`$color_primary_20`) | — |
| `comp-card/text/default` | `#46474a` (`$color_neutral_30`) | — |
| `comp-card/text/lighter` | `#646568` | — |
| `comp-card/text/darker` | `#1a1c1e` (`$color_neutral_10`) | — |

### Intestazione (Titolo Sezione)

| Token Figma | Valore |
|-------------|--------|
| `comp-intestazione/primary` | `#00297a` |
| `comp-intestazione/lighter` | `#46474a` |
| `comp-intestazione/separator` | `#eedc00` (giallo accento) |
| `comp-intestazione/default` | `#ffffff` |

### Atom Button

| Token Figma | Valore |
|-------------|--------|
| `atom-button/surface/primary` | `#00297a` |
| `atom-button/surface/accent` | `#eedc00` |
| `atom-button/surface/transparent` | `#ffffff99` (60% white) |
| `atom-button/border/default` | `#00297a` |
| `atom-button/icon/primary` | `#00297a` |
| `atom-button/icon/accent` | `#00297a` |
| `atom-button/icon/inverted` | `#ffffff` |
| `atom-button/icon/disabled` | `#c6c6c9` (`$color_neutral_80`) |
| `atom-button/CTA-spacer` | 24px |

### Atom Icon

| Token Figma | Valore |
|-------------|--------|
| `atom-icon/default` | `#00297a` |
| `atom-icon/lighter` | `#646568` |
| `atom-icon/active` | `#426fe4` (`$color_primary_50`) |
| `atom-icon/size/base` | 24px |
| `atom-icon/size/l` | 64px |

### Atom Label

| Token Figma | Valore |
|-------------|--------|
| `atom-label/default` | `#1a1c1e` |
| `atom-label/primary` | `#00297a` |
| `atom-label/lighter` | `#646568` |
| `atom-label/accent` | `#00297a` |
| `atom-label/inverted` | `#ffffff` |

### Accordion

| Token Figma | Valore |
|-------------|--------|
| `atom-accordion/element-bottom-border/default` | `#c6c6c9` |
| `atom-accordion/element-bottom-border/active` | `#00297a` |

### Cardset / Moduli

| Token Figma | Valore | Tipo |
|-------------|--------|------|
| `mod-cardset/default/card-row-spacer` | 8px | Gap tra righe |
| `mod-cardset/carousel/show-2nd-col` | `true` | Boolean |
| `mod-cardset/carousel/show-3rd-col` | `true` | Boolean |
| `mod-cardset/columns/show-background` | `true` | Boolean |
| `mod-masonry-gallery/show-2nd-col` | `true` | Boolean |
| `mod-masonry-gallery/show-3rd-col` | `true` | Boolean |
| `mod-v-steps/img-max-width` | 456px | Max width immagine |

---

## Note e Discrepanze

### Discrepanza neutral/40 — CONFERMATA (2026-04-03)

**Figma** `colors/neutral/40` = `#646568`
**SCSS** `$color_neutral_40` = `#5d5e61` (verificato su `_variables.scss:155`)

I valori non coincidono. Il valore Figma `#646568` è usato in: `atom-label/lighter`, `comp-card/text/lighter`, `base-text/lighter`, `atom-icon/lighter`. Kit HTML è SoT → **aggiornare Figma a `#5d5e61`**.

### Discrepanza primary semantic color — CRITICA (2026-04-03)

**SCSS** `$color_primary_25` = `#03338f` — usato per heading color (`.heading`), `.bg-primary`, link visited, borders attivi.

**Figma** — tutti i token semantici di primo piano usano `#00297a`:
- `atom-button/surface/primary` = `#00297a`
- `comp-intestazione/primary` = `#00297a`
- `base-text/primary` = `#00297a`
- `comp-card/text/primary` = `#00297a`
- `atom-icon/default` = `#00297a`
- `atom-label/primary` = `#00297a`
- `atom-dot/default` = `#00297a`
- `atom-tab/active-indicator/default` = `#00297a`

`#03338f` ≠ `#00297a` — differenza percettibile (circa 3 stop). **Kit HTML è SoT: aggiornare tutti i token semantici primari in Figma da `#00297a` a `#03338f`**, oppure verificare se `#00297a` esiste come token primitivo SCSS non documentato.

### Token Boolean Figma

Diversi token Figma hanno tipo Boolean (`show-2nd-col`, `show-nav-collapsed`, ecc.). Questi non hanno un equivalente SCSS diretto — controllano la visibilità di elementi nel Figma file. Lato codice, la visibilità è gestita tramite classi CSS o attributi HTML.

### Utility PST

| Token Figma | Valore |
|-------------|--------|
| `utility/PST-value` | `17,89€` |
| `utility/PST-full` | `PST 17,89€` |
| `utility/copyright-year` | `2026` |

Questi sono token di contenuto (non di stile), usati per mantenere coerenza del dato nel file Figma.
