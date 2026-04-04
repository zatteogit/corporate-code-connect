---
chapter: "02-layout/header"
title: "Header"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/includes/header/header-section-fedbar.html
  - posteit-digital-corporate/dist/includes/header/navbar-section-default.html
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/pages/index.shtml
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk) · sez-header · mod-header (4292:50148)"
figma-read: "2026-04-03 — metadata letto via MCP Figma desktop"
figma-nodes:
  pagina-componenti-id: "2203:3156"
  comp-header-main: "4292:49005"
  comp-header-main-default: "3725:4333"
  comp-header-main-scroll: "3741:39040"
  comp-header-barra-federata: "4362:186061"
  comp-header-barra-federata-default: "4292:39839"
  pagina-moduli-id: "4292:29517"
  sez-header: "4292:39838"
  mod-header-frame: "4292:50148"
  mod-header-default: "4292:50088"
  mod-header-scroll: "4292:50149"
figma-tokens-confirmed:
  logo-height: "25px"
  logo-width: "185px"
  container-height: "64px"
  menu-icon-bg: "#fff47e"
  icon-background-default: "#fff47e"
  show-pst: "true"
  show-nav-collapsed: "true"
  show-label-menu: "true"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

L'header del DS Corporate è un elemento `<header class="sticky">` composto da un wrapper di posizionamento (`.sticky-wrap`) che contiene due sezioni principali include via SSI: la **fedbar** (barra portali superiore) e la **navbar** (barra logo + hamburger + ricerca). Nelle pagine con menu di navigazione drill-down si aggiunge una terza sezione (`.section-drilldown-menu`) anch'essa dentro l'header ma fuori dal `.sticky-wrap`. Il comportamento sticky è gestito via JS con trasformazioni CSS.

---

## Table of Contents

