---
chapter: "00-overview/live-site-audit"
title: "Live Site Audit — preview.posteitaliane.it"
status: complete
priority: high
last-updated: "2026-04-03"
source: "Esplorazione diretta su rete aziendale — https://www.preview.posteitaliane.it"
note: "Ambiente di staging. Certificato TLS self-signed (*.azureedge.net). Accessibile solo su VPN/rete corporate."
---

## Sommario

Audit del sito di staging `preview.posteitaliane.it` eseguito il 2026-04-03 tramite navigazione diretta con accesso alla rete aziendale. Copre: stack tecnico lato browser, struttura header/footer, pattern HTML dei moduli, layout delle pagine, navigazione a drilldown, card variants osservate, widgets Angular e componenti speciali.

---

## Table of Contents

- [Stack Tecnico Rilevato](#stack-tecnico-rilevato)
- [Struttura Header](#struttura-header)
- [Struttura Footer](#struttura-footer)
- [Navigazione Drilldown (Menu Hamburger)](#navigazione-drilldown-menu-hamburger)
- [Navigazione Spalla (Panel-menu in pagina)](#navigazione-spalla-panel-menu-in-pagina)
- [Pattern di Layout Pagina](#pattern-di-layout-pagina)
- [Moduli Osservati (section patterns)](#moduli-osservati-section-patterns)
- [Card Variants Osservate](#card-variants-osservate)
- [Componenti Speciali](#componenti-speciali)
- [Pagine Visitate](#pagine-visitate)
- [URL e Slug](#url-e-slug)

---

## Stack Tecnico Rilevato

### CSS caricati
| File | Ruolo |
|------|-------|
| `assets/core/css/core.min.css` | Foglio principale del DS (Bootstrap 5 + override corporate) |
| `assets/vendor/swiper/swiper-bundle.min.css` | Swiper carousel |
| `assets-custom/override-css/custom.min.css` | Override aggiuntivi del CMS Hugo |
| `corporate-cerca-app-*.css` | Widget Angular ricerca |
| `corporate-widgets-*.css` | Widget Angular generici (borsa, calendario, ecc.) |

### JS caricati
| File | Ruolo |
|------|-------|
| `assets/vendor/bootstrap/js/bootstrap.bundle.min.js` | Bootstrap 5 JS |
| `assets/vendor/swiper/swiper-bundle.min.js` | Swiper |
| `assets/vendor/masonry/masonry.pkgd.min.js` | Masonry layout |
| `assets/vendor/masonry/imagesloaded.pkgd.min.js` | Imagesloaded (helper Masonry) |
| `assets/core/js/oneweb-js/topbar.js` | Barra federata comportamento |
| `assets/core/js/oneweb-js/header.js` | Header sticky / scroll behavior |
| `assets/core/js/oneweb-js/menu-business.js` | Offcanvas menu business (fedbar) |
| `assets/core/js/oneweb-js/swiper-config.js` | Inizializzazione Swiper |
| `assets/core/js/oneweb-js/cards-equalizer.js` | Equalizzazione altezze card |
| `assets/core/js/oneweb-js/show-more.js` | Espandi/comprimi contenuti |
| `assets/core/js/oneweb-js/video.js` | Gestione video/modal video |
| `assets/core/js/oneweb-js/config-masonry.js` | Configurazione Masonry |
| `assets/core/js/oneweb-js/accordions-grafici.js` | Accordion con grafici |
| `corporate-cerca-app-*.js` | Angular widget — Ricerca comunicati |
| `corporate-widgets-*.js` | Angular widget — Borsa, Calendario fin., ecc. |

---

## Struttura Header

```
<header class="sticky">
  <div class="sticky-wrap">
    <section#header-fedbar.section.section-fedbar>      ← Barra federata (portali PI)
    <section#header-navbar.section.section-navbar>      ← Main header (logo + hamburger + cerca)
    <section#menu-navigazione.section.section-drilldown-menu.menu-closed>  ← Menu drilldown (full viewport, aperto da hamburger)
    <section#menu-business.section.side-offcanvas.left-side-offcanvas>     ← Offcanvas Business (da fedbar, solo mobile)
    (collapseCerca — search bar inline, toggled da #cerca-btn-open)
```

### Fedbar (`section-fedbar`)
- Desktop: `ul.nav.fedbar-nav` con 5 voci: **Privati** / **Business** / **Premium** / **Chi siamo** (active su corporate) / logo TGPoste
- Business apre un `side-offcanvas` separato (#menu-business)
- Mobile: versione ridotta

### Navbar (`section-navbar`)
```
nav#nav-def-pi.navbar.navbar-default
  .navbar-header
    .navbar-wrap (left)   → ul.nav.navbar-nav → button#mn-btn-ctrl (hamburger open) + button#mn-btn-ctrl-close
    .navbar-wrap (center) → a.navbar-brand (logo Poste Italiane)
    .navbar-wrap (right)  → ul#navbar-cerca → button#cerca-btn-open + button#cerca-btn-close
```

Icon buttons usano `.icon.icon-round.icon-round-yellow.icon-round-xs-trasparent` con SVG inline.

### Search bar
- Toggle via `#cerca-btn-open` / `#cerca-btn-close`
- `section#collapseCerca` (non visto in dettaglio ma referenziato nel JS)

---

## Navigazione Drilldown (Menu Hamburger)

Struttura a **3 layer** nel `section#menu-navigazione`:

```
div#wrap-box.drilldown-menu
  div.row.h-100
    div#layer-01.col-md-8.col-lg-4   ← L1: voci principali
      div#panel-default.panel-menu.drilldown-layer-wrap
        div.drilldown-section-wrap
          div.drilldown-section → ul con le 7 voci L1
          div.drilldown-section → card-mini (promozione/widget)

    div#layer-02.col-md-8.col-lg-4   ← L2: sotto-sezioni (un panel per voce L1)
      div#panel-azienda
      div#panel-investitori
      div#panel-governance
      div#panel-media
      div#panel-sostenibilità
      div#panel-carriere

    div#layer-03.col-md-8.col-lg-4   ← L3: pagine foglia (27 panel totali)
      (vedi elenco completo sotto)
```

### Voci L1 (7 sezioni)
1. Azienda
2. Investitori
3. Governance
4. Media
5. Contratti Trasparenti
6. Sostenibilità
7. Carriere

### Panel L3 (27 panel — nomi slug)
`chi-siamo`, `fornitori`, `vetrina-immobiliare`, `casina-poste`, `progetto-polis`, `la-nostra-storia`, `strategia-del-gruppo`, `bilanci-e-relazioni`, `presentazioni-e-risultati`, `informazioni-sul-titolo`, `sistema-di-governance`, `cda`, `internal-dealing`, `risk-management`, `assemblea-azionisti`, `il-nostro-approccio-alla-sostenibilità`, `assicurare-la-coesione-del-territorio-italiano`, `innovare-al-servizio-dei-cittadini-e-delle-imprese`, `agire-con-etica-e-trasparenza`, `policy-e-performance`, `poste-insieme-onlus`, `education`, `perchè-scegliere-poste`, `valorizziamo-le-persone`, `favoriamo-l'inclusione-e-il-benessere`, `politiche-attive-del-lavoro`, `lavora-con-noi`

### Pattern panel `drilldown-section`
```html
<div class="drilldown-section">
  <div class="drilldown-section-obj">
    <h3 class="heading h4 fw-medium">…titolo sezione…</h3>
    <ul>…link voci…</ul>
  </div>
</div>
```
Il panel attivo porta `.menu-item-active` sulla `li` corrispondente.

---

## Navigazione Spalla (Panel-menu in pagina)

Nelle **pagine foglia** con layout a 2 colonne, il `col-md-8.col-lg-4` sinistro contiene la navigazione contestuale:

```html
<div class="col-md-8 col-lg-4 position-relative d-none">
  <div class="drilldown-layer-wrap-sronly">
    <p class="visually-hidden">Menu di navigazione…</p>
  </div>
  <div class="panel-menu drilldown-layer-wrap drilldown-layer-wrap-visible">
    <div class="drilldown-section-wrap">
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <h3 class="heading h4 fw-medium">Poste Italiane</h3>
          <ul>…voci L1…</ul>
        </div>
      </div>
      <div class="drilldown-section">
        <div class="drilldown-section-obj">
          <div class="card card-mini shadow-none border m-n3">…promozione…</div>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## Pattern di Layout Pagina

### Homepage / Sub-home (intro concept-photo + modules)
```
<section.section-module.module-intro.concept-photo.module-overlay>
  ← intro full-width con visual+overlay
<section.swiper-container.swiper-fascia>     ← fascia card con swiper
<section.section-module.module-display.concept-photo.module-overlay>  ← visual secondario
<section>                                    ← modulo descrizione
<section.section-visual>                     ← visual multi (2 pannelli affiancati)
<section.swiper-container.swiper-fascia>     ← altra fascia card
```

### Pagina Foglia — Intro Boxed + Layout 1 colonna
```
<section.section-module.module-intro.concept-boxed>
  <div class="container">
    <div class="row" data-activity-regionid="…">
      <div class="col-lg-4">       ← breadcrumb + heading + abstract
        <div class="module-wrap">
          <div class="module">
            <div class="row"><nav .breadcrumb></div>
            <div class="row"><div .module-heading><h2.heading></div></div>
          </div>
        </div>
      </div>
      <div class="col-lg-8">       ← immagine hero boxed
        <div class="img-module">
          <div class="picture-wrap"><picture>…</picture></div>
        </div>
      </div>
    </div>
  </div>
```

Dopo l'intro, moduli content:
```
<section>
  <div class="section-wrap">
    <div class="container">
      <div class="row g-4">
        <div class="col-12 col-lg-12">
          <div class="content-heading separator text-center">
            <span class="caption">…sottotitolo…</span>
            <h2 class="heading fw-medium">…titolo modulo…</h2>
          </div>
        </div>
        <div class="col-12 col-lg-12">
          <div class="content">…testo…</div>
        </div>
      </div>
    </div>
  </div>
</section>
```

Variante centrata con offset: `col-12 col-lg-10 offset-lg-1`

### Pagina Foglia — Intro Boxed mode-minimal
Variante compatta (`concept-boxed.mode-minimal`) — senza immagine, solo heading/breadcrumb a sinistra, senza `col-lg-8`.

Esempio: `/it/azienda/chi-siamo/organizzazione`

---

## Moduli Osservati (section patterns)

| ID pattern | Classe section | Descrizione |
|-----------|----------------|-------------|
| `module-intro concept-photo module-overlay` | section-module | Intro full-width con visual+overlay (homepage, sub-home) |
| `module-intro concept-boxed` | section-module | Intro boxed: col-lg-4 (nav+heading) + col-lg-8 (img) |
| `module-intro concept-boxed mode-minimal` | section-module | Intro boxed senza immagine |
| `module-display concept-photo module-overlay` | section-module | Visual secondario full-width (banner) |
| `swiper-container swiper-fascia` | section | Fascia card in swiper orizzontale |
| `swiper-container swiper-card` | section | Card list con swiper (es. comunicati — ora rimpiazzato da widget) |
| `section-visual` | section | Visual multi: `.visual.mode-multi > .row > col-md-6.visual-object.visual-overlay` (2 pannelli) |
| descrizione | section | Modulo testo: `content-heading.separator` + `div.content` |
| link-utili | section | Lista link in `card > card-body > ul.list-arrow.fw-semibold` (2 col con `col-xl-6`) |
| timeline | section | `div.timeline > ul.timeline-tree` (es. `/it/azienda/la-nostra-storia`) |
| iframe/content-pills | section | Widget embed con `.content.content-pills` (es. titolo borsa) |
| tab-content | section | Tabs: `div.tab-content` (es. bilanci e relazioni) |

### Moduli specifici homepage (`/it`)
Nell'ordine osservato:
1. `module-intro concept-photo module-overlay` — intro carousel
2. Modal video
3. Sezione descrizione
4. `iframe` PST embed
5. `module-display concept-photo` — visual
6. `swiper-card` — comunicati stampa
7. `section-split bg-primary` — sezione splitview colore
8. Calendario finanziario widget
9. `section-split bg-neutral` — bilanci
10. Visual assemblea
11. `swiper-fascia` — sostenibilità
12. Section visual — carriere
13. `swiper-fascia` — In evidenza

---

## Card Variants Osservate

| Classe | Contesto | Struttura |
|--------|----------|-----------|
| `card.card-icon` | Fascia card icone (investitori) | `card-body > picture-wrap > span.icon.icon-blue.icon-xl` + `card-wrap > span.card-title.h3` + `card-wrap > p` |
| `card` (senza modificatore) | Fascia card immagini (comunicati, carriere) | `picture-wrap > picture` + `card-body > card-wrap > h3.card-title.h4` + `card-footer` |
| `card.card-mini` | Panel menu (spalla nav + hamburger L1) | `d-flex > card-body + card-footer` con layout compatto |
| `card` in `link-utili` | Lista link | `card-body > card-wrap > ul.list-arrow` |
| `card` in `tab-content` | Bilanci/relazioni | Dentro tabs Bootstrap |

Cards nel swiper:
- Contenitore: `div.swiper > div.bg-track.card-set` → `div.swiper-wrapper` → `div.swiper-slide`
- Equalizzazione altezze via JS: classi `equalizeHeightCard-body-{id}` e `equalizeHeightCard-{id}`

---

## Componenti Speciali

### Angular Widgets (Web Components)
| Tag | Contesto | Funzione |
|-----|----------|---------|
| `cerca-comunicati-widget` | `/it/media/comunicati` | Ricerca comunicati stampa con filtri (`app-filtri-cerca` + `app-spinner-loader`) |
| widget borsa (`corporate-widgets`) | `/it/investitori` — iframe section | Titolo borsa / quotazione |
| widget calendario finanziario | Homepage e `/it/investitori` | Calendario eventi finanziari |

### SVG Inline
- `/it/azienda/chi-siamo/organizzazione`: organigramma aziendale come SVG inline nel DOM (`col-12 > svg`)

### Timeline
- `/it/azienda/la-nostra-storia`: `div.timeline > ul.timeline-tree` (elenco eventi storici dal 1862)

### Visual Multi
- `section.section-visual > div.section-wrap > div.visual.mode-multi > div.row.g-0`
  - `div.col-12.col-md-6 > div.visual-object.visual-overlay > div.visual-body`

---

## Pagine Visitate

| URL | Tipo | Note |
|-----|------|------|
| `/it` | Homepage | Intro concept-photo + 13 moduli |
| `/it/azienda/chi-siamo` | Sub-home | concept-photo + highlights + sezioni visual |
| `/it/azienda/la-nostra-storia` | Foglia | Timeline component |
| `/it/azienda/chi-siamo/organizzazione` | Foglia | SVG organigramma inline; `mode-minimal` |
| `/it/governance/sistema-di-governance` | Foglia | layout boxed; link-utili; swiper-fascia; nav spalla drilldown |
| `/it/investitori` | Sub-home | concept-photo; widget borsa; tab bilanci; 2x swiper-fascia (card-icon + card) |
| `/it/media/comunicati` | Applicazione | Widget Angular `cerca-comunicati-widget` |
| `/it/sostenibilita` | Sub-home | visual-multi; fascia card |
| `/it/carriere` | Sub-home | concept-photo + 2x swiper-fascia |

---

## URL e Slug

Struttura URL osservata:
```
/it/{sezione}/                         ← sub-home
/it/{sezione}/{pagina-foglia}           ← foglia L2
/it/{sezione}/{sotto-sezione}/{pagina}  ← foglia L3
```

Sezioni principali (da nav L1):
- `/it/azienda/`
- `/it/investitori/`
- `/it/governance/`
- `/it/media/`
- `/it/sostenibilita/`
- `/it/carriere/`
- `/it/contratti-trasparenti/` (non ancora visitata)

404 su: `/it/cerca`, `/it/media/comunicati-stampa`, `/it/investitori/azionisti/informazioni-sul-titolo` — alcune sezioni non ancora pubblicate o URL diversi dal previsto.
