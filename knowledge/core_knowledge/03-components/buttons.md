---
chapter: "03-components/buttons"
title: "Buttons"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/includes/object/content-evidence-01.html
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata pagina Componenti letto via MCP Figma desktop"
figma-nodes:
  pagina-componenti-id: "2203:3156"
  section-buttons: "9362:11195"
  standard-button-frame: "4408:11912"
  pill-button-frame: "8209:87193"
---

## Summary

Il DS Corporate estende Bootstrap 5 con un set custom di varianti button. I bottoni sono definiti tramite CSS custom properties Bootstrap (`--bs-btn-*`) override in `_base-element.scss`. Esistono due frame Figma: `standard-button` (bottone rettangolare/pill con testo) e `pill-button` (bottone compatto stile pill). Lato SCSS le classi sono `.btn-primary`, `.btn-primary-accent`, `.btn-primary-basic`, `.btn-secondary`, `.btn-tertiary`, `.btn-link`, più i modificatori `.btn-icon`, `.btn-cta`, `.btn-sm`.

## Table of Contents

- [Anatomia base](#anatomia-base)
- [Dimensioni (size)](#dimensioni-size)
- [Varianti (tipo)](#varianti-tipo)
- [Modificatori strutturali](#modificatori-strutturali)
- [Contenitore](#contenitore)
- [Stato disabled](#stato-disabled)
- [Matrice di Integrazione CTA (Marzo 2026)](#matrice-di-integrazione-cta-marzo-2026)
- [Figma — varianti e node IDs](#figma--varianti-e-node-ids)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Anatomia base

**File SCSS:** `_base-element.scss` linea 1327+

```scss
.btn {
  --bs-btn-font-size: 1.25rem;      // 20px
  --bs-btn-font-weight: 600;        // semibold
  --bs-btn-line-height: 1.5;
  --bs-btn-padding-x: 0.875rem;     // 14px (+2px border)
  --bs-btn-padding-y: 0.375rem;     // 6px (+2px border)
  --bs-btn-border-width: 2px;
  --bs-btn-border-radius: $border-radius-xxl;  // pill shape
  height: 2.875rem;                 // 46px
  text-wrap: nowrap;
  transition: none;
  overflow: hidden;
}
```

---

## Dimensioni (size)

| Classe | Altezza | Font-size | Padding-x | Padding-y | btn-cta width |
|--------|---------|-----------|-----------|-----------|---------------|
| default | 46px | 20px (1.25rem) | 14px | 6px | 46px |
| `.btn-sm` | 38px | 16px (1rem) | 12px | 6px | 38px |

---

## Varianti (tipo)

### `.btn-primary` — Bottone primario pieno

```html
<a href="#" class="btn btn-icon btn-primary">
    <span class="icon"><!-- svg --></span>
    Testo CTA
</a>
```

| Stato | bg | colore | border |
|-------|----|----|--------|
| default | `$color_primary_25` (#03338f) | white | `$color_primary_25` |
| hover | `$color_primary_50` (#4270e4) | white | `$color_primary_50` |
| active | `$color_primary_25` | white | `$color_primary_25` |
| disabled | transparent | `$color_neutral_80` | transparent |

---

### `.btn-primary-accent` — Bottone accent giallo

```html
<a href="#" class="btn btn-icon btn-sm btn-primary-accent">
    <span class="icon"><!-- svg --></span>
    Lorem ipsum
</a>
```

| Stato | bg | colore | border |
|-------|----|----|--------|
| default | `$color_secondary_87` (#eedc00) | `$color_primary_25` | `$color_secondary_87` |
| hover | `$color_secondary_95` | `$color_primary_50` | `$color_secondary_95` |
| active | `$color_secondary_90` | `$color_primary_25` | `$color_secondary_90` |

Icona: fill `$color_primary_25` default, `$color_primary_50` su hover.

---

### `.btn-primary-basic` — Bottone primario light

| Stato | bg | colore | border |
|-------|----|----|--------|
| default | `$color_primary_60` (#c5cee1) | `$color_primary_25` | `$color_primary_60` |
| hover | `$color_neutral_100` | `$color_primary_50` | `$color_neutral_100` |
| active | `$color_neutral_100` | `$color_primary_60` | `$color_neutral_100` |

---

### `.btn-secondary` — Bottone outline

| Stato | bg | colore | border |
|-------|----|----|--------|
| default | transparent | `$color_primary_25` | `$color_primary_25` |
| hover | `$color_primary_50` | white | `$color_primary_50` |
| active | `$color_primary_50` | `$color_primary_25` | `$color_primary_50` |

---

### `.btn-tertiary` — Bottone ghost

| Stato | bg | colore | border |
|-------|----|----|--------|
| default | transparent | `$color_primary_25` | transparent |
| hover | transparent | `$color_primary_50` | `$color_primary_50` |
| active | transparent | `$color_primary_50` | `$color_primary_50` |

Ha effetto `.ripple` con `border-color: $color_primary_50`.

---

### `.btn-link` — Link testuale

```html
<a href="#" class="btn btn-icon btn-link">
    Leggi di più
    <span class="icon"><!-- arrow-forward --></span>
</a>
```

| Stato | comportamento |
|-------|---------------|
| default | no border, no bg, testo `$color_primary_25` |
| hover | `text-decoration: underline`, colore `$color_primary_50` |
| disabled | colore `$color_neutral_80`, no underline |

`--bs-btn-padding-x: 0` — nessun padding orizzontale.

---

## Modificatori strutturali

### `.btn-icon` — Bottone con icona + testo

```html
<a href="#" class="btn btn-icon btn-primary">
    <span class="icon"><svg>...</svg></span>
    Testo
</a>
```

```scss
&.btn-icon {
  display: inline-flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 0.25rem;  // 4px tra icona e testo
}
```

### `.btn-cta` — Bottone icona quadrato

```html
<a href="#" class="btn btn-cta btn-primary" aria-label="Vai alla pagina">
    <span class="icon"><svg>...</svg></span>
</a>
```

```scss
&.btn-cta {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: 2.875rem;  // 46px (stesso dell'altezza → quadrato)
  padding-x: auto;
  padding-y: auto;
}
// Con .btn-sm: width 2.375rem (38px)
```

---

## Contenitore

`.btn-container` — wrapper per gruppi di button:

```html
<div class="btn-container btn-container-left">
    <a class="btn btn-icon btn-primary">...</a>
    <a class="btn btn-icon btn-secondary">...</a>
</div>
```

```scss
.btn-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;  // 8px tra i bottoni

  &.btn-container-center { justify-content: center; }
  &.btn-container-left   { flex-direction: row; }
  &.btn-container-right  { flex-direction: row-reverse; }
}
```

---

## Stato disabled

```html
<a href="#" class="btn btn-icon btn-primary disabled" aria-disabled="true">
    <span class="icon"><!-- svg --></span>
    Testo
</a>
```

```scss
&[disabled], &.disabled {
  --bs-btn-disabled-color: $color_neutral_80;
  --bs-btn-disabled-bg: transparent;
  --bs-btn-disabled-border-color: transparent;
  cursor: not-allowed;
  pointer-events: auto;  // rimane clickable per mostrare cursor not-allowed
}
```

Icona disabled: `fill: $color_neutral_80`.

**Pagination:** i button disabilitati nella paginazione hanno `border-color: $color_neutral_80` (override specifico).

---

## Matrice di Integrazione CTA (Marzo 2026)

*Fonte: matrice funzionale `CTA nei moduli Hugo.xlsx` (Marzo 2026).*

In fase di authoring sul CMS (Hugo), la piattaforma supporta la libera configurazione delle CTA per quasi tutti i moduli editoriali, potendo sceglierne sia il **Tipo** (Variante CSS) che l'**Icona**.

**Tipologie di pulsante consentite in configurazione:**
- `primary` (.btn-primary)
- `primary-accent` (.btn-primary-accent)
- `primary-basic` (.btn-primary-basic)
- `secondary` (.btn-secondary)
- `tertiary` (.btn-tertiary)
- `link` (.btn-link)

**Icone integrabili (a destra o sinistra della label):**
- Nessuna icona
- Allegato
- Calendario
- Download
- Freccia destra
- Play

Tutti i moduli base (Accordion, Banner, Timeline, Evento, ecc.) permettono la selezione di ognuno di questi parametri, garantendo flessibilità ai redattori (spesso il default iniziale proposto è *primary*).

---

## Figma — varianti e node IDs

**Pagina:** Componenti ⚙️ (`2203:3156`) → section buttons (`9362:11195`)

### `standard-button` (`4408:11912`) — Bottone standard

Assi: `type` × `size` × `state`

| type | size | node ID default |
|------|------|-----------------|
| primary | large | `4408:11913` |
| primary | default | `4408:11918` |
| primary-transparent | large | `4408:11953` |
| primary-transparent | default | `4408:11958` |
| primary-accent | large | `4408:11973` |
| primary-accent | default | `4408:11978` |
| secondary | large | `4408:11993` |
| secondary | default | `4408:11998` |

Stati per ogni combinazione: `state=default`, `state=hover`, `state=disabled`.

> **Naming Figma vs SCSS:**
> - Figma `type=primary-transparent` = SCSS `.btn-tertiary` (outline trasparente)
> - Figma `type=secondary` = SCSS `.btn-secondary` (outline con bordo)

### `pill-button` (`8209:87193`) — Bottone pill

| type | node ID default |
|------|-----------------|
| primary | `8172:62802` |
| primary-transparent | `8172:62817` |
| primary-accent | `8172:62832` |
| secondary | `8172:62847` |
| secondary-lighter | `8209:182525` |
| tertiary | `8172:62862` |

---

## Delta Kit ↔ Figma

| # | Area | Kit (SCSS) | Figma | Direzione fix | Priorità |
|---|------|-----------|-------|---------------|----------|
| 1 | `btn-primary` bg color | `$color_primary_25` = #03338f | Figma `type=primary` usa `atom-button/surface/primary` = #00297a | ⚠️ discrepanza primary color — aggiornare Figma | 🔴 alta |
| 2 | Naming primary-transparent | SCSS: `.btn-tertiary` | Figma: `type=primary-transparent` | Naming diverso — documentare equivalenza | 🟡 media |
| 3 | `btn-primary-basic` | Presente in SCSS | Non trovato in Figma come variante di `standard-button` | Verificare se esiste con altro nome o aggiungere in Figma | 🟡 media |
| 4 | Size naming | SCSS: default (46px) + btn-sm (38px) | Figma: size=large (46px) + size=default (38px) | ⚠️ naming invertito: Figma "default"=38px = SCSS "sm". Documentare per evitare confusione | 🔴 alta |
| 5 | `pill-button` vs `standard-button` | SCSS non distingue pill da standard — solo border-radius xxl su tutti | Figma ha due frame separati | I due frame Figma sono probabilmente varianti dello stesso componente — documentare come tali | 🟡 media |
| 6 | `btn-link` | Presente in SCSS | Non trovato esplicitamente in Figma standard-button | Verificare se Figma ha variante link | 🟡 media |
