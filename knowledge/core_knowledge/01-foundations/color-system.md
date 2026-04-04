---
chapter: "01-foundations/color-system"
title: "Color System"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_utilities.scss
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk) — variabili da 'UI Library - Poste.it' (Theme collection)"
figma-read: "2026-04-03 — variabili lette via MCP Figma desktop (node 4292:29517)"
---

## Sommario

La palette del DS Corporate è organizzata in **7 famiglie cromatiche** (neutral, primary, secondary, green, orange, red, overlay) più un colore outline. Le variabili seguono una numerazione tonale (0 = scuro, 100 = chiaro) coerente con Material Design 3. I token semantici (background, testo, bordi, icon) mappano su questi primitivi.

---

## Table of Contents

- [Brand colors](#brand-colors)
- [Palette primitiva (variabili SCSS)](#palette-primitiva-variabili-scss)
- [Semantic mapping — usi principali](#semantic-mapping--usi-principali)
- [Classi di background](#classi-di-background)
- [Colori componenti](#colori-componenti)
- [Figma — struttura token colore](#figma--struttura-token-colore)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Brand colors

| Ruolo | Token SCSS | Hex | Note |
|-------|-----------|-----|------|
| **Blu Poste (primario default)** | `$color_primary_33` | `#0047bb` | colore principale CTA, link, icon |
| **Giallo Poste (secondario default)** | `$color_secondary_87` | `#eedc00` | accento, selezione testo, icon-round-yellow |
| **Blu scuro (heading/bg)** | `$color_primary_25` | `#03338f` | `.heading`, `.bg-primary` |

---

## Palette primitiva (variabili SCSS)

### Neutral

| Variabile | Hex | Uso principale |
|-----------|-----|----------------|
| `$color_neutral_0` | `#000000` | — |
| `$color_neutral_10` | `#1a1c1e` | body text, headings |
| `$color_neutral_20` | `#2f3337` | testo scuro alternativo |
| `$color_neutral_30` | `#46474a` | testo contenuto (.content, .card-text) |
| `$color_neutral_40` | `#5d5e61` | testo secondario, .caption contestuale |
| `$color_neutral_60` | `#909194` | testo disabilitato / placeholder |
| `$color_neutral_80` | `#c6c6c9` | bordi leggeri |
| `$color_neutral_90` | `#e2e2e6` | `$border-color` — bordi default |
| `$color_neutral_95` | `#f3f3f3` | sfondo alternativo |
| `$color_neutral_97` | `#f5f5f7` | `.bg-neutral`, sfondo sezioni alternate |
| `$color_neutral_98` | `#fafafa` | sfondo quasi-bianco |
| `$color_neutral_99` | `#fdfdfd` | `$color_base` — sfondo base body |
| `$color_neutral_100` | `#ffffff` | bianco puro, dark mode testo |

> **Nota:** la scala salta i toni 50 e 70. Non sono definiti nel kit.

### Primary (Blu Poste)

| Variabile | Hex | Uso |
|-----------|-----|-----|
| `$color_primary_20` | `#00297a` | — |
| `$color_primary_25` | `#03338f` | `.heading` color, `.bg-primary`, titoli importanti |
| `$color_primary_33` | `#0047bb` | link default, CTA, icon primaria — **primario default** |
| `$color_primary_50` | `#4270e4` | link hover/focus |
| `$color_primary_60` | `#c5cee1` | — **primario basic** (toni chiari) |
| `$color_primary_90` | `#dae2ff` | sfondo accent leggero |
| `$color_primary_95` | `#eef0ff` | `.bg-primary-light` |
| `$color_primary_97` | `#f2f8ff` | icon-round-cyan background |

### Secondary (Giallo Poste)

| Variabile | Hex | Uso |
|-----------|-----|-----|
| `$color_secondary_87` | `#eedc00` | **secondario default** — selezione testo, `.bg-primary-accent`, icon-round-yellow bg |
| `$color_secondary_90` | `#f2e865` | — |
| `$color_secondary_95` | `#fff47e` | icon-round-yellow background (più chiaro) |

### Green (Success)

| Variabile | Hex | Uso |
|-----------|-----|-----|
| `$color_green_40` | `#006d36` | icon success, testo stato positivo |
| `$color_green_60` | `#00a751` | — |
| `$color_green_90` | `#ccebc3` | sfondo success leggero |
| `$color_green_95` | `#eff9ec` | sfondo success molto leggero |

### Orange (Evidence / Warning)

| Variabile | Hex | Uso |
|-----------|-----|-----|
| `$color_orange_20` | `#703a00` | — |
| `$color_orange_40` | `#df7400` | icon warning / evidenza |
| `$color_orange_90` | `#ffdcc3` | sfondo warning leggero |
| `$color_orange_95` | `#fff0e5` | sfondo warning molto leggero |

### Red (Error)

| Variabile | Hex | Uso |
|-----------|-----|-----|
| `$color_red_40` | `#ba1b1b` | icon error, testo errore |
| `$color_red_90` | `#ffdad4` | sfondo error leggero |
| `$color_red_95` | `#ffe9e5` | sfondo error molto leggero |

### Overlay e speciali

| Variabile | Valore | Uso |
|-----------|--------|-----|
| `$color_base` | `#fdfdfd` | sfondo body (= neutral_99) |
| `$color_overlay_light_80` | `#ffffffcc` (80% opacity) | overlay chiaro su visual |
| `$color_overlay_light_90` | `#ffffffe6` (90% opacity) | overlay chiaro denso |
| `$color_outline_onlight` | `#E47701` | focus ring su sfondo chiaro (arancio accessibilità) |

---

## Semantic mapping — usi principali

### Testo

| Contesto | Token | Hex |
|----------|-------|-----|
| Body default | `$color_neutral_10` | `#1a1c1e` |
| Testo contenuto (`.content`, `.card-text`) | `$color_neutral_30` | `#46474a` |
| Testo secondario (`.text_neutral_40`) | `$color_neutral_40` | `#5d5e61` |
| Titoli di sezione (`.heading`) | `$color_primary_25` | `#03338f` |
| Caption (`.caption`) | `$color_neutral_30` | `#46474a` |
| Caption contestuale (`.contextual-object .caption`) | `$color_neutral_40` | `#5d5e61` |
| Link default | `$color_primary_33` | `#0047bb` |
| Link hover/focus | `$color_primary_50` | `#4270e4` |
| Headings dark mode | `$color_neutral_100` | `#ffffff` |

### Sfondi

| Classe / contesto | Token | Hex |
|------------------|-------|-----|
| Body bg | `$color_base` | `#fdfdfd` |
| `.bg-primary` | `$color_primary_25` | `#03338f` |
| `.bg-primary-accent` | `$color_secondary_87` | `#eedc00` |
| `.bg-primary-light` | `$color_primary_95` | `#eef0ff` |
| `.bg-neutral` | `$color_neutral_97` | `#f5f5f7` |
| Sezioni alternate (section bg) | `$color_neutral_97` | `#f5f5f7` |
| Selezione testo | `$color_secondary_87` | `#eedc00` |

### Bordi

| Contesto | Token | Hex |
|----------|-------|-----|
| Bordi default (`$border-color`) | `$color_neutral_90` | `#e2e2e6` |
| Bordi form input | `$color_neutral_30` | `#46474a` |
| Content evidence (left border) | `$color_primary_25` | `#03338f` |
| Focus outline | `$color_outline_onlight` | `#E47701` |

---

## Classi di background

Definite in `_base-element.scss`:

```scss
.bg-primary        { background-color: $color_primary_25 !important; }   // blu scuro
.bg-primary-accent { background-color: $color_secondary_87 !important; }  // giallo
.bg-primary-light  { background-color: $color_primary_95 !important; }    // blu chiarissimo
.bg-neutral        { background-color: $color_neutral_97 !important; }    // grigio chiarissimo
```

Usate sui moduli: es. `<section class="section bg-neutral-97">` — nota che nel HTML del sito la classe è `bg-neutral-97` (Bootstrap utility generata da `$color_neutral_97`), non `.bg-neutral`. Le due classi coesistono.

---

## Colori componenti

### Icon colors

| Classe | Fill | Background |
|--------|------|------------|
| `.icon-primary` | `$color_primary_33` (#0047bb) | — |
| `.icon-success` | `$color_green_40` (#006d36) | — |
| `.icon-warning` | `$color_orange_40` (#df7400) | — |
| `.icon-error` | `$color_red_40` (#ba1b1b) | — |

### Icon round backgrounds

| Classe | Background |
|--------|-----------|
| `.icon-round-yellow` | `$color_secondary_95` (#fff47e) |
| `.icon-round-cyan` | `$color_primary_97` (#f2f8ff) |
| `.icon-round-blue` | `$color_primary_33` (#0047bb) |

### List arrow marker

| Contesto | Colore |
|----------|--------|
| `.list-arrow` bullet | `$color_secondary_87` (#eedc00) |
| `.fs-extrasmall ul li` bullet | `$color_neutral_20` (#2f3337) |

---

## Figma — struttura token colore

### Architettura a due livelli

Il sistema colore Figma è strutturato in due layer (ereditati da "UI Library - Poste.it"):

```
Primitives collection
  └── colors/neutral/{n}   (valori raw hex)
  └── colors/primary/{n}
  └── colors/secondary/{n}
  …

Theme collection (semantic)
  └── semantic/color/neutral/{n}   → riferimento a Primitives
  └── semantic/color/primary/{n}
  └── semantic/color/interaction/default/…
  …
```

### Token semantici Figma trovati

**Neutral (Theme collection — da "UI Library - Poste.it"):**
`semantic/color/neutral/10`, `/30`, `/40`, `/60`, `/80`, `/90`, `/95`, `/96`, `/97`, `/99`, `/100`

**Interaction (Theme collection):**
- `semantic/color/interaction/default/icon/neutral`
- `semantic/color/interaction/default/label/neutral`
- `semantic/color/interaction/default/border/neutral`

> I token `semantic/color/primary/*` e `semantic/color/secondary/*` non sono stati recuperati per limite API, ma la struttura è analoga.

---

## Delta Kit ↔ Figma

| # | Area | Kit (SCSS) | Figma | Direzione fix | Priorità |
|---|------|-----------|-------|---------------|----------|
| 1 | **neutral/40 hex** | `$color_neutral_40: #5d5e61` (SCSS) | `colors/neutral/40` = **#646568** (Figma) — ✅ **CONFERMATO via MCP 2026-04-03** | ⚠️ discrepanza reale confermata. SCSS ha #5d5e61, Figma ha #646568. Kit HTML è SoT → **aggiornare Figma a #5d5e61** | 🔴 alta |
| 2 | **Primary semantic color** | SCSS: `$color_primary_25` = **#03338f** — usato su headings, `.bg-primary` | Figma: `atom-button/surface/primary`, `comp-intestazione/primary`, `base-text/primary`, `comp-card/text/primary`, `atom-icon/default` = tutti **#00297a** | ⚠️ discrepanza critica: #03338f (SCSS) ≠ #00297a (Figma). Sono due blu diversi (~3 stop di luminosità). Kit HTML è SoT → **aggiornare tutti i token semantici Figma a #03338f** | 🔴 alta |
| 3 | neutral/97 border card | SCSS: `$color_neutral_97` — non verificato | Figma: `colors/neutral/97` = **#f5f5f7** = `comp-card/border/default` | ✅ confermato — allineato | 🟢 bassa |
| 4 | neutral/90 separator | SCSS: `$color_neutral_90` — non verificato | Figma: `colors/neutral/90` = **#e2e2e6** = `atom-separator/default` | ✅ confermato — allineato | 🟢 bassa |
| 5 | neutral/100 bianco | SCSS: `$white` = #ffffff | Figma: `colors/neutral/100` = **#ffffff** = `comp-card/surface/default`, `body/background/default` | ✅ allineato | 🟢 bassa |
| 6 | neutral/10 nero | SCSS: `$black` / `$color_neutral_10` | Figma: `colors/neutral/10` = **#1a1c1e** = `atom-label/default`, `comp-card/text/darker` | ✅ allineato | 🟢 bassa |
| 7 | `$color_outline_onlight` | `#E47701` (arancio focus) | Non trovato come token Figma nelle variabili lette | Verificare se in Figma il focus state usa questo valore o un altro | 🔴 alta (accessibilità) |
| 8 | Overlay colors | `$color_overlay_light_80/90` (white con opacity) | Figma: `atom-button/surface/transparent` = **#ffffff99** — un token overlay trovato | Verificare altri usi overlay; aggiungere token mancanti in Figma | 🟡 media |
| 9 | `$color_primary_60` | `#c5cee1` — "primario basic" | Non trovato nei token Figma letti | Verificare se è usato attivamente; se sì, aggiungere come primitivo Figma | 🟢 bassa |
| 10 | Colori stato `atom-pill/positive` | SCSS: `$color_green_*` (4 toni) | Figma: `atom-pill/positive` = **#006d36** — trovato un token status | Verificare la suite completa green/orange/red in Figma | 🟡 media |
| 11 | brand/giallo-poste | SCSS: `$color_secondary_87` = #eedc00 | Figma: `colors/brand/giallo-poste` = **#eedc00** = `comp-intestazione/separator`, `atom-button/surface/accent`, `comp-visual/surface/accent` | ✅ allineato | 🟢 bassa |
