---
chapter: "03-components/content-modules"
title: "Content Modules"
status: complete
priority: high
last-updated: "2026-04-03"
user-data-source:
  - "sal-ppt-oct25-jan26-processed.md"
  - "mail-operativi-completo-processed.md"
source-files:
  - posteit-digital-corporate/dist/includes/object/module-intro-01.html
  - posteit-digital-corporate/dist/includes/object/module-intro-boxed-01.html
  - posteit-digital-corporate/dist/includes/object/module-intro-boxed-02.html
  - posteit-digital-corporate/dist/includes/object/module-intro-boxed-minimal-01.html
  - posteit-digital-corporate/dist/includes/object/module-intro-photo-01.html
  - posteit-digital-corporate/dist/includes/object/module-display-photo-01.html
  - posteit-digital-corporate/dist/includes/object/content-evidence-01.html
  - posteit-digital-corporate/dist/includes/object/content-evidence-02.html
  - posteit-digital-corporate/dist/includes/object/content-evidence-dark-01.html
  - posteit-digital-corporate/dist/includes/object/visual-object-01.html
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata letto via MCP Figma desktop"
figma-nodes:
  mod-intro-boxed-frame: "4347:181241"
  mod-intro-boxed-symbol: "4347:181238"
  mod-intro-background-frame: "4347:181549"
  mod-intro-background-symbol: "4347:181546"
  mod-visual-accent: "7127:16334"
  mod-visual-minimal-frame: "4362:186591"
  mod-visual-minimal-single: "4348:182122"
  mod-visual-minimal-double: "4362:186561"
  mod-visual-minimal-triple: "4670:120679"
  mod-lancio: "4383:9046"
---

## Sommario

I Content Modules sono sezioni strutturali di pagina che combinano intestazione, testo editoriale e immagine (o altro contenuto visivo) in pattern di layout riutilizzabili. Tutti i moduli sono avvolti in `.section-wrap > .container > .row`, e usano il doppio wrapper `.module-wrap > .module` per l'intestazione. Si dividono in due macro-famiglie: **module-intro** (intestazione di sezione/pagina con o senza immagine) e **content-evidence** (sezione editoriale a due colonne con heading separatore e testo in evidenza). Il componente **visual-object** costituisce una terza famiglia distinta per banner hero con overlay scuro.

---

## Table of Contents