- [Struttura completa header](#struttura-completa-header)
- [Section Fedbar](#section-fedbar)
- [Section Navbar](#section-navbar)
- [Sticky behavior](#sticky-behavior)
- [Variabili SCSS coinvolte](#variabili-scss-coinvolte)
- [Comportamento JS](#comportamento-js)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Struttura completa header

```html
<header class="sticky">
  <div class="sticky-wrap">

    <!-- Barra portali superiore -->
    <section class="section section-fedbar">
      <div class="section-wrap">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <!--#include virtual="/dist/includes/header/header-section-fedbar.html" -->
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Barra logo + hamburger + ricerca -->
    <section class="section section-navbar">
      <div class="section-wrap">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <!--#include virtual="/dist/includes/header/navbar-section-default.html" -->
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>

  <!-- Menu drilldown (solo su pagine con navigazione a pannelli) -->
  <!-- Si trova FUORI dal .sticky-wrap, dentro <header> -->
  <section class="section section-drilldown-menu">
    <div class="section-wrap">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <!--#include virtual="/dist/includes/navigation/drilldown-menu.html" -->
          </div>
        </div>
      </div>
    </div>
  </section>

</header>
```

**Nota:** La sezione `section-drilldown-menu` è presente solo nelle pagine che includono il menu di navigazione (es. `menu.shtml`). Nelle foglie e sub-home senza menu laterale non è inclusa.

---

## Section Fedbar

La fedbar è la barra superiore che ospita i link ai portali federati e le utility (quotazione PST, lingua).

### HTML completo

```html
<div class="section-fedbar-wrap">

  <!-- Portali: versione desktop (visibile da md in su) -->
  <div class="fedbar-wrap d-none d-md-block">
    <ul class="nav fedbar-nav">
      <li>
        <a class="pi-targetarea active" href="#" title="Privati">
          <span>Privati</span>
        </a>
      </li>
      <li>
        <button class="offcanvas-toggle pi-targetarea"
          aria-label="Business" type="button"
          aria-haspopup="true"
          data-menu-pnl="panel-business"
          aria-controls="siti-navigazione"
          aria-expanded="false">Business</button>
      </li>
      <li>
        <a class="pi-targetarea" href="#"><span>Premium</span></a>
      </li>
      <li>
        <a class="pi-targetarea" href="#"><span>Chi siamo</span></a>
      </li>
      <li>
        <a class="pi-targetarea" href="#">
          <img alt="TG Poste"
            src="/dist/assets/core/images/loghi/logo-tg-poste@2x.png"
            srcset="…@2x.png 2x"
            class="logo-tgposte">
        </a>
      </li>
    </ul>
  </div>

  <!-- Portali: versione mobile (solo su schermi < md) -->
  <div class="fedbar-wrap d-md-none">
    <button class="fedbar-object offcanvas-toggle pi-targetarea"
      aria-label="Privati" type="button"
      aria-haspopup="true"
      aria-controls="siti-navigazione"
      aria-expanded="false">Privati</button>
  </div>

  <!-- Utility destra: quotazione PST + lingua -->
  <div class="fedbar-wrap">
    <ul class="nav fedbar-nav">
      <li class="d-none d-lg-flex fedbar-object">
        PST 9,12€
        <span class="badge rounded-pill text-bg-success">+1,46</span>
      </li>
      <li>
        <a href="#" lang="en" class="fedbar-object" aria-label="english">
          <span class="icon">
            <svg focusable="false">
              <use xlink:href="…sprite.svg#042a-panorama-m"></use>
            </svg>
          </span>English
        </a>
      </li>
    </ul>
  </div>

</div>
```

### Portali fedbar

| Voce | Tipo | Note |
|------|------|------|
| Privati | `<a class="pi-targetarea active">` | Portale attivo: ha classe `.active` con bordo inferiore blu (`$color_primary_33`) |
| Business | `<button class="offcanvas-toggle pi-targetarea">` | Apre offcanvas tramite `data-menu-pnl="panel-business"`, controllo `aria-controls="siti-navigazione"` |
| Premium | `<a class="pi-targetarea">` | Link diretto |
| Chi siamo | `<a class="pi-targetarea">` | Link diretto |
| TGPoste | `<a class="pi-targetarea">` | Contiene `<img class="logo-tgposte">` invece di testo |

### Comportamento responsive fedbar

- `d-none d-md-block` — il blocco con tutti i link portali è visibile **solo da breakpoint md (768px) in su**.
- `d-md-none` — su mobile viene mostrato solo il pulsante "Privati" (portale di default attivo) come `offcanvas-toggle`.
- La quotazione PST (`fedbar-object` con badge) ha classe `d-none d-lg-flex` — visibile solo da **lg (992px)** in su.

### Classi SCSS fedbar

| Classe | Ruolo |
|--------|-------|
| `.section-fedbar` | Sezione wrapper, `min-height: 2.75rem` (44px), `background-color: $color_primary_97` (azzurro chiarissimo) |
| `.section-fedbar-wrap` | Flexbox `justify-content: space-between` — split sinistra/destra |
| `.fedbar-wrap` | Singolo gruppo, `min-height: 2.75rem`, allineamento verticale centrato |
| `.fedbar-object` | Elemento generico (link/button/span), `font-weight: semibold (600)`, `height: 38px`, colore `$color_neutral_10` |
| `.pi-targetarea` | Link portale, `line-height: 26px`, `font-weight: semibold` |
| `.pi-targetarea.active` | Portale corrente: colore `$color_primary_33` + bordo inferiore 3px arrotondato in alto |
| `.fedbar-nav` | Lista `ul.nav` con items in flexbox |
| `.logo-tgposte` | Immagine logo TGPoste, `max-height: 1.625rem` |

---

## Section Navbar

La navbar contiene il pulsante hamburger (apertura menu drilldown), il logo Poste e il pulsante di ricerca.

### HTML completo

```html
<div class="section-navbar-wrap">
  <div class="row">
    <div class="col-12">
      <nav class="navbar navbar-default" id="nav-def-pi"
        aria-label="barra di navigazione: menu e ricerca del sito">
        <div class="navbar-header">

          <!-- Sinistra: hamburger menu -->
          <div class="navbar-wrap w-100 justify-content-start">
            <ul class="nav navbar-nav">
              <li>
                <button id="mn-ctrl"
                  class="navbar-object offcanvas-toggle navbar-object-mainmenu"
                  type="button"
                  aria-haspopup="true"
                  aria-controls="menu-navigazione"
                  aria-expanded="false"
                  aria-label="Menu di navigazione">
                  <span class="icon icon-round icon-round-yellow icon-round-xs-trasparent">
                    <svg focusable="false">
                      <title>Menu di navigazione</title>
                      <use xlink:href="…sprite.svg#034a-menu-m"></use>
                    </svg>
                  </span>
                  <span class="obj-label">
                    <span class="d-none d-md-block">Menu</span>
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <!-- Centro: logo -->
          <div class="navbar-wrap">
            <a class="navbar-brand" href="/docs/esempi/" title="Torna a Poste.it">
              <img id="logo" alt="Logo PosteItaliane"
                src="/dist/assets/core/images/loghi/posteitaliane.svg">
            </a>
          </div>

          <!-- Destra: cerca -->
          <div class="navbar-wrap w-100 justify-content-end">
            <ul class="nav navbar-nav">
              <li>
                <a class="navbar-object"
                  href="/pages/posteit-area/cerca/cerca.shtml"
                  title="Cerca nel sito">
                  <span class="icon icon-round icon-round-yellow">
                    <svg focusable="false">
                      <title>Cerca nel sito</title>
                      <use xlink:href="…sprite.svg#025a-search-m"></use>
                    </svg>
                  </span>
                  <span class="obj-label">
                    <span class="visually-hidden">Cerca</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </div>
  </div>
</div>
```

### Componenti navbar

| Componente | Classe principale | Dettaglio |
|------------|-------------------|-----------|
| Hamburger button | `.navbar-object.offcanvas-toggle.navbar-object-mainmenu` | `id="mn-ctrl"`, `aria-controls="menu-navigazione"` — apre il drilldown menu; icona `#034a-menu-m` su sfondo giallo `.icon-round-yellow` |
| Logo | `.navbar-brand` | `<img id="logo">` SVG Poste Italiane; larghezza `9.375rem` (150px) mobile, `194px` da md |
| Search button | `.navbar-object` (link) | Punta a `cerca.shtml`; icona `#025a-search-m` su sfondo giallo `.icon-round-yellow`; testo "Cerca" visually-hidden |

### Classi SCSS navbar

| Classe | Ruolo |
|--------|-------|
| `.section-navbar` | Sezione, `height: 3.25rem` (52px), `background-color: $color_secondary_87` (giallo #eedc00) |
| `.navbar` | Reset Bootstrap: nessun background/border, `padding: 0`, `margin-bottom: 0` |
| `.navbar-header` | Flexbox full-width, tre `.navbar-wrap` figli |
| `.navbar-wrap` | Singola colonna flex, `height: 3.25rem` (↑4rem da md) |
| `.navbar-brand` | `width: 9.375rem`, `margin: 0 12px` |
| `.navbar-object` | Pulsante/link navbar, `font-weight: semibold`, `padding: 6px`, colore `$color_neutral_10` (bianco) |
| `.navbar-object-mainmenu` | Override per hamburger: icona trasparente in xs, sfondo `$color_secondary_95` da md |
| `.icon-round-yellow` | Icona circolare su sfondo giallo (stile custom DS) |
| `.icon-round-xs-trasparent` | Variante xs: sfondo trasparente (hamburger su mobile) |
| `#layer-01/02/03` | Pseudo: `::before` usato per estendere visivamente lo sfondo colonna del drilldown |

---

## Sticky behavior

L'header usa `position: fixed` applicato al `.sticky-wrap` quando `<header>` ha classe `.sticky`. Il JS aggiunge classi CSS per controllare la visibilità delle due bande durante lo scroll.

### Logica classi CSS

```scss
header.sticky {
  .sticky-wrap {
    position: fixed;
    width: 100%;
    z-index: 11;
    top: 0;
    transform: translateY(0px);
    transition: all 0.25s;

    /* Sticky iniziale (fedbar visibile, navbar in posizione) */
    &.sticky-mid {
      transform: translateY(-2.75rem);  // nasconde fedbar (44px)
    }

    /* Scroll verso il basso: nasconde anche la navbar */
    &.sticky-mid.scrollDown {
      transform: translateY(-6rem);     // nasconde fedbar + parte navbar
    }
  }
}
```

### Stati sticky

| Classe JS sul `.sticky-wrap` | Comportamento | Transform |
|------------------------------|---------------|-----------|
| _(nessuna)_ | Header completo visibile | `translateY(0)` |
| `.sticky-mid` | Fedbar nascosta (scroll leggero verso il basso) | `translateY(-2.75rem)` = -44px |
| `.sticky-mid.scrollDown` | Fedbar + parte navbar nascosta (scroll deciso) | `translateY(-6rem)` = -96px |

**Variante senza fedbar:** Se la pagina non ha `.section-fedbar`, le trasformazioni cambiano:
- `.sticky-mid` → `translateY(-44px)` (stesso valore ma calcolato diversamente)
- `.sticky-mid.scrollDown` → `translateY(-108px)`

**A breakpoint md:** I valori restano identici. La navbar aumenta di altezza (`4rem` da md), ma i translate della fedbar rimangono sulle 44px.

---

## Variabili SCSS coinvolte

| Variabile | Valore hex | Utilizzo |
|-----------|-----------|---------|
| `$color_primary_97` | `#f2f8ff` | Background fedbar |
| `$color_secondary_87` | `#eedc00` | Background navbar (giallo Poste) |
| `$color_neutral_10` | `#1a1a1a` | Testo/icone fedbar e navbar |
| `$color_primary_33` | `#0047bb` | Hover/active su fedbar, testo icona drilldown |
| `$color_primary_25` | `#03338f` | Blu Poste — indicatore active fedbar |
| `$color_secondary_95` | (giallo chiaro) | Background icona hamburger da md |
| `$font-weight-semibold` | `600` | Peso testo `.fedbar-object`, `.navbar-object` |

---

## Comportamento JS

Dal codice HTML (attributi ARIA e `data-*`) si inferisce il seguente meccanismo JS:

**Apertura drilldown menu:**
- `#mn-ctrl` (`aria-controls="menu-navigazione"`) — click apre il pannello `.section-drilldown-menu`
- JS alterna `aria-expanded` tra `"false"` e `"true"`
- Body riceve classe che permette stile `:has(.drilldown-menu.drilldown-menu-opened)` (visibile in `_base-element.scss` riga 27)

**Apertura offcanvas Business:**
- `button.offcanvas-toggle[data-menu-pnl="panel-business"]` con `aria-controls="siti-navigazione"` — click apre un offcanvas separato (presumibilmente `panel-business`, non presente tra i file include del kit corrente)

**Sticky:**
- JS osserva lo scroll e aggiunge/rimuove classi `.sticky-mid` e `.scrollDown` sul `.sticky-wrap`
- La transizione è gestita interamente via CSS (`transition: all 0.25s`)

---

## Delta Kit ↔ Figma

La ricerca Figma non era disponibile durante la generazione di questo capitolo (permesso negato). I nodi di riferimento noti dal file corporate sono:

- **sez-header** → `mod-header` (nodo 4292:50148)

| # | Area | Kit (HTML/SCSS) | Figma (stimato) | Note |
|---|------|----------------|-----------------|------|
| 1 | Navbar height mobile | 3.25rem (52px) | Da verificare | A md aumenta a 4rem — Figma potrebbe mostrare solo desktop |
| 2 | Logo width desktop | 194px | Da verificare | Mobile è 150px — verificare se Figma ha entrambe le varianti |
| 3 | Hamburger icon bg xs | Trasparente (`.icon-round-xs-trasparent`) | Da verificare | Il giallo `.icon-round-yellow` è presente solo da md — coerenza da verificare |
| 4 | Offcanvas Business | `data-menu-pnl="panel-business"` | Da verificare se esiste componente Figma | Include non trovato nel kit corrente |
| 5 | Quotazione PST in fedbar | Presente (badge green) | Da verificare | Elemento dinamico, potrebbe essere assente in Figma |
