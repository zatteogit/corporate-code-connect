---
chapter: "03-components/timeline"
title: "Timeline"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/docs/ui-timeline.shtml"
  - "posteit-digital-corporate/docs/includes/code/code-html-ui-timeline.html"
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss (L2082–2130)"
kit-docs-release:
  - version: "1.0"
    date: "2025-06-16"
    note: "Rilascio iniziale"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

La **timeline** è un elemento grafico e interattivo progettato per rappresentare una sequenza di eventi in ordine cronologico. Presenta uno stile moderno e intuitivo, ottimizzato per la navigabilità. **Supporta esclusivamente card simple** come contenuto degli elementi. Il layout è a doppia colonna (alternata sinistra/destra) su viewport ≥ md, colonna singola su mobile.

---

## Table of Contents

1. [Struttura HTML](#1-struttura-html)
2. [Pattern alternanza sinistra/destra](#2-pattern-alternanza-sinistradestra)
3. [Variabile SSI card_shadow](#3-variabile-ssi-card_shadow)
4. [SCSS — `.timeline`](#4-scss--timeline)
5. [Limitazioni dichiarate dal kit](#5-limitazioni-dichiarate-dal-kit)
6. [Uso in pagina](#6-uso-in-pagina)

---

## 1. Struttura HTML

```html
<div class="container">
  <div class="timeline">
    <ul class="timeline-tree">

      <!--#set var="card_shadow" value=" shadow-none" -->

      <!-- Evento 1: card a destra -->
      <li class="row">
        <div class="col-12 col-md-6 mb-4 tl-element tl-left">
          <!-- vuoto: placeholder per alternanza -->
        </div>
        <div class="col-12 col-md-6 mb-4 tl-element tl-right">
          <!--#include virtual="/dist/includes/object/card-simple-evento-01.shtml" -->
        </div>
      </li>

      <!-- Evento 2: card a sinistra -->
      <li class="row">
        <div class="col-12 col-md-6 mb-4 tl-element tl-left">
          <!--#include virtual="/dist/includes/object/card-simple-evento-01.shtml" -->
        </div>
        <div class="col-12 col-md-6 mb-4 tl-element tl-right">
          <!-- vuoto -->
        </div>
      </li>

      <!-- ... eventi aggiuntivi -->

    </ul>
  </div>
</div>
```

**Classi chiave:**

| Classe | Elemento | Funzione |
|--------|----------|----------|
| `.timeline` | `<div>` | Contenitore principale — definisce la linea verticale via `background` |
| `.timeline-tree` | `<ul>` | Lista degli eventi (margin/padding 0) |
| `.tl-element` | `<div>` | Singolo slot evento (sinistra o destra) |
| `.tl-left` | `<div>` | Slot lato sinistro |
| `.tl-right` | `<div>` | Slot lato destro |

---

## 2. Pattern alternanza sinistra/destra

La timeline alterna le card tra colonna sinistra e colonna destra tramite CSS, **non tramite logica JS**. Il meccanismo è puramente SCSS:

```scss
.timeline {
  & .row:nth-child(odd) .tl-element.tl-left,
  & .row:nth-child(even) .tl-element.tl-right {
    display: none;
  }
}
```

- Nelle righe **dispari** (1ª, 3ª, 5ª…): il `.tl-left` è nascosto → la card appare a **destra**
- Nelle righe **pari** (2ª, 4ª, 6ª…): il `.tl-right` è nascosto → la card appare a **sinistra**

Nel markup **entrambi i div** `.tl-left` e `.tl-right` devono essere sempre presenti in ogni `<li>`: uno sarà vuoto, l'altro conterrà la card. Il CSS `display:none` gestisce la visibilità.

**Su mobile** (`< md`): entrambe le colonne collassano a `col-12` — le card si impilano verticalmente, la logica di alternanza scompare.

---

## 3. Variabile SSI card_shadow

Il template della timeline imposta una variabile SSI prima delle card:

```html
<!--#set var="card_shadow" value=" shadow-none" -->
```

Questa variabile è letta dai template delle card SSI incluse, per **rimuovere il box-shadow** dalle card quando sono inserite nella timeline. La classe ` shadow-none` (con spazio iniziale per concatenazione) viene iniettata nella classe della card.

> **Nota:** le card incluse nella timeline devono supportare la variabile `card_shadow`. Le card di tipo `card-simple-evento-01.shtml` lo supportano per design.

---

## 4. SCSS — `.timeline`

**File:** `_base-element.scss` L2082–2130

```scss
.timeline {
  // Linea verticale: striscia blu primaria da 2px
  background: linear-gradient(#03338F, #03338F) no-repeat 0/2px 100%;

  & .tl-element {
    position: relative;
    display: flex;

    // Card senza background nella timeline
    & .card:not(.card-bg) {
      background: none;
    }

    & .card {
      margin-left: 2px;  // allineamento rispetto alla linea

      & .card-body {
        margin-top: -1.75rem;  // riduce il gap tra marker e card
      }
    }

    // Marker puntino sulla linea temporale
    &::before {
      border-radius: 50%;
      display: inline-block;
      content: " ";
      border: 6.5px solid #03338F;
      background-color: #03338F;
      position: absolute;
      top: -6px;
      left: 7px;  // centrato rispetto alla linea (2px)
    }
  }

  // Lista senza stili
  &>.timeline-tree {
    margin: 0;
    padding: 0;
  }

  // Alternanza: riga dispari → nascondi .tl-left
  & .row:nth-child(odd) .tl-element.tl-left,
  // Alternanza: riga pari → nascondi .tl-right
  & .row:nth-child(even) .tl-element.tl-right {
    display: none;
  }
}
```

### Linea verticale

Implementata come `background` gradient sul `.timeline`: `linear-gradient(#03338F, #03338F) no-repeat 0/2px 100%`. Produce una striscia verticale blu `$color_primary_25` (#03338F) larga 2px, alta 100% dell'elemento, ancorata a sinistra (`0`).

### Marker dot

Il pseudo-elemento `::before` su ogni `.tl-element` disegna un cerchio pieno blu di 13px (6.5px border + background) posizionato in `absolute` a `top:-6px, left:7px`, centrato sulla striscia verticale.

---

## 5. Limitazioni dichiarate dal kit

Dalla documentazione ufficiale (`ui-timeline.shtml`):

> "Il supporto è esteso unicamente alle **card simple**."

Le card supportate nella timeline sono:
- `card-simple-evento-01.shtml` ✅ (confermata dall'esempio markup)
- Altre varianti card-simple (es. `card-simple-01`, `card-simple-comunicato`) — da verificare caso per caso

**Card non supportate:** card-download, card-icon, card-portrait — non testate nella timeline.

---

## 6. Uso in pagina

La timeline è categorizzata come **"Asset Cross"** nella documentazione del kit — è un componente trasversale usabile in molteplici contesti di pagina (pagine istituzionali, rendiconti storici, sezioni "storia aziendale").

**Pagine di riferimento:** nessuna pagina esemplificativa indicata nella docs del kit al momento del rilascio.

**Wrapping tipico in pagina:**
```html
<section class="section">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-12">
          <!-- content-heading.separator opzionale -->
          <div class="content-heading separator">
            <h2 class="heading fw-medium">La nostra storia</h2>
          </div>
        </div>
        <div class="col-12">
          <!-- TIMELINE -->
          <div class="timeline">
            <ul class="timeline-tree">
              <!-- eventi... -->
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```
