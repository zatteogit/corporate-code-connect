---
chapter: "03-components/accordion"
title: "Accordion"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/docs/ui-accordion.shtml"
  - "posteit-digital-corporate/docs/includes/code/code-html-ui-accordion.html"
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss (L2108–2145)"
kit-docs-release:
  - version: "1.2.1"
    date: "2026-04-03"
    note: "Aggiunta classe .content interna all'accordion-body (non impatta se posto direttamente su .accordion-body)"
  - version: "1.2"
    date: "2026-02-12"
    note: "Aggiornamento spaziature, sfondo e gestione focus (solo CSS)"
  - version: "1.0"
    date: "2025-06-16"
    note: "Rilascio iniziale"
---

## Sommario

L'**accordion** è un componente Bootstrap 5 per mostrare/nascondere sezioni di contenuto in modo collassabile. Il design system Poste Italiane sovrascrive gli stili Bootstrap nativi con spaziature, colori e gestione del focus propri. Il contenuto dell'`accordion-body` **deve essere racchiuso in un `.content`** (obbligatorio da v1.2.1).

---

## Table of Contents

1. [Struttura HTML](#1-struttura-html)
2. [Stati e classi](#2-stati-e-classi)
3. [SCSS — override Bootstrap](#3-scss--override-bootstrap)
4. [Accessibilità — test ufficiali](#4-accessibilità--test-ufficiali)
5. [Gerarchia heading in pagina](#5-gerarchia-heading-in-pagina)
6. [Bug noti e limitazioni](#6-bug-noti-e-limitazioni)
7. [Release history](#7-release-history)

---

## 1. Struttura HTML

```html
<div class="accordion" id="accordionExample">

  <!-- Voce 1 — aperta di default -->
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne">
        Bandi di Gara
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show"
         data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <div class="content">
          <p>Contenuto della voce aperta.</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Voce 2 — chiusa di default -->
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo">
        Esiti di Gara
      </button>
    </h2>
    <div id="collapseTwo" class="accordion-collapse collapse"
         data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <div class="content">
          <p>Contenuto della voce chiusa.</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Voce 3 -->
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree">
        Codice Etico
      </button>
    </h2>
    <div id="collapseThree" class="accordion-collapse collapse"
         data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <div class="content">
          <p>Contenuto della terza voce.</p>
        </div>
      </div>
    </div>
  </div>

</div>
```

**Regola `data-bs-parent`:** quando `data-bs-parent="#accordionExample"` è presente su ogni `.accordion-collapse`, Bootstrap 5 garantisce che una sola voce sia aperta alla volta (comportamento "accordion esclusivo"). Se si vuole permettere l'apertura multipla simultanea, rimuovere `data-bs-parent`.

---

## 2. Stati e classi

| Stato | Classe su `<button>` | Classe su `.accordion-collapse` | `aria-expanded` |
|-------|---------------------|--------------------------------|-----------------|
| Aperto | `accordion-button` | `collapse show` | `"true"` |
| Chiuso | `accordion-button collapsed` | `collapse` | `"false"` |

Il toggle Bootstrap aggiunge/rimuove automaticamente `.collapsed` e `show` e aggiorna `aria-expanded`.

---

## 3. SCSS — override Bootstrap

**File:** `_base-element.scss` L2108–2145

```scss
.accordion {
  --bs-accordion-bg: transparent;
  --bs-accordion-border-color: #{$color_neutral_90};   // #dcdde0
  --bs-accordion-btn-padding-y: 1.25rem;               // 20px
  --bs-accordion-btn-padding-x: 0;                     // nessun padding orizzontale
  --bs-accordion-body-padding-x: 0;                    // corpo piatto
  --bs-accordion-body-padding-y: 0;
  --bs-accordion-btn-color: #{$color_neutral_20};      // #1f2023 — testo quasi nero
  --bs-accordion-active-color: #{$color_neutral_20};
  --bs-accordion-active-bg: transparent;               // nessun sfondo su voce aperta
  --bs-accordion-btn-focus-box-shadow: 0 0 0 0.25rem #{$color_primary_25}40;  // focus ring blue

  // Icona chevron custom (sostituisce Bootstrap default)
  --bs-accordion-btn-icon: url("data:image/svg+xml,...");         // chevron-down custom
  --bs-accordion-btn-active-icon: url("data:image/svg+xml,...");  // chevron-up custom

  & .accordion-button {
    font-size: 1.25rem;    // 20px — più grande del default BS5 (1rem)
    font-weight: $font-weight-medium;   // 500

    &:not(.collapsed) {
      box-shadow: none;   // rimuove la shadow BS5 sulla voce aperta
    }
  }

  & .accordion-body {
    padding-top: 0.5rem;    // 8px — separazione minima dal button
    padding-bottom: 1.5rem; // 24px
  }
}
```

**Override principali rispetto a Bootstrap 5:**

| Proprietà | Bootstrap default | Override DS |
|-----------|------------------|-------------|
| `--bs-accordion-bg` | `$body-bg` (bianco) | **transparent** |
| `--bs-accordion-border-color` | `$border-color` | `$color_neutral_90` (#dcdde0) |
| `--bs-accordion-btn-padding-x` | `1.25rem` | **0** |
| `--bs-accordion-body-padding-x` | `1.25rem` | **0** |
| `--bs-accordion-active-bg` | `$accordion-button-active-bg` (azzurro) | **transparent** |
| `font-size` button | eredita (1rem) | **1.25rem** |
| `box-shadow` voce aperta | `inset 0 -1px 0 ...` | **none** |

---

## 4. Accessibilità — test ufficiali

La documentazione kit (`ui-accordion.shtml`) riporta test di accessibilità ufficialmente superati:

| Test | Risultato | Note |
|------|-----------|------|
| General test | ✅ Superato | Soddisfa requisiti WCAG di base |
| Zoom magnification | ✅ Superato | Leggibile e funzionale fino al 200% di zoom |
| Color contrast | ✅ Superato | Rapporto contrasto testo/sfondo conforme WCAG AA |
| Keyboard navigation | ✅ Superato | Tutti gli elementi interattivi accessibili via tastiera |
| ARIA roles and properties | ✅ Superato | Attributi ARIA implementati correttamente |
| Screen reader compatibility | ✅ Superato | Navigabile con i principali screen reader |

**ARIA obbligatori:**
- `aria-expanded="true/false"` sul `<button>` — indica lo stato aperto/chiuso
- `aria-controls="{id-collapse}"` sul `<button>` — identifica la sezione controllata
- `id` univoco su ogni `.accordion-collapse` — target dell'`aria-controls`

---

## 5. Gerarchia heading in pagina

La gerarchia è determinata dal contesto della sezione che contiene l'accordion.

**Caso tipico (accordion in sezione H2):**
```
H2 "Titolo sezione"
  └── H3 [voce accordion — titolo clickable nel <h2.accordion-header>]
        └── H4 [contenuto interno alla voce accordion]
```

> **Nota:** Il kit usa `<h2 class="accordion-header">` come wrapper del button — questo è il markup Bootstrap 5 standard. In un contesto dove la sezione è già un H2, la **gerarchia semantica si spezza**: l'`<h2>` del button non discende dall'H2 della sezione. Il CMS deve gestire il livello heading del wrapper in base al contesto.

---

## 6. Bug noti e limitazioni

| Bug / Limitazione | Data segnalazione | Stato |
|-------------------|------------------|-------|
| Icona "−" per chiusura accordion: mancante | 06/03/2026 (Vicini) | Segnalato a sviluppo, in attesa |
| Grafici (ECharts) in accordion non visualizzati | 23/02/2026 (Pizzoli) | In analisi (Marseglia) |
| Non è possibile inserire foto liberamente | strutturale | Da valutare come CR |
| Titolo obbligatorio nel CMS | strutturale | Accordion fa parte dei moduli con titolo obbligatorio |

---

## 7. Release history

| Data | Versione | Nota |
|------|----------|------|
| 03/04/2026 | 1.2.1 | Aggiunta classe `.content` interna all'`accordion-body` (non impatta se il `.content` è già posizionato direttamente sull'`accordion-body`) |
| 12/02/2026 | 1.2 | Aggiornamento spaziature, sfondo e gestione focus (solo CSS) |
| 16/06/2025 | 1.0 | Rilascio iniziale |
