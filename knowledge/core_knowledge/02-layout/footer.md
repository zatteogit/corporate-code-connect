---
chapter: "02-layout/footer"
title: "Footer"
status: complete
priority: medium
last-updated: "2026-04-03"
user-data-source:
  - "sal-ppt-oct25-jan26-processed.md"
  - "mail-operativi-completo-processed.md"
source-files:
  - posteit-digital-corporate/dist/includes/footer/footer-section-info.html
  - posteit-digital-corporate/dist/includes/footer/footer-section-info-with-image.html
  - posteit-digital-corporate/dist/includes/footer/footer-section-extra.html
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/pages/footer.shtml
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk) · sez-footer · mod-footer (4429:57031)"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

Il footer del DS Corporate è un elemento `<footer id="footer">` composto da due sezioni obbligatorie incluse via SSI: **section-footer-info** (informazioni societarie + social/logo) e **section-footer-extra** (copyright + link legali). Esistono due varianti del blocco info: quella base (`footer-section-info.html`) e quella con immagine aggiuntiva (`footer-section-info-with-image.html`).

---

## Table of Contents

- [Struttura completa footer](#struttura-completa-footer)
- [Section footer-info (variante base)](#section-footer-info-variante-base)
- [Section footer-info (variante con immagine)](#section-footer-info-variante-con-immagine)
- [Section footer-extra](#section-footer-extra)
- [Social bar pattern](#social-bar-pattern)
- [Variabili SCSS coinvolte](#variabili-scss-coinvolte)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Struttura completa footer

```html
<footer id="footer">

  <!-- Blocco info: variante base O variante con immagine -->
  <section class="section section-footer section-footer-info">
    <div class="section-wrap">
      <div class="container">
        <div class="row">
          <div class="col-sm-12">
            <!--#include virtual="/dist/includes/footer/footer-section-info.html" -->
            <!-- oppure: footer-section-info-with-image.html -->
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Blocco extra: copyright + link legali -->
  <section class="section section-footer section-footer-extra">
    <div class="section-wrap">
      <div class="container">
        <div class="row">
          <div class="col-sm-12">
            <!--#include virtual="/dist/includes/footer/footer-section-extra.html" -->
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Script e risorse JS -->
  <!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->

</footer>
```

Le due sezioni condividono la classe `.section-footer` con varianti `.section-footer-info` e `.section-footer-extra`.

---

## Section footer-info (variante base)

Layout a una colonna (`.col-sm-12`), con logo + social in riga superiore e colonne informative sotto.

```html
<h2 class="visually-hidden">Lorem ipsum footer titulum</h2>
<div class="row my-4 my-md-3 py-md-4">

  <!-- Riga superiore: logo + social -->
  <div class="col-12">
    <div class="row mb-3 mb-sm-4 mb-md-0">
      <div class="col-sm-12 d-flex flex-column flex-md-row
                  align-items-center justify-content-md-start
                  gap-3 gap-md-4 mb-md-5">

        <!-- Logo Poste -->
        <div class="footer-media-area">
          <img src="/dist/assets/core/images/loghi/logo-poste-italiane-medium.png"
               srcset="…@2x.png 2x"
               alt="Poste Italiane"
               class="img-fluid">
        </div>

        <!-- Social bar -->
        <div class="footer-media-area">
          <ul class="social-bar">
            <li><span class="icon icon-round icon-round-blue">
              <a href="#" target="_blank" title="…FaceBook…">
                <svg><use xlink:href="…#503a-facebook-c"></use></svg>
                <span class="visually-hidden">Facebook</span>
              </a>
            </span></li>
            <!-- Twitter #505a-twitter-c -->
            <!-- Linkedin #507a-linkedin-c -->
            <!-- Youtube  #506a-youtube-c -->
            <!-- Instagram #504a-Instagram-c -->
          </ul>
        </div>

      </div>
    </div>
  </div>

  <!-- Riga colonne informative -->
  <div class="col-12">
    <div class="row g-4">

      <div class="col-12 col-md-6 col-lg-4">
        <h3 class="h6 d-block">Informazioni societarie Poste Italiane SPA</h3>
        <ul class="footer-column list-unstyled">
          <li>Capitale Sociale: 1.306.110.000 euro i.v.</li>
          <li>Codice Fiscale e Registro Imprese Roma n. 97103880585</li>
          <li>N. Iscrizione al REA 842633</li>
          <li>Partita IVA 01114601006</li>
        </ul>
      </div>

      <div class="col-12 col-md-6 col-lg-4">
        <h3 class="h6 d-block">Area personale</h3>
        <ul class="footer-column list-unstyled">
          <li>Viale Europa, 190 - 00144 Roma</li>
          <li>Tel. +39 06 5958.1</li>
          <li>Fax +39 06 5958.9100</li>
        </ul>
      </div>

    </div>
  </div>

</div>
```

### Struttura colonne informative (variante base)

| Colonna | Breakpoint | Contenuto |
|---------|-----------|-----------|
| Informazioni societarie | `col-12 col-md-6 col-lg-4` | Dati legali: capitale, CF, REA, P.IVA |
| Area personale / Contatti | `col-12 col-md-6 col-lg-4` | Indirizzo sede, telefono, fax |

---

## Section footer-info (variante con immagine)

Layout a due colonne principali: **col-md-7** (informazioni) + **col-md-5** (social + immagine partner).

```html
<h2 class="visually-hidden">Lorem ipsum footer titulum</h2>
<div class="row my-4 my-md-3 py-md-4">
  <div class="col-12">
    <div class="row g-4">

      <!-- Colonna sinistra: testo informativo -->
      <div class="col-12 col-md-7 col-lg-8">
        <div class="row g-4">
          <div class="col-12 col-lg-6">
            <h3 class="h6 d-block">Informazioni societarie Poste Italiane SPA</h3>
            <ul class="footer-column list-unstyled">…</ul>
          </div>
          <div class="col-12 col-lg-6">
            <h3 class="h6 d-block">Area personale</h3>
            <ul class="footer-column list-unstyled">…</ul>
          </div>
        </div>
      </div>

      <!-- Colonna destra: social + logo partner -->
      <div class="col-12 col-md-5 col-lg-4">
        <div class="row">
          <div class="col-12 text-center d-flex flex-column gap-3 gap-md-4">

            <!-- Social bar -->
            <div class="footer-media-area">
              <ul class="social-bar">…</ul>
            </div>

            <!-- Immagine partner (es. Milano Cortina 2026) -->
            <div class="footer-media-area">
              <a href="…" title="Milano Cortina 2026" target="_blank">
                <img alt="Milano Cortina 2026"
                     class="img-fluid"
                     src="/dist/assets/core/images/loghi/logo-milano-cortina-2026.png"
                     style="max-width: 260px;">
              </a>
            </div>

          </div>
        </div>
      </div>

    </div>
  </div>
</div>
```

### Struttura colonne (variante con immagine)

| Colonna | Classi Bootstrap | Contenuto |
|---------|-----------------|-----------|
| Sinistra info | `col-12 col-md-7 col-lg-8` | Due sotto-colonne `col-lg-6` con dati societari + contatti |
| Destra media | `col-12 col-md-5 col-lg-4` | Social bar + logo partner in `footer-media-area` |

**Nota:** Il file contiene una versione commentata `<!-- -->` con layout a tre colonne (`col-12 col-sm-6 col-lg-4`) — versione precedente non in uso.

---

## Section footer-extra

Striscia inferiore con copyright a sinistra e link legali a destra.

```html
<div class="row my-4">

  <!-- Copyright -->
  <div class="col-md-6">
    <span class="d-flex flex-column flex-lg-row gap-2 gap-lg-3
                 text-center text-md-start">
      <span class="text-nowrap">© Poste Italiane 2026</span>
      <span class="text-nowrap">Partita iva : 01114601006</span>
    </span>
  </div>

  <!-- Link legali -->
  <div class="col-md-6">
    <div class="clearfix">
      <div class="base-footer mt-3 mt-md-0">
        <div class="clearfix">
          <ul class="list-unstyled list-inline
                     text-center text-md-end float-md-end">
            <li class="list-inline-item">
              <a class="block fs-small" href="#">Privacy</a>
            </li>
            <li class="list-inline-item">
              <a class="block fs-small" href="#">Dichiarazione di accessibilità</a>
            </li>
            <li class="list-inline-item">
              <a class="block fs-small" href="#">Preferenze Cookie</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>

</div>
```

### Struttura footer-extra

| Colonna | Classi | Contenuto |
|---------|--------|-----------|
| Sinistra | `col-md-6` | Copyright anno + P.IVA. Mobile: flex column; da lg: flex row con `gap-lg-3` |
| Destra | `col-md-6` | Link Privacy, Dichiarazione di accessibilità, Preferenze Cookie. Testo `.fs-small` (14px), allineati a destra da md con `float-md-end` |

---

## Social bar pattern

La social bar è una `ul.social-bar` con icone SVG circolari. È usata in entrambe le varianti del footer-info.

```html
<ul class="social-bar">
  <li>
    <span class="icon icon-round icon-round-blue">
      <a title="Visita il nostro canale FaceBook, in una nuova finestra del browser"
         href="#" target="_blank">
        <svg focusable="false">
          <title>Facebook, link esterno…</title>
          <use xlink:href="…sprite.svg#503a-facebook-c"></use>
        </svg>
        <span class="visually-hidden">Facebook</span>
      </a>
    </span>
  </li>
  <!-- … Twitter, Linkedin, Youtube, Instagram -->
</ul>
```

### Icone sprite social

| Rete | ID sprite |
|------|-----------|
| Facebook | `#503a-facebook-c` |
| Twitter | `#505a-twitter-c` |
| Linkedin | `#507a-linkedin-c` |
| Youtube | `#506a-youtube-c` |
| Instagram | `#504a-Instagram-c` |

### SCSS social-bar

```scss
ul.social-bar {
  display: inline-block;
  padding: 0;
  list-style: none;

  li {
    display: inline-block;
    padding: 0 3px;

    a { border-radius: 8px; }

    svg {
      max-height: 1.5rem;
      max-width: 1.5rem;
      fill: $color_neutral_100;     // bianco
      color: $color_neutral_100;
      vertical-align: top;
    }
  }
}

// Varianti di allineamento (non usate nel footer, disponibili come utility)
.social-bar-container-left  ul.social-bar { float: left;  }
.social-bar-container-right ul.social-bar { float: right; }
```

A breakpoint md (768px) `li` passa da `display: inline-block` a `display: inline-block` (rimane invariato) ma il sistema overrideisce il padding a `3px 0px`:

```scss
// @media md
.section-footer-info ul.social-bar li {
  display: inline-block;
  padding: 3px 0px;
}
```

---

## Variabili SCSS coinvolte

| Variabile | Valore hex | Utilizzo |
|-----------|-----------|---------|
| `$color_secondary_87` | `#eedc00` | Background `.section-footer-main`, `.section-footer-info` |
| `$color_primary_97` | `#f2f8ff` | Background `.section-footer-extra` |
| `$color_neutral_10` | `#1a1a1a` | Testo link in `.footer-column` e `.base-footer` |
| `$color_neutral_100` | `#fff` | Fill SVG icone social |
| `$font-weight-semibold` | `600` | Peso link in `.footer-column li a` e `.base-footer li a` |

### SCSS footer (estratto)

```scss
footer {
  .section-footer {
    &.section-footer-main,
    &.section-footer-info {
      background-color: $color_secondary_87;  // giallo
    }

    &.section-footer-info ul.footer-column li a {
      color: $color_neutral_10;
      font-size: 0.875rem;    // 14px
      font-weight: 600;
      &:hover { text-decoration: underline; }
    }

    &.section-footer-extra {
      background-color: $color_primary_97;    // azzurro chiarissimo

      .base-footer ul li a {
        color: $color_neutral_10;
        font-size: 0.875rem;
        font-weight: 600;
        &:hover { text-decoration: underline; }
      }
    }
  }
}
```

---

## Figma — Node IDs confermati (2026-04-03)

### Pagina Componenti ⚙️ (`2203:3156`) — con breakpoints

| Frame / Symbol | Node ID | Descrizione |
|----------------|---------|-------------|
| `comp-footer-main` | `2641:2322` | Footer principale con varianti breakpoint |
| `breakpoint=md, variant=default` | `3629:5344` | Footer desktop completo |
| `breakpoint=md, variant=mini` | `8679:90853` | Footer desktop compatto |
| `breakpoint=xs, variant=default` | `8679:50482` | Footer mobile completo |
| `breakpoint=xs, variant=mini` | `8679:85677` | Footer mobile compatto |
| `comp-footer-bottom` | `4292:50269` | Barra legale/copyright |
| `comp-footer-bottom breakpoint=md` | `4292:50270` | Barra legale desktop |
| `comp-footer-bottom breakpoint=xs` | `8679:133577` | Barra legale mobile |

### Pagina Moduli (`4292:29517`)

| Frame / Symbol | Node ID | Descrizione |
|----------------|---------|-------------|
| `mod-footer` (frame) | `4429:57031` | Container modulo con 2 varianti |
| `variant=default` | `4296:51756` | Footer completo standard |
| `variant=mini` | `8679:84743` | Footer compatto (mini) |

## Delta Kit ↔ Figma

Nodo di riferimento: **mod-footer** (4429:57031). Varianti confermate: `default` e `mini`.

| # | Area | Kit (HTML/SCSS) | Figma (stimato) | Priorità |
|---|------|----------------|-----------------|----------|
| 1 | Varianti footer-info | Due varianti: base (logo in alto) e with-image (col-md-7 + col-md-5) | Da verificare se entrambe le varianti sono rappresentate | 🟡 media |
| 2 | Logo partner in footer | `logo-milano-cortina-2026.png` hardcoded con `max-width: 260px` inline | Probabilmente un placeholder generico in Figma | 🟡 media |
| 3 | Link legali footer-extra | 3 link: Privacy, Dichiarazione accessibilità, Preferenze Cookie | Verificare se il numero e l'ordine coincide | 🟢 bassa |
| 4 | Copyright dinamico | Anno hardcoded "2026" | Dato dinamico — non confrontabile con Figma | 🟢 bassa |
| 5 | Twitter vs X | Icona ancora "Twitter" (`#505a-twitter-c`) | Verificare se Figma ha aggiornato a X (2023) | 🔴 alta |
| 6 | Background footer-info | `$color_secondary_87` (giallo) | Da confermare — il footer giallo è caratteristico del corporate | 🟢 bassa |

---

## Variante: footer layout "right" — co-branding (mar 2026)

*Fonte: `mail-operativi-completo-processed.md` — rilascio 18/03/2026 (Marseglia)*

**Nuova opzione CMS:** logo posizionato a **destra** invece che nella posizione standard.

**Uso previsto:** pagine con co-branding (es. Milano-Cortina 2026, sponsorizzazioni) dove il logo partner deve essere evidenziato sul lato destro del footer.

**Configurazione:** proprietà CMS per singola pagina/sezione — non richiede modifiche al kit HTML.

> **Nota:** il logo partner (es. `logo-milano-cortina-2026.png`) è attualmente hardcoded nel file `footer-section-info-with-image.html` con `max-width: 260px` inline. In produzione Hugo il percorso sarà configurabile via CMS.

---

## CR — Doppio template footer (in sviluppo)

*Fonte: `sal-ppt-oct25-jan26-processed.md` + `mail-operativi-completo-processed.md`*

**CR inclusa nel pacchetto 17K€ approvato (25/02/2026):**

> **1-REQ:** Footer — nuova gestione doppi loghi e struttura

**Stato (28/01/2026):** in progress (in predisposizione)

**Scopo:** supportare footer con doppio logo (es. Poste + partner) in layout flessibile, superando la soluzione attuale con immagine statica hardcoded.

⚠️ Finché questa CR non è rilasciata, usare la variante `footer-section-info-with-image.html` come workaround per i co-branding.
