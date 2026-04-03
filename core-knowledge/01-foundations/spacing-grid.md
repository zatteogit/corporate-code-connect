---
chapter: "01-foundations/spacing-grid"
title: "Spacing & Grid"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/vendor/bootstrap/scss/_variables.scss
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk) — spacing da 'UI Library - Poste.it' (Primitives)"
figma-read: "2026-04-03 — variabili lette via MCP Figma desktop (node 4292:29517)"
---

## Sommario

Il sistema di spaziatura estende BS5 con **11 step** (0–10) vs i 6 default. La griglia è **Bootstrap 5 puro** senza override: 12 colonne, gutter 1.5rem, 6 breakpoint standard. I margini negativi sono abilitati. RFS è disabilitato.

---

## Table of Contents

- [Spacer Scale](#spacer-scale)
- [Aspect Ratios](#aspect-ratios)
- [Griglia Bootstrap 5](#griglia-bootstrap-5)
- [Breakpoint](#breakpoint)
- [Container max-widths](#container-max-widths)
- [Negative margins](#negative-margins)
- [Figma — spacing primitives](#figma--spacing-primitives)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Spacer Scale

`$spacer: 1rem` (16px base).

Il kit **override** la mappa BS5 sostituendo il valore del passo 5 e aggiungendo passi 6–10:

| Passo | Multiplo | px | Classe esempi | BS5 default |
|-------|----------|----|---------------|-------------|
| `0` | ×0 | 0 | `.p-0`, `.m-0`, `.gap-0` | 0 |
| `1` | ×0.25 | 4px | `.p-1`, `.mb-1` | 4px |
| `2` | ×0.5 | 8px | `.p-2`, `.gap-2` | 8px |
| `3` | ×1 | 16px | `.p-3`, `.py-3` | 16px |
| `4` | ×1.5 | 24px | `.p-4`, `.my-4` | 24px |
| `5` | ×2 | **32px** | `.p-5` | ~~48px~~ — **override** |
| `6` | ×3 | 48px | `.py-6` | — non esiste |
| `7` | ×4 | 64px | `.py-7` | — |
| `8` | ×5 | 80px | `.py-8` | — |
| `9` | ×6 | 96px | `.py-9` | — |
| `10` | ×7 | 112px | `.py-10` | — |

> ⚠️ **Differenza importante rispetto a BS5 vanilla**: il passo `5` vale 32px nel kit (×2) vs 48px (×3) in Bootstrap 5 standard. Chiunque lavori con entrambi deve prestare attenzione.

```scss
// _variables.scss — override completo della mappa
$spacer: 1rem;
$spacers: (
  0: 0,
  1: $spacer * .25,   // 4px
  2: $spacer * .5,    // 8px
  3: $spacer,         // 16px
  4: $spacer * 1.5,   // 24px
  5: $spacer * 2,     // 32px  ← BS5 ha 3rem/48px
  6: $spacer * 3,     // 48px
  7: $spacer * 4,     // 64px
  8: $spacer * 5,     // 80px
  9: $spacer * 6,     // 96px
  10: $spacer * 7     // 112px
);
```

Le utility classes generate: `.p-{n}`, `.px-{n}`, `.py-{n}`, `.pt-{n}`, `.pb-{n}`, `.ps-{n}`, `.pe-{n}`, `.m-{n}`, `.mx-{n}`, `.my-{n}`, `.mt-{n}`, `.mb-{n}`, `.ms-{n}`, `.me-{n}`, `.gap-{n}`, `.row-gap-{n}`, `.column-gap-{n}` per tutti gli step 0–10 e tutti i breakpoint.

---

## Aspect Ratios

Definite in `_variables.scss`, usate con le utility `.ratio-*`:

```scss
$aspect-ratios: (
  "1x1":  100%,
  "2x3":  calc(3 / 2 * 100%),   // portrait
  "4x3":  calc(3 / 4 * 100%),
  "4x5":  calc(5 / 4 * 100%),
  "9x10": calc(10 / 9 * 100%),
  "16x9": calc(9 / 16 * 100%),  // widescreen
  "21x9": calc(9 / 21 * 100%),  // ultrawide
  "21x5": calc(5 / 21 * 100%)   // banner orizzontale
);
```

---

## Griglia Bootstrap 5

**Nessun override** nel kit — griglia BS5 standard.

| Parametro | Valore |
|-----------|--------|
| Colonne | 12 |
| Gutter width | `1.5rem` (24px) |
| Container padding | `1.5rem` (= gutter) — lato sinistro e destro |
| Row columns max | 6 |

```scss
// Da Bootstrap — NON override nel kit
$grid-columns:       12;
$grid-gutter-width:  1.5rem;
$container-padding-x: $grid-gutter-width;  // 1.5rem
```

---

## Breakpoint

Standard Bootstrap 5 — nessun override:

| Nome | Min-width | Uso tipico |
|------|-----------|-----------|
| `xs` | 0 | Mobile portrait |
| `sm` | 576px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 992px | Desktop small |
| `xl` | 1200px | Desktop |
| `xxl` | 1400px | Desktop large |

Prefix classi responsive: `.col-sm-`, `.col-md-`, `.col-lg-`, `.col-xl-`, `.col-xxl-` (+ tutti i utility prefix: `-sm-`, `-md-`, ecc.).

Breakpoint più usati nel kit HTML:
- `col-lg-4` / `col-lg-8` — layout foglia 2 colonne (da 992px)
- `col-md-6` — griglia a 2 colonne da tablet
- `d-none d-lg-block` — visibilità condizionale

---

## Container max-widths

Standard Bootstrap 5 — nessun override:

| Breakpoint | Container max-width | Padding | Content width |
|------------|--------------------|---------|--------------:|
| xs (< 576px) | 100% fluido | 24px | variabile |
| sm (≥ 576px) | 540px | 24px | 492px |
| md (≥ 768px) | 720px | 24px | 672px |
| lg (≥ 992px) | 960px | 24px | 912px |
| xl (≥ 1200px) | 1140px | 24px | 1092px |
| xxl (≥ 1400px) | 1320px | 24px | 1272px |

> Il sito usa prevalentemente breakpoint `lg` e `xl` come target desktop.

---

## Negative margins

```scss
$enable-negative-margins: true;
```

Abilita le utility `.m-n{n}`, `.mx-n{n}`, `.mt-n{n}`, ecc. per tutti i passi 1–10. Usate ad esempio nei componenti card per compensare il padding del container (`m-n3`).

---

## Figma — spacing primitives

Token dalla libreria condivisa "UI Library - Poste.it" (collezione Primitives):

| Token Figma | Note |
|-------------|------|
| `primitive/spacing/0` | = 0 |
| `primitive/spacing/1-4` | step frazionario (prob. 4px = ×0.25) |
| `primitive/spacing/1-2` | step frazionario (prob. 8px = ×0.5) |
| `primitive/spacing/1` | step base (prob. 16px = ×1) |
| `primitive/spacing/3-2` | step frazionario (prob. 24px = ×1.5) |
| `primitive/spacing/2` | (prob. 32px = ×2) |
| `primitive/spacing/3` | (prob. 48px = ×3) |
| `primitive/spacing/4` | (prob. 64px = ×4) |
| `primitive/spacing/5` | (prob. 80px = ×5) |
| `primitive/spacing/6` | (prob. 96px = ×6) |

> I valori px sono inferiti dalla convenienza con il kit SCSS ma **non verificati** — i valori reali Figma richiedono apertura del file. Da verificare in sessione con accesso variabili.

Figma usa una **notazione frazionaria** (`1-2` = ½, `1-4` = ¼, `3-2` = 1½) invece dei numeri interi di Bootstrap. Questo schema è più granulare ma il mapping concettuale è lo stesso.

**Letter-spacing** — trovati anche token `primitive/typography/letter-spacing/0`, `/1`, `/4`, `/6` — corrispondono ai valori usati in `_typography.scss` (0.036px, 0.042px, 0.048px, 0.054px, 0.16px).

---

## Delta Kit ↔ Figma

> **Lettura Figma del 2026-04-03** — variabili lette via MCP Figma desktop (node 4292:29517).

### Tabella di equivalenza spacer SCSS ↔ Figma (CONFERMATA)

| SCSS `$spacers` key | SCSS valore | Figma token | Figma valore | Allineato? |
|---------------------|-------------|-------------|--------------|------------|
| `0` | 0px | `BS/spacer/0` | 0px | ✅ |
| `1` | 4px | `BS/spacer/1` | 4px | ✅ |
| `2` | 8px | `BS/spacer/2` | 8px | ✅ |
| `3` | 16px | `BS/spacer/3` | 16px | ✅ |
| `4` | 24px | *(nessun BS/spacer/4 in Figma)* | — | ⚠️ |
| `5` | 32px | `BS/spacer/5` | **24px** | ❌ off-by-one |
| `6` | 48px | `BS/spacer/6` | **32px** | ❌ off-by-one |
| `7` | 64px | `BS/spacer/7` | **48px** | ❌ off-by-one |
| `8` | 80px | — | — | Solo SCSS |
| `9` | 96px | — | — | Solo SCSS |
| `10` | 112px | — | — | Solo SCSS |

**Conclusione:** a partire da spacer/4, Figma è sfasato di un passo rispetto a SCSS. In Figma manca `BS/spacer/4` = 24px, e tutti gli step successivi scorrono di uno. I valori semantici (`global/default-spacer` = 24px, `section/section-spacer` = 48px) corrispondono invece correttamente agli usi in SCSS.

### Token semantici di spaziatura confermati

| Token Figma | Valore | Uso |
|-------------|--------|-----|
| `global/default-spacer` | 24px | gap standard tra elementi nei moduli |
| `section/section-spacer` | 48px | padding tra sezioni di pagina |
| `BS/container/margin` | 12px | margine laterale container su mobile |
| `BS/container/min-width` | 960px | breakpoint min container |
| `BS/container/max-width` | 960px | max-width container |
| `BS/viewport/min-width` | 992px | breakpoint lg Bootstrap |
| `BS/viewport/max-width` | 1199px | breakpoint xl Bootstrap |
| `BS/grid/gutter` | 24px | gutter colonne griglia |
| `BS/grid/column-count` | 12 | numero colonne |
| `BS/col/4` | 320px | larghezza colonna 4/12 |
| `BS/col-inner/3` | 216px | larghezza interna colonna 3/12 |
| `BS/col-inner/4` | 296px | larghezza interna colonna 4/12 |

### Delta punti aperti

| # | Area | Kit (SCSS) | Figma | Direzione fix | Priorità |
|---|------|-----------|-------|---------------|----------|
| 1 | **Spacer off-by-one** | SCSS spacer/4=24px, /5=32px, /6=48px, /7=64px | Figma: spacer/5=24px, /6=32px, /7=48px — scala sfasata di un passo | Aggiungere `BS/spacer/4`=24 in Figma, rinumerare o allineare la sequenza | 🔴 alta |
| 2 | Spacer/8–10 | SCSS: /8=80px, /9=96px, /10=112px | Non presenti in Figma | Aggiungere solo se usati attivamente — bassa priorità | 🟢 bassa |
| 3 | Grid confermata | BS5 standard: 12 col, gutter 24px, max-width 960px, lg ≥992px | ✅ Tutti i token grid confermati in Figma | Allineato — nessun fix necessario | 🟢 bassa |
| 4 | Letter-spacing | 5 valori in `_typography.scss` | Figma ha `primitive/typography/letter-spacing/0–6` — da mappare 1:1 | Documentare la tabella di equivalenza in typography.md | 🟡 media |
| 5 | Aspect ratios | 8 ratio definiti in SCSS | Non trovati token Figma | Verificare se i componenti Figma usano constraint corretti per immagini | 🟢 bassa |
