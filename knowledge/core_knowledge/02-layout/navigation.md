---
chapter: "02-layout/navigation"
title: "Navigation"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/includes/navigation/drilldown-menu.html
  - posteit-digital-corporate/dist/includes/object/module-intro-01.html
  - posteit-digital-corporate/dist/includes/object/module-intro-boxed-minimal-01.html
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_mixins.scss
  - posteit-digital-corporate/dist/pages/menu.shtml
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk) · sez-nav · mod-nav-v (7127:77441) · mod-widget-utility (7127:75748)"
figma-read: "2026-04-03 — metadata pagina Componenti letto via MCP Figma desktop"
figma-nodes:
  pagina-componenti-id: "2203:3156"
  section-navigazione: "4604:189558"
  comp-navigazione-pager: "7868:153607"
  comp-navigazione-rail: "8172:123265"
  rail-overflow-false: "8172:123264"
  rail-overflow-true: "8172:123263"
  atom-nav-v-element: "4297:55302"
  atom-nav-menu-heading: "7263:139796"
  atom-nav-v-heading: "3925:199285"
  atom-nav-v-li: "3189:28736"
  atom-top-menu-item: "3717:43630"
  atom-main-menu-item: "3717:43652"
  atom-top-menu-action: "3717:43643"
  pagina-moduli-id: "4292:29517"
  mod-nav-v: "7127:77441"
  mod-widget-utility: "7127:75748"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

Il DS Corporate usa un **drilldown menu a tre layer** come pattern principale di navigazione globale. È un pannello fisso (`position: fixed`) che scorre verticalmente dentro `<header>`, aperto dall'hamburger button della navbar. I tre layer si affiancano orizzontalmente su desktop (lg+) e si sovrappongono sequenzialmente su mobile. Completano il sistema di navigazione: il **breadcrumb** (nei moduli intro delle pagine foglia) e la **navigation spalla** inline nel layout foglia. Non sono stati trovati include separati per `panel-menu` o `offcanvas-business` nel kit corrente.

---

## Table of Contents

