---
chapter: "03-components/tabs"
title: "Tabs"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/docs/ui-tabs.shtml"
  - "posteit-digital-corporate/docs/includes/code/code-html-ui-tabs.html"
  - "posteit-digital-corporate/docs/includes/code/code-html-ui-tabs-button-toggle.html"
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss (L2132–2173)"
kit-docs-release:
  - version: "1.2"
    date: "2026-03-02"
    note: "Aggiunta variante button toggle"
  - version: "1.0"
    date: "2025-06-16"
    note: "Rilascio iniziale"
---

## Sommario

Il sistema di **tabs** consente navigazione fluida tra sezioni di contenuto, ottimizzando lo spazio visivo. Esistono **2 varianti**:
1. **`nav-tabs` standard** — barra testo orizzontale, stile underline con Bootstrap 5
2. **Button toggle** — bottoni icon+label, stile pill secondario (introdotto in v1.2, 02/03/2026)

Entrambe supportano scroll orizzontale con riposizionamento automatico della voce attiva (`mode-center`) su viewport ridotti. Il collegamento tab → contenuto è gestito interamente da Bootstrap 5 JS (`data-bs-toggle="tab"`), senza JS custom.

---

## Table of Contents

1. [Variante 1 — `nav-tabs` standard](#1-variante-1--nav-tabs-standard)
2. [Variante 2 — Button toggle](#2-variante-2--button-toggle)
3. [Scroll orizzontale — `.scroll-content-x`](#3-scroll-orizzontale--scroll-content-x)
4. [SCSS — `.nav-tabs`](#4-scss--nav-tabs)
5. [Accessibilità](#5-accessibilità)
6. [Release history](#6-release-history)

---

## 1. Variante 1 — `nav-tabs` standard

Barra di tab testuali con underline attivo. L'indicatore della voce attiva è una linea `3px` in `$color_primary_25` (#03338f) prodotta tramite pseudo-elemento `::after`.

```html
<div class="row g-4">
  <div class="col-12">

    <!-- Wrapper per scroll orizzontale -->
    <div class="scroll-content-x mode-center mobile-hide-scroll">
      <ul class="nav nav-tabs" id="myTab" role="tablist">

        <li class="nav-item" role="presentation">
          <button class="nav-link active"
                  id="comunicati-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#comunicati-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="comunicati-tab-pane"
                  aria-selected="true">Comunicati</button>
        </li>

        <li class="nav-item" role="presentation">
          <button class="nav-link"
                  id="dicono-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#dicono-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="dicono-tab-pane"
                  aria-selected="false">Dicono di noi</button>
        </li>

        <li class="nav-item" role="presentation">
          <button class="nav-link"
                  id="eventi-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#eventi-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="eventi-tab-pane"
                  aria-selected="false">Eventi</button>
        </li>

        <!-- Tab disabilitato -->
        <li class="nav-item" role="presentation">
          <button class="nav-link"
                  id="disabled-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#disabled-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="disabled-tab-pane"
                  aria-selected="false"
                  disabled>Disabilitato</button>
        </li>

      </ul>
    </div>

    <!-- Contenuto tab -->
    <div class="tab-content" id="myTabContent">

      <div class="tab-pane fade show active"
           id="comunicati-tab-pane"
           role="tabpanel"
           aria-labelledby="comunicati-tab"
           tabindex="0">
        <div class="content">
          <p>Contenuto della prima tab.</p>
        </div>
      </div>

      <div class="tab-pane fade"
           id="dicono-tab-pane"
           role="tabpanel"
           aria-labelledby="dicono-tab"
           tabindex="0">
        <div class="content"><p>…</p></div>
      </div>

      <div class="tab-pane fade"
           id="eventi-tab-pane"
           role="tabpanel"
           aria-labelledby="eventi-tab"
           tabindex="0">
        <div class="content"><p>…</p></div>
      </div>

      <div class="tab-pane fade"
           id="disabled-tab-pane"
           role="tabpanel"
           aria-labelledby="disabled-tab"
           tabindex="0">
        <div class="content"><p>…</p></div>
      </div>

    </div>
  </div>
</div>
```

**Regole naming ID:** ogni tab `<button>` ha `id="{nome}-tab"` e punta a `data-bs-target="#{nome}-tab-pane"`. Il pane corrispondente ha `id="{nome}-tab-pane"` e `aria-labelledby="{nome}-tab"`. La convenzione è obbligatoria per l'accessibilità.

---

## 2. Variante 2 — Button toggle

_(Introdotta in v1.2 — 02/03/2026)_

I tab sono bottoni `btn btn-secondary btn-sm` con icona SVG + label, racchiusi in una `<ul class="nav nav-tabs list-toggle list-toggle-evidence">`.

```html
<div class="row g-4">
  <div class="col-12">

    <div class="scroll-content-x scroll-content-center mode-center mobile-hide-scroll">
      <ul class="nav nav-tabs list-toggle list-toggle-evidence gap-2 p-1 pb-3 mb-0"
          role="tablist">

        <li class="nav-item" role="presentation">
          <button id="performance-tab"
                  class="btn btn-icon btn-secondary btn-sm active"
                  data-bs-toggle="tab"
                  data-bs-target="#performance-tab-pane"
                  role="tab">
            <span class="icon">
              <svg><!-- icona performance inline SVG --></svg>
            </span>
            Performance finanziarie
          </button>
        </li>

        <li class="nav-item" role="presentation">
          <button id="environment-tab"
                  class="btn btn-icon btn-secondary btn-sm"
                  data-bs-toggle="tab"
                  data-bs-target="#environment-tab-pane"
                  role="tab">
            <span class="icon"><svg><!-- icona --></svg></span>
            Environment
          </button>
        </li>

        <!-- ... altri tab -->

      </ul>
    </div>

  </div>
  <div class="col-12 offset-xl-1 col-xl-10">
    <div class="tab-content" id="myTabContent">

      <div class="tab-pane fade show active"
           id="performance-tab-pane"
           role="tabpanel"
           aria-labelledby="performance-tab"
           tabindex="0">
        <!-- contenuto -->
      </div>

      <!-- altri pane -->

    </div>
  </div>
</div>
```

**Classi specifiche della variante button-toggle:**

| Classe | Elemento | Funzione |
|--------|----------|----------|
| `.list-toggle` | `<ul>` | Rimuove padding e marker di default della lista |
| `.list-toggle-evidence` | `<ul>` | Mostra l'icona **solo** sulle voci selezionate (active) |
| `btn btn-icon btn-secondary btn-sm` | `<button>` | Stile bottone pill secondario |
| `.scroll-content-center` | wrapper | Variante centro dello scroll (usata in addition a `scroll-content-x`) |

> **Nota:** il contenuto dei pane nella variante button-toggle è racchiuso in `col-12 offset-xl-1 col-xl-10` — rientro di 1 colonna su xl, larghezza 10/12. Differisce dalla variante standard (col-12 full).

---

## 3. Scroll orizzontale — `.scroll-content-x`

Entrambe le varianti usano `.scroll-content-x` per gestire il trabocco della barra tab su viewport stretti:

| Classe | Funzione |
|--------|----------|
| `.scroll-content-x` | Abilita `overflow-x: auto` — scroll orizzontale dei tab |
| `.mode-center` | Riposiziona la voce attiva al centro della viewport su scroll |
| `.mobile-hide-scroll` | Nasconde la scrollbar visiva sui dispositivi mobile |
| `.scroll-content-center` | Variante centro (usata nel button-toggle) |

```scss
// Comportamento: lo SCSS di scroll-content-x è definito in
// _utilities.scss o nella sezione responsive di _base-element.scss
// — da verificare il file esatto
```

---

## 4. SCSS — `.nav-tabs`

**File:** `_base-element.scss` L2132–2173

```scss
.nav-tabs {
  --bs-nav-link-padding-x: 0;
  --bs-nav-link-padding-y: 0;
  --bs-nav-link-font-weight: #{$font-weight-medium};   // 500
  --bs-nav-link-color: #{$color_neutral_40};           // #46474a
  --bs-nav-link-hover-color: #{$color_neutral_40};
  --bs-nav-link-disabled-color: #{$color_neutral_60};  // #909194
  border-color: transparent;
  padding: 0.188rem 0.188rem 1rem 0.188rem;            // ~3px + 16px bottom
  margin: -0.188rem -0.188rem 0 -0.188rem;
  font-size: 1.5rem;     // 24px — grande rispetto al default Bootstrap
  line-height: 1.5;
  gap: 3rem;             // 48px tra i tab

  &.nav-tabs .nav-link {
    background-color: transparent;
    padding-bottom: 0;
    border: none;
    white-space: nowrap;
    position: relative;

    // Tab ATTIVO
    &.active,
    &.active:focus {
      color: #{$color_primary_25};  // #03338f

      // Underline indicator
      &:after {
        // linea 100% larghezza × 3px altezza, in basso (bottom:0)
        @include pseudo-elements-obj(100%, 3px, auto, auto, 0, 0, $color_primary_25, 0, false);
      }
    }

    // Hover / focus
    &:hover,
    &:focus {
      color: #{$color_primary_50};         // #0047bb
      border-color: #{$color_primary_50};

      &:after {
        @include pseudo-elements-obj(100%, 3px, auto, auto, 0, 0, $color_primary_50, 0, false);
      }
    }
  }
}
```

**Differenze dal Bootstrap 5 default:**

| Proprietà | Bootstrap default | Override DS |
|-----------|------------------|-------------|
| `font-size` nav-link | eredita (1rem) | **1.5rem** (24px) |
| `gap` tra tab | non definito | **3rem** (48px) |
| `padding-x` | 1rem | **0** |
| `border` nav-tabs | `1px solid $border-color` | **transparent** (rimosso) |
| Indicatore attivo | `border-bottom` su `.nav-link` | `::after` pseudo-element 3px |
| Colore attivo | `$primary` | `$color_primary_25` (#03338f) |
| Colore hover | `$primary` | `$color_primary_50` (#0047bb) |

---

## 5. Accessibilità

Il pattern ARIA richiesto da Bootstrap 5 tabs:

- `role="tablist"` sul `<ul>`
- `role="presentation"` su ogni `<li>`
- `role="tab"` su ogni `<button>`
- `aria-controls="{id-pane}"` su ogni `<button>`
- `aria-selected="true/false"` — gestito automaticamente da Bootstrap JS
- `role="tabpanel"` su ogni `.tab-pane`
- `aria-labelledby="{id-tab}"` sul `.tab-pane`
- `tabindex="0"` su ogni `.tab-pane`

La gestione tastiera (frecce per spostarsi tra tab) è garantita da Bootstrap 5 JS.

---

## 6. Release history

| Data | Versione | Nota |
|------|----------|------|
| 02/03/2026 | 1.2 | Aggiunta variante **button toggle** (`.list-toggle`, `.list-toggle-evidence`) |
| 16/06/2025 | 1.0 | Rilascio iniziale — `nav-tabs` standard |
