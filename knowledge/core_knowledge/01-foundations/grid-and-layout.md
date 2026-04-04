---
chapter: "01-foundations/grid-and-layout"
title: "Grid, Containers & Breakpoints"
status: complete
priority: high
last-updated: "2026-04-04"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/vendor/bootstrap/scss/_variables.scss
  - posteit-digital-corporate/dist/pages/index.shtml
  - posteit-digital-corporate/dist/pages/foglia-customerexp.shtml
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS usa la griglia in modo nativo senza override distruttivi.

Il Design System Corporate di Poste Italiane adotta la **griglia Bootstrap 5 standard** come fondazione per il layout: 12 colonne, gutter `1.5rem` (24px), e 6 breakpoint classici. Nessuna variabile fondamentale della griglia viene alterata dal DLS Corporate. Il layout in produzione sfrutta appieno `.container`, le classi responsive usate in Figma e il sistema di offset.

---

## Table of Contents

1. [Breakpoints](#1-breakpoints)
2. [Colonne e Gutter](#2-colonne-e-gutter)
3. [Container Max-Widths](#3-container-max-widths)
4. [Esempi di Griglia in Produzione](#4-esempi-di-griglia-in-produzione)
5. [Delta Kit ↔ Figma](#5-delta-kit--figma)

---

## 1. Breakpoints

I breakpoint sono quelli di default di Bootstrap 5, **invariati** nel DLS Corporate:

| Breakpoint | Prefisso classe | Soglia minima | Uso tipico |
|------------|----------------|---------------|-----------|
| Extra small | `xs` (nessun prefisso) | 0 | Mobile portrait |
| Small | `sm` | 576px | Mobile landscape |
| Medium | `md` | 768px | Tablet |
| Large | `lg` | 992px | Desktop small |
| Extra large | `xl` | 1200px | Desktop |
| Extra extra large | `xxl` | 1400px | Desktop large |

La variabile SCSS `$grid-breakpoints` rimane immutata. Nel kit HTML e in `_base-element.scss`, i breakpoint più usati come target design sono:
- `lg` (≥992px) per innescare layout multi-colonna complessi (es. 2 colonne sfalsate per foglie).
- `md` (≥768px) per le griglie card semplici.

---

## 2. Colonne e Gutter

**Nessun override** nel kit — la griglia usa i valori BS5 nativi.

| Parametro | Valore |
|-----------|--------|
| `grid-columns` | 12 |
| `grid-gutter-width` | `1.5rem` (24px base 16px) |
| `container-padding-x` | `1.5rem` (= gutter, 24px per lato) |
| `grid-row-columns` | 6 |

Le righe usano di default `g-0` (nessun gutter aggiuntivo) a meno di esplicita dichiarazione contraria. Molto frequente è l'uso dell'utility Bootstrap **`g-4`** sui row per avere una spaziatura orizzontale e verticale tra le card/moduli parificata. `g-4` corrisponde a `$spacer * 1.5`, cioè 24px.

```html
<div class="row g-4"> <!-- 24px di spacing orizzontale e verticale -->
```

---

## 3. Container Max-Widths

I container responsivi guidano la larghezza massima della pagina. Il DLS non effettua modifiche qui:

| Breakpoint | Max-width container (`.container`) | Padding per lato |
|------------|------------------------------------|------------------|
| sm | 540px | 24px |
| md | 720px | 24px |
| lg | 960px | 24px |
| xl | 1140px | 24px |
| xxl | 1320px | 24px |

Tutte le pagine del kit (e in produzione su AEM/Hugo) usano un wrapping `<div class="container">` standard. Il layout **non usa** `container-fluid`. Significa che la larghezza massima assoluta del contenuto del sito Corporate Poste.it è di **1320px**.

---

## 4. Esempi di Griglia in Produzione

### Layout a colonna centrale (Foglie e Articoli)

Per articoli di lettura e foglie legali (ex. `foglia-customerexp.shtml`), si usa spesso un costrutto con offset per centrare 8/12 colonne, garantendo la line-length ottimale per la lettura:

```html
<div class="container">
  <div class="row">
    <!-- Occupa 12 col su mobile, da >992px occupa 8 col ed è centrato -->
    <div class="col-12 col-lg-8 offset-lg-2">
      <div class="row g-4">
        <div class="col-12">...</div>
      </div>
    </div>
  </div>
</div>
```

### Griglia divisa netta (Visual object, Evidence)

Per moduli con splitting netto 50/50 (immagine/testo affiancati):

```html
<div class="row g-0">
  <div class="col-12 col-md-6">...</div>
  <div class="col-12 col-md-6">...</div>
</div>
```

Il `g-0` elimina il gutter interno così che le immagini fillino fluidamente tutto lo spazio a loro disposizione senza bordi bianchi al centro.

### Layout con Carousel o Fullwidth sfalsati

```html
<!-- La singola sezione prende 10 col da desktop in su, offset di 1 -->
<div class="col-12 offset-xl-1 col-xl-10">
  <!-- Componente -->
</div>
```

---

## 5. Delta Kit ↔ Figma

| # | Sottosistema | Kit (fonte di verità) | Figma | Stato Allineamento |
|---|-------------|-----------------------|-------|--------------------|
| 1 | **Breakpoints** | 6 (xs/sm/md/lg/xl/xxl) | ✅ Confermati nell'inspector | Completamente allineato |
| 2 | **Gutter** | `1.5rem` (24px) | ✅ Token `BS/grid/gutter` (24px) | Completamente allineato |
| 3 | **Container** | max-width `1320px` (xxl) | ⚠️ Figma usa viewport max 1440px in design, ma frame interni ristretti. | 🟡 Da accertarsi in UI final tuning (nessun impatto dev) |
| 4 | **Colonne** | 12 | ✅ Token `BS/grid/column-count` (12) | Completamente allineato |
