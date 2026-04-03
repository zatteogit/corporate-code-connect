---
chapter: "03-components/form-components"
title: "Form Components"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss (L2256–2530)"
figma-source: "UI-Library---Corporate — Page: Componenti ⚙️ — Frame: form"
figma-nodes:
  page-components: "2203:3156"
  frame-form: "7525:124771"
---

## Sommario

I form component del DS Corporate estendono Bootstrap 5 con override SCSS minimi ma precisi. Lo stile adottato è **underline-only**: gli input usano solo il bordo inferiore (nessun bordo su tre lati), no border-radius, sfondo trasparente. Gli stati (focus, valid, invalid, disabled, read-only) sono codificati tramite classi Bootstrap (`is-valid`, `is-invalid`) e stili SCSS custom. Il Figma include anche il componente `form/input` completo con 60 varianti (content × status × prefix).

---

## Table of Contents

1. [Label — `.form-label`](#1-label--form-label)
2. [Input text — `.form-control`](#2-input-text--form-control)
3. [Textarea — `.form-control:is(textarea)`](#3-textarea--form-controlistextarea)
4. [Select — `.form-select`](#4-select--form-select)
5. [Checkbox e Radio — `.form-check-input`](#5-checkbox-e-radio--form-check-input)
6. [Input group — `.input-group`](#6-input-group--input-group)
7. [Search input — `.input-search`](#7-search-input--input-search)
8. [Token colore per stato](#8-token-colore-per-stato)
9. [Figma — varianti e node IDs](#9-figma--varianti-e-node-ids)
10. [Delta Kit ↔ Figma](#10-delta-kit--figma)

---

## 1. Label — `.form-label`

```scss
.form-label {
  margin-bottom:  0.25rem;       // 4px
  color:          $color_neutral_40;
  font-weight:    $font-weight-normal;  // 400
  font-size:      0.875rem;      // 14px
  line-height:    1.5;
}

// Disabled
.form-label.disabled {
  color: $color_neutral_60;
}
```

**Stato valid/invalid** — la label riceve un'icona SVG a sinistra:

```scss
.form-label.is-valid {
  color: $color_green_40;
  background-image: url(input-state-success.svg);
  background-repeat: no-repeat;
  background-position: left center;
  padding-left: 1.5rem;
}

.form-label.is-invalid {
  color: $color_red_40;
  background-image: url(input-state-error.svg);
  padding-left: 1.5rem;
}
```

```html
<label class="form-label" for="input-nome">Nome</label>
<label class="form-label is-invalid" for="input-email">Email</label>
```

---

## 2. Input text — `.form-control`

### Stile base (shared con `.form-select`)

```scss
.form-control,
.form-select {
  color:            $color_neutral_10;
  border-color:     $color_neutral_60;
  background-color: transparent;

  &:focus {
    border-width:  0 0 2px 0;
    border-color:  $color_primary_33;  // #0047bb
  }

  &:disabled {
    background-color:     $color_neutral_100;
    border-bottom-style:  dashed;
    border-bottom-color:  $color_neutral_80;
    border-bottom-width:  2px;
    color:                $color_neutral_60;
    cursor:               not-allowed;
  }
}
```

### Specifico tipo `input` (non-textarea)

```scss
.form-control:not(textarea) {
  border-width:    0 0 1px 0;    // solo bordo inferiore
  border-radius:   0;             // no arrotondamento
  height:          2.5rem;        // 40px
  padding:         0.375rem 0.5rem;
}
```

**Markup:**
```html
<div class="mb-3">
  <label class="form-label" for="input1">Nome</label>
  <input type="text" class="form-control" id="input1" placeholder="Inserisci il nome">
</div>

<!-- Con stato valid -->
<div class="mb-3">
  <label class="form-label is-valid" for="input2">Email</label>
  <input type="email" class="form-control is-valid" id="input2">
</div>

<!-- Con stato invalid -->
<div class="mb-3">
  <label class="form-label is-invalid" for="input3">Password</label>
  <input type="password" class="form-control is-invalid" id="input3">
  <div class="invalid-feedback">Campo obbligatorio</div>
</div>
```

> **Nota:** `.is-valid` e `.is-invalid` su `.form-control` rimuovono le icone Bootstrap di default (`background-image: none; padding-right: inherit`). L'icona di stato è sulla **label**, non nel campo.

---

## 3. Textarea — `.form-control:is(textarea)`

La textarea usa il **bordo completo** (a differenza dell'input underline-only):

```scss
.form-control:is(textarea) {
  // default: bordo 1px su tutti i lati (eredita Bootstrap)
  // no override border-width qui

  &:focus,
  &.is-valid,
  &.is-invalid {
    border-width: 2px;      // bordo 2px su tutti i lati
  }

  &:disabled {
    border-style: dashed;
    border-color: $color_neutral_80;
    border-width: 2px;
  }
}
```

```html
<div class="mb-3">
  <label class="form-label" for="textarea1">Messaggio</label>
  <textarea class="form-control" id="textarea1" rows="4"
            placeholder="Inserisci il testo…"></textarea>
</div>
```

---

## 4. Select — `.form-select`

```scss
.form-select {
  border-width:  0 0 1px 0;   // underline-only (come input)
  border-radius: 0;
  height:        2.5rem;       // 40px
  padding:       0.375rem 2.25rem 0.375rem 0.5rem;  // spazio destra per la freccia

  &:disabled {
    background-image: url("...chevron in grigio $color_neutral_60...");
  }

  &.is-valid {
    background-image: url("...chevron in $color_green_40...");
  }

  &.is-invalid {
    background-image: url("...chevron in $color_red_40...");
  }
}
```

```html
<div class="mb-3">
  <label class="form-label" for="select1">Categoria</label>
  <select class="form-select" id="select1">
    <option value="">Seleziona…</option>
    <option value="1">Opzione 1</option>
    <option value="2">Opzione 2</option>
  </select>
</div>
```

---

## 5. Checkbox e Radio — `.form-check-input`

```scss
.form-check-input {
  width:  1.125rem;  // 18px
  height: 1.125rem;

  &[type=checkbox] { background-size: cover; }
  &[type=radio]    { background-size: 0.75rem; }

  // Default (no validation class)
  &:not(.is-invalid, .is-valid) {
    background-color: $color_neutral_100;
    border-color:     $color_primary_33;
  }

  // Focus: no box-shadow (rimosso default Bootstrap)
  &:focus, &:focus-visible { box-shadow: none; }
}
```

### Stato checked

| Tipo | Stato | BG | Border | Custom image |
|------|-------|----|----|--------------|
| Radio | checked, valid | `$color_neutral_100` | `$color_primary_33` | Dot SVG `fill="#0047bb"` |
| Radio | checked, invalid | `$color_neutral_100` | `$color_red_40` | Dot SVG `fill="#ba1b1b"` |
| Radio | checked, valid-state | `$color_neutral_100` | `$color_green_40` | Dot SVG `fill="#006d36"` |
| Checkbox | checked, default | `$color_primary_33` | `$color_primary_33` | Checkmark Bootstrap |
| Checkbox | checked, invalid | `$color_red_40` | `$color_red_40` | Checkmark Bootstrap |
| Checkbox | checked, valid | `$color_green_40` | `$color_green_40` | Checkmark Bootstrap |

**Label validation:** quando `.form-check-input.is-invalid`, la `.form-check-label` adiacente riceve `color: $color_red_40` (tramite selettore `~`).

```html
<!-- Checkbox -->
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="check1">
  <label class="form-check-label" for="check1">Accetto i termini</label>
</div>

<!-- Radio group -->
<div class="form-check">
  <input class="form-check-input" type="radio" name="gruppo1" id="radio1">
  <label class="form-check-label" for="radio1">Opzione A</label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="gruppo1" id="radio2" checked>
  <label class="form-check-label" for="radio2">Opzione B</label>
</div>

<!-- Con errore di validazione -->
<div class="form-check">
  <input class="form-check-input is-invalid" type="checkbox" id="check-req">
  <label class="form-check-label" for="check-req">Campo obbligatorio</label>
</div>
```

**Figma:** il frame `form` in Componenti include `type=checkboxes` (2 varianti: horizontal/vertical) e `type=radio` (2 varianti).

---

## 6. Input group — `.input-group`

Pattern Bootstrap per prefisso/suffisso testuale o bottone accanto all'input:

```scss
.input-group {
  .input-group-text,
  .input-group-addon {
    border-radius: 0;
    border-width:  0 0 1px 0;     // underline-only, coerente con input
    border-color:  $color_neutral_60;
    background-color: transparent;

    button {
      border: none;
      padding: 0;
      background-color: transparent;
      display: flex;
      align-items: center;
    }

    &.disabled {
      background-color:     $color_neutral_100;
      border-bottom-style:  dashed;
      border-bottom-color:  $color_neutral_80;
      border-bottom-width:  2px;
      color:                $color_neutral_60;
    }
  }
}
```

```html
<!-- Input con prefisso icona (es. ricerca) -->
<div class="input-group">
  <span class="input-group-text">
    <span class="icon"><svg><!-- #025a-search-m --></svg></span>
  </span>
  <input type="text" class="form-control form-control-lg input-search"
         placeholder="Cerca nel sito…">
</div>
```

---

## 7. Search input — `.input-search`

Variante specificamente dimensionata per i campi di ricerca:

```scss
.form-control-lg.input-search {
  min-height: calc(1.5em + 1rem + calc(var(--bs-border-width) * 2) + 0.125rem);
  // Bootstrap form-control-lg con aggiustamento altezza (+2px)
}
```

Questa classe è usata nel campo di ricerca della Fedbar/navbar e nella pagina Cerca.

---

## 8. Token colore per stato

| Stato | Colore testo/icona | Colore bordo | Token |
|-------|--------------------|--------------|-------|
| Default | `$color_neutral_10` | `$color_neutral_60` | — |
| Focus | `$color_neutral_10` | `$color_primary_33` | `#0047bb` |
| Valid | `$color_green_40` | `$color_green_40` | `#006d36` |
| Invalid | `$color_red_40` | `$color_red_40` | `#ba1b1b` |
| Disabled | `$color_neutral_60` | `$color_neutral_80` dashed | — |
| Read-only | _(Bootstrap default)_ | _(Bootstrap default)_ | — |

---

## 9. Figma — varianti e node IDs

**Pagina:** Componenti ⚙️ (`2203:3156`) → Frame `form` (`7525:124771`)

Il frame `form` include 60 varianti del componente `form/input` lungo due assi:

| Asse | Valori |
|------|--------|
| `content` | `placeholder`, `value` |
| `status` | `default`, `focus`, `error`, `valid`, `warning`, `disabled`, `read-only` |
| `prefix` | (varie combinazioni) |

**Node IDs noti (da API Figma):**

| Variante | Node ID |
|----------|---------|
| content=placeholder, status=default | `7525:124817` (supporting-text) |
| content=value, status=default | `7525:124816` (value) |
| type=checkboxes, orientation=horizontal | _(frame form)_ |
| type=checkboxes, orientation=vertical | _(frame form)_ |
| type=radio, orientation=horizontal | _(frame form)_ |
| type=radio, orientation=vertical | _(frame form)_ |

**Stili tipografici form (da API Figma):**

| Stile | Node | Font | Size | Weight |
|-------|------|------|------|--------|
| `asset-specific/input/label` | `7527:10656` | Inter | — | — |
| `asset-specific/input/placeholder` | `7536:49940` | Inter | — | — |
| `asset-specific/input/supporting-text` | `7525:124817` | Inter | — | — |
| `asset-specific/input/value` | `7525:124816` | Inter | — | — |

---

## 10. Delta Kit ↔ Figma

| # | Area | Kit SCSS | Figma | Azione |
|---|------|---------|-------|--------|
| 1 | Input underline-only | ✅ `border-width: 0 0 1px 0` | ✅ Confermato dal frame form | Allineato |
| 2 | Stato `warning` | ❌ Non presente nello SCSS (solo `is-valid` / `is-invalid`) | ✅ Presente in Figma come status=warning | Da implementare con token `$color_amber_*` o equivalente |
| 3 | Stato `read-only` | ❌ Non esplicito nello SCSS (si usa Bootstrap default) | ✅ Presente in Figma (status=read-only) | Aggiungere stile SCSS dedicato: bordo tratteggiato + colore neutro |
| 4 | Supporting text | ❌ Non presente nello SCSS come elemento esplicito | ✅ Figma ha `supporting-text` sotto l'input | Aggiungere `.form-text` custom con stile dedicato |
| 5 | Checkbox/Radio sizing | `1.125rem` (18px) | Da verificare | Verificare con inspector Figma |
| 6 | `input-group-addon` | ✅ Custom rispetto a Bootstrap | ❓ Verificare se in Figma esistono input con prefisso | Da verificare |
