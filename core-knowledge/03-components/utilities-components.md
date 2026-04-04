---
chapter: "03-components/utilities-components"
title: "Utility Components"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss"
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_utilities.scss"
  - "posteit-digital-corporate/dist/includes/object/module-intro-01.html"
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata letto via MCP Figma desktop"
figma-nodes:
  mod-accordion: "4429:56851"
  mod-masonry-gallery: "7127:17378"
  mod-v-steps: "7127:15808"
  mod-infografica: "3866:39417"
  mod-gallery: "4362:186709"
  mod-widget-foto: "4429:57149"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

Questo capitolo documenta tutti i componenti Bootstrap riutilizzati o estesi nel DS Corporate: accordion, breadcrumb (con mixin `breadcrumb-trim`), paginazione, badge/tag, pulsanti (varianti colore, dimensioni, pattern `btn-icon` e `btn-cta`), modal, nav-tabs, collapse custom (`pi-collapse`), skiplink e gestione del focus. Le sorgenti primarie sono `_base-element.scss` e `_utilities.scss`.

---

## Table of Contents

1. [Gestione del Focus](#gestione-del-focus)
2. [Skiplink e link rapidi](#skiplink-e-link-rapidi)
3. [Breadcrumb](#breadcrumb)
4. [Tag](#tag)
5. [Pulsanti (btn)](#pulsanti-btn)
6. [Paginazione](#paginazione)
7. [Accordion](#accordion)
8. [Modal](#modal)
9. [Nav-tabs](#nav-tabs)
10. [Collapse custom: pi-collapse](#collapse-custom-pi-collapse)
11. [Ripple animation](#ripple-animation)
12. [Scroll orizzontale: scroll-content-x](#scroll-orizzontale-scroll-content-x)
13. [Stretched-link override](#stretched-link-override)
14. [Utility responsive visually-hidden](#utility-responsive-visually-hidden)
15. [Same-height mixin](#same-height-mixin)
16. [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Gestione del Focus

Il DS Corporate sovrascrive completamente la gestione del focus di Bootstrap per garantire coerenza visiva e accessibilità. Il sistema si basa su tre blocchi SCSS in `_utilities.scss`:

### Stato focus generico (selettore ampio)

```scss
*:focus,
a:focus:not(.stretched-link),
.accordion-button:focus:not(.focus-mouse),
.btn:focus,
.form-control:focus:not(.focus-mouse),
/* ... altri selettori ... */ {
    outline-color: $color_outline_onlight;
    outline-width: 3px;
    outline-style: solid;
}
```

### Rimozione focus da mouse

Il focus via mouse viene rimosso tramite la pseudo-classe `:not(:focus-visible)`:

```scss
*:focus:not(:focus-visible),
.btn:focus:not(:focus-visible),
/* ... */ {
    outline-color: transparent !important;
}
```

### Focus visibile da tastiera

```scss
*:focus-visible,
.btn:focus-visible,
/* ... */ {
    outline-color: $color_outline_onlight;
    outline-width: 3px;
    outline-style: solid;
    outline-offset: 0;
    box-shadow: none;  /* sovrascrive box-shadow Bootstrap */
}
```

La classe `.focus-mouse` viene applicata via JS da `focusFormMouse()` in `utilita.js` quando viene rilevata un'interazione da mouse, permettendo di escludere l'outline da tastiera. Il token `$color_outline_onlight` definisce il colore dell'outline su sfondo chiaro. La `box-shadow` Bootstrap viene azzerata su accordion, form-control e form-select per evitare doppio effetto visivo.

---

## Skiplink e link rapidi

```scss
#skiplink {
    position: absolute;
    white-space: nowrap;
}

.visually-hidden-focusable-abs {
    z-index: -1;
    position: absolute;
    top: 10px;
    margin-left: 0.438rem;
    padding: 0.438rem 0.5rem;
    background-color: #fff;
    border: 1px solid $color_neutral_30;
    border-radius: 3px;
    opacity: 0;

    &:focus {
        z-index: 1044;
        opacity: 1;
    }
}
```

L'elemento con `id="skiplink"` deve essere il primo elemento focusable della pagina. `.visually-hidden-focusable-abs` è il pattern per i link di salto a sezione: invisibili fino al focus da tastiera, dove diventano visibili con `z-index: 1044` (sopra il modal Bootstrap) e `opacity: 1`. La classe `.seo-element` usa `text-indent: -9999px` per nascondere testo SEO non visibile.

---

## Breadcrumb

Il breadcrumb del DS estende Bootstrap con un override completo dello stile e un mixin custom per il troncamento automatico.

### Struttura HTML

```html
<nav aria-label="breadcrumb">
    <ol class="breadcrumb d-none d-sm-block breadcrumb-sm-trim-a">
        <li>
            <a href="#" title="Lorem ipsum main level">
                <span class="icon"><!-- SVG freccia --></span>
                <span>Media</span>
            </a>
        </li>
        <li>
            <a href="#" title="Lorem ipsum sub level">
                <span>Comunicati stampa</span>
            </a>
        </li>
    </ol>
</nav>
```

La classe `d-none d-sm-block` nasconde il breadcrumb su xs. La classe `breadcrumb-sm-trim-a` attiva il mixin di troncamento.

### Stili SCSS

```scss
.breadcrumb {
    margin-bottom: 0;
    background-color: transparent;
    padding: 0 0 2rem 0;
    display: block;

    & li {
        font-size: $font-size-base;
        color: $color_neutral_40;
        position: relative;
        line-height: 1.5;
        font-weight: $font-weight-normal;
        display: inline-block;

        &:first-child {
            text-transform: uppercase;
            font-weight: $font-weight-semibold;
        }

        &+li::before {
            content: "\2022";   /* bullet separatore */
            padding: 0 .25rem;
            color: $color_neutral_40;
        }

        & a {
            display: inline-block;
            color: $color_neutral_40;
            text-decoration: none;
        }
    }
}
```

Il primo elemento `<li>` è uppercase e semibold (tipicamente il livello radice). I separatori tra voci sono bullet `•` CSS, non slash. Il colore è `$color_neutral_40`.

### Mixin breadcrumb-trim

Il mixin viene chiamato a livello globale dopo la definizione del componente:

```scss
/* call mixin breadcrumb-trim */
@include breadcrumb-trim();
```

La classe risultante `breadcrumb-sm-trim-a` tronca visivamente le voci intermedie del breadcrumb quando lo spazio disponibile è limitato. Il mixin è definito nei file SCSS condivisi del DS (non in `_base-element.scss`).

---

## Tag

Il DS definisce un componente `.tag` custom (non Bootstrap badge) per etichette tematiche:

```scss
.tag {
    border-radius: .25rem;
    display: inline-flex;
    font-weight: 600;
    line-height: 1.5;
    font-size: 1rem;
    text-align: center;
    white-space: nowrap;

    &:not(.tag-dot),
    &.tag-pill {
        background-color: $color_neutral_90;
        color: $color_primary_25;
        padding: 4px 6px;
    }

    &.tag-dot {
        background-color: transparent;
        color: $color_primary_20;
        align-items: center;
        padding-left: 14px;
        position: relative;

        &:before {
            content: "\A";
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: $color_primary_20;
            position: absolute;
            left: 0;
        }
    }

    &+.tag {
        margin-left: .75rem;
    }
}
```

Varianti disponibili:

| Classe | Aspetto |
|---|---|
| `.tag` o `.tag.tag-pill` | Sfondo `$color_neutral_90`, testo `$color_primary_25`, bordi arrotondati `.25rem` |
| `.tag.tag-dot` | Testo `$color_primary_20` senza sfondo, con pallino colorato a sinistra tramite `::before` |

---

## Pulsanti (btn)

Il DS sovrascrive le CSS custom properties Bootstrap per definire il proprio sistema di pulsanti. Il file sorgente è `_base-element.scss` a partire dalla riga 1327.

### Base .btn

```scss
.btn {
    --bs-btn-font-size: 1.25rem;
    --bs-btn-font-weight: #{$font-weight-semibold};
    --bs-btn-line-height: 1.5;
    --bs-btn-padding-x: 0.875rem;   /* 14px + 2px border */
    --bs-btn-padding-y: 0.375rem;   /* 6px + 2px border */
    --bs-btn-border-width: 2px;
    --bs-btn-border-radius: #{$border-radius-xxl};
    overflow: hidden;
    transition: none;
    text-wrap: nowrap;
    height: 2.875rem;  /* 46px */
    z-index: 0;
}
```

La dimensione default è 46px di altezza. `transition: none` disabilita le transizioni Bootstrap sui pulsanti. `overflow: hidden` è necessario per contenere l'effetto ripple.

### Dimensione btn-sm

```scss
&.btn-sm {
    --bs-btn-font-size: 1rem;
    --bs-btn-padding-x: 0.75rem;   /* 12px */
    --bs-btn-padding-y: 0.375rem;
    height: 2.375rem;  /* 38px */
}
```

### Stato disabled

```scss
&[disabled], &.disabled {
    --bs-btn-disabled-color: #{$color_neutral_80};
    --bs-btn-disabled-bg: transparent;
    --bs-btn-disabled-border-color: transparent;
    pointer-events: auto;   /* mantiene cursor: not-allowed */
    cursor: not-allowed;
}
```

Il `pointer-events: auto` è intenzionale: mantiene il cursore `not-allowed` sovrascrivendo il comportamento Bootstrap che altrimenti userebbe `pointer-events: none`.

### Varianti colore

| Classe | Background | Testo | Hover BG | Note |
|---|---|---|---|---|
| `.btn-primary` | `$color_primary_25` | `$color_neutral_100` | `$color_primary_50` | Variante principale |
| `.btn-primary-accent` | `$color_secondary_87` | `$color_primary_25` | `$color_secondary_95` | Su sfondi accentuati |
| `.btn-primary-basic` | `$color_primary_60` | `$color_primary_25` | `$color_neutral_100` | Variante base chiara |
| `.btn-secondary` | `transparent` | `$color_primary_25` | `$color_primary_50` | Outlined |
| `.btn-tertiary` | `transparent` | `$color_primary_25` | `transparent` con bordo | Ghost |
| `.btn-link` | `transparent` | `$color_primary_25` | — + underline | Link testuale, no bordo |

### Pattern btn-icon

Il pattern `btn-icon` trasforma il pulsante in un layout flexbox per allineare icona e testo:

```scss
&.btn-icon {
    display: inline-flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 0.25rem;
}
```

L'icona SVG all'interno di `.btn-icon` usa `vertical-align: unset` per corretto allineamento. Se il pulsante non ha `.stretched-link`, lo `.icon` riceve `z-index: -1` per non intercettare il click.

### Pattern btn-cta

Il pulsante CTA è un bottone circolare icon-only:

```scss
&.btn-cta {
    --bs-btn-padding-x: auto;
    --bs-btn-padding-y: auto;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 2.875rem;   /* uguale all'altezza: 46px */
}

/* dimensione sm */
&.btn-sm.btn-cta {
    width: 2.375rem;   /* 38px */
}
```

Il CTA è escluso dall'effetto ripple (vedi la sezione Ripple animation).

### btn-container

Utility per raggruppare pulsanti con gap:

```scss
.btn-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;

    &.btn-container-center { justify-content: center; }
    &.btn-container-left   { flex-direction: row; }
    &.btn-container-right  { flex-direction: row-reverse; }
}
```

---

## Paginazione

La paginazione riusa il sistema `.btn.btn-primary` per i pulsanti pagina con due override specifici:

```scss
.pagination {
    & .active .btn.btn-primary {
        --bs-btn-hover-bg: #{$color_primary_25};
        --bs-btn-hover-border-color: #{$color_primary_25};
        cursor: default;   /* pagina corrente non clickable */
    }

    & .btn[disabled],
    & .btn.disabled {
        --bs-btn-disabled-border-color: #{$color_neutral_80} !important;
        border-color: inherit;
    }
}
```

Il pulsante della pagina attiva blocca il hover mantenendo il colore `$color_primary_25` e imposta `cursor: default`.

---

## Accordion

Il DS sovrascrive il componente Bootstrap accordion tramite CSS custom properties e icone SVG custom:

```scss
.accordion {
    --bs-accordion-border-width: 0;
    --bs-accordion-border-radius: 0;
    --bs-accordion-inner-border-radius: 0;
    --bs-accordion-btn-color: $color_neutral_10;
    --bs-accordion-btn-bg: transparent;
    --bs-accordion-active-color: $color_primary_25;
    --bs-accordion-active-bg: transparent;
    --bs-accordion-btn-icon: url(/dist/assets/core/images/iconset/019a-plus-m-primary33.svg);
    --bs-accordion-btn-active-icon: url(/dist/assets/core/images/iconset/020a-minus-m-primary33.svg);
    --bs-accordion-btn-icon-width: 1.5rem;
    --bs-accordion-btn-icon-transform: none;
    --bs-accordion-btn-icon-transition: none;
}
```

Le icone Bootstrap predefinite (freccia) sono sostituite con icone SVG custom: `019a-plus-m-primary33.svg` per stato chiuso e `020a-minus-m-primary33.svg` per stato aperto. La transizione dell'icona Bootstrap è disabilitata (`none`).

### Accordion item e button

```scss
& .accordion-item {
    background-color: transparent;

    & .accordion-button {
        color: $color_primary_25;
        font-size: $font-size-lg;
        font-weight: $font-weight-medium;
        padding: .5rem .25rem .5rem .5rem;
        margin-bottom: 1rem;
        border-bottom: 2px solid $color_primary_25;  /* aperto */

        &.collapsed {
            color: $color_neutral_10;
            border-bottom: 1px solid $color_neutral_80;  /* chiuso */
        }
    }

    & .accordion-body {
        padding: 1.25rem 1.25rem 3rem 1.25rem;
    }
}
```

Stato aperto: testo `$color_primary_25`, bordo inferiore 2px blu. Stato chiuso (`.collapsed`): testo `$color_neutral_10`, bordo 1px grigio.

---

## Modal

Il DS ridefinisce la struttura interna del modal Bootstrap con spaziature custom:

```scss
.modal {
    & .modal-header {
        padding: 3rem 1.5rem .75rem 1.5rem;
        border: none;

        & .btn-close {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            font-size: .75rem;
            opacity: 1;
        }
    }

    & .modal-body {
        padding: .75rem 1.5rem 1.5rem 1.5rem;
    }

    & .modal-footer {
        padding-bottom: 2rem;
        border: none;
        justify-content: flex-start;  /* pulsanti allineati a sinistra */
    }
}
```

Il bordo su `modal-header` e `modal-footer` viene rimosso. Il bottone di chiusura è posizionato in assoluto in alto a destra. Il footer allinea i pulsanti a sinistra (override del default Bootstrap centrato). In `start-script.js`, un listener su `DOMContentLoaded` gestisce due comportamenti aggiuntivi: aggiorna `aria-hidden` al show/hide del modal e ricolloca la finestra verticalmente al centro su resize.

### Modal con video

`start-script.js` gestisce tre varianti di modal video:

| Classe | Tipo video | Comportamento |
|---|---|---|
| `.modal-iframe` | Iframe (YouTube, ecc.) | `src` rimosso al chiusura, ripristinato all'apertura |
| `.modal-nocdn` | Video locale `<video>` | `src` rimosso al chiusura, `video.load()` chiamato |
| `.modal-cdn` | Azure Media Player | `amp(id).play()` / `amp(id).pause()` all'apertura/chiusura |

---

## Nav-tabs

Il DS sovrascrive il componente Bootstrap `nav-tabs` con stili custom:

```scss
.nav-tabs {
    --bs-nav-link-padding-x: 0;
    --bs-nav-link-padding-y: 0;
    --bs-nav-link-font-weight: #{$font-weight-medium};
    --bs-nav-link-color: #{$color_neutral_40};
    --bs-nav-link-hover-color: #{$color_neutral_40};
    --bs-nav-link-disabled-color: #{$color_neutral_60};
    border-color: transparent;
    padding: 0.188rem 0.188rem 1rem 0.188rem;
    font-size: 1.5rem;
    line-height: 1.5;
    gap: 3rem;
}
```

Il tab attivo usa uno pseudo-elemento `::after` come indicatore:

```scss
&.nav-link.active {
    color: #{$color_primary_25};

    &:after {
        /* linea inferiore 3px colore primario */
        width: 100%;
        height: 3px;
        bottom: 0;
        left: 0;
        background-color: $color_primary_25;
    }
}

&.nav-link:hover {
    color: #{$color_primary_50};

    &:after {
        background-color: $color_primary_50;
    }
}
```

La linea inferiore attiva è generata tramite il mixin `pseudo-elements-obj` con parametri `(100%, 3px, auto, auto, 0, 0, $color_primary_25, 0, false)`.

### Scroll centrato dei tab

In `start-script.js` è presente `scrollTabsCentered()` che centra automaticamente il tab attivo nel contenitore scrollabile `.scroll-content-x.mode-center` sia al click sia al resize.

---

## Collapse custom: pi-collapse

Il DS non usa il Bootstrap collapse per le righe di tabella e per altri elementi che necessitano di transizioni non supportate da Bootstrap. Il sistema custom è definito in `_utilities.scss`:

```scss
.pi-collapse {
    max-height: 0px;
    transition: max-height .5s cubic-bezier(0, 1, 0, 1);
    display: none;
    overflow: hidden;

    &.pi-show {
        max-height: 100%;
        transition: max-height .5s ease-in-out;
        display: initial;
    }

    &.pi-show:is(tr) {
        display: table-row;
    }
}
```

Il pattern usa `max-height` per l'animazione. La classe `.pi-multi-collapse` viene usata come selettore target nel `data-pi-target` del trigger. Il toggle è gestito da `piShowHide()` in `poste-it.js`. L'uscita usa `cubic-bezier(0, 1, 0, 1)` (veloce poi lenta) mentre l'entrata usa `ease-in-out`.

---

## Ripple animation

L'effetto ripple è un'animazione CSS + JS che simula un'onda al click sui pulsanti. La definizione CSS è duplicata sia in `_base-element.scss` sia in `_utilities.scss`:

```scss
.ripple {
    width: 140px;
    height: 140px;
    border-radius: 140px;
    position: absolute;
    opacity: 0;
    margin-top: -70px;
    margin-left: -70px;
    animation-name: pulse;
    animation-duration: 1100ms;
    animation-timing-function: cubic-bezier(0.165, 0.840, 0.440, 1.000);
    animation-iteration-count: 1;
    will-change: opacity, transform, border;
    border-style: solid;
    border-width: 20px;
    border-color: #fff;
    z-index: -1;
}
```

L'animazione `@keyframes pulse` espande l'elemento da `scale(0)` a `scale(1.5)` portando l'opacità da 0 a 0.6 e poi a 0 in 1100ms.

La funzione `btnRippleAnimation()` in `poste-it.js` esclude dall'effetto i pulsanti con queste classi/attributi:

| Esclusione | Motivo |
|---|---|
| `.btn-cta` | Pulsante circolare: l'effetto risulterebbe anomalo |
| `.btn-link` | Link testuale senza sfondo |
| `.back-side-panel` | Pulsante pannello laterale |
| `[disabled]` o `[readonly]` | Pulsante non interattivo |
| `[data-pi-toggle]` | Trigger pi-collapse: ha comportamento custom |

---

## Scroll orizzontale: scroll-content-x

Utility per aree con scroll orizzontale (usata tipicamente per tab e filtri):

```scss
.scroll-content-x {
    position: relative;
    overflow-x: hidden;

    & > ul {
        overflow-x: auto;
        overflow-y: hidden;
        flex-wrap: nowrap;
        display: flex;

        & li {
            display: flex;
            flex-grow: 0;
        }
    }

    &.scroll-content-center {
        & > ul {
            text-align: center;
            display: block;
            width: 100%;
            white-space: nowrap;

            & li { display: inline-block; }
        }
    }
}
```

Su dispositivi touch mobile con `.mobile-hide-scroll`, lo scrollbar viene nascosto:

```scss
@media (pointer: coarse) {
    .pi-mobile .scroll-content-x.mobile-hide-scroll > ul {
        scrollbar-width: none;
        -ms-overflow-style: none;

        &::-webkit-scrollbar { display: none; }
    }
}
```

---

## Stretched-link override

Il DS sovrascrive il comportamento Bootstrap del `stretched-link` per aggiungere un bordo hover visivo:

```scss
.stretched-link {
    &::after {
        position: absolute;
        top: -1px; right: 0; bottom: -1px; left: 0;
        z-index: 1;
        content: "";
        border-radius: 1rem;
    }

    &:hover::after {
        border: 3px solid $color_primary_50;
        display: block !important;
        width: calc(100% + 2px);
        height: calc(100% + 3px);
    }
}
```

Il focus del `stretched-link` è gestito separatamente: `a.stretched-link:focus::after` riceve il outline standard, mentre `a.stretched-link:focus` (senza pseudo) ha `outline: none` per evitare doppio effetto.

---

## Utility responsive visually-hidden

Il DS estende le utility Bootstrap `visually-hidden` con versioni responsive per ogni breakpoint:

| Classe | Breakpoint | Comportamento |
|---|---|---|
| `.visually-sm-hidden` | `min-width: 576px` | Nasconde visivamente da sm in su |
| `.visually-sm-hidden-focusable` | `min-width: 576px` | Visibile al focus da tastiera |
| `.visually-md-hidden` | `min-width: 768px` | Nasconde visivamente da md in su |
| `.visually-md-hidden-focusable` | `min-width: 768px` | Visibile al focus da tastiera |
| `.visually-lg-hidden` | `min-width: 992px` | Nasconde visivamente da lg in su |
| `.visually-lg-hidden-focusable` | `min-width: 992px` | Visibile al focus da tastiera |
| `.visually-xl-hidden` | `min-width: 1200px` | Nasconde visivamente da xl in su |
| `.visually-xl-hidden-focusable` | `min-width: 1200px` | Visibile al focus da tastiera |
| `.visually-xxl-hidden` | `min-width: 1400px` | Nasconde visivamente da xxl in su |
| `.visually-xxl-hidden-focusable` | `min-width: 1400px` | Visibile al focus da tastiera |

Ogni breakpoint usa i mixin Bootstrap `@include visually-hidden()` e `@include visually-hidden-focusable()`.

---

## Same-height mixin

Il mixin `same-height()` viene incluso sia a livello globale sia all'interno di ogni media query breakpoint in `_utilities.scss`:

```scss
/* stesso-height globale e per ogni breakpoint */
@include same-height();

@media (min-width: 576px) { @include same-height(sm); }
@media (min-width: 768px) { @include same-height(md); }
@media (min-width: 992px) { @include same-height(lg); }
@media (min-width: 1200px) { @include same-height(xl); }
@media (min-width: 1400px) { @include same-height(xxl); }
```

Le classi generate dal mixin (es. `.same-height`, `.same-height-sm`, ecc.) vengono usate in combinazione con la funzione JS `equalize()` e `equalizeCycle()` di `utilita.js` per sincronizzare altezze di elementi fratelli.

---

## Visual Object _(aggiornato 2026-04-03 da kit docs)_

Il **visual object** è una fascia visiva a sfondo immagine con overlay e contenuto (titolo + CTA). Si declina in 2 configurazioni:

| Variante | Classe | Dimensioni immagine | Layout contenuto |
|----------|--------|--------------------|--------------------|
| **Minimal** | `.mode-minimal` | 1728×400px | Colonna singola full-width, testo in `col-md-9 col-xl-6` |
| **Multi** | `.mode-multi` | 864×400px per slot | Colonne affiancate (2 col-md-6, o 3 col-xl-4) |

Entrambe hanno altezza predefinita **400px**.

### Variante minimal

```html
<section class="section section-visual">
  <div class="section-wrap">
    <div class="visual mode-minimal">
      <div class="row g-0">
        <div class="col-12">
          <div class="visual-object visual-overlay"
               data-pi-overlay="dark"
               style="background-image: url('/dist/assets/core/images/foto/nome.jpg');"
               data-bs-theme="dark">
            <div class="visual-body">
              <div class="container">
                <div class="row">
                  <div class="col-12 col-md-9 col-lg-7 col-xl-6">
                    <div class="visual-wrap">
                      <h2 class="visual-title h2 fw-semibold">Titolo sezione</h2>
                    </div>
                    <div class="visual-wrap">
                      <div class="btn-container mb-3">
                        <a href="#" class="btn btn-icon btn-primary">
                          <span class="icon"><svg><!-- freccia --></svg></span>
                          Label CTA
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Variante multi (2 colonne)

```html
<section class="section section-visual">
  <div class="section-wrap">
    <div class="visual mode-multi">
      <div class="row g-0">
        <div class="col-12 col-md-6">
          <div class="visual-object visual-overlay"
               data-pi-overlay="dark"
               style="background-image: url('...');"
               data-bs-theme="dark">
            <div class="visual-body">…</div>
          </div>
        </div>
        <div class="col-12 col-md-6">
          <div class="visual-object visual-overlay"
               data-pi-overlay="light"
               style="background-image: url('...');">
            <div class="visual-body">…</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Attributi data chiave:**

| Attributo | Valori | Funzione |
|-----------|--------|----------|
| `data-pi-overlay` | `dark` / `light` / `primary-accent` | Tipo di overlay semi-trasparente sull'immagine |
| `data-bs-theme` | `dark` / `light` | Colore del testo nel visual body |

> **Nota:** `data-pi-overlay` e `data-bs-theme` sono indipendenti. È possibile avere overlay dark con testo light (vedi variante multi con `data-pi-overlay="light"` + `data-bs-theme="light"` sul titolo e `data-bs-theme="dark"` sulla CTA).

---

## Box-Rack _(aggiornato 2026-04-03 da kit docs)_

Il **box-rack** è un contenitore flessibile per racchiudere loghi, premi, riconoscimenti e bollini istituzionali. Non è un componente con classi autonome — si costruisce combinando classi Bootstrap Flexbox.

### Pattern 1 — Premio orizzontale (logo + testo + CTA)

```html
<div class="box-rack border d-flex flex-row gap-2">
  <!-- Logo / immagine (dimensione fissa) -->
  <div class="box-wrap d-flex align-items-center flex-shrink-0">
    <img class="img-fluid" alt="Top Employers"
         src="/dist/assets/core/images/loghi/logo-top-employers.png"
         srcset="/dist/assets/core/images/loghi/logo-top-employers@2x.png 2x">
  </div>
  <!-- Testo (cresce per occupare lo spazio disponibile) -->
  <div class="box-wrap d-flex flex-grow-1 align-items-center">
    <span>Descrizione del premio</span>
  </div>
  <!-- CTA freccia (dimensione fissa, allineata in basso) -->
  <div class="box-wrap d-flex align-items-end flex-shrink-0">
    <a href="#" class="stretched-link" title="lorem ipsum">
      <span class="icon icon-blue">
        <svg><use href="sprite.svg#001b-arrow-forward-m"></use></svg>
      </span>
    </a>
  </div>
</div>
```

### Pattern 2 — Bollino circolare

```html
<div class="box-rack d-inline-flex rounded-circle shadow"
     style="width: 168px; height: 168px;">
  <div class="box-wrap d-flex flex-column align-items-center justify-content-center gap-1"
       style="aspect-ratio: 1/1;">
    <div class="box-wrap d-flex align-items-center flex-shrink-0">
      <img src="/dist/assets/core/images/generic/icon-pilastri-green.svg"
           style="width: 3rem; height: 3rem;" alt="Transizione Green">
    </div>
    <div class="box-wrap d-flex align-items-center">
      <span class="h4 m-0 text-center text_neutral_40">Transizione Green</span>
    </div>
    <div class="box-wrap d-flex align-items-center flex-shrink-0">
      <a href="#" class="stretched-link" title="lorem ipsum">Scopri</a>
    </div>
  </div>
</div>
```

### Pattern 3 — Logo certificazione (semplice)

```html
<div class="box-rack border d-flex justify-content-center align-items-center">
  <div class="box-wrap d-flex">
    <img class="img-fluid" alt="Top Employers 2023"
         src="/dist/assets/core/images/loghi/logo-top-employers-italy.png">
  </div>
</div>
```

**Aggiornamenti CMS (mar 2026):**
- Background color: non più obbligatorio
- Testo e CTA: non più obbligatori
- Background: scelta tra colore OPPURE immagine (mutualmente esclusivi)

---

## Contextual Object _(aggiornato 2026-04-03 da kit docs)_

Gli **contextual-object** sono componenti della spalla laterale, pensati per ospitare navigazione contestuale, strumenti di condivisione e contenuti addizionali.

### Tipi di contextual-object

| Classe | Funzione |
|--------|----------|
| `.contextual-menu-items` | Menu contestuale di sezione — navigazione tra contenuti correlati |
| `.contextual-share` | Strumenti di condivisione social e accessibilità |
| `.contextual-object` (generico) | Wrapper per contenuti addizionali (contatti, link, info) |

### Wrapper `.contextual-wrap`

```html
<div class="contextual-wrap d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4">
  <!-- i contextual-object vanno qui, nell'ordine desiderato -->
</div>
```

`flex-lg-column-reverse` inverte l'ordine degli oggetti su desktop — utile per mostrare prima il menu e poi i tool di share su lg+ (pur essendo nel DOM in ordine inverso).

### Struttura `.contextual-menu-items`

```html
<div class="contextual-object contextual-menu-items">
  <div class="mb-4">
    <!-- Label solo per screen reader -->
    <span class="visually-hidden">Menu della sezione</span>

    <!-- Trigger accordion su mobile (hidden su lg+) -->
    <div class="d-lg-none border-bottom border-lg-none">
      <button class="btn btn-icon btn-link collapsed"
              type="button"
              aria-controls="collapse-menu-01"
              data-bs-toggle="collapse"
              data-bs-target="#collapse-menu-01"
              aria-expanded="true">
        Educazione finanziaria
        <span class="icon">
          <svg><use href="sprite.svg#007a-expand-more-m"></use></svg>
        </span>
      </button>
    </div>

    <!-- Titolo visibile su desktop (hidden su mobile) -->
    <h2 class="h4 fw-medium d-none d-lg-block">Educazione finanziaria</h2>
    <span class="visually-hidden">:</span>
  </div>

  <nav aria-label="Menu contestuale sezione">
    <ul id="collapse-menu-01"
        class="collapse d-lg-block list-unstyled w-100 m-0">
      <li class="mt-0 mb-4 border-white border-start border-3 ps-3 fs-11">
        <a class="link-underline link-underline-opacity-0" href="#">Convegni web svolti</a>
      </li>
      <!-- voce attiva -->
      <li class="mt-4 mb-4 border-white border-start border-3 ps-3 fs-11 contextual-menu-item-active">
        <a class="link-underline link-underline-opacity-0" href="#">Guide ai momenti della vita</a>
      </li>
      <!-- altre voci... -->
    </ul>
  </nav>
</div>
```

**Pattern comportamentale responsive:**
- **Mobile:** elenco collassato, espandibile via button Bootstrap collapse
- **Desktop (lg+):** elenco sempre visibile, button nascosto, titolo visibile

**Classi voci menu:**
- `fs-11` (font-size small), `border-start border-3 border-white ps-3` (indicatore laterale)
- `.contextual-menu-item-active` — voce corrente (evidenziata)

**Aggiornamento v1.2 (19/02/2026):** sostituite classi `fs-8` → `fs-11` sulle singole voci; sostituita classe titolo `h3` → `h4` sull'etichetta sezione menu.

---

## Masonry _(aggiornato 2026-04-03 da kit docs)_

Il **masonry** è un layout a griglia "muro di mattoni" per gallerie di immagini con altezze miste. Richiede la libreria **Masonry.pkgd.js** + **ImagesLoaded.pkgd.js** (flag SSI `masonry_resources = "on"`).

### Attivazione SSI

```html
<!--#set var="masonry_resources" value="on" -->
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
```

### Struttura HTML

```html
<div class="row masonry gap-1">
  <div class="col-sm-6 col-lg-4 mb-4">
    <img class="img-fluid rounded-3"
         src="/dist/assets/core/images/foto/foto-16-9.jpg"
         srcset="/dist/assets/core/images/foto/foto-16-9@2x.jpg 2x"
         alt="Descrizione immagine">
  </div>
  <div class="col-sm-6 col-lg-4 mb-4">
    <img class="img-fluid rounded-3" src="..."> <!-- immagine 4:3 -->
  </div>
  <div class="col-sm-6 col-lg-4 mb-4">
    <img class="img-fluid rounded-3" src="..."> <!-- immagine 3:4 (verticale) -->
  </div>
  <!-- 10+ immagini totali tipicamente -->
</div>
```

**Classe attivante:** `.masonry` sul contenitore `.row`. Masonry.js viene inizializzato automaticamente da `start-script.js` su tutti i `.masonry`.

### Formati immagine supportati (dal kit)

| Aspect Ratio | Formato | Dimensione @1x | Dimensione @2x |
|-------------|---------|----------------|----------------|
| 1:1 | jpg/webp | 518×518 | 1036×1036 |
| 4:3 | jpg/webp | 518×388 | 1036×776 |
| 3:4 | jpg/webp | 518×690 | 1036×1380 |
| 16:9 | jpg/webp | 518×291 | 1036×582 |

La varietà di proporzioni è intenzionale — Masonry.js risolve le sovrapposizioni calcolando le posizioni reali post-layout.

### Dipendenze JS

```
masonry_resources = "on" attiva:
  ├── masonry.pkgd.min.js      ← libreria layout
  └── imagesloaded.pkgd.min.js ← garantisce calcolo altezze dopo caricamento img
```

`ImagesLoaded` è necessario perché Masonry deve calcolare le altezze **dopo** che le immagini sono caricate, altrimenti il layout sarebbe scorretto.

### JS init Masonry _(aggiunto 2026-04-03 — audit G1)_

Snippet ufficiale da `code-js-ui-masonry.html`:

```js
document.addEventListener("DOMContentLoaded", function() {
    // init Masonry
    var masonry = document.querySelector('.masonry');

    var gallery = new Masonry(masonry, {
      percentPosition : true
    });

    // layout Masonry after each image loads
    imagesLoaded( masonry ).on( 'progress', function() {
      gallery.layout();
    });
});
```

| Opzione | Valore | Note |
|---------|--------|------|
| `percentPosition` | `true` | Usa percentuali per il posizionamento (necessario con colonne Bootstrap `col-*`) |
| `imagesLoaded.on('progress')` | callback `gallery.layout()` | Ricalcola il layout progressivamente ad ogni immagine caricata |

---

### Scrollable-Button Swiper config _(aggiunto 2026-04-03 — audit G2)_

Snippet ufficiale da `code-js-ui-scrollablebutton-opt-swiper.html`:

```js
document.addEventListener("DOMContentLoaded", function () {
    const args = {
        slidesPerView: 'auto',
        spaceBetween: 16,
        watchSlidesProgress: true,

        a11y: swiper_lang_it,

        keyboard: {
            enabled: true,
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-btn-next',
            prevEl: '.swiper-btn-prev',
        }
    }

    const swiper = new Swiper('#swiper-scroll-buttons001 .swiper', args);
});
```

| Opzione | Valore | Note |
|---------|--------|------|
| `slidesPerView` | `'auto'` | Ogni slide occupa la sua larghezza naturale |
| `spaceBetween` | `16` | 16px gap tra i bottoni (= `$spacer-2`) |
| `watchSlidesProgress` | `true` | Traccia visibilità parziale degli slide per styling |
| `a11y` | `swiper_lang_it` | Label italiano per screen reader |
| `keyboard.enabled` | `true` | Navigazione da tastiera Arrow keys |
| `navigation` | `.swiper-btn-next` / `.swiper-btn-prev` | Frecce esterne allo slider |

> **Pattern tipico:** utilizzato nelle sezioni con molti bottoni/filtri (es. tab scrollabili quando sono troppe per una riga). L'ID univoco è necessario quando più instanze coesistono nella stessa pagina.

---

## Delta Kit ↔ Figma

| Componente | Kit HTML (SoT) | Figma | Azione |
|---|---|---|---|
| Btn disabled cursor | `cursor: not-allowed` via `pointer-events: auto` | Da verificare | Verificare stato disabled in Figma |
| Tag-dot | `.tag.tag-dot` con pallino CSS `::before` | Da verificare | Verificare o aggiungere variante |
| Breadcrumb trim | Mixin `breadcrumb-trim()` con classe `breadcrumb-sm-trim-a` | Probabilmente assente | Aggiungere stato troncato in Figma |
| Accordion icone | `019a-plus` / `020a-minus` SVG custom | Verificare icone in Figma | Allineare icone al kit iconset |
| Modal footer allineamento | `justify-content: flex-start` | Da verificare | Verificare allineamento pulsanti in Figma |
| pi-collapse | Custom, non Bootstrap | Assente come stato dinamico | Documentare come pattern comportamentale |
| Ripple animation | Presente, 1100ms, `cubic-bezier(0.165, 0.840, 0.440, 1.000)` | Non rappresentabile in Figma | Note nel componente Figma |
| Nav-tabs gap | `gap: 3rem` fisso tra le voci | Da verificare | Allineare spaziatura Figma |
| scroll-content-x | Pattern container per scroll tab | Da verificare | Verificare se documentato |
| Visual mode-minimal | 1728×400px, overlay dark/light | ✅ Figma: 1303×400px (`mod-visual-minimal`) | Frame Figma a breakpoint lg |
| Visual mode-multi | 864×400px per slot, 2-3 colonne | ✅ Figma: `type=double` 652px, `type=triple` 434px | Allineato |
| Box-rack bollino | `.rounded-circle` 168×168px inline-flex | ⚠️ Solo `.atom-badge` (atom isolato, non pattern completo) | Kit-only pattern |
| Masonry | Classe `.masonry` + libreria Masonry.js | ✅ Figma: `mod-masonry-gallery` (7127:17378) | Allineato |
| Contextual collapse mobile | Menu collassa su mobile, sempre visibile su lg+ | Da verificare | Documentare comportamento responsive |
