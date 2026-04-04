---
chapter: "01-foundations/spacing-and-utilities"
title: "Spacing & Utilities"
status: complete
priority: high
last-updated: "2026-04-04"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk) — spacing da 'UI Library - Poste.it' (Primitives)"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Il sistema di spaziatura estende largamente BS5 con **11 step** di spacing (0–10) vs i 6 default vanilla, introduce rapporti dimensionali extra (Aspect Ratios) e abilita i margini negativi. La documentazione mappa esattamente tali variazioni rispetto allo standard BS5 che funge da engine di base.

---

## Table of Contents

1. [Spacer Scale Estesa](#1-spacer-scale-estesa)
2. [Aspect Ratios Custom](#2-aspect-ratios-custom)
3. [Negative Margins](#3-negative-margins)
4. [Flag Bootstrap (RFS disabilitato)](#4-flag-bootstrap-rfs-disabilitato)
5. [Figma — Spacing Primitives](#5-figma--spacing-primitives)
6. [Delta Kit ↔ Figma](#6-delta-kit--figma)

---

## 1. Spacer Scale Estesa

La variabile base Bootstrap `$spacer` rimane intoccata a `1rem` (16px base).

Tuttavia, il DLS Corporate effettua un grosso **override della mappa `$spacers`**, sostituendo il valore del passo `5` nativo e scalando verticalmente fino al passo `10`.

| Livello | SCSS multiplier | Valore px | Classi Bootstrap generate | Note |
|-------|----------|----|---------------|-------------|
| `0` | ×0 | 0 | `.p-0`, `.m-0`, `.gap-0` | |
| `1` | ×0.25 | **4px** | `.p-1`, `.mb-1`, ecc. | |
| `2` | ×0.5 | **8px** | `.p-2`, `.gap-2`, ecc. | |
| `3` | ×1 | **16px** | `.p-3`, `.py-3`, ecc. | Default padding |
| `4` | ×1.5 | **24px** | `.p-4`, `.my-4`, ecc. | |
| `5` | ×2 | **32px** | `.p-5` | ⚠️ **Override (BS5 vanilla usa 48px)** |
| `6` | ×3 | **48px** | `.py-6` | Solo Corporate |
| `7` | ×4 | **64px** | `.py-7` | Solo Corporate |
| `8` | ×5 | **80px** | `.py-8` | Solo Corporate |
| `9` | ×6 | **96px** | `.py-9` | Solo Corporate |
| `10` | ×7 | **112px** | `.py-10` | Solo Corporate |

> ⚠️ **Attenzione al Livello 5**: In BS5 puro la classe `.p-5` corrisponde a 3rem (48px). Nel DLS Corporate corrisponde a 2rem (32px). `48px` è ora il livello 6.

Questo override impatta tutte le classi di spaziatura: `m-*`, `p-*`, `gap-*`, ecc., per tutti i breakpoint (`m-sm-3`, `p-lg-6`).

---

## 2. Aspect Ratios Custom

Le classi per l' aspect ratio Bootstrap (es `.ratio-16x9`) sono gestite via override completo della mappa `$aspect-ratios`. Questo aggiunge supporto per immagini molto lunghe usate per Hero e Banner, così come card fotografiche "alte" non presenti di default in BS5.

| Class Base | Orientamento | Valore CSS | Riferimento / Uso tipico |
|------------|--------------|------------|------------------------|
| `.ratio-1x1` | Quadrato | `100%` | Avatar, thumbnail, card quadrate |
| `.ratio-2x3` | Portrait netto | `150%` | Card verticali e visual portrait |
| `.ratio-4x3` | Landscape classico | `75%` | Immagini modulo news, standard gallery |
| `.ratio-4x5` | Portrait lieve | `125%` | Card verticali content-driven |
| `.ratio-9x10` | Portrait ultraleggero | `111.1%`| (uso di nicchia) |
| `.ratio-16x9` | Widescreen | `56.25%` | Video player o banner standard intermedio |
| `.ratio-21x9` | Panoramico | `42.85%` | Banner hero ultra-wide |
| `.ratio-21x5` | Header Slim | `23.8%` | Striscia top/intestazione |

Molti di questi (es: `21x5`, `4x5`, `2x3`) sono **aggiunte esclusive** introdotte nel Corporate Kit vs BS5 Vanilla.

---

## 3. Negative Margins

```scss
$enable-negative-margins: true;
```

Questa importante variabile Bootstrap è **attivata** globalmente da `_variables.scss`. Abilita la generazione di tutto lo stack di margin offsetting (margini negativi):
- `.m-n1`, `.m-n2` ... `.m-n10`
- `.mt-n*`, `.pb-n*`, `.mx-n*` e relativi breakpoint `.mt-lg-n5`

Sono fortemente sfruttate nel Kit, solitamente nei componenti di modulo (es: card) per uscire dal perimetro di padding prestabilito o sovrapporsi a blocchi immagine creati. (Es: `mt-n3` usato in componentistica mista hover).

---

## 4. Flag Bootstrap (RFS disabilitato)

```scss
$enable-rfs: false;
```
Bootstrap Responsive Font Sizes (RFS) engine è stato globalmente **spento**. Questo significa che né la tipografia (font-size e line-height) né i margini/paddings si scaleranno automaticamente con breakpoint continui, ma conserveranno staticamente i valori emessi lato token, affidandosi alle definizioni via viewport e SCSS statico.

---

## 5. Figma — Spacing Primitives

La libreria Figma "UI Library - Poste.it" definisce la spaziatura attraverso token di notazione frazionaria:

| Token Figma Primitives | SCSS map equivalenza attesa | Valore effettivo (px) |
|------------------------|---------------------------|----------------------|
| `primitive/spacing/0` | `0` | 0px |
| `primitive/spacing/1-4` | `1` | 4px |
| `primitive/spacing/1-2` | `2` | 8px |
| `primitive/spacing/1` | `3` | 16px |
| `primitive/spacing/3-2` | `4` | 24px |
| `primitive/spacing/2` | `5` | 32px |
| `primitive/spacing/3` | `6` | 48px |
| `primitive/spacing/4` | `7` | 64px |
| `primitive/spacing/5` | `8` | 80px |

Figma utilizza una misurazione che segue la logica del moltiplicatore base (dove "1" = 16px, "2" = 32px), differente dalla scala posizionale index-based di Bootstrap.

Inoltre, esistono in Figma token semantici di macro-layout:
- `global/default-spacer` = 24px (corrisponde in Kit a utility `.gap-4` o `.mb-4`)
- `section/section-spacer` = 48px (usato tra blocchi ampi, `.py-6`)

---

## 6. Delta Kit ↔ Figma

| # | Anomalie Rilevate in Design System Alignment | Tipologia | Stato |
|---|---------------------------------------------|---------|-------|
| 1 | **Spacer index mapping disallineato** | L'audit dello spazio in Figma mostra i design token saltare alcuni index (es. manque di token numerati lineari che equivalgano alla scala fino a SCSS spacer/10, o scale denominate \`BS/spacer/x\` off-by-one a causa dell'introduzione del 24px). | 🔴 Richiede armonizzazione lato nomenclature Figma |
| 2 | **Letter-spacing tokens** | Figma definisce `primitive/typography/letter-spacing/0-6` che non hanno una map index corrispondente netta in root utility variables. | 🟡 Non critico; l'esito reale lato design pare corrispondente |
