---
chapter: "01-foundations/border-radius"
title: "Border Radius"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

Il sistema di border-radius del DS Corporate definisce **6 variabili SCSS** che sovrascrivono i default Bootstrap 5, copre la scala da angoli quasi netti (4px) fino a pill (50rem), e mappa 4 token Figma primitivi (`corner/*`). I componenti principali usano `$border-radius-lg` (16px) come valore dominante.

---

## Table of Contents

- [Variabili SCSS](#variabili-scss)
- [Valori in rem e px](#valori-in-rem-e-px)
- [Mapping semantico — quando si usa quale](#mapping-semantico--quando-si-usa-quale)
- [Utilizzo nei componenti](#utilizzo-nei-componenti)
- [Token Figma primitivi](#token-figma-primitivi)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Variabili SCSS

Definite in `_variables.scss` come override Bootstrap 5 (`$border-radius*`):

```scss
// _variables.scss — sezione "Customizing of border radius"
$border-radius:      .25rem;   // 4px  — angoli quasi netti
$border-radius-sm:   .5rem;    // 8px  — arrotondamento leggero
$border-radius-lg:   1rem;     // 16px — arrotondamento medio (dominante)
$border-radius-xl:   1.5rem;   // 24px — arrotondamento generoso
$border-radius-xxl:  2rem;     // 32px — arrotondamento ampio
$border-radius-pill: 50rem;    // pill — completamente arrotondato
```

> **Nota:** Bootstrap 5 default usa `$border-radius: .375rem` (6px). Il Corporate sovrascrive a `.25rem` (4px) — angoli più netti del bootstrap standard.

---

## Valori in rem e px

| Variabile SCSS | Valore rem | Valore px | Token Figma |
|----------------|-----------|-----------|-------------|
| `$border-radius` | 0.25rem | 4px | — (nessun corrispondente diretto) |
| `$border-radius-sm` | 0.5rem | 8px | `corner/rounded` (8px) |
| `$border-radius-lg` | 1rem | 16px | `corner/smooth` (16px) |
| `$border-radius-xl` | 1.5rem | 24px | — (non presente in Figma) |
| `$border-radius-xxl` | 2rem | 32px | `corner/full` (32px) |
| `$border-radius-pill` | 50rem | ~800px | — (si approssima a cerchio) |
| *(implicito 0)* | 0 | 0px | `corner/straight` (0px) |

---

## Mapping semantico — quando si usa quale

### `$border-radius` — 4px
Angoli quasi netti. Usato per elementi inline e piccoli widget:
- Badge, tag, etichette piccole
- Tooltip, popover
- `.badge` Bootstrap (default override)

### `$border-radius-sm` — 8px
Arrotondamento leggero. Usato per:
- Campi form (`.form-control`, `.form-select`)
- Bottoni secondari (partial — vedi sezione bottoni)
- Tab, pill-nav sottili

```scss
// Esempio da _base-element.scss
-webkit-border-radius: 0.5rem 0.5rem 0 0;
border-radius: 0.5rem 0.5rem 0 0;  // top-only su slider/pannelli
```

### `$border-radius-lg` — 16px — DOMINANTE
Il valore più usato nel sistema. Assegnato a:
- **Card** — `$card-border-radius: $border-radius-lg` (da `_variables.scss`)
- **Content pills** — `$content-pills-border-radius: $border-radius-lg`
- Pannelli offcanvas, modal, accordion (top corners)
- Immagini in card

```scss
// _variables.scss
$card-border-radius:          $border-radius-lg;       // 16px
$content-pills-border-radius: $border-radius-lg;       // 16px
```

### `$border-radius-xl` — 24px
Usato raramente. Non assegnato a variabili semantiche di componente nel kit attuale — disponibile per uso diretto.

### `$border-radius-xxl` — 32px
Arrotondamento ampio. Usato per:
- **Bottoni** — `--bs-btn-border-radius: #{$border-radius-xxl}` (tutti i `.btn`)
- Chip, content-pills con look a pill-wide
- Elementi di navigazione primaria

```scss
// _base-element.scss
--bs-btn-border-radius: #{$border-radius-xxl};  // 32px — tutti i btn
```

### `$border-radius-pill` — 50rem
Completamente arrotondato (semicerchio). Usato per:
- `.icon-round` — `border-radius: 50%` (cerchio perfetto via percentuale, non pill)
- Badge "pill" speciali
- Indicatori circolari

> **Distinzione:** `.icon-round` usa `border-radius: 50%` (non `$border-radius-pill`) per garantire il cerchio indipendentemente dal box-sizing.

---

## Utilizzo nei componenti

Ricognizione dei valori hardcoded e tramite variabile nei file SCSS:

| Componente | Border-radius usato | Variabile/valore |
|------------|-------------------|-----------------|
| Card | 16px | `$border-radius-lg` |
| Card (top-only, slider) | 8px top | `.5rem .5rem 0 0` (hardcoded) |
| Bottoni (`.btn`) | 32px | `$border-radius-xxl` |
| Content pills | 16px | `$border-radius-lg` |
| Icon round | cerchio | `50%` |
| Modal / pannelli | 16px (top) | `1rem 1rem 0 0` (hardcoded) |
| Form input | 8px | `0.5rem` (hardcoded) |
| Progress bar / indicatori | cerchio | `140px` / `50%` |
| Accordion | 0 | reset a 0 |
| Navbar/table varianti | 0 | reset a 0 |

---

## Token Figma primitivi

Dalla raccolta del placeholder (token `corner/*` nel file Figma corporate):

| Token Figma | Valore | SCSS corrispondente | Classe Bootstrap utility |
|-------------|--------|---------------------|--------------------------|
| `corner/straight` | 0px | — (nessuna variabile esplicita 0) | `.rounded-0` |
| `corner/rounded` | 8px | `$border-radius-sm` | `.rounded-sm` |
| `corner/smooth` | 16px | `$border-radius-lg` | `.rounded-lg` |
| `corner/full` | 32px | `$border-radius-xxl` | `.rounded-xxl` |

> **Nota:** Il token Figma `corner/smooth` (16px) è usato anche come `comp-card/border/corner` — confermando che `$border-radius-lg` è il valore card canonico.

I token Figma `search_design_system` non erano accessibili alla data di questa scan. I valori sopra sono ricavati dalle note del placeholder + coerenza con i valori SCSS.

---

## Delta Kit ↔ Figma

| # | Area | Kit (SCSS) | Figma | Direzione fix | Priorità |
|---|------|-----------|-------|---------------|----------|
| 1 | `$border-radius` base | 0.25rem (4px) | Nessun token `corner/xs` o simile | Aggiungere token `corner/xs: 4px` in Figma oppure documentare che 4px non è usato nei componenti visivi | 🟡 media |
| 2 | `$border-radius-xl` | 1.5rem (24px) | Nessun token corrispondente | Verificare se 24px è effettivamente usato nel kit — se no, variabile rimuovibile o da non esporre | 🟡 media |
| 3 | `$border-radius-pill` | 50rem | Nessun token `corner/pill` | Bassa urgenza — `.rounded-pill` Bootstrap disponibile; aggiungere token se usato in componenti | 🟢 bassa |
| 4 | Bottoni — radius 32px | `$border-radius-xxl` | Verificare che i componenti button in Figma usino `corner/full` (32px) | Se Figma usa valore diverso → allineare | 🔴 alta |
| 5 | Card — radius 16px | `$border-radius-lg` | `corner/smooth` = 16px — coerente | Nessuna azione richiesta | 🟢 bassa |
| 6 | `.icon-round` | `50%` (cerchio) | Da verificare — probabilmente `border-radius: 50%` in Figma | Se Figma usa `corner/full` (32px) invece di 50% → divergenza su elementi non-quadrati | 🟡 media |
| 7 | Valori hardcoded | Diversi file usano `0.5rem`, `1rem 1rem 0 0`, `8px`, `140px` senza variabile | Token non referenziati in Figma | Refactoring: sostituire gli hardcoded con variabili SCSS corrispondenti | 🟡 media |
