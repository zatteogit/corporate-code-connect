---
chapter: "03-components/intestazione-fascia"
title: "Intestazione Fascia"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/includes/object/content-evidence-01.html
  - posteit-digital-corporate/dist/includes/object/tabelle.html
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata pagina Componenti letto via MCP Figma desktop"
figma-nodes:
  pagina-componenti-id: "2203:3156"
  section-intestazione: "8004:126199"
  comp-intestazione-fascia: "2572:2491"
  variant-center-no-bg-full: "2837:9438"
  variant-left-no-bg-full: "2837:9508"
  variant-left-bg-full: "2637:346"
  variant-left-no-bg-mini: "2637:456"
  variant-left-no-bg-tabs: "2886:16921"
  variant-left-no-bg-dropdown: "3759:36480"
  atom-intestazione-tab-item: "2886:16902"
---

## Summary

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

`comp-intestazione-fascia` è il componente di intestazione di sezione trasversale al DS Corporate. Appare quasi in tutti i moduli (tabelle, cardset, content-evidence, intro-boxed, lancio, ecc.) per titolare visivamente una sezione di pagina. È composto da un separatore decorativo giallo (`$color_secondary_87`, 3rem × 0.5rem) + label opzionale `.caption` + titolo `.heading`. Sei varianti coprono allineamento (left/center), presenza di sfondo, e tipo (full / mini / tabs / dropdown).

## Table of Contents

- [Struttura HTML](#struttura-html)
- [Varianti](#varianti)
- [SCSS — `.separator` e `.content-heading`](#scss--separator-e-content-heading)
- [Figma — varianti e node IDs](#figma--varianti-e-node-ids)
- [Token Figma confermati](#token-figma-confermati)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Struttura HTML

### Variante standard (full, left, no background)

```html
<div class="content-heading separator">
    <span class="caption">Label sovra-titolo</span>
    <h2 class="heading fw-medium">Titolo della sezione</h2>
</div>
```

### Variante centrata

```html
<div class="content-heading separator text-center">
    <span class="caption">Label</span>
    <h2 class="heading fw-medium">Titolo centrato</h2>
</div>
```

### Variante mini (solo separatore + titolo, senza caption)

```html
<div class="content-heading separator">
    <h3 class="heading fw-medium">Titolo mini</h3>
</div>
```

### Con sfondo (used in fascia colorata)

Nessuna classe aggiuntiva sul `.content-heading` — il background è definito dal wrapper `.section-wrap` o da `.bg-primary` applicato esternamente.

**Regola semantica:** la caption (`<span class="caption">`) è sempre `uppercase + semibold + letter-spacing 1px` per effetto del token `label/caption`. Il `.heading` usa `.fw-medium` (500) tranne nei titoli display dove può essere `.fw-semibold` (600).

---

## Varianti

| Variante Figma | Allineamento | Has-background | Tipo | Uso tipico |
|----------------|-------------|----------------|------|------------|
| `alignment=center, has-background=false, type=full` | center | no | full | Moduli hero, intro di sezione centrata |
| `alignment=left, has-background=false, type=full` | left | no | full | Cardset, tabelle, content-evidence |
| `alignment=left, has-background=true, type=full` | left | sì | full | Fasce colorate (bg-primary, bg-neutral) |
| `alignment=left, has-background=false, type=mini` | left | no | mini | Intestazioni secondarie (h3), sotto-sezioni |
| `alignment=left, has-background=false, type=tabs` | left | no | tabs | Sezioni con tab navigation (`.atom-intestazione-tab-item`) |
| `alignment=left, has-background=false, type=dropdown` | left | no | dropdown | Sezioni con selezione dropdown |

---

## SCSS — `.separator` e `.content-heading`

**File:** `dist/assets/core/scss/dls/_base-element.scss`

### `.separator` (linea decorativa gialla)

```scss
.separator {
  position: relative;
  padding-top: 1.5rem;  // spazio sopra per far vedere il separatore

  // Allineamento LEFT (default)
  &:not(.text-center) {
    &:after {
      // pseudo-element: larghezza 3rem, altezza 0.5rem, top 0, left 0
      // colore: $color_secondary_87 (#eedc00)
      @include pseudo-elements-obj(3rem, 0.5rem, 0, auto, 0, auto, $color_secondary_87, 0, false);
    }
  }

  // Allineamento CENTER
  &.text-center {
    &:after {
      // stesso elemento ma centrato orizzontalmente
      @include pseudo-elements-obj(3rem, 0.5rem, 0, auto, 0, auto, $color_secondary_87, 0, true);
    }
  }
}
```

Il separatore è un `::after` pseudo-element posizionato in `position: absolute` in cima all'elemento. Dimensioni: **48px × 8px** (3rem × 0.5rem), colore `$color_secondary_87` = `#eedc00`.

### `.content-heading`

```scss
.content-heading {
  & .heading {
    margin-bottom: 0;
  }

  & .caption {
    display: block;
    margin-bottom: 0.25rem;  // 4px tra caption e titolo
  }
}
```

---

## Figma — varianti e node IDs

**Pagina:** Componenti ⚙️ (`2203:3156`) → section intestazione (`8004:126199`) → `comp-intestazione-fascia` (`2572:2491`)

| Simbolo | Node ID | Variante |
|---------|---------|----------|
| alignment=center, has-background=false, type=full | `2837:9438` | Intestazione centrata |
| alignment=left, has-background=false, type=full | `2837:9508` | Intestazione sinistra standard |
| alignment=left, has-background=true, type=full | `2637:346` | Intestazione su sfondo |
| alignment=left, has-background=false, type=mini | `2637:456` | Intestazione mini |
| alignment=left, has-background=false, type=tabs | `2886:16921` | Intestazione con tabs |
| alignment=left, has-background=false, type=dropdown | `3759:36480` | Intestazione con dropdown |

Atom tab: `.atom-intestazione-tab-item` (`2886:16902`) — singolo tab item.

---

## Token Figma confermati

| Token | Valore | Uso |
|-------|--------|-----|
| `comp-intestazione/separator` | `#eedc00` | Colore separatore giallo (`= $color_secondary_87`) |
| `comp-intestazione/primary` | `#00297a`* | Colore titolo |
| `comp-intestazione/lighter` | `#46474a` | Colore caption / testo secondario |
| `comp-intestazione/default` | `#ffffff` | Colore testo su sfondo scuro |

*⚠️ #00297a (Figma) ≠ #03338f (SCSS `$color_primary_25`) — vedi discrepanza primary in design-tokens.md

---

## Delta Kit ↔ Figma

| # | Area | Kit (SCSS/HTML) | Figma | Direzione fix | Priorità |
|---|------|-----------------|-------|---------------|----------|
| 1 | Separatore colore | `$color_secondary_87` = #eedc00 | `comp-intestazione/separator` = #eedc00 | ✅ allineato | 🟢 bassa |
| 2 | Titolo colore | `$color_primary_25` = #03338f | `comp-intestazione/primary` = #00297a | ⚠️ discrepanza — aggiornare Figma a #03338f | 🔴 alta |
| 3 | Variante tabs | `.atom-intestazione-tab-item` — da verificare nel kit HTML | Figma ha tab-item come atom | Verificare se esiste componente HTML corrispondente | 🟡 media |
| 4 | Variante dropdown | Non trovata nel kit HTML come variante dell'intestazione | Figma ha type=dropdown | Verificare se implementata o solo Figma | 🟡 media |
| 5 | Separatore dimensioni | 3rem × 0.5rem (48px × 8px) | `comp-intestazione/separator` nel design context | Verificare dimensioni nel design context Figma | 🟢 bassa |