1. [Struttura contenitore base](#1-struttura-contenitore-base)
2. [Pattern module-wrap / module / module-heading](#2-pattern-module-wrap--module--module-heading)
3. [Varianti module-intro](#3-varianti-module-intro)
   - 3.1 [module-intro-01 — Intestazione semplice (solo testo)](#31-module-intro-01--intestazione-semplice-solo-testo)
   - 3.2 [module-intro-boxed-01 — Intro con immagine affiancata (col 4+8)](#32-module-intro-boxed-01--intro-con-immagine-affiancata-col-48)
   - 3.3 [module-intro-boxed-02 — Variante boxed con immagine diversa](#33-module-intro-boxed-02--variante-boxed-con-immagine-diversa)
   - 3.4 [module-intro-boxed-minimal-01 — Intro minimal con immagine full-width](#34-module-intro-boxed-minimal-01--intro-minimal-con-immagine-full-width)
   - 3.5 [module-intro-photo-01 — Intro con foto e rack overlay](#35-module-intro-photo-01--intro-con-foto-e-rack-overlay)
   - 3.6 [module-display-photo-01 — Display con foto e rack circolare](#36-module-display-photo-01--display-con-foto-e-rack-circolare)
4. [Varianti content-evidence](#4-varianti-content-evidence)
   - 4.1 [content-evidence-01 — Con container e card download](#41-content-evidence-01--con-container-e-card-download)
   - 4.2 [content-evidence-02 — Senza container, con card-simple](#42-content-evidence-02--senza-container-con-card-simple)
   - 4.3 [content-evidence-dark-01 — Dark theme con immagine responsive](#43-content-evidence-dark-01--dark-theme-con-immagine-responsive)
5. [visual-object-01 — Banner hero con overlay](#5-visual-object-01--banner-hero-con-overlay)
6. [Elementi semantici ricorrenti](#6-elementi-semantici-ricorrenti)
7. [Immagini: pattern picture responsive](#7-immagini-pattern-picture-responsive)
8. [Delta Kit ↔ Figma](#8-delta-kit--figma)

---

## 1. Struttura contenitore base

Tutti i moduli (salvo `content-evidence-02` e `visual-object-01`) sono avvolti nella stessa struttura di tre livelli:

```html
<div class="section-wrap">
    <div class="container">
        <div class="row">
            <!-- colonne -->
        </div>
    </div>
</div>
```

**`section-wrap`** è il contenitore di sezione che gestisce padding verticale e sfondo. Non ha classi di colore predefinite nei file analizzati (il colore viene applicato dal contesto della pagina o da wrapper padre).

**`container`** segue le convenzioni Bootstrap standard.

**Eccezione `content-evidence-02`**: il `section-wrap` contiene direttamente un `.row` senza `.container`. Questo permette al layout di espandersi fino ai margini del contenitore padre (utile quando il modulo è già dentro un `.container` a livello di pagina).

---

## 2. Pattern module-wrap / module / module-heading

Il doppio wrapper `.module-wrap > .module` è il pattern per l'intestazione di sezione. Appare in tutti i `module-intro-*` e nei `content-evidence-*`.

```html
<div class="module-wrap">
    <div class="module">
        <div class="row">
            <div class="col-12">
                <div class="module-heading">
                    <h1 class="heading h2">Titolo sezione</h1>
                    <div class="content mt-3">
                        <span class="fs-9 fw-medium">Sottotitolo o descrizione breve.</span>
                    </div>
                </div>
                <!-- bottone CTA opzionale -->
                <div class="btn-container mt-4">
                    <a href="#" class="btn btn-icon btn-sm btn-secondary">
                        Scopri di più <span class="icon">...</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
```

### Semantica di `.module-heading`

`.module-heading` è il contenitore diretto del titolo e del sottotitolo/descrizione. Non applica stili visivi propri (è un wrapper semantico).

- **Titolo**: elemento heading HTML (h1, h2) con classi `heading` + classe di dimensione tipografica (`h2`, `h3`...). L'elemento HTML e la classe dimensione possono differire — ad esempio `<h1 class="heading h2">` usa h1 nel DOM ma dimensione visiva h2.
- **Contenuto**: `<div class="content mt-3">` con `<span class="fs-9 fw-medium">` per il sottotitolo. `fs-9` è la scala tipografica del DS.
- **CTA**: `.btn-container` fuori da `.module-heading`, come fratello diretto dentro `.col-12`. *Le CTA sono completamente configurabili lato CMS nella tipologia (.btn-primary, secondary, link, ecc.) e nell'icona (freccia, download, calendario, ecc.).* (Vedi `buttons.md`).

### Variante minimal (module-intro-boxed-minimal-01)

In questo modulo `.module-heading` include il padding orizzontale direttamente: `class="module-heading px-3"`. Il testo del titolo usa classi tipografiche miste: `<h1 class="heading h2">` con font-weight `fw-semibold` su parti dello span inline.

### Breadcrumb pre-heading

Alcuni moduli (`module-intro-01`, `module-intro-boxed-minimal-01`) includono un breadcrumb sopra al `.module-wrap` all'interno della stessa `.row`:

```html
<div class="row">
    <div class="col-12">
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb d-none d-sm-block breadcrumb-sm-trim-a">
                <li><a href="#"><span class="icon"><!-- SVG chevron --></span><span>Media</span></a></li>
                <li><a href="#"><span>Comunicati stampa</span></a></li>
            </ol>
        </nav>
    </div>
</div>
<div class="row">
    <div class="col-12">
        <div class="module-wrap">...</div>
    </div>
</div>
```

La classe `breadcrumb-sm-trim-a` è una variante DS per il breadcrumb su small screen. In `module-intro-boxed-minimal-01` il breadcrumb usa la classe base `breadcrumb` senza il modificatore `-sm-trim-a`.

---

## 3. Varianti module-intro

### 3.1 module-intro-01 — Intestazione semplice (solo testo)

**File**: `module-intro-01.html`

La variante più semplice: una sola colonna, nessuna immagine, solo breadcrumb + heading.

```html
<div class="section-wrap">
    <div class="container">
        <!-- breadcrumb row -->
        <div class="row">
            <div class="col-12"><nav aria-label="breadcrumb">...</nav></div>
        </div>
        <!-- heading row -->
        <div class="row">
            <div class="col-12">
                <div class="module-wrap">
                    <div class="module">
                        <div class="row">
                            <div class="col-12">
                                <div class="module-heading">
                                    <h1 class="heading h2">Comunicato stampa</h1>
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

Non ha sottotitolo, non ha CTA, non ha immagine. Usato tipicamente come intestazione di pagina articolo (comunicato stampa, news).

---

### 3.2 module-intro-boxed-01 — Intro con immagine affiancata (col 4+8)

**File**: `module-intro-boxed-01.html`

Layout a due colonne: testo a sinistra (col-lg-4), immagine a destra (col-lg-8). Su mobile le colonne si impilano verticalmente.

```html
<div class="section-wrap">
    <div class="container">
        <div class="row">
            <div class="col-lg-4">
                <div class="module-wrap">
                    <div class="module">
                        <div class="row">
                            <div class="col-12">
                                <div class="module-heading">
                                    <h1 class="heading h2">Investitori</h1>
                                    <div class="content mt-3">
                                        <span class="fs-9 fw-medium">Tutto sulle nostre attività...</span>
                                    </div>
                                </div>
                                <div class="btn-container mt-4">
                                    <a href="#" class="btn btn-icon btn-sm btn-secondary">
                                        Scopri di più <span class="icon">...</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-8">
                <div class="img-module">
                    <div class="picture-wrap">
                        <picture><!-- sorgenti responsive --></picture>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
```

**`.img-module`** è il wrapper dell'immagine. **`.picture-wrap`** contiene il `<picture>` con i `<source>` responsive.

---

### 3.3 module-intro-boxed-02 — Variante boxed con immagine diversa

**File**: `module-intro-boxed-02.html`

Struttura identica a `module-intro-boxed-01`. Cambia solo il contenuto (titolo "Sostenibilità", immagine picsum diversa). Il layout col-lg-4 / col-lg-8 è mantenuto. Conferma che il pattern `module-intro-boxed` è un template riutilizzabile parametrizzato via contenuto, non via struttura.

---

### 3.4 module-intro-boxed-minimal-01 — Intro minimal con immagine full-width

**File**: `module-intro-boxed-minimal-01.html`

Variante con intestazione sopra e immagine a larghezza piena (col-12) nella stessa `.row`. Il testo occupa `col-12` — non c'è affiancamento orizzontale testo/immagine.

```html
<div class="section-wrap">
    <div class="container">
        <!-- breadcrumb row -->
        <div class="row">
            <div class="col-12"><nav aria-label="breadcrumb">...</nav></div>
        </div>
        <!-- heading + immagine nella stessa row -->
        <div class="row">
            <div class="col-12">
                <div class="module-wrap">
                    <div class="module">
                        <div class="module-heading">
                            <h1 class="heading h2">Matteo del Fante</h1>
                            <div class="content mt-3">
                                <span class="fs-9 fw-medium">Amministratore delegato</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-12">
                <div class="img-module">
                    <div class="picture-wrap">
                        <picture><!-- sorgenti responsive --></picture>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
```

Differenze rispetto alle varianti boxed:
- L'immagine è `col-12`, occupa tutta la larghezza, appare sotto il testo.
- Il `.module` non ha il `.row` interno aggiuntivo; `.module-heading` è figlio diretto di `.module`.
- Il breadcrumb usa 3 livelli (Azienda > Chi siamo > I nostri manager).
- Nessuna CTA.
- Usato tipicamente per profili bio (manager, persone).

---

### 3.5 module-intro-photo-01 — Intro con foto e rack overlay

**File**: `module-intro-photo-01.html`

Variante avanzata: layout col-md-5/col-xxl-4 + col-md-7/col-xxl-8, con un terzo elemento `.rack-module` che si posiziona sopra l'immagine in modalità overlay (tramite `position-relative` sul `.col-12`).

```html
<div class="section-wrap">
  <div class="container">
    <div class="row">
      <!-- colonna testo -->
      <div class="col-md-5 col-xxl-4">
        <div class="module-wrap pb-5 py-md-5">
          <div class="module">
            <div class="module-heading">
              <h2 class="heading">2024-2029 Strategic Plan</h2>
              <div class="content mt-3 mb-4">
                <span class="fs-9 fw-medium">The Connecting Platform</span>
              </div>
            </div>
            <div class="btn-container">
              <a href="#" class="btn btn-icon btn-sm btn-secondary">Approfondisci...</a>
            </div>
          </div>
        </div>
      </div>
      <!-- colonna immagine -->
      <div class="col-md-7 col-xxl-8">
        <div class="img-module">
          <div class="picture-wrap"><picture>...</picture></div>
        </div>
      </div>
      <!-- rack overlay -->
      <div class="col-12 position-relative">
        <div class="rack-module">
          <div class="rack-wrap">
            <div class="box-rack d-flex flex-row gap-2">
              <div class="box-wrap d-flex align-items-center flex-shrink-0">
                <img class="img-fluid" alt="Top Employers" src=".../logo-top-employers.png"
                     srcset=".../logo-top-employers@2x.png 2x" />
              </div>
              <div class="box-wrap d-flex align-items-center">
                <span>Ipsum dolor sit amet...</span>
              </div>
              <div class="box-wrap d-flex align-items-end flex-shrink-0">
                <a href="#" class="stretched-link" title="lorem ipsum">
                  <span class="icon icon-blue"><!-- SVG arrow --></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

**`.rack-module`** è un elemento overlay che si posiziona a cavallo tra la colonna testo e la colonna immagine. Struttura interna: `.rack-wrap > .box-rack > .box-wrap` (logo, testo, CTA con `stretched-link`).

Il logo usa `srcset` con variante `@2x` per schermi retina.

I padding del `.module-wrap` variano: `pb-5 py-md-5` allinea verticalmente il testo rispetto all'immagine su tablet/desktop.

---

### 3.6 module-display-photo-01 — Display con foto e rack circolare

**File**: `module-display-photo-01.html`

Stessa struttura di `module-intro-photo-01` (col-md-5/col-xxl-4 + col-md-7/col-xxl-8 + col-12 rack), ma il `.rack-module` usa la modalità **circolare**:

```html
<div class="rack-module mode-center">
  <div class="rack-wrap">
    <div class="box-rack d-inline-flex rounded-circle shadow"
         style="width: 168px; height: 168px;">
      <div class="box-wrap d-flex flex-column align-items-center
                  justify-content-center gap-1" style="aspect-ratio: 1/1;">
        <div class="box-wrap d-flex align-items-center flex-shrink-0">
          <img class="img-fluid" alt="Transizione Green"
               src=".../icon-pilastri-green.svg" style="width: 3rem; height: 3rem;">
        </div>
        <div class="box-wrap d-flex align-items-center">
          <span class="h4 m-0 text-center text_neutral_40">Transizione Green</span>
        </div>
        <div class="box-wrap d-flex align-items-center flex-shrink-0">
          <a href="#" class="stretched-link" title="lorem ipsum">Scopri</a>
        </div>
      </div>
    </div>
  </div>
</div>
```

Differenze rispetto a `module-intro-photo-01`:
- `.rack-module` aggiunge la classe `mode-center`.
- `.box-rack` è `d-inline-flex rounded-circle shadow` con dimensioni fisse (168×168px inline style).
- Il contenuto interno è disposto in colonna verticale: icona SVG, label testuale, CTA.
- Usa `text_neutral_40` (token colore del DS, non classe Bootstrap).
- Il `.module-wrap` usa solo `pb-5 pb-md-0` senza padding verticale su md (diverso da photo-01).
- Nessun logo `@2x`, nessun testo descrittivo nella riga rack.

---

## 4. Varianti content-evidence

Il pattern `content-evidence` è un modulo editoriale a **due colonne** (50/50 su md) con intestazione a sinistra e contenuto a destra. La colonna sinistra usa `.content-heading.separator` e `.content-evidence`; la destra ospita card o immagini.

### Elemento `.content-heading.separator`

```html
<div class="content-heading separator">
    <span class="caption">Bilanci e relazioni</span>
    <h2 class="heading fw-medium">Archivio bilanci</h2>
</div>
```

La classe `separator` aggiunge la **barra gialla** (accent brand di Poste) sopra o a sinistra del blocco heading. È il marcatore visivo principale di questa famiglia di moduli.

- `span.caption` — etichetta di categoria (small caps o testo piccolo sovraordinato).
- `h2.heading.fw-medium` — titolo principale della sezione.

### Elemento `.content-evidence`

```html
<div class="content content-evidence">
    <p>Consulta la documentazione relativa ai risultati finanziari...</p>
</div>
```

`.content-evidence` è la classe tipografica per il testo in evidenza (corpo testo con dimensione/peso maggiori rispetto al corpo normale). È sempre usato insieme alla classe base `.content`.

---

### 4.1 content-evidence-01 — Con container e card download

**File**: `content-evidence-01.html`

```html
<div class="section-wrap">
    <div class="container">
        <div class="row g-4">
            <!-- colonna sinistra: heading + testo + CTA -->
            <div class="col-12 col-md-6 d-flex flex-column justify-content-center">
                <div class="row g-4">
                    <div class="col-12">
                        <div class="content-heading separator">
                            <span class="caption">Bilanci e relazioni</span>
                            <h2 class="heading fw-medium">Archivio bilanci</h2>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="content content-evidence">
                            <p>Consulta la documentazione...</p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="btn-container">
                            <a href="#" class="btn btn-icon btn-sm btn-primary-accent">
                                <span class="icon">...</span>Lorem ipsum
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <!-- colonna destra: card download -->
            <div class="col-12 col-md-6 d-flex flex-column justify-content-center">
                <div class="row g-4">
                    <!--#set var="card_download_var" value="01"-->
                    <div class="col-12"><!--#include virtual=".../card-download-01.shtml" --></div>
                    <!--#set var="card_download_var" value="02"-->
                    <div class="col-12"><!--#include virtual=".../card-download-01.shtml" --></div>
                </div>
            </div>
        </div>
    </div>
</div>
```

Ha il `.container`. La CTA usa `btn-primary-accent` (non `btn-secondary` come in module-intro). Le card a destra sono `card-download-01.shtml`.

---

### 4.2 content-evidence-02 — Senza container, con card-simple

**File**: `content-evidence-02.html`

Struttura analoga a `content-evidence-01` ma **senza `.container`**: il `section-wrap` contiene direttamente il `.row`. Questo rende il modulo adatto a essere incluso dentro un layout già containerizzato.

La colonna destra include `card-simple-01.shtml` (al posto di `card-download-01`), con variabili SSI `-aa` e `-bb`.

```html
<div class="section-wrap">
    <div class="row g-4">
        <!-- struttura identica a content-evidence-01 salvo card destra -->
        ...
        <div class="col-12">
            <!--#set var="card_simple_var" value="-aa" -->
            <!--#include virtual=".../card-simple-01.shtml" -->
        </div>
    </div>
</div>
```

---

### 4.3 content-evidence-dark-01 — Dark theme con immagine responsive

**File**: `content-evidence-dark-01.html`

Variante editoriale a due colonne (col-12 col-lg-6) con immagine a destra. La colonna immagine è nascosta su mobile e visibile su desktop (`d-none d-lg-flex`); su mobile, l'immagine è resa visibile con `d-lg-none` inline nella colonna sinistra.

```html
<div class="section-wrap">
    <div class="container">
        <div class="row g-4">
            <!-- colonna sinistra -->
            <div class="col-12 col-lg-6 d-flex flex-column justify-content-center">
                <div class="row g-4">
                    <div class="col-12">
                        <div class="content-heading separator">
                            <span class="caption">Progetto POLIS</span>
                            <h2 class="heading fw-medium">Un nuovo modello di Ufficio Postale</h2>
                        </div>
                    </div>
                    <!-- immagine mobile only -->
                    <div class="col-12 d-lg-none">
                        <img class="img-fluid rounded-3"
                             src="https://picsum.photos/id/212/696/358.webp" alt="...">
                    </div>
                    <div class="col-12">
                        <div class="content content-evidence">
                            <p>L'obiettivo di Polis è favorire la coesione economica...</p>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="btn-container">
                            <a href="#" class="btn btn-icon btn-sm btn-primary-accent">...</a>
                        </div>
                    </div>
                </div>
            </div>
            <!-- colonna immagine desktop only -->
            <div class="col-12 col-lg-6 d-none d-lg-flex flex-column justify-content-center">
                <div class="d-flex align-items-center h-100">
                    <img class="img-fluid rounded-3"
                         src="https://picsum.photos/id/212/696/358.webp" alt="...">
                </div>
            </div>
        </div>
    </div>
</div>
```

Differenze rispetto a content-evidence-01/02:
- Usa `col-lg-6` invece di `col-md-6` — la scissione a due colonne avviene a lg (992px), non md (768px).
- L'immagine è un `<img>` diretto (non `.picture-wrap > picture`), con `rounded-3`.
- L'immagine è **duplicata**: una versione mobile-only nella colonna sinistra (`d-lg-none`), una versione desktop-only nella colonna destra (`d-none d-lg-flex`).
- Nonostante il nome "dark", il file non contiene attributi `data-bs-theme="dark"` — la colorazione scura viene applicata via classe CSS sul wrapper padre in pagina (da verificare con SCSS).

---

## 5. visual-object-01 — Banner hero con overlay

**File**: `visual-object-01.html`

Il `visual-object` è una componente distinta dagli altri moduli: è un banner con sfondo immagine e overlay colorato, usato come elemento hero o separatore visivo.

```html
<div class="section-wrap">
    <div class="visual mode-minimal">
        <div class="row g-0">
            <div class="col-12">
                <div class="visual-object visual-overlay"
                     data-pi-overlay="dark"
                     style="background-image: url(https://picsum.photos/id/524/1728/400);"
                     data-bs-theme="dark">
                    <div class="visual-body">
                        <div class="container">
                            <div class="row">
                                <div class="col-12 col-md-9 col-lg-7 col-xl-6">
                                    <div class="visual-wrap">
                                        <h2 class="visual-title h2 fw-semibold">
                                            Gli appalti per lavori, forniture di beni e di servizi
                                        </h2>
                                    </div>
                                    <div class="visual-wrap">
                                        <div class="btn-container mb-3">
                                            <a href="#" class="btn btn-icon btn-sm btn-primary">
                                                <span class="icon">...</span>Contratti trasparenti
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
```

### Classi e attributi chiave

| Elemento / Attributo | Valore / Nota |
|----------------------|---------------|
| `.visual` | Contenitore del componente visuale |
| `.visual.mode-minimal` | Modalità con altezza ridotta (vs. hero full-height) |
| `.visual-object` | Layer con `background-image` inline |
| `.visual-overlay` | Attiva l'overlay colorato (tramite pseudo-elemento CSS) |
| `data-pi-overlay="dark"` | Token custom DS: specifica il tipo di overlay (dark = scuro) |
| `data-bs-theme="dark"` | Bootstrap 5 dark mode: inverte i colori dei componenti figli |
| `.visual-body` | Contenuto sovrapposto all'immagine di sfondo |
| `.visual-wrap` | Wrapper di singolo blocco (titolo, CTA) all'interno del body |
| `.visual-title` | Classe tipografica per il titolo del visual |

### Struttura griglia interna

La colonna del testo si restringe progressivamente: `col-12 col-md-9 col-lg-7 col-xl-6`. A xl il testo occupa metà larghezza, lasciando l'altra metà visivamente libera per mostrare il background.

### Sfondo immagine

L'immagine è applicata via `style="background-image: url(...)"` direttamente sull'elemento `.visual-object`. Non usa `<picture>` né `<img>` — è un background CSS, quindi non accessibile via alt text. Da considerare per WCAG: il testo sovrapposto deve fornire contesto sufficiente.

### CTA in dark theme

Con `data-bs-theme="dark"`, i componenti Bootstrap adattano automaticamente i loro colori. La CTA usa `btn-primary` (non `btn-secondary` come negli altri moduli), che su dark theme è visibile su sfondo scuro.

---

## 6. Elementi semantici ricorrenti

| Elemento | Pattern | Note |
|----------|---------|-------|
| `.module-wrap > .module` | Doppio wrapper per l'intestazione | Presente in tutti module-intro e content-evidence |
| `.module-heading` | Contenitore di `<h>` + `.content` | Classe semantica, non visiva |
| `.module-intro` | Non appare come classe nei file analizzati | Solo come prefisso nei nomi file |
| `.content-heading.separator` | Heading con barra accent | Solo nei content-evidence |
| `.content-evidence` | Testo editoriale in evidenza | Sempre insieme a `.content` |
| `.img-module` | Wrapper immagine nei module-intro | Contiene `.picture-wrap > picture` |
| `.rack-module` | Overlay card su immagine | Con varianti `.mode-center` per forma circolare |
| `.visual-object` | Elemento con background-image | Solo in visual-object |
| `.btn-container` | Wrapper del bottone CTA | Gestisce spacing e allineamento |

---

## 7. Immagini: pattern picture responsive

Tutti i moduli con immagine (salvo `content-evidence-dark-01` e `visual-object-01`) usano l'elemento `<picture>` con `<source>` multipli:

```html
<picture>
    <!--Req source-->
    <source media="(min-width: 992px)" srcset="image-lg.webp" type="image/webp">
    <!--Req source-->
    <source media="(min-width: 768px)" srcset="image-md.webp" type="image/webp">
    <!--Req source-->
    <source media="(max-width: 767px)" srcset="image-sm.webp" type="image/webp">
    <img fetchpriority="high" src="image-fallback.webp" alt="Lorem ipsum">
</picture>
```

Note:
- Tutte le sorgenti sono in formato `.webp`.
- Il commento `<!--Req source-->` indica che ogni `<source>` è obbligatorio (non opzionale).
- L'`<img>` di fallback usa `fetchpriority="high"` (above-the-fold), oppure `loading="lazy"` per immagini non critiche (come in `module-intro-photo-01`).
- Le dimensioni delle immagini rispecchiano le colonne Bootstrap: lg (912px), md (720px), sm (575px).
- In `module-intro-boxed-minimal-01` la sorgente lg è commentata (probabilmente non necessaria dato il layout full-width).

---

## 8. Delta Kit ↔ Figma

| Elemento | Kit HTML | Da verificare in Figma |
|----------|----------|------------------------|
| `.content-heading.separator` | Barra gialla generata via CSS | Verificare token colore accent nel componente Figma |
| `data-pi-overlay="dark"` | Attributo custom del DS | Verificare se documentato come proprietà nel componente Figma |
| `data-bs-theme="dark"` | BS5 dark mode | Assicurarsi che Figma usi il tema dark corrispondente |
| `.rack-module mode-center` | Elemento circolare 168×168px con dimensioni inline | Verificare se il cerchio in Figma ha le stesse dimensioni |
| Immagine duplicata (dark-01) | Doppio `<img>` mobile/desktop | Figma probabilmente mostra una sola variante |
| `.visual.mode-minimal` | Altezza ridotta rispetto a hero standard | Verificare dimensione frame in Figma |
| `module-intro-boxed-minimal-01` | `px-3` inline su `.module-heading` | Verificare padding nel componente Figma corrispondente |
| `module-intro-01` | Breadcrumb con classe `breadcrumb-sm-trim-a` | Verificare se la variante trim è rappresentata in Figma |

---

## 9. Larghezze moduli — Configurazione CMS (aggiornamento mar 2026)

*Fonte: `mail-operativi-completo-processed.md` — thread "Verifica copertura sviluppi CMS", feb–mar 2026*

La larghezza dei moduli nel CMS Hugo è configurabile editorialmente (colonne su griglia 12). Valori correnti e decisioni:

| Componente Hugo | Default attuale | Default richiesto | Selezionabile |
|-----------------|----------------|-------------------|--------------|
| Descrizione (Content/Lead) | 8 | 8 | Sì (8/10/12) |
| Accordion | 10 | 10 | Sì |
| Timeline | 10 | 10 | Sì |
| Citazione (Blockquote) | 10 | 10 | Sì |
| Fascia card / Lista card con video | 12 | **10** ← da correggere | Sì |
| Media Carousel | 12 | 12 | Sì |
| Tabelle (TinyMCE) | 12 | 12 | — |
| Fascia Tabs | 12 | 12 | Sì |
| Modulo Cartina | xl-10 | xl-10 | — |

**Decisione (Montini, 25/02/2026):** richiedere default 10 su "Fascia card" e "Lista card con video". Attualmente il default è 12 — errato rispetto alle specifiche di design.

---

## 10. Heading alternativo e separatore giallo — Feature universale (mar 2026)

*Fonte: `mail-operativi-completo-processed.md` — rilascio 23/03/2026*

**Disponibile su tutti i moduli di sezione** (H2/H3):

- **Heading alternativo:** testo secondario facoltativo affiancato all'heading principale
- **Separatore giallo:** linea accent brand, facoltativa e configurabile per singolo modulo

**Configurazione CMS:** due proprietà distinte:
1. Una per il tipo di heading
2. Una per la visibilità del separatore

---

## 11. Classe `.section-context`

*Fonte: `mail-operativi-completo-processed.md` — SAL operativo interno, 17/02/2026*

**Scopo:** ridurre lo spazio verticale tra sezioni consecutive di pagina (es. due fasce adiacenti dello stesso tema).

**Regola di utilizzo:** aggiungere la classe `.section-context` sulla **fascia seguente** (non sulla precedente).

```html
<section class="section">
    <!-- fascia A -->
</section>
<section class="section section-context">
    <!-- fascia B — riduce il gap con A -->
</section>
```

**Vincolo rimosso:** il titolo e il sottotitolo all'interno delle fasce contestuali non sono obbligatori (rimosso l'obbligo di compilazione).

---

## 12. Accordion — Specifiche e bug (aggiornamento 2026)

*Fonte: `mail-operativi-completo-processed.md`*

### Gerarchia heading nelle sezioni accordion

```
H2 "Titolo sezione"
  └── H3 [voce accordion — titolo clickable]
        └── H4 [contenuto interno alla voce accordion]
```

La gerarchia è determinata dal contesto di pagina. Se l'accordion è figlio di una sezione H2, le sue voci sono H3 e il contenuto interno è H4.

### Titolo obbligatorio

L'Accordion fa parte dei moduli con **titolo obbligatorio** (da confermare nel CMS prima di pubblicare):
Accordion, Banner, Calendario finanziario - timeline, Evento cerca widget, Lista comunicati, Modulo video, Timeline (editoriale), Visual.

### Bug noti

| Bug | Data | Stato |
|-----|------|-------|
| Icona "−" per chiusura accordion: mancante | 06/03/2026 (Vicini) | Segnalato a sviluppo, in attesa |
| Grafici in accordion non visualizzati | 23/02/2026 (Pizzoli) | In analisi (Marseglia) |
| Non è possibile inserire foto liberamente nell'accordion | strutturale | Da valutare come CR |

---

## 13. Box-rack — Aggiornamento (mar 2026)

*Fonte: `mail-operativi-completo-processed.md` — rilascio 20/03/2026*

**Modifiche al comportamento configurabile:**
- Background color: **non più obbligatorio**
- Testo e CTA: **non più obbligatori**
- Background: scelta tra **colore** OPPURE **immagine** (mutualmente esclusivi)

La stessa flessibilità background colore/immagine è disponibile anche per: moduli description, banner, fascia card.

**Intro del box-rack:** disponibile scelta del background + toggle display del modulo.

---

## 14. Modulo Cartina — Nuovi campi (mar 2026)

*Fonte: `mail-operativi-completo-processed.md` — rilascio 24/03/2026 (De Sandi)*

**Nuovi campi aggiunti al modulo:**
- Caption (posizionata sopra il titolo di sezione)
- Area di testo (posizionata sotto il titolo di sezione)
- Label su legenda

**Layout specificato:**

```html
<div class="row g-lg-6">
  <div class="col-xl-10">
    <!-- mappa -->
  </div>
</div>
```

**Nota:** la cartina geografica è stata **svincolata** dalla gestione grafici interattivi (ECharts) — è un componente separato con gestione autonoma.

---

## 15. Modulo Whistleblowing (mar 2026)

*Fonte: `mail-operativi-completo-processed.md` — rilascio 20/03/2026*

Nuovo modulo Hugo dedicato alla pagina Whistleblowing. Rilasciato il 20/03/2026. Nessun dettaglio strutturale ulteriore disponibile — verificare il template Hugo per i campi specifici.

---

## 16. Fascia Tabs — Bug noto

*Fonte: `mail-operativi-completo-processed.md` — segnalazione 27/02/2026 (Montini)*

Il modulo **"Fascia Tabs (Fascia colonna)"** presenta un problema di visualizzazione: il componente non viene renderizzato correttamente. Segnalato a sviluppo. Non usare per la contribuzione finché non confermato il fix.

---

## 17. `.list-file` — Lista documenti scaricabili _(aggiunto 2026-04-03)_

*Fonte: `posteit-digital-corporate/dist/pages/foglia-customerexp.shtml` (osservato in sezione file scaricabili)*

Pattern per elenchi di file scaricabili (PDF, documenti) all'interno di una `.content`:

```html
<div class="content">
  <ul class="list-file">
    <li class="list-file-pdf">
      <a href="#" title="Titolo documento">
        Giacenza gratuita
        <span class="d-block fs-extrasmall">Condizioni generali di servizio (.pdf)</span>
      </a>
    </li>
    <li class="list-file-pdf">
      <a href="#" title="Titolo documento">
        Titolo del secondo documento
        <span class="d-block fs-extrasmall">Condizioni contrattuali (.pdf)</span>
      </a>
    </li>
  </ul>
</div>
```

**Struttura:**
- `.list-file` — `<ul>` contenitore lista documenti (rimuove stile lista di default)
- `.list-file-pdf` — `<li>` per documento PDF (prevede icona PDF via `::before` o background-image)
- Link `<a>` con titolo documento nel testo
- `<span class="d-block fs-extrasmall">` — descrizione / tipo file in testo piccolo sotto il titolo

**Varianti tipo file documentate (da naming classi):**
- `.list-file-pdf` — file PDF (unico tipo osservato nel kit)
- Potenziali estensioni: `.list-file-xls`, `.list-file-doc` (non confermate nel kit, solo `.pdf` osservata)

> ⚠️ **SCSS da verificare:** la classe `.list-file` e `.list-file-pdf` non è stata trovata in `_base-element.scss` nella scansione corrente. Probabilmente definita in `_utilities.scss` o tramite classe Bootstrap `list-unstyled` + stile immagine in `_base-element.scss` nella sezione responsive. Da verificare prima dell'uso.

---

## 18. Varianti `.content` e pattern tipografici _(aggiornato 2026-04-03 da kit docs)_

Il blocco `.content` supporta queste varianti modificatrici, tutte documentate ufficialmente in `ui-content.shtml`:

| Classe | Funzione |
|--------|----------|
| `.content` | Corpo testo standard — p, ul, h3, h4 con stili DS |
| `.content.lead` | Testo introduttivo più grande (`.lead` BS5 applicato ai `<p>`) |
| `.content.fs-base` | Testo secondario/note in dimensione base ridotta |
| `.content.content-evidence` | Testo evidenza con collapse "mostra altro" incorporato |

### Uso tipico in pagina

```html
<!-- Dateline / metadati -->
<div class="content">
  <span class="caption">Roma, 21 Febbraio 2025 - 11:30</span>
</div>

<!-- Lead (testo introduttivo) -->
<div class="content lead">
  <p>Testo introduttivo più grande del corpo.</p>
</div>

<!-- Corpo principale -->
<div class="content">
  <h3>Sottotitolo sezione</h3>
  <p>Paragrafo normale.</p>
  <ul>
    <li>Voce lista</li>
  </ul>
</div>

<!-- Testo secondario -->
<div class="content fs-base">
  <p>Note o testo di servizio in dimensione ridotta.</p>
</div>
```

### `.content-evidence` con collapse

Pattern per content con espansione "mostra altro" (PI-collapse):

```html
<div class="content content-evidence">
  <p>Testo sempre visibile (abstract)...</p>
  <div class="collapse" id="collapse-content">
    <p>Testo espandibile nascosto di default.</p>
  </div>
  <div class="btn-container mt-3">
    <button type="button"
            class="btn btn-sm btn-icon btn-link collapsed"
            data-bs-toggle="collapse"
            data-bs-target="#collapse-content"
            aria-expanded="false"
            aria-controls="collapse-content">
      <span class="icon"><svg><!-- expand-more --></svg></span>
      mostra altro
    </button>
  </div>
</div>
```

> **Uso tipico:** sezioni "Chi siamo" o pagine istituzionali dove il testo è lungo e si vuole ridurre l'altezza iniziale della pagina.

---

## 19. Blockquote _(aggiornato 2026-04-03 da kit docs)_

Il blockquote usa il markup Bootstrap 5 standard con `<figure>` e `<figcaption>`:

```html
<figure class="text-start">
  <blockquote class="blockquote">
    <p>Il testo della citazione va qui. Può essere lungo più righe.</p>
  </blockquote>
  <figcaption class="blockquote-footer">
    <cite title="Nome Autore">Nome Autore</cite>
  </figcaption>
</figure>
```

**Note:**
- `.text-start` sul `<figure>` (default) — usare `.text-center` o `.text-end` per varianti di allineamento
- `<cite title="...">` — attributo `title` per accessibilità screen reader
- Il `.blockquote-footer` è una classe Bootstrap 5 che genera il trattino long-dash davanti all'autore
- Lo SCSS del DS potrebbe aggiungere un `border-start` colorato — verificare in `_base-element.scss`

---

## 20. Section e sfondo _(aggiornato 2026-04-03 da kit docs)_

Dalla documentazione ufficiale `ui-content.shtml`, il sistema di sfondo delle sezioni:

| Classe | `data-bs-theme` | Colore | Uso |
|--------|----------------|--------|-----|
| _(nessuna)_ | `light` | `$color_white` | Layout standard, massima leggibilità |
| `.bg-primary` | `dark` | `$color_primary_25` (#03338f) | Sfondo blu istituzionale — tassativamente richiede tema dark |
| `.bg-primary-light` | `light` | `$color_primary_95` | Variante blu molto chiara — distacco visivo leggero |
| `.bg-neutral` | `light` | `$color_neutral_97` | Grigio neutro — sezioni di servizio o separatori |
| `.bg-pattern` | `light` / `dark` | — | Pattern o immagine di sfondo — richiede tema corretto per visibilità contenuto |

```html
<!-- Sezione su sfondo istituzionale blu -->
<section class="section bg-primary" data-bs-theme="dark">
  <div class="section-wrap">
    <div class="container">
      <!-- contenuto con testo bianco (auto via data-bs-theme="dark") -->
    </div>
  </div>
</section>

<!-- Sezione su sfondo grigio neutro -->
<section class="section bg-neutral" data-bs-theme="light">
  <div class="section-wrap">
    <div class="container"><!-- contenuto --></div>
  </div>
</section>
```

> **Regola critica:** `.bg-primary` **richiede sempre** `data-bs-theme="dark"` — senza di esso il testo rimane nero su sfondo blu scuro (illeggibile).

---

## 21. Variante split-column evidence _(aggiunto 2026-04-03 — audit G3)_

Il pattern **`.content-evidence` in layout split 50/50** affianca testo e immagine su desktop, con fallback responsive su mobile.

### Struttura (da `code-html-ui-content-evidence-case-01.html`)

```html
<div class="section-wrap">
  <div class="container">
    <div class="row g-6">
      <!-- Colonna testo (sinistra su desktop) -->
      <div class="col-12 col-lg-6 d-flex flex-column justify-content-center">
        <div class="row g-4">
          <div class="col-12">
            <div class="content-heading separator">
              <span class="caption">Caption</span>
              <h2 class="heading fw-medium">Titolo</h2>
            </div>
          </div>
          <!-- Immagine visibile SOLO su mobile (< lg) -->
          <div class="col-12 d-lg-none">
            <img class="img-fluid rounded-3" src="..." alt="...">
          </div>
          <div class="col-12">
            <div class="content content-evidence">
              <p>Testo sempre visibile...</p>
              <div class="collapse" id="collapse-content">
                <p>Testo espandibile.</p>
              </div>
              <div class="btn-container mt-3 mt-lg-4">
                <button type="button"
                        class="btn btn-sm btn-icon btn-link collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse-content"
                        aria-expanded="false">
                  <span class="icon"><svg><!-- expand-more --></svg></span>
                  mostra altro
                </button>
              </div>
            </div>
          </div>
          <div class="col-12">
            <div class="btn-container">
              <a href="#" class="btn btn-sm btn-icon btn-primary-accent">
                <span class="icon"><svg><!-- arrow-forward --></svg></span>
                Label CTA
              </a>
            </div>
          </div>
        </div>
      </div>
      <!-- Colonna immagine (destra, SOLO su desktop ≥ lg) -->
      <div class="col-12 col-lg-6 d-none d-lg-flex flex-column justify-content-center">
        <div class="d-flex align-items-center h-100">
          <img class="img-fluid rounded-3" src="..." alt="...">
        </div>
      </div>
    </div>
  </div>
</div>
```

### Variante case-02: immagine a sinistra

Nel `case-02` l'ordine delle colonne è invertito nel DOM: l'immagine desktop è nella **prima** `col-lg-6` e il testo nella seconda. Questo riproduce l'alternanza visiva nelle pagine con più sezioni evidence consecutive.

### Pattern responsive chiave

| Breakpoint | Comportamento |
|-----------|--------------|
| `< lg` (mobile/tablet) | L'immagine nel div `d-lg-none` è visibile sopra il testo; l'immagine desktop `d-none d-lg-flex` è nascosta |
| `≥ lg` (desktop) | L'immagine mobile è nascosta (`d-lg-none`); l'immagine desktop è visibile in colonna affiancata |

> **Nota:** L'immagine è **duplicata nel DOM** (una per mobile, una per desktop) per ottenere posizionamento diverso senza JavaScript.

---

## 22. Module-intro-concept-photo varianti tema _(aggiunto 2026-04-03 — audit G4)_

Il modulo `module-intro-concept-photo` ha 3 varianti tema (dark, gradient, light) che differiscono per la classe applicata alla `<section>` genitore:

| Variante | Classe section | `data-bs-theme` | Fonte |
|----------|---------------|-----------------|-------|
| **dark** | `.module-intro-concept-photo` | `dark` | `code-html-ui-module-intro-concept-photo-case-dark.html` |
| **gradient** | `.module-intro-concept-photo` | _(gradient overlay)_ | `code-html-ui-module-intro-concept-photo-case-gradient.html` |
| **light** | `.module-intro-concept-photo` | `light` | `code-html-ui-module-intro-concept-photo-case-light.html` |

### Struttura comune (da case-dark)

```html
<div class="section-wrap">
  <div class="container">
    <div class="row">
      <!-- Colonna testo (5 col md, 4 col xxl) -->
      <div class="col-md-5 col-xxl-4">
        <div class="module-wrap pb-5">
          <ol class="breadcrumb d-none d-sm-block breadcrumb-sm-trim-a">
            <!-- breadcrumb con icona SVG inline -->
          </ol>
          <div class="module">
            <div class="row">
              <div class="col-12">
                <div class="module-heading">
                  <h1 class="heading h2">Titolo pagina</h1>
                  <div class="content mt-3">
                    <span class="fs-9 fw-medium">Sottotitolo</span>
                  </div>
                </div>
                <div class="btn-container mt-4">
                  <a href="#" class="btn btn-sm btn-icon btn-secondary">
                    <span class="icon"><svg><!-- arrow-forward --></svg></span>
                    CTA label
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Colonna immagine (7 col md, 8 col xxl) -->
      <div class="col-md-7 col-xxl-8">
        <div class="img-module">
          <div class="picture-wrap">
            <picture>
              <source media="(min-width: 992px)" srcset="...2000x470.webp" type="image/webp" />
              <source media="(min-width: 768px)" srcset="...991x470.webp" type="image/webp" />
              <source media="(max-width: 767px)" srcset="...768x220.webp" type="image/webp" />
              <img loading="lazy" src="...991x470.webp" alt="..." />
            </picture>
          </div>
        </div>
      </div>
      <!-- Box-rack sotto l'immagine (full-width) -->
      <div class="col-12 position-relative">
        <div class="rack-module">
          <div class="rack-wrap">
            <div class="box-rack d-flex flex-row gap-2">
              <div class="box-wrap d-flex align-items-center flex-shrink-0">
                <img class="img-fluid" alt="Badge" src="...logo.png" srcset="...logo@2x.png 2x"/>
              </div>
              <div class="box-wrap d-flex align-items-center">
                <span>Testo descrittivo del badge</span>
              </div>
              <div class="box-wrap d-flex align-items-end flex-shrink-0">
                <a href="#" class="stretched-link">
                  <span class="icon icon-blue"><svg><!-- arrow-forward --></svg></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Differenza tra varianti

| Elemento | Dark | Gradient | Light |
|----------|------|---------|-------|
| Testo heading | bianco (via `data-bs-theme="dark"`) | bianco (gradient overlay) | scuro (default) |
| `.caption` in module-heading | ❌ assente | ✅ `<span class="caption">Caption</span>` | ❌ assente |
| CTA button | `.btn-secondary` | `.btn-secondary` | `.btn-secondary` |
| Immagine responsive | `<picture>` 3 `<source>` | `<picture>` 3 `<source>` | `<picture>` 3 `<source>` |
| Box-rack | ✅ presente | ✅ presente | ✅ presente |

### Dimensioni immagini per concept-photo

| Breakpoint | Media query | Dimensioni |
|-----------|------------|-----------|
| Desktop ≥992px | `(min-width: 992px)` | 2000×470px |
| Tablet ≥768px | `(min-width: 768px)` | 991×470px |
| Mobile <768px | `(max-width: 767px)` | 768×220px |

> **Nota:** Il box-rack è integrato nel modulo `concept-photo` come figlio di `.col-12.position-relative` — è l'unico contesto in cui il box-rack compare come parte integrante di un modulo, confermando che non ha un componente Figma autonomo (vedi audit Figma in `source-comparison.md`).