- [Drilldown menu — struttura generale](#drilldown-menu--struttura-generale)
- [Layer 01 — primo livello](#layer-01--primo-livello)
- [Layer 02 — secondo livello](#layer-02--secondo-livello)
- [Layer 03 — terzo livello](#layer-03--terzo-livello)
- [Drilldown — card promo nei layer](#drilldown--card-promo-nei-layer)
- [Comportamento responsive e JS](#comportamento-responsive-e-js)
- [SCSS drilldown menu](#scss-drilldown-menu)
- [Breadcrumb](#breadcrumb)
- [Navigation spalla](#navigation-spalla)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Drilldown menu — struttura generale

Il drilldown è incluso come `<nav>` dentro `<section class="section section-drilldown-menu">`, che è **dentro `<header>`** ma **fuori dal `.sticky-wrap`**.

```html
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
```

### Wrapper drilldown

```html
<nav aria-label="Menu principale">
  <div class="drilldown-menu drilldown-menu-opened"
       aria-describedby="tit-menu subtit-menu">
    <div class="row">

      <!-- Layer 01 -->
      <div class="col-md-8 col-lg-4 position-relative d-none d-lg-block"
           id="layer-01">…</div>

      <!-- Layer 02 -->
      <div class="col-md-8 col-lg-4 position-relative d-none d-lg-block"
           id="layer-02">…</div>

      <!-- Layer 03 -->
      <div class="col-md-8 col-lg-4 position-relative"
           id="layer-03">…</div>

    </div>
  </div>
</nav>
```

**Classi chiave:**

| Classe | Ruolo |
|--------|-------|
| `.drilldown-menu` | Wrapper interno al `<nav>` |
| `.drilldown-menu-opened` | Stato aperto — JS aggiunge/rimuove questa classe |
| `#layer-01`, `#layer-02`, `#layer-03` | Tre colonne del menu a drill; ciascuna `col-lg-4` |
| `d-none d-lg-block` | Layer 01 e 02 sono **nascosti su mobile** — visibili solo da lg; Layer 03 è sempre visibile |

---

## Layer 01 — primo livello

Contiene il titolo del sito e la lista delle macro-sezioni di navigazione.

```html
<div class="col-md-8 col-lg-4 position-relative d-none d-lg-block" id="layer-01">

  <!-- Label per screen reader -->
  <div class="drilldown-layer-wrap-sronly">
    <h2 id="tit-menu" class="visually-hidden">Menu di navigazione lorem</h2>
    <p id="subtit-menu" class="visually-hidden">
      Primo livello del menù di navigazione ipsum
    </p>
  </div>

  <div class="drilldown-layer-wrap drilldown-layer-wrap-visible">
    <div class="drilldown-section-wrap">

      <!-- Sezione lista voci -->
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <h3 class="heading h4 fw-medium d-none d-lg-block">Poste Italiane</h3>
          <ul>
            <li class="menu-item-active">
              <button aria-controls="panel-azienda"
                      aria-expanded="true"
                      id="btn-azienda">Azienda</button>
            </li>
            <li><button aria-expanded="false">Investitori</button></li>
            <li><button aria-expanded="false">Governance</button></li>
            <li><button aria-expanded="false">Media</button></li>
            <li><button aria-expanded="false">Contratti trasparenti</button></li>
            <li><button aria-expanded="false">Sostenibilità</button></li>
            <li><button aria-expanded="false">Carriere</button></li>
          </ul>
        </div>
      </div>

      <!-- Sezione card promo opzionale -->
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <div class="card card-mini shadow-none m-n3">…</div>
        </div>
      </div>

    </div>
  </div>

</div>
```

**Elementi principali Layer 01:**

| Elemento | Classe/ID | Ruolo |
|----------|-----------|-------|
| Titolo sito | `<h3 class="heading h4 fw-medium">` | "Poste Italiane" — visibile solo `d-none d-lg-block` |
| Voce menu attiva | `<li class="menu-item-active">` | Background `$color_neutral_98`, bordo sinistro blu |
| `<button>` voci | `aria-controls="panel-X"` + `aria-expanded` | Trigger per apertura layer successivo; nessuna arrow icon — usa CSS `background-image` |
| Card promo | `card card-mini shadow-none` | Card opzionale di approfondimento — nessun bordo, margini negativi `m-n3` |

---

## Layer 02 — secondo livello

Mostra i sotto-item della voce selezionata in Layer 01. Ha un back button visibile solo su mobile (`.d-lg-none`).

```html
<div class="col-md-8 col-lg-4 position-relative d-none d-lg-block" id="layer-02">

  <div class="drilldown-layer-wrap-sronly">
    <p class="visually-hidden">Secondo livello del menù…</p>
  </div>

  <!-- Pannello: id="panel-azienda", controllato da btn-azienda -->
  <div class="drilldown-layer-wrap drilldown-layer-wrap-visible"
       id="panel-azienda"
       aria-hidden="false"
       aria-labelledby="btn-azienda">

    <!-- Back button (solo mobile) -->
    <div class="drilldown-section-wrap d-lg-none">
      <div class="drilldown-section drilldown-section-pinned">
        <div class="drilldown-section-obj">
          <button class="btn btn-icon btn-link btn-sm">
            <span class="icon">
              <svg><use xlink:href="…#008b-navigate-before-m"></use></svg>
            </span>
            Indietro
          </button>
        </div>
      </div>
    </div>

    <!-- Lista voci di secondo livello -->
    <div class="drilldown-section-wrap">
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <!-- Titolo sezione come link -->
          <h3 class="heading h4 fw-medium">
            <a href="#">Azienda
              <span class="icon"><svg><use xlink:href="…#001b-arrow-forward-m"></use></svg></span>
            </a>
          </h3>
          <ul>
            <li class="menu-item-active">
              <button aria-expanded="true" aria-controls="panel-chisiamo"
                      id="btn-chisiamo">Chi siamo</button>
            </li>
            <li><a href="#">Società del gruppo</a></li>
            <li><a href="#">Modello di Business</a></li>
            <li><a href="#">Area di Business</a></li>
            <li><button aria-expanded="false">Fornitori</button></li>
            <li><button aria-expanded="false">Vetrina immobiliare</button></li>
            <li><a href="#">Progetto Polis</a></li>
            <li><a href="#">La nostra storia</a></li>
            <li><button aria-expanded="false">Casina</button></li>
          </ul>
        </div>
      </div>
    </div>

  </div>
</div>
```

**Differenza vs Layer 01:** il titolo `h3.heading` è qui un `<a href>` con freccia arrow-forward, non solo testo. Le voci possono essere sia `<button>` (aprono Layer 03) sia `<a>` diretti.

---

## Layer 03 — terzo livello

Layer terminale. Contiene i link foglia e una card mini con immagine. **Non ha `d-none d-lg-block`** — è visibile anche su mobile (è il layer attivo in navigazione progressiva).

```html
<div class="col-md-8 col-lg-4 position-relative" id="layer-03">

  <div class="drilldown-layer-wrap-sronly">
    <p class="visually-hidden">Terzo livello del menù…</p>
  </div>

  <!-- Pannello -->
  <div class="drilldown-layer-wrap drilldown-layer-wrap-visible drilldown-layer-wrap-active"
       id="panel-chisiamo"
       aria-hidden="false"
       aria-labelledby="btn-chisiamo">

    <!-- Back button mobile: mostra label del livello padre -->
    <div class="drilldown-section-wrap d-lg-none">
      <div class="drilldown-section drilldown-section-pinned">
        <div class="drilldown-section-obj">
          <button class="btn btn-icon btn-link btn-sm" aria-hidden="">
            <span class="icon">
              <svg><use xlink:href="…#008b-navigate-before-m"></use></svg>
            </span>
            Azienda
          </button>
        </div>
      </div>
    </div>

    <!-- Link foglia -->
    <div class="drilldown-section-wrap">
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <h3 class="heading h4 fw-medium">
            <a href="#">Chi siamo
              <span class="icon">…arrow-forward…</span>
            </a>
          </h3>
          <ul>
            <li><a href="#">Organizzazione</a></li>
            <li class="menu-item-active"><a href="#">I nostri manager</a></li>
            <li><a href="#">Strategia omnicanale</a></li>
          </ul>
        </div>
      </div>

      <!-- Card mini con immagine -->
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <div class="card card-mini shadow-none border m-n3">
            <div class="d-flex justify-content-between gap-2">
              <div class="d-flex flex-column gap-0 min-w-0">
                <div class="card-body">
                  <div class="card-wrap" id="card-mini-text">
                    <p class="card-text">Lorem ipsum…</p>
                  </div>
                </div>
                <div class="card-footer">
                  <a class="btn btn-icon btn-link btn-sm"
                     href="#" aria-labelledby="card-mini-text">
                    <span class="icon">…arrow-forward…</span>
                    Approfondisci
                  </a>
                </div>
              </div>
              <!-- Immagine: visibile tranne a lg (si nasconde in spazio ridotto) -->
              <div class="d-flex d-none d-sm-flex d-lg-none d-xl-flex flex-shrink-0">
                <div class="picture-wrap rounded-start-0">
                  <picture>
                    <img src="https://picsum.photos/id/293/136/136" alt="…">
                  </picture>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
```

**Particolarità immagine card Layer 03:** classe `d-none d-sm-flex d-lg-none d-xl-flex` — l'immagine è visibile su sm/md e da xl in su; nascosta su xs e tra lg e xl (spazio limitato con tre colonne).

---

## Drilldown — card promo nei layer

In Layer 01 e Layer 03 possono comparire card promozionali. Esistono due varianti:

| Variante | Layer | Classi | Contenuto |
|----------|-------|--------|-----------|
| Card senza bordo | Layer 01 | `card card-mini shadow-none m-n3` | Titolo + testo + link "Approfondisci" + icona grande |
| Card con bordo + immagine | Layer 03 | `card card-mini shadow-none border m-n3` | Testo + link "Approfondisci" + immagine 136×136 condizionale |

Il margine negativo `m-n3` (Bootstrap `margin: -1rem`) compensa il padding del `.drilldown-section-obj` (che ha `padding: 1rem`).

---

## Comportamento responsive e JS

### Navigazione mobile (< lg)

Su mobile i tre layer occupano l'intera larghezza e si mostrano uno alla volta:
1. Inizialmente è visibile **Layer 03** (o il layer che contiene l'ultimo stato attivo)
2. Il click su un `<button>` con `aria-controls="panel-X"` mostra il pannello corrispondente
3. Il back button (`.drilldown-section-pinned`, `d-lg-none`) permette di tornare al layer precedente
4. JS gestisce la visibilità `aria-hidden="true/false"` sui pannelli

### Navigazione desktop (≥ lg)

Su desktop i tre layer sono affiancati in `col-lg-4` ciascuno:
- **Layer 01** sempre visibile (col sfondo `$color_neutral_100`)
- **Layer 02** visibile se c'è un `menu-item-active` in Layer 01 (sfondo `$color_neutral_98`)
- **Layer 03** visibile se c'è un `menu-item-active` in Layer 02 (sfondo `$color_neutral_95`)
- I back button (`d-lg-none`) sono nascosti
- La classe `drilldown-layer-wrap-active` su Layer 03 segnala il pannello terminale attivo

### Apertura/chiusura menu

- Il button `#mn-ctrl` in navbar ha `aria-controls="menu-navigazione"` e classe `offcanvas-toggle`
- JS aggiunge/rimuove `drilldown-menu-opened` su `.drilldown-menu`
- Il body ottiene una classe (non esplicitata nel kit) che il SCSS intercetta con `:has(.drilldown-menu.drilldown-menu-opened)` (riga 27 di `_base-element.scss`) per eventuali side-effect globali
- La `.section-drilldown-menu` è `position: fixed; z-index: 2` — si sovrappone al main

---

## SCSS drilldown menu

### Contenitore section

```scss
header .section-drilldown-menu {
  position: fixed;
  width: 100%;
  background-color: $color_neutral_100;   // bianco
  top: auto;
  left: 0;
  z-index: 2;

  // Layer background (base/mobile)
  #layer-01, #layer-02, #layer-03 {
    background-color: $color_neutral_100;
  }
}
```

A **md** (768px): la `.section-drilldown-menu` ottiene `background-color: rgba(0,0,0,.5)` — scrim semitrasparente attorno al pannello.

A **lg** (992px): i layer ricevono sfondi differenziati per profondità:

```scss
// @media lg
#layer-01 { background-color: $color_neutral_100; }  // bianco
#layer-02 { background-color: $color_neutral_98; }   // grigio 98
#layer-03 { background-color: $color_neutral_95; }   // grigio 95
```

### Layer wrap

```scss
.drilldown-layer-wrap {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  height: calc(100vh - 6rem);   // altezza viewport meno header
  padding: 1.5rem 1rem;
}

.drilldown-section-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  // Se contiene la sezione pinned (back button), margin reset
  &:has(.drilldown-section-pinned) {
    margin: 0 0 0 -.75rem;
    .drilldown-section-obj { padding-left: 0; padding-right: 0; }
  }
}

.drilldown-section-obj {
  padding: 0 1rem 1rem 1rem;
}
```

### Item di lista

```scss
.drilldown-section-obj ul li {
  display: flex;
  color: #0047bb;           // $color_primary_33
  overflow: hidden;
  position: relative;

  button, a:not(.btn) {
    font-weight: 400;
    width: 100%;
    padding: .25rem 2.75rem .25rem 1rem;
    color: $color_neutral_10;
    text-decoration: none;
  }

  // Freccia destram destra tramite background-image SVG
  button {
    background-image: url(…/008a-navigate-next-m-primary33.svg);
    background-position: right 1.125rem center;
    background-repeat: no-repeat;
  }
}
```

### Stato hover/focus/active

```scss
li:hover, li:focus, li.menu-item-active {
  // Bordo sinistro indicatore (2px blu)
  &:before {
    @include pseudo-elements-obj(2px, 100%, 0, auto, 0, auto,
                                  $color_primary_25, 0, false);
  }
}

// Background differenziati per layer
li.menu-item-active:is(#layer-01 li:has(button)) { background-color: $color_neutral_98; }
li.menu-item-active:is(#layer-02 li:has(button)) { background-color: $color_neutral_95; }
li.menu-item-active:is(#layer-03 li:has(button)) { background-color: $color_neutral_95; }

li a:hover, li button:hover,
li.menu-item-active a, li.menu-item-active button {
  color: $color_primary_25;
}
```

---

## Breadcrumb

Il breadcrumb è integrato nei **moduli intro** delle pagine foglia — non è un include standalone ma parte dell'HTML del modulo.

### HTML pattern

```html
<!-- In module-intro-01.html (foglia comunicato) -->
<nav aria-label="breadcrumb">
  <ol class="breadcrumb d-none d-sm-block breadcrumb-sm-trim-a">
    <li>
      <a href="#" title="…">
        <span class="icon">
          <!-- Freccia sinistra SVG inline (chevron-left) -->
          <svg …><path …/></svg>
        </span>
        <span>Media</span>
      </a>
    </li>
    <li>
      <a href="#"><span>Comunicati stampa</span></a>
    </li>
  </ol>
</nav>

<!-- In module-intro-boxed-minimal-01.html (foglia manager, 3 livelli) -->
<nav aria-label="breadcrumb">
  <ol class="breadcrumb d-none d-sm-block">
    <li><a href="#"><span class="icon">…chevron…</span><span>Azienda</span></a></li>
    <li><a href="#"><span>Chi siamo</span></a></li>
    <li><a href="#"><span>I nostri manager</span></a></li>
  </ol>
</nav>
```

**Note:**
- `d-none d-sm-block` — il breadcrumb è **nascosto su xs mobile** (< 576px)
- Il primo `<li>` usa un'icona SVG inline (chevron-left, fill `#646568` = neutral 40) prima del testo — non è un'icona sprite
- I `<li>` successivi usano `::before { content: "\2022" }` (bullet • via CSS) come separatore
- **Troncamento Voci (aggiornamento 18/03/2026):** Per direttiva editoriale ratificata, **devono essere omesse dalla visualizzazione del breadcrumb la primissima voce** (HP root) e **l'ultima voce** (relativa alla pagina corrente che l'utente sta visualizzando).

### Classi breadcrumb

```scss
.breadcrumb {
  margin-bottom: 0;
  background-color: transparent;
  padding: 0 0 2rem 0;
  display: block;

  li {
    font-size: $font-size-base;      // 16px
    color: $color_neutral_40;
    font-weight: $font-weight-normal; // 400
    display: inline-block;

    // Primo elemento uppercase + semibold
    &:first-child {
      text-transform: uppercase;
      font-weight: $font-weight-semibold;  // 600
    }

    // Separatore bullet tra elementi
    & + li::before {
      content: "\2022";     // •
      padding: 0 .25rem;
      color: $color_neutral_40;
    }

    a {
      display: inline-block;
      color: $color_neutral_40;
      text-decoration: none;
    }
  }
}
```

### Breadcrumb trim (`breadcrumb-lg-trim-a`)

Il sistema include un mixin per il troncamento dei link intermedi del breadcrumb. La classe pattern è `.breadcrumb.breadcrumb-{breakpoint}-trim-a`.

```scss
// _mixins.scss — mixin breadcrumb-trim
@mixin breadcrumb-trim($breakpoint: null) {
  $prefix: if($breakpoint == null, "", "-#{$breakpoint}");

  .breadcrumb.breadcrumb#{$prefix}-trim-a li + li:not(:last-child) {
    span[data-trim=trim] {
      text-indent: -9999px;   // testo nascosto
      position: absolute;
      z-index: 2;
    }
    a::after { content: "..."; }          // mostra "…" al posto del testo

    a:hover::after,
    a:focus-visible::after { content: ""; }

    a:hover span[data-trim=trim],
    a:focus-visible span[data-trim=trim] {
      text-indent: 0;   // al focus/hover il testo reale torna visibile
      position: relative;
    }
  }
}
```

Il mixin viene chiamato per ogni breakpoint:

```scss
@include breadcrumb-trim();       // no prefix (default)
// @media sm:
@include breadcrumb-trim(sm);
// @media md:
@include breadcrumb-trim(md);
// @media lg:
@include breadcrumb-trim(lg);
// @media xl:
@include breadcrumb-trim(xl);
// @media xxl:
@include breadcrumb-trim(xxl);
```

**Uso nel kit:** `module-intro-01.html` usa `breadcrumb-sm-trim-a` — i link intermedi sono troncati con "…" da sm in su, con testo completo rivelato al hover/focus.

**Come usare la classe `data-trim`:** gli `<span>` con testo nei link breadcrumb intermedi devono avere `data-trim="trim"` per attivare il troncamento.

---

## Navigation spalla

Non è stato trovato un include separato per la navigation spalla nel kit corrente. Il pattern è implementato **inline nel layout foglia** (`foglia-manager.shtml`) come colonna contextual destra:

```html
<!-- Foglia manager: col-lg-4 a destra con reverse flex -->
<div class="row flex-lg-row-reverse gx-lg-6">

  <!-- Spalla destra (a sinistra visivamente su mobile) -->
  <div class="col col-12 col-lg-4">
    <div class="align-self-start mb-4">
      <div class="contextual-wrap d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4">

        <!-- Azioni condivisione (share, leggi) -->
        <div class="contextual-object contextual-share">
          <p class="mb-md-4 border-bottom">
            <button class="btn btn-icon btn-sm btn-link">…Condividi</button>
            <button class="btn btn-icon btn-sm btn-link">…Leggi</button>
          </p>
        </div>

        <!-- Immagine + info persona -->
        <div class="contextual-object d-none d-lg-block">
          <img class="img-fluid rounded-3 mb-3" …>
          <div class="d-flex flex-column gap-2">
            <span class="caption">Matteo Del Fante</span>
            <span>Amministratore delegato</span>
          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- Contenuto principale: col-lg-8 -->
  <div class="col col-lg-8">…</div>

</div>
```

**Caratteristiche:**
- `flex-lg-row-reverse` — su desktop la spalla appare a destra, su mobile è prima nel DOM
- `contextual-wrap` + `flex-lg-column-reverse` — l'ordine degli elementi in spalla si inverte tra mobile e desktop
- La spalla non usa un `panel-menu` strutturato (come in retail) — è un pattern ad hoc per le foglie corporate
- `.caption` per il nome della persona (uppercase, semibold, 16px, `$color_neutral_30`)

---

## Delta Kit ↔ Figma

La ricerca Figma non era disponibile durante la generazione (permesso negato). Nodi di riferimento noti:

- **mod-nav-v** (7127:77441) — drilldown menu verticale
- **mod-widget-utility** (7127:75748) — probabile breadcrumb/navigation utility

| # | Area | Kit (HTML/SCSS) | Figma (stimato) | Priorità |
|---|------|----------------|-----------------|----------|
| 1 | Layer 01/02 nascosti su mobile | `d-none d-lg-block` | Da verificare se Figma documenta la vista mobile | 🟡 media |
| 2 | Card promo nei layer | Variante senza bordo (L01) e con bordo+immagine (L03) | Da verificare se Figma ha entrambe le varianti card | 🟡 media |
| 3 | Immagine card L03 | `d-none d-sm-flex d-lg-none d-xl-flex` (nascosta a lg) | Comportamento non documentabile in Figma statico | 🟢 bassa |
| 4 | Back button | `d-lg-none` — solo mobile | Verificare se Figma mostra la vista mobile con back button | 🟡 media |
| 5 | Breadcrumb primo li | `text-transform: uppercase; font-weight: semibold` | Da verificare se Figma ha questo stile sul primo item | 🔴 alta |
| 6 | Breadcrumb separatore | Bullet `•` (`\2022`) via CSS `::before` | Da verificare — Figma potrebbe usare `/` o `>` | 🔴 alta |
| 7 | Navigation spalla | Pattern inline con `contextual-wrap`, nessun `panel-menu` component | Da verificare se Figma ha un componente dedicato per spalla foglia | 🟡 media |
| 8 | `offcanvas-business` | `data-menu-pnl="panel-business"` in fedbar ma include non presente nel kit | Da verificare se esiste componente Figma per il pannello Business | 🔴 alta |

---

## Known Issues — Menu (Log 2025-11-27)

*Fonte: `user-data/20251127 Segnalazioni Corporate.xlsx`*

| Priorità | Descrizione | Stato |
|----------|-------------|-------|
| 🔴 Alta | **Terzo livello — etichetta "torna al L2" errata:** nel layer 03, la voce che riporta al secondo livello mostra il nome del terzo livello corrente invece del nome del L2 | Aperto |
| 🟡 Media | **Prima voce del pannello L2 rimane sottolineata** anche quando non si è sulla pagina corrispondente (active state CSS errato) | Aperto |
| 🟡 Media | **Menu contestuale** (spalla foglia): formattazione non coerente tra live preview e linea guida | da ricontrollare COM |
