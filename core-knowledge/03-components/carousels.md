---
chapter: "03-components/carousels"
title: "Carousels (Swiper)"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-00-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-00.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-01-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-01.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-02-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-02.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-03-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-03a.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-03b.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-04-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-04a.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-04b.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-05-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-05a.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-05b.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-05c.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-06-opt.html
  - posteit-digital-corporate/dist/includes/object/carousel-swiper-06.html
  - posteit-digital-corporate/dist/includes/object/swiper-gallery-01.html
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata letto via MCP Figma desktop"
figma-nodes:
  mod-cardset-carousel: "4486:17502"
  symbol-carousel: "4486:17414"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

Il Design System Corporate utilizza **Swiper.js** come libreria carousel, non il componente nativo Bootstrap. Ogni istanza Swiper è inizializzata via JavaScript in un file `*-opt.html` separato dall'HTML del markup (`*-{lettera}.html`). Il sistema conta 7 tipi di carosello numerati (00–06) più una variante galleria fotografica. Tutti condividono una configurazione base comune e si differenziano per tipo di carta contenuta, numero di slide visibili, e meccanismo di layout interno (slide singola vs. grid multi-riga).

---

## Table of Contents

1. [Architettura file](#1-architettura-file)
2. [Configurazione base comune](#2-configurazione-base-comune)
3. [Breakpoint e slidesPerView per tipo](#3-breakpoint-e-slidesperview-per-tipo)
4. [Tipi di carosello](#4-tipi-di-carosello)
   - 4.1 [carousel-swiper-00 — Card icon in tab/filtri](#41-carousel-swiper-00--card-icon-in-tabfiltri)
   - 4.2 [carousel-swiper-01 — Card notizie reactive](#42-carousel-swiper-01--card-notizie-reactive)
   - 4.3 [carousel-swiper-02 — Card portrait](#43-carousel-swiper-02--card-portrait)
   - 4.4 [carousel-swiper-03 — Card comunicati stampa](#44-carousel-swiper-03--card-comunicati-stampa)
   - 4.5 [carousel-swiper-04 — Card eventi (layout a griglia interna)](#45-carousel-swiper-04--card-eventi-layout-a-griglia-interna)
   - 4.6 [carousel-swiper-05 — Card icon (grid rows)](#46-carousel-swiper-05--card-icon-grid-rows)
   - 4.7 [carousel-swiper-06 — Card icon illustrate (3×3 grid)](#47-carousel-swiper-06--card-icon-illustrate-33-grid)
5. [Gallery (swiper-gallery-01)](#5-gallery-swiper-gallery-01)
6. [Pattern HTML condiviso](#6-pattern-html-condiviso)
7. [Controlli: navigazione, paginazione, autoplay](#7-controlli-navigazione-paginazione-autoplay)
8. [Classi di track e attributi data](#8-classi-di-track-e-attributi-data)
9. [Accessibilità](#9-accessibilit%C3%A0)
10. [Delta Kit ↔ Figma](#10-delta-kit--figma)

---

## 1. Architettura file

Ogni carosello è composto da due parti distinte incluse separatamente via SSI:

| File | Ruolo |
|---|---|
| `carousel-swiper-[N]-opt.html` | Blocco `<script>` con la configurazione Swiper (`new Swiper(...)`) |
| `carousel-swiper-[N][lettera].html` | Markup HTML: `.swiper`, `.swiper-wrapper`, `.swiper-slide`, controlli |
| `swiper-gallery-01.html` | Markup HTML della galleria (preview + thumbs), senza `-opt` separato |

**Varianti per numero**: ogni tipo numerico può avere più varianti lettera (`a`, `b`, `c`) che differiscono nel tipo di carta inclusa o in dettagli di layout, ma condividono lo stesso `-opt.html`.

```
carousel-swiper-03-opt.html   → configurazione JS
carousel-swiper-03a.html      → variante con bg-track + swiper-wrapper standard
carousel-swiper-03b.html      → variante senza bg-track (data-pi-position="default")
```

---

## 2. Configurazione base comune

Tutti i file `-opt.html` condividono questo blocco di configurazione base:

```js
{
    spaceBetween: 24,
    watchSlidesProgress: true,
    a11y: swiper_lang_it,
    keyboard: { enabled: true },
    pagination: {
        el: mySwiperId + ' .swiper-pagination',
        clickable: false,
        dynamicBullets: true
    },
    navigation: {
        nextEl: mySwiperId + ' .swiper-btn-next',
        prevEl: mySwiperId + ' .swiper-btn-prev',
    },
    slidesPerView: 1,
    // + breakpoints personalizzati per tipo
}
```

Note chiave:
- `spaceBetween: 24` — gap fisso tra slide in pixel.
- `watchSlidesProgress: true` — necessario per effetti visibility/progress su slide non visibili; nel tipo 04 è dichiarato due volte (ridondante, non ha effetti collaterali).
- `a11y: swiper_lang_it` — oggetto globale definito altrove nel progetto che contiene le etichette italiane per l'accessibilità Swiper (testi aria-label, messaggi di stato).
- `pagination.clickable: false` — i pallini di paginazione non sono cliccabili dall'utente.
- `dynamicBullets: true` — mostra solo un sottoinsieme di pallini con effetto ridimensionamento.
- Il selettore Swiper viene costruito come `mySwiperId + ' .swiper'`, quindi l'ID esterno isola ogni istanza.

**Inizializzazione**:
```js
const swiper = new Swiper(mySwiperId + ' .swiper', swiper_args1);
```

Il tipo 00 è l'eccezione: usa una funzione fabbrica `initMySwiper(selector, customArgs)` che fa merge con spread operator (`{ ...baseConfig, ...customArgs }`), inizializzando 4 istanze separate (`#swiper0001`–`#swiper0004`) per i 4 tab del filtro.

---

## 3. Breakpoint e slidesPerView per tipo

| Tipo | Default | 768px | 992px | 1400px | Grid rows (lg) |
|------|---------|-------|-------|--------|----------------|
| 00   | 1       | 2     | 3     | 4      | —              |
| 01   | 1       | 2     | 3     | —      | —              |
| 02   | 1       | 2     | 3     | 4      | —              |
| 03   | 1       | 2     | 3     | 4      | —              |
| 04   | 1       | 2     | 2     | 2      | —              |
| 05   | 1       | 2     | 3     | 3      | 1 a tutti i bp |
| 06   | 1       | 2     | 3     | 3      | 1→1→3→3        |

**Tipo 04**: l'opzione `watchSlidesProgress: true` è ripetuta nel blocco radice (oltre alla base), ma non causa errori. Fissa a `slidesPerView: 2` per tutti i breakpoint ≥ 768px — questo perché ogni slide contiene internamente una griglia con 3 card.

**Tipo 05**: abilita `grid: { rows: 1, fill: "row" }` a tutti i breakpoint. Il modulo Swiper Grid è richiesto. Le righe restano a 1 in tutti i casi — è pensato per una singola riga scorrevole.

**Tipo 06**: a ≥ 992px imposta `grid: { rows: 3, fill: "row" }` con `slidesPerView: 3`, producendo una griglia 3 colonne × 3 righe visibile come blocco unico. Sotto 992px comportamento identico al tipo 05 (righe = 1).

---

## 4. Tipi di carosello

### 4.1 carousel-swiper-00 — Card icon in tab/filtri

**File**: `carousel-swiper-00-opt.html`, `carousel-swiper-00.html`

Questo è il tipo più complesso strutturalmente. L'HTML non è un singolo carosello ma un sistema di **tab Bootstrap** con 4 pannelli, ciascuno contenente un'istanza Swiper separata. Il file `-opt.html` usa la funzione fabbrica:

```js
['#swiper0001', '#swiper0002', '#swiper0003'].forEach(id => initMySwiper(id));
initMySwiper('#swiper0004', {
    breakpoints: { 1400: { slidesPerView: 3 } }
});
```

I primi 3 tab sono identici (breakpoint standard 1→2→3→4). Il quarto tab ha una variante: a 1400px mostra 3 slide invece di 4.

**Carta contenuta**: `card-icon-01.html`

**ID istanze**: `#swiper0001`, `#swiper0002`, `#swiper0003`, `#swiper0004`

**Struttura HTML** (per ogni `tab-pane`):
```html
<div class="tab-pane fade show active" id="performance-tab-pane" ...>
    <div id="swiper0001" class="equalize-group equalize-group-1">
        <div class="swiper bg-track card-set" data-pi-position="track">
            <div class="swiper-wrapper">
                <div class="swiper-slide"><!-- card-icon-01 --></div>
                <!-- ... -->
            </div>
        </div>
        <!-- controlli -->
    </div>
</div>
```

La classe `equalize-group equalize-group-[N]` è usata dal JS di equalizzazione altezze (ogni gruppo ha il proprio numero progressivo).

---

### 4.2 carousel-swiper-01 — Card notizie reactive

**File**: `carousel-swiper-01-opt.html`, `carousel-swiper-01.html`

**Carta contenuta**: `card-simple-reactive-01.shtml`

Breakpoints: 1→2→3 (senza 1400px).

Le slide usano variabili SSI per differenziare il contenuto: `<!--#set var="card_react_var" value="01" -->` prima di ogni include.

```html
<div class="swiper bg-track card-set" data-pi-position="track">
    <div class="swiper-wrapper">
        <!--#set var="suffix_var" value="-react01" -->
        <!--#set var="card_react_var" value="01" -->
        <div class="swiper-slide"><!--#include virtual="...card-simple-reactive-01.shtml" --></div>
        <!-- ... fino a 06 -->
    </div>
</div>
```

Il blocco controlli usa la struttura `flex-column-reverse flex-wrap flex-md-row justify-content-between`, con paginazione, CTA opzionale, e bottoni navigazione allineati a destra.

---

### 4.3 carousel-swiper-02 — Card portrait

**File**: `carousel-swiper-02-opt.html`, `carousel-swiper-02.html`

**Carta contenuta**: `card-portrait-01.shtml`

Breakpoints: 1→2→3→4 (il più ampio del set, include il breakpoint 1400px con 4 slide).

Variabile SSI: `<!--#set var="card_portrait_var" value="01" -->` prima di ogni slide.

Struttura identica al tipo 01 per il markup, differisce solo per il tipo di carta e per il breakpoint aggiuntivo a 1400px.

---

### 4.4 carousel-swiper-03 — Card comunicati stampa

**File**: `carousel-swiper-03-opt.html`, `carousel-swiper-03a.html`, `carousel-swiper-03b.html`

**Carta contenuta**: `card-simple-comunicato-01.shtml`

Breakpoints: 1→2→3→4 (stessa configurazione JS del tipo 02).

Questo tipo ha due varianti HTML:

| Variante | Track class | `data-pi-position` | Differenza controlli |
|----------|-------------|--------------------|----------------------|
| `03a` | `bg-track` | `track` | Layout controlli standard (justify-content-between) |
| `03b` | nessuna | `default` | Controlli solo a destra (justify-content-end), nessuna CTA, no CTA "Approfondisci" |

Variabile SSI: `<!--#set var="card_simple_var" value="01" -->`.

---

### 4.5 carousel-swiper-04 — Card eventi (layout a griglia interna)

**File**: `carousel-swiper-04-opt.html`, `carousel-swiper-04a.html`, `carousel-swiper-04b.html`

**Carta contenuta**: `card-simple-evento-01.shtml`

Questo è il tipo strutturalmente più diverso: ogni `.swiper-slide` non contiene una singola carta, ma una **griglia Bootstrap interna**:

```html
<div class="swiper-slide">
    <div class="row g-4">
        <div class="col-12 col-xxl-6"><!-- card-simple-evento-01 --></div>
        <div class="col-12 col-xxl-6"><!-- card-simple-evento-01 --></div>
        <div class="col-12"><!-- card-simple-evento-01 (full width) --></div>
    </div>
</div>
```

Pattern per slide: 2 card affiancate (col-xxl-6) + 1 card a larghezza piena (col-12). A < xxl tutte le card sono col-12.

Il JS fissa `slidesPerView: 2` per tutti i breakpoint ≥ 768px, perché la "slide" già contiene internamente 3 eventi.

| Variante | Track class | `data-pi-position` |
|----------|-------------|--------------------|
| `04a` | `bg-track bg-track-over` | `track-over` |
| `04b` | `bg-track bg-track-over swiper-cover01` | `track-over` |

La variante `04b` aggiunge la classe custom `swiper-cover01` sulla `.swiper`.

---

### 4.6 carousel-swiper-05 — Card icon (grid rows)

**File**: `carousel-swiper-05-opt.html`, `carousel-swiper-05a.html`, `carousel-swiper-05b.html`, `carousel-swiper-05c.html`

Questo tipo abilita il modulo **Swiper Grid** con `grid: { rows: 1, fill: "row" }` a tutti i breakpoint. In questa configurazione con `rows: 1` il comportamento è di fatto identico a un carosello standard, ma la struttura è predisposta per estensione futura a più righe.

| Variante | Carta contenuta | Track |
|----------|----------------|-------|
| `05a` | `card-icon-01.html` | `bg-track` |
| `05b` | `card-icon-02.html` | `bg-track` |
| `05c` | `card-simple-reactive-02.shtml` | `bg-track` |

Breakpoints: 1→2→3→3 (il breakpoint 1400px rimane a 3, non sale a 4).

---

### 4.7 carousel-swiper-06 — Card icon illustrate (3×3 grid)

**File**: `carousel-swiper-06-opt.html`, `carousel-swiper-06.html`

**Carta contenuta**: `card-icon-03.shtml` (card con illustrazione, variabile `suffix_var`)

Questo è il tipo con la grid Swiper più sviluppata. A ≥ 992px:

```js
992: {
    slidesPerView: 3,
    grid: { rows: 3, fill: "row" }
}
```

Risultato visivo: **blocco 3 colonne × 3 righe** (9 card per "pagina") in un'unica vista. Sotto 992px: 1×1 (mobile) o 2×1 (tablet), per un totale di slide a singola riga.

Il `.swiper-wrapper` in questo tipo aggiunge `justify-content-lg-center` per centrare la griglia orizzontalmente quando il numero di slide è inferiore alle colonne disponibili.

Variabile SSI: `<!--#set var="suffix_var" value="-icn01" -->` ecc. (fino a `-icn08`).

---

## 5. Gallery (swiper-gallery-01)

**File**: `swiper-gallery-01.html` (non ha `-opt.html` separato nel kit)

La gallery implementa il pattern Swiper **Thumbs**: due istanze Swiper collegate, una principale e una di miniature.

### Markup preview (swiper principale)

```html
<div class="swiper swiper-preview card-set" data-pi-position="default"
     thumbs-swiper=".swiper-thumbs">
    <div class="swiper-wrapper">
        <div class="swiper-slide">
            <div class="d-flex flex-column align-items-center flex-grow-1">
                <div class="ratio ratio-16x9 rounded-3 bg-neutral">
                    <div class="d-flex align-items-center justify-content-center h-100">
                        <img aria-labelledby="caption-gal-01"
                             src="..." class="img-fluid rounded-3 mh-100">
                    </div>
                </div>
                <span id="caption-gal-01" class="d-block text-center mt-4">
                    Lorem ipsum dolor sit amet 1
                </span>
            </div>
        </div>
        <!-- ... fino a 9 slide -->
    </div>
</div>
```

### Markup thumbs

```html
<div class="d-none d-md-flex swiper swiper-thumbs" data-pi-position="default">
    <div class="swiper-wrapper">
        <div class="swiper-slide">
            <div class="ratio ratio-16x9 rounded-3 bg-neutral">
                <div class="d-flex align-items-center justify-content-center rounded-3 overflow-hidden">
                    <img aria-labelledby="caption-gal-01"
                         src="..." class="rounded-3 w-100 h-100 object-fit-cover">
                </div>
            </div>
        </div>
        <!-- ... fino a 9 miniature -->
    </div>
</div>
```

Note:
- Le miniature sono nascoste su mobile (`d-none d-md-flex`).
- L'attributo `thumbs-swiper=".swiper-thumbs"` sul preview collega le due istanze.
- Il collegamento tra caption e immagine usa `aria-labelledby="caption-gal-[N]"`.
- Le immagini preview usano `ratio ratio-16x9` con `mh-100` per contenere l'immagine nel ratio.
- Le miniature usano `object-fit-cover` per riempire il contenitore senza distorsioni.
- I bottoni prev/next sono presenti; i bottoni nativi Swiper (`.swiper-button-prev/next`) sono commentati.

---

## 6. Pattern HTML condiviso

Tutti i caroselli (eccetto la gallery e il tipo 03b ridotto) seguono questo schema:

```html
<div id="swiper001">                              <!-- wrapper con ID univoco -->

    <!-- Track Swiper -->
    <div class="swiper bg-track card-set" data-pi-position="track">
        <div class="swiper-wrapper">
            <div class="swiper-slide">
                <!-- contenuto carta -->
            </div>
            <!-- altre slide -->
        </div>
    </div>

    <!-- Barra controlli -->
    <div class="d-flex flex-column-reverse align-content-center flex-wrap
                flex-md-row justify-content-between row-gap-4 position-relative">

        <!-- Paginazione (pallini) -->
        <div class="swiper-pagination"></div>

        <!-- CTA opzionale -->
        <div class="swiper-action d-flex justify-content-center">
            <a href="#" class="btn btn-icon btn-sm btn-secondary">
                Approfondisci <span class="icon">...</span>
            </a>
        </div>

        <!-- Navigazione prev/next -->
        <div class="swiper-action d-flex justify-content-end gap-2">
            <div class="d-flex gap-2" role="region" aria-label="Controlli Carosello [label]">
                <button class="swiper-btn swiper-btn-prev btn btn-cta btn-sm btn-primary-accent"
                        aria-label="Slide precendente">
                    <span class="icon"><!-- SVG arrow-back --></span>
                </button>
                <button class="swiper-btn swiper-btn-next btn btn-cta btn-sm btn-primary-accent"
                        aria-label="Slide successiva">
                    <span class="icon"><!-- SVG arrow-forward --></span>
                </button>
            </div>
        </div>

    </div>
</div>
```

---

## 7. Controlli: navigazione, paginazione, autoplay

### Bottoni prev/next

Entrambi i bottoni usano le classi Bootstrap CTA:

```
swiper-btn swiper-btn-prev btn btn-cta btn-sm btn-primary-accent
swiper-btn swiper-btn-next btn btn-cta btn-sm btn-primary-accent
```

L'icona SVG usa lo sprite centralizato:
- Prev: `#001a-arrow-back-m`
- Next: `#001b-arrow-forward-m`

Il contenitore dei bottoni ha `role="region"` con `aria-label` descrittivo (es. `"Controlli Carosello 001 lorem"`). I valori placeholder nel kit usano nomi numerici casuali: vanno sostituiti con label significative in produzione.

### Paginazione

`.swiper-pagination` è un `<div>` vuoto popolato dinamicamente da Swiper con `dynamicBullets: true`. Non è cliccabile (`clickable: false`).

### CTA "Approfondisci"

La `.swiper-action` con la CTA è opzionale e non tutti i tipi la includono (es. 03b non la ha). Usa il bottone `btn btn-icon btn-sm btn-secondary` con freccia forward.

### Autoplay (commentato)

Il codice autoplay è presente in tutti i file HTML come commento HTML `<!-- ... -->`:

```html
<!--
<div class="d-flex swiper-autoplay-controls">
    <button class="swiper-btn swiper-btn-autoplay btn btn-cta btn-tertiary" type="button">
        <span class="d-none swiper-btn-play">...</span>
        <span class="d-flex swiper-btn-pause">...</span>
    </button>
</div>
-->
```

Il toggle play/pause è strutturato con `d-none`/`d-flex` per alternare lo stato. Per attivarlo occorre decommentare il markup e aggiungere la configurazione `autoplay` nel `-opt.html` corrispondente.

---

## 8. Classi di track e attributi data

| Classe CSS | Significato |
|------------|-------------|
| `bg-track` | Sfondo standard del binario (colore neutro chiaro) |
| `bg-track-over` | Variante del track con sfondo più prominente (usata in 04a/b) |
| `swiper-cover01` | Classe custom specifica della variante 04b |
| `card-set` | Classe applicata al `.swiper` per gestione equalizzazione |

| Attributo | Valori | Significato |
|-----------|--------|-------------|
| `data-pi-position` | `track` | Carosello su track standard |
| `data-pi-position` | `track-over` | Carosello su track variante |
| `data-pi-position` | `default` | Carosello senza track (es. 03b, gallery) |

---

## 9. Accessibilità

- `a11y: swiper_lang_it` — tutte le istanze usano l'oggetto globale di traduzione italiana per i messaggi interni Swiper (es. "Vai alla slide N", "Prima slide", "Ultima slide").
- `keyboard: { enabled: true }` — navigazione da tastiera abilitata su tutte le istanze.
- Bottoni prev/next hanno `aria-label` espliciti in italiano: `"Slide precendente"` (sic — typo presente nel codice sorgente), `"Slide successiva"`.
- Il contenitore dei bottoni usa `role="region"` con `aria-label` descrittivo per isolare la regione di controllo.
- Nella gallery, le immagini sono associate alle didascalie tramite `aria-labelledby`.
- **Typo da non correggere autonomamente**: `"Slide precendente"` (dovrebbe essere "precedente") — modificare solo su indicazione esplicita per non rompere eventuali test.

---

## 10. Delta Kit ↔ Figma

| Elemento | Kit HTML | Da verificare in Figma |
|----------|----------|------------------------|
| Bottoni prev/next | `btn btn-cta btn-sm btn-primary-accent` | Verificare che Figma usi lo stesso token colore accent |
| Paginazione | `dynamicBullets: true`, non cliccabile | Figma potrebbe mostrare tutti i pallini statici |
| Tipo 06 grid 3×3 | Visibile solo da 992px in su | Assicurarsi che il frame Figma mostri la variante lg |
| Tab + multi-swiper (tipo 00) | 4 istanze indipendenti in 4 tab | Figma potrebbe mostrare solo il tab attivo |
| Autoplay | Commentato nel kit, non funzionale | Non presente in Figma |
| Gallery thumbs | Nascoste sotto md | Verificare che la variante mobile sia documentata in Figma |
| `swiper-cover01` (04b) | Classe custom non documentata | Assente da Figma |

---

## 11. Markup gallery ufficiale + JS Options _(aggiornato 2026-04-03 da kit docs)_

### Struttura HTML gallery (`.swiper-gallery`)

Il pattern swiper-gallery introduce un **secondo swiper come thumbs** (miniature) sincronizzato con quello principale.

```html
<section id="swiper-gallery001"
         class="section swiper-container swiper-gallery position-relative"
         aria-roledescription="carousel"
         aria-label="Titolo gallery">

  <!-- Swiper principale -->
  <div class="swiper swiper-preview card-set" data-pi-position="default"
       thumbs-swiper=".swiper-thumbs">
    <div class="swiper-wrapper">
      <div class="swiper-slide">
        <div class="d-flex flex-column align-items-center flex-grow-1">
          <div class="ratio ratio-16x9 rounded-3 bg-neutral">
            <div class="d-flex align-items-center justify-content-center h-100">
              <img aria-labelledby="caption-gal-01"
                   src="/dist/assets/core/images/foto/foto-landscape-01.jpg"
                   class="img-fluid rounded-3 mh-100">
            </div>
          </div>
          <span id="caption-gal-01" class="d-block text-center mt-4">Didascalia slide 1</span>
        </div>
      </div>
      <!-- altri slides... -->
    </div>
  </div>

  <!-- Thumbs (visibili solo su md+) -->
  <div class="d-none d-md-flex swiper swiper-thumbs" data-pi-position="default">
    <div class="swiper-wrapper">
      <div class="swiper-slide">
        <div class="ratio ratio-16x9 rounded-3 bg-neutral">
          <div class="d-flex align-items-center justify-content-center rounded-3 overflow-hidden">
            <img aria-labelledby="caption-gal-01"
                 src="/dist/assets/core/images/foto/foto-landscape-01-thumb.jpg"
                 class="rounded-3 w-100 h-100 object-fit-cover">
          </div>
        </div>
      </div>
      <!-- altri thumbs... -->
    </div>
  </div>

  <!-- Controlli -->
  <div class="d-flex flex-column-reverse align-content-center flex-wrap flex-md-row
               justify-content-between row-gap-4 position-relative">
    <div class="swiper-pagination"></div>
    <div class="swiper-action d-flex justify-content-end gap-2">
      <div class="d-flex gap-2" role="region" aria-label="Controlli Carosello gallery">
        <button class="swiper-btn swiper-btn-prev btn btn-cta btn-sm btn-primary-accent"
                aria-label="Slide precendente"><span class="icon">...</span></button>
        <button class="swiper-btn swiper-btn-next btn btn-cta btn-sm btn-primary-accent"
                aria-label="Slide successiva"><span class="icon">...</span></button>
      </div>
    </div>
  </div>

</section>
```

**Differenze dalla gallery rispetto al carosello standard:**
- `swiper-gallery` classe sul `<section>` (anziché solo `swiper-container`)
- `swiper-preview` sul swiper principale + attributo `thumbs-swiper=".swiper-thumbs"` per la sincronizzazione
- Mini-swiper `.swiper-thumbs` — `d-none d-md-flex` (nascosto su mobile)
- Immagini in `.ratio.ratio-16x9` con `object-fit-cover` per uniformare altezze
- Didascalie nella slide tramite `<span>` con `id` + `aria-labelledby` sulla `<img>`
- Nessun bottone autoplay nella gallery

### JS Options standard derivato dal kit

```js
document.addEventListener("DOMContentLoaded", function () {
  const args = {
    slidesPerView: 1,
    spaceBetween: 24,
    watchSlidesProgress: true,

    pagination: {
      el: ".swiper-pagination",
      dynamicBullets: true,
      clickable: false,
    },

    a11y: swiper_lang_it,   // variabile globale definita da start-script.js

    keyboard: { enabled: true },

    navigation: {
      nextEl: ".swiper-btn-next",
      prevEl: ".swiper-btn-prev",
    },

    breakpoints: {
      768: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
    },

    autoplay: {
      delay: 4000,
      disableOnInteraction: true,
    },

    on: {
      afterInit: function (swiper) {
        // Play/Pause control
        const swiper_container_id = document
          .querySelector("#" + this.slidesEl.getAttribute("id"))
          .closest(".swiper-container")
          .getAttribute("id");

        const controlBtn = document.querySelector(
          "#" + swiper_container_id + " .swiper-btn-autoplay"
        );
        controlBtn.setAttribute("aria-controls", this.slidesEl.getAttribute("id"));

        controlBtn.addEventListener("click", function () {
          if (this.getAttribute("aria-pressed") === "true" || !this.getAttribute("aria-pressed")) {
            swiper.autoplay.stop();
            this.querySelector(".swiper-btn-play").classList.replace("d-none", "d-flex");
            this.querySelector(".swiper-btn-pause").classList.replace("d-flex", "d-none");
            this.setAttribute("aria-pressed", "false");
          } else {
            swiper.autoplay.start();
            this.querySelector(".swiper-btn-play").classList.replace("d-flex", "d-none");
            this.querySelector(".swiper-btn-pause").classList.replace("d-none", "d-flex");
            this.setAttribute("aria-pressed", "true");
          }
        });
      },
    },
  };

  const swiper = new Swiper("#swiper001 .swiper", args);
});
```

**Proprietà chiave:**

| Proprietà | Valore | Note |
|-----------|--------|------|
| `slidesPerView` | 1 → 2 → 3 | breakpoints 768/992 |
| `spaceBetween` | 24px | gap fisso tra slide |
| `dynamicBullets` | `true` | pallini che si comprimono |
| `clickable` (pagination) | `false` | paginazione non cliccabile |
| `a11y` | `swiper_lang_it` | oggetto globale IT da start-script.js |
| `autoplay.delay` | 4000ms | |
| `disableOnInteraction` | `true` | autoplay si ferma su interazione |

### Release history carousel _(da kit docs)_

| Data | Versione | Nota |
|------|----------|------|
| 16/06/2025 | 1.0 | Rilascio iniziale |
