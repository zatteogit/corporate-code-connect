---
chapter: "03-components/cards"
title: "Cards"
status: complete
priority: high
last-updated: "2026-04-03"
user-data-source:
  - "sal-ppt-oct25-jan26-processed.md"
  - "mail-operativi-completo-processed.md"
source-files:
  - posteit-digital-corporate/dist/includes/object/card-simple-01.shtml
  - posteit-digital-corporate/dist/includes/object/card-simple-reactive-01.shtml
  - posteit-digital-corporate/dist/includes/object/card-simple-reactive-02.shtml
  - posteit-digital-corporate/dist/includes/object/card-simple-evento-01.shtml
  - posteit-digital-corporate/dist/includes/object/card-simple-comunicato-01.shtml
  - posteit-digital-corporate/dist/includes/object/card-download-01.shtml
  - posteit-digital-corporate/dist/includes/object/card-portrait-01.shtml
  - posteit-digital-corporate/dist/includes/object/card-icon-01.html
  - posteit-digital-corporate/dist/includes/object/card-icon-02.html
  - posteit-digital-corporate/dist/includes/object/card-icon-03.shtml
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/assets/core/scss/dls/_variables.scss
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

Il DS Corporate usa un sistema di card basato su Bootstrap 5 con varianti custom: `card-reactive` (con immagine), `card-icon` (KPI/numerici), `card-portrait` (foto verticale con overlay), `card-mini`, `card-picture`, `card-flat`, oltre a specializzazioni tipologiche per eventi, comunicati stampa e download. Tutte le card condividono la struttura `.card > .card-body > .card-wrap` e un box shadow standard. L'equalizzazione delle altezze è delegata a JS tramite classi `.equalize-group`.

---

## Table of Contents

- [Variabili SCSS](#variabili-scss)
- [Struttura base comune](#struttura-base-comune)
- [Variante: card-simple (testo)](#variante-card-simple-testo)
- [Variante: card-reactive (immagine)](#variante-card-reactive-immagine)
- [Variante: card-icon (KPI)](#variante-card-icon-kpi)
- [Variante: card-portrait (foto verticale)](#variante-card-portrait-foto-verticale)
- [Variante: card-mini](#variante-card-mini)
- [Variante: card-picture](#variante-card-picture)
- [Variante: card-flat](#variante-card-flat)
- [Specializzazioni tipologiche](#specializzazioni-tipologiche)
  - [Card Evento](#card-evento)
  - [Card Comunicato Stampa](#card-comunicato-stampa)
  - [Card Download](#card-download)
- [Pattern comuni](#pattern-comuni)
- [Equalizzatore altezze (JS)](#equalizzatore-altezze-js)
- [Dark mode](#dark-mode)
- [Delta Figma](#delta-figma)

---

## Variabili SCSS

Definite in `_variables.scss`:

```scss
$card-spacer-y:        1rem;
$card-spacer-x:        1rem;
$card-box-shadow:      0px 3px 24px 0px rgba(0, 0, 0, 0.12);
$card-border-width:    0;                    // nessun bordo
$card-border-radius:   $border-radius-lg;
$card-title-spacer-y:  1rem;
```

Il `$card-box-shadow` è la shadow standard applicata a tutte le `.card` via:

```scss
.card {
  box-shadow: $card-box-shadow;
}
```

---

## Struttura base comune

Ogni card segue questa gerarchia Bootstrap + custom wrapper:

```html
<div class="card">
    <div class="card-body">
        <div class="card-wrap">
            <!-- contenuto: titolo, testo, date, tag -->
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <!-- CTA link / bottoni -->
        </div>
    </div>
</div>
```

**Elementi chiave:**

| Elemento | Ruolo |
|----------|-------|
| `.card` | Contenitore radice — riceve `box-shadow`, `border-radius` |
| `.card-body` | Area contenuto principale — padding da `$card-spacer-y / $card-spacer-x` |
| `.card-wrap` | Wrapper interno custom (non BS5) — separa blocchi logici dentro body e footer |
| `.card-footer` | Piede card — `--bs-card-cap-bg: transparent`, `padding-bottom: 1rem` |
| `.picture-wrap` | Wrapper immagine (fuori `.card-body`) — `border-radius: 1rem 1rem 0 0`, `overflow: hidden` |
| `.card-title` | Titolo — tipicamente `h3.h4.fw-medium` in produzione |
| `.card-text` | Testo descrittivo — `$font-size-default` (18px), `color: $color_neutral_30` |
| `.card-date` | Data evento/comunicato — `color: $color_neutral_40`, `font-weight: 400` |
| `.card-category` | Categoria — stessa regola di `.card-date` |

**Comportamento hover:** Le card con immagine scalano il `picture img` al 105% via `transform: scale(1.05)`, transizione 0.5s.

---

## Variante: card-simple (testo)

Card testuale senza immagine. La variante più leggera del sistema.

```html
<div class="card">
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium" id="card-simple-title-01">
                Titolo card lorem ipsum
            </h3>
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <a class="btn btn-icon btn-sm btn-link" id="card-simple-link-01" href="#"
               aria-labelledby="card-simple-title-01 card-simple-link-01">
                <span class="icon"><!-- svg 001b-arrow-forward-m --></span>Approfondisci
            </a>
        </div>
    </div>
</div>
```

**Note:**
- Il titolo usa `h3.card-title.h4.fw-medium` — classe h4 visiva, peso 500.
- Il link CTA usa `.btn-link` + `aria-labelledby` che combina l'id del titolo e del link per accessibilità.
- La classe `h-100` viene iniettata via SSI variable `<!--#echo var="card_shadow" -->` per equalizzare altezze nel grid.

---

## Variante: card-reactive (immagine)

Card con immagine in cima e testo descrittivo. La variante principale usata nei carousel.

```html
<div class="card">
    <div class="picture-wrap">
        <picture>
            <img class="img-fluid" src="..." alt="...">
        </picture>
    </div>
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium" id="card-reactive-title-01">
                Perché lavorare in Poste Italiane
            </h3>
        </div>
        <div class="card-wrap">
            <p class="card-text">Siamo un'organizzazione in continuo movimento.</p>
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <a class="btn btn-icon btn-sm btn-link" id="card-reactive-link-01" href="#"
               aria-labelledby="card-reactive-title-01 card-reactive-link-01">
                <span class="icon"><!-- svg --></span>Scopri di più
            </a>
        </div>
    </div>
</div>
```

**Note SCSS:**

```scss
&.card-reactive .picture-wrap picture img {
  max-width: 100%;
  height: auto;
}
```

Il modificatore `.card-reactive` si applica sulla `.card`, non sulla `.picture-wrap`. La `.picture-wrap` è posizionata prima di `.card-body` nell'HTML, fuori dal padding del body.

Versione ridotta senza `.card-text` (solo titolo + CTA): `card-simple-reactive-02.shtml`.

---

## Variante: card-icon (KPI)

Card centrata con icona grande e valore numerico. Usata per sezioni di dati/KPI aziendali.

```html
<div class="card card-icon m-auto w-100">
    <div class="card-body text-center">
        <div class="picture-wrap mb-3">
            <span class="icon icon-blue icon-l">
                <!-- svg sprite -->
            </span>
        </div>
        <div class="card-wrap mb-3">
            <span class="h3 card-title fw-semibold">1,1 mld</span>
        </div>
        <div class="card-wrap">
            <span class="fst-italic d-block">Unità di corrispondenza recapitate</span>
        </div>
    </div>
</div>
```

**SCSS:**

```scss
&.card-icon {
  max-width: 23.625rem;  // 378px
  color: #{$color_neutral_40};

  & .card-title {
    color: #{$color_primary_25};  // blu corporate
  }
}
```

**Tre sotto-livelli di icona trovati nei file:**

| File | Icona | Etichetta sotto |
|------|-------|-----------------|
| `card-icon-01` | `.icon.icon-blue.icon-l` (sprite SVG, size L) | testo italic |
| `card-icon-02` | `.icon.icon-blue` (sprite SVG, size default) | `.card-text` |
| `card-icon-03` | SVG illustrazione inline 96×96px (`.icon-xl`) | `.caption` uppercase |

---

## Variante: card-portrait (foto verticale)

Card con sfondo fotografico a tutta area e overlay sul contenuto in basso. Usata per schede personali (es. management, testimonial).

```html
<div class="card card-portrait ratio ratio-2x3 m-auto"
     style="background-image: url(foto.jpg);">
    <div class="card-overlay">
        <div class="card-body">
            <div class="card-wrap">
                <a class="btn btn-icon btn-link" href="#">
                    Elisabetta Rossi
                    <span class="icon"><!-- arrow --></span>
                </a>
            </div>
            <div class="card-wrap">
                <p class="card-text fs-base">Ui Designer</p>
            </div>
        </div>
    </div>
</div>
```

**SCSS:**

```scss
&.card-portrait {
  max-width: 22.25rem;         // 356px
  background-size: 100%;
  background-position: center;
  transition: all 0.5s;

  & .card-overlay {
    display: flex;
    justify-content: end;
    flex-direction: column;

    & .card-body {
      flex-grow: 0;
      background-color: $color_overlay_light_80;
      transition: all 0.5s;
      border-radius: 0 0 $border-radius-lg $border-radius-lg;
    }
  }

  &:hover, &:has(.btn:focus) {
    background-size: 105%;        // zoom immagine di sfondo

    & .card-overlay .card-body {
      background-color: $color_overlay_light_90;
    }
  }
}
```

**Note:** L'immagine è passata come `background-image` inline. L'overlay è un frosted glass semi-trasparente (`$color_overlay_light_80`) che si scurisce al focus/hover. Supporta `figure > .blockquote` dentro `.card-body`.

---

## Variante: card-mini

Card compatta con immagine a dimensione ridotta (altezza fissa 136px). Spaziatura interna ridotta.

```scss
&.card-mini {
  & .picture-wrap {
    border-radius: 1rem;     // tutti gli angoli (non solo top)
    height: 136px;

    & img {
      max-width: 8.5rem;
    }
  }

  & .card-body:has(+ .card-footer) {
    padding-bottom: .25rem;
  }

  & .card-footer {
    padding-top: .25rem;
    padding-bottom: .25rem;
  }
}
```

Differenze rispetto alla card standard:
- `.picture-wrap` con `border-radius: 1rem` su tutti i lati.
- Immagine con `max-width: 8.5rem` — centrata nel contenitore.
- Con `.card.shadow-none.card-mini` il margine laterale standard del picture-wrap NON viene aggiunto.

---

## Variante: card-picture

Card con area immagine fissa (315px di altezza). L'immagine è centrata orizzontalmente in assoluto.

```scss
&.card-picture {
  & .picture-wrap {
    position: relative;

    &.picture-wrap-base {
      height: 315px;
    }

    & picture {
      position: absolute;
      top: 0px;
      left: 50%;
      right: auto;
      transform: translateX(-50%);
    }
  }
}
```

---

## Variante: card-flat

Card senza sfondo e senza ombra — usata su sfondi colorati o sezioni full-color.

```scss
&.card-flat {
  background-color: transparent;
  box-shadow: none;
}
```

---

## Specializzazioni tipologiche

### Card Evento

```html
<div class="card h-100">
    <div class="card-body">
        <div class="card-wrap">
            <div class="mb-3">
                <span class="card-date">12 set 2024</span>
            </div>
        </div>
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium" id="...">Titolo evento</h3>
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <div class="d-flex flex-column gap-2">
                <div class="d-flex">
                    <a class="btn btn-icon btn-sm btn-link" href="#"
                       aria-labelledby="... ...">
                        <span class="icon"><!-- 013a-today-m --></span>Salva in agenda
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
```

Specificità: `h-100` per equalizzare nel grid, `.card-date` per la data, icona calendario nel CTA.

---

### Card Comunicato Stampa

```html
<div class="card">
    <div class="card-body">
        <div class="card-wrap">
            <div class="mb-3">
                <span class="card-date">19 dic 2025</span>
                <span class="tag tag-dot">Price sensitive</span>
            </div>
        </div>
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium" id="...">Titolo comunicato</h3>
        </div>
        <!-- opzionale: card-text commentato nel kit -->
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <div class="d-flex flex-column gap-2">
                <div class="d-flex">
                    <a class="btn btn-icon btn-sm btn-link" href="#">
                        <span class="icon"><!-- arrow-forward --></span>Scopri di più
                    </a>
                </div>
                <div class="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                    <a class="btn btn-icon btn-sm btn-link" href="#">
                        <span class="icon"><!-- 017a-file-download-m --></span>Scarica
                    </a>
                    <!-- opzionale: <span class="text-secondary fw-semibold">1.2 MB - PDF</span> -->
                </div>
            </div>
        </div>
    </div>
</div>
```

Specificità: combina `.card-date` + `.tag.tag-dot`, due CTA separati (link + download), metadata file size opzionale.

---

### Card Download

```html
<div class="card">
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium" id="...">Bilancio Integrato 2023 - Sintesi</h3>
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <div class="d-flex flex-column gap-2">
                <div class="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                    <a class="btn btn-icon btn-sm btn-link" href="#">
                        <span class="icon"><!-- 017a-file-download-m --></span>Scarica il documento
                    </a>
                    <span class="text-secondary fw-semibold">1.2 MB - PDF</span>
                </div>
            </div>
        </div>
    </div>
</div>
```

Specificità: icona download, peso e formato file in `.text-secondary.fw-semibold` a destra del CTA.

---

## Pattern comuni

### Accessibilità CTA

Tutte le card con link nel footer usano `aria-labelledby` che combina l'`id` del titolo e l'`id` del link:

```html
<a id="card-link-01" aria-labelledby="card-title-01 card-link-01" href="#">
    Scopri di più
</a>
```

Questo garantisce contesto ai link con testo generico ("Scopri di più", "Approfondisci") per screen reader.

### picture-wrap fuori dal card-body

Il `.picture-wrap` precede sempre il `.card-body` nell'HTML, non è annidato dentro di esso. Questo è essenziale per il comportamento del border-radius:

```scss
.card .picture-wrap {
  border-radius: 1rem 1rem 0 0;  // solo angoli top
  overflow: hidden;
}

// Con shadow-none: picture interna con tutti i bordi e margine laterale
.card.shadow-none .picture-wrap          { border-radius: 1rem; }
.card.shadow-none:not(.card-mini) .picture-wrap { margin: 0 1rem; }
```

### card-body padding ridotto con footer

Il padding-bottom del body si riduce automaticamente quando è seguito da un footer:

```scss
.card-body:has(+ .card-footer) {
  padding-bottom: .5rem;
}
```

### Card-set container

Le card sono sempre racchiuse in un contenitore `.card-set` (swiper o grid):

```scss
.card-set:not(.swiper) {
  padding-top: 0rem;
}
```

---

## Equalizzatore altezze (JS)

Le card usano il sistema di equalize JS (non `equalizeHeightCard-*`):

```html
<!-- Contenitore con classe equalize-group -->
<div id="swiper0001" class="equalize-group equalize-group-1">
    <div class="swiper ...">...</div>
</div>
```

```js
// start-script.js — init equalize
equalize('.equalize');
equalize('.equalize-1');
equalize('.equalize-2');
equalize('.equalize-3');
equalizeCycle('.equalize-wrap', '.obj-wrap');
equalizeCycle('.equalize-group', '.panel-cards');
```

La funzione `equalizeCycle(groupClass, cardClass)` in `utilita.js` itera ogni riga di card e imposta l'altezza massima trovata. Supporta:
- `.equalize-height` — setta anche la proprietà `height` assoluta
- `.equalize-height-forced` — forza l'equalize anche su XS
- `.equalize-forced` — mantiene l'equalize anche su XS senza forzare height

Per le card Bootstrap standard in grid, l'approccio preferito è `h-100` CSS senza JS.

---

## Dark mode

```scss
@include color-mode(dark) {
  & .card:not(.card-bg) {
    // usa il token dark automaticamente
  }
  & .card {
    --bs-card-bg: #{$color_neutral_100};  // sfondo bianco su dark
  }
  & .card-category,
  & .card-date {
    // ereditano colore dark dal tema
  }
}
```

---

## Figma — Node IDs

> Lettura del 2026-04-03 via MCP Figma desktop — file `QWgXy1MfSjIrA8SHMT6Snk`.

### Pagina Componenti ⚙️ — componenti atomici card (`2203:3156`)

| Frame | Node ID | Varianti / Simboli |
|-------|---------|---------------------|
| `comp-card-simple-text` | `4428:56110` | elevation=default\|none × margin=default\|none → 3 simboli |
| `comp-card-simple-reactive` | `2637:389` | img-ratio=16:9\|1:1\|4:3\|3:2\|9:10\|2:3 × layout=v × CTA-position=bottom\|title → 6 simboli |
| `comp-card-portrait` | `2722:4903` | img-ratio=2:3\|4:5\|9:10 × content=default\|quote\|minimal → 6 simboli |
| `comp-card-icon` | `2572:2459` | size=medium\|large × img-type=icon\|image-bg → 4 simboli |
| `comp-card-mini` | `7274:167329` | variant=icon\|pic\|pic-border → 3 simboli |
| `comp-card-logo` | `4428:56153` | 1 simbolo Default |
| `comp-card-link` | `7654:128781` | variant=Default |

### Pagina Moduli — moduli cardset (`4292:29517`)

| Frame | Node ID | Descrizione |
|-------|---------|-------------|
| `mod-cardset-rows` | `4366:187632` | Modulo card in griglia a righe |
| `mod-cardset-carousel` | `4486:17502` | Modulo card in carosello |
| `mod-cardset-columns` | `4485:10327` | Modulo card in colonne con bg |

### Token Figma confermati per le card

| Token Figma | Valore | Corrispondenza SCSS |
|-------------|--------|---------------------|
| `comp-card/default/card-spacer` | 24px | padding interno card |
| `comp-card/surface/default` | #ffffff | sfondo card |
| `comp-card/border/default` | #f5f5f7 | bordo card (= `colors/neutral/97`) |
| `comp-card/border/corner` | 16px | border-radius (= `corner/smooth`) |
| `comp-card/default/elevation/x,y,blur,spread,color` | 0, 3, 24, 0, #0000001f | box-shadow |
| `comp-card/text/default` | #46474a | testo default |
| `comp-card/text/lighter` | #646568 | testo secondario |
| `comp-card/text/primary` | #00297a* | titoli → ⚠️ dovrebbe essere #03338f |
| `comp-card/text/darker` | #1a1c1e | testo enfatizzato |
| `mod-cardset/default/card-row-spacer` | 8px | gap tra card in una riga |

*vedere discrepanza primary color in design-tokens.md

## Delta Figma

| # | Area | Kit (HTML/SCSS) | Figma (da lettura MCP 2026-04-03) | Direzione fix | Priorità |
|---|------|-----------------|-----------------------------------|---------------|----------|
| 1 | Token card shadow | `box-shadow: 0 3px 24px 0 rgba(0,0,0,0.12)` | ✅ Confermato: `card-shadow` = DROP_SHADOW (0,3,24,0, #0000001f≈12%) | Allineato | 🟢 bassa |
| 2 | Card border-radius | `$border-radius-lg` o valore custom | ✅ Confermato: `comp-card/border/corner` = 16px | Allineato | 🟢 bassa |
| 3 | primary color nelle card | SCSS usa `$color_primary_25` = #03338f | Figma `comp-card/text/primary` = #00297a — diverso! | ⚠️ aggiornare Figma (vedi design-tokens.md) | 🔴 alta |
| 4 | Varianti card atoms | 6 varianti strutturali + 3 tipologiche | Non trovate come atomi standalone nella pagina Moduli — solo in cardset | Verificare se esiste pagina Atomi/Componenti con card singole | 🟡 media |
| 5 | Card-portrait overlay token | `$color_overlay_light_80/90` | Figma: `atom-button/surface/transparent` = #ffffff99 — un token overlay trovato | Verificare altri usi overlay; aggiungere token mancanti | 🟡 media |
| 6 | Accessibilità aria-labelledby | Pattern sistematico in tutti i file include | Non verificabile da variabili — da verificare nel design context degli atomi | Annotare in Figma | 🟡 media |

---

## Known Issues — Cards (Log 2025-11-27)

*Fonte: `user-data/20251127 Segnalazioni Corporate.xlsx`*

| Priorità | Descrizione | Stato |
|----------|-------------|-------|
| 🟡 Media | **Card width in carousel:** alcune card con meno testo risultano più strette in larghezza rispetto alle card adiacenti quando usate in un carousel Swiper. Il problema è legato al `flex` che Swiper applica agli slide e alla mancanza di `height: 100%` sull'elemento card inner. | Aperto |

---

## Known Issues — Cards (Log 2026, da mail operativi)

*Fonte: `mail-operativi-completo-processed.md` — thread SAL operativo mar 2026*

| Priorità | Descrizione | Data | Stato |
|----------|-------------|------|-------|
| 🔴 Alta | **Card allineamento copy+CTA a sinistra:** inserendo allineamento a sinistra su copy e CTA, il titolo con CTA viene spostato a destra mentre la descrizione rimane a sinistra. Bug di posizionamento flex. | 12/03/2026 | Aperto |
| ✅ Risolto | **Card Reactive — link titolo perso (regressione):** dopo il fix allineamento del 11/03, il link sul titolo della card reactive era scomparso. | 12/03/2026 | Fix same-day (Marseglia) |

---

## Variante: card Manager (pagina organizzazione/governance)

*Fonte: `mail-operativi-completo-processed.md` — thread "Corporate - Pagina Manager", mar 2026*

### Configurazione "Always Grid"

La pagina Manager usa una configurazione CMS speciale denominata **"Always Grid"** che sovrascrive la "Visualizzazione delle Cards" standard.

**Comportamento:**
- 3 card affiancate fino a breakpoint MD
- Card stackate sotto MD
- Dimensione card: **medium** (ridotta rispetto a large — sembravano troppo grandi)
- La card è linkabile; il link è applicato sul titolo

**Freccia nella card reactive:** strutturale, NON configurabile editorialmente via CMS.

**Cornice blu al hover:** comportamento UIKIT standard — non customizzabile editorialmente.

### Dimensioni immagini

| Uso | Dimensioni |
|-----|-----------|
| Card Manager (prima riga e successive) | **1272 × 954 px** |

> ⚠️ Non usare 1052×1052 — formato quadrato errato per questa variante.

### Bug noti — Pagina Manager

| Bug | Data | Fix |
|-----|------|-----|
| Config "Always Grid" applicata su sito EN invece di IT | 18/03/2026 | Errore utente: verificare sito target in CMS prima di salvare |
| Pubblicazioni "appese" in coda | 12/03/2026 | Sblocco manuale da CMS |
| Immagini prima riga 1052×1052 invece di 1272×954 | 12/03/2026 | Caricare immagini nel formato corretto |

### Nota governance (pagina correlata)

Nella pagina Governance rimane (al 26/03/2026) l'impostazione "card Manager in carousel" con allineamenti nome+ruolo non coerenti — da aggiornare.

---

## Variante: card comunicato — flag sottotitolo

*Fonte: `mail-operativi-completo-processed.md` — SAL operativo 25/03/2026*

**Problema:** l'ellipsis sul sottotitolo funziona con minimo 1 riga ma non nasconde completamente il sottotitolo.

**Decisione (25/03/2026):** aggiunto nuovo **flag CMS** per nascondere completamente il sottotitolo della card comunicato. Il flag è separato dall'ellipsis e indipendente da esso.

Questa configurazione è disponibile nel CMS Hugo, non richiede modifiche al kit HTML.

---

## 13. Card Picture _(aggiornato 2026-04-03 da kit docs)_

La variante **picture** garantisce visualizzazione immagini uniforme e accattivante tramite **tecniche di mascheramento** (clip-path o overflow hidden), mantenendo un'altezza predefinita indipendentemente dal layout.

- **Classe**: `.card-picture`
- **Focus immagine**: ritagli applicati proporzionalmente sui lati destro e sinistro — il soggetto rimane sempre centrato
- **Uso tipico**: contenuti dove l'immagine è l'elemento primario

### Dimensioni immagine card-picture

| Viewport (media query) | Suffisso file | Formato | Dimensioni (px) |
|------------------------|--------------|---------|-----------------|
| all | _(standard)_ | jpg/webp | 636×315 |
| `(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)` | @2x | jpg/webp | 1272×630 |

---

## 14. Card Portrait _(aggiornato 2026-04-03 da kit docs)_

Le `.card-portrait` sono progettate per contenuti con orientamento verticale: profili personali, descrizioni di prodotti, contenuti visivi con testo descrittivo.

### Elementi della card portrait

| Elemento | Classe/Attributo | Note |
|----------|-----------------|------|
| Immagine di sfondo | `style="background-image: url(...)"` | Vincolata a ratio tramite `.ratio-*` |
| Overlay | _(classe overlay)_ | Ombra/filtro sopra sfondo per leggibilità |
| Corpo | `.card-body` | Titolo (che può coincidere col link) + testo descrittivo |
| Extra opzionale | `.card-header` o `.card-footer` | `.btn-cta` — posizionabile in alto a sinistra o in basso a destra |
| Area cliccabile | `.stretched-link` sul link | Estende l'area clickable all'intera card |

### Dimensioni immagine card-portrait @1x

| Configurazione | Aspect Ratio | Suffisso | Formato | Dimensioni (px) |
|---------------|-------------|---------|---------|-----------------|
| `.ratio-2x3` | 2:3 | _(standard)_ | jpg/webp | 400×600 |
| `.ratio-4x5` | 4:5 | _(standard)_ | jpg/webp | 400×500 |
| `.ratio-9x10` | 9:10 | _(standard)_ | jpg/webp | 450×500 |

### Dimensioni immagine card-portrait @2x (Retina)

| Configurazione | Aspect Ratio | Suffisso | Formato | Dimensioni (px) |
|---------------|-------------|---------|---------|-----------------|
| `.ratio-2x3` | 2:3 | @2x | jpg/webp | 800×1200 |
| `.ratio-4x5` | 4:5 | @2x | jpg/webp | 800×1000 |
| `.ratio-9x10` | 9:10 | @2x | jpg/webp | 900×1000 |

> **Nota:** `.ratio-9x10` è stato aggiunto il 24/11/2025 (v1.2) — solo come variabile CSS `$aspect-ratios`.

---

## 15. Card Icon _(aggiornato 2026-04-03 da kit docs)_

La variante **icon** mette in evidenza informazioni sintetiche attraverso icone prominenti. Ideale per metriche, dati, risultati in modo chiaro e visivamente accattivante.

- **Classe**: `.card-icon`
- **Struttura visiva**: icona centrata → titolo → descrizione (gerarchia top-down)
- **Dimensioni icone supportate**: `icon-xl`, `icon-l`
- **Uso tipico**: sub-home, riepiloghi visivi, sezioni infografiche

### Aggiornamenti v1.2 (27/01/2026)

- ❌ Rimossa classe `.card-text` per la descrizione → sostituita con `.fst-italic`
- ❌ Rimossa classe `.caption` per la descrizione
- ✅ Aggiunta casistica con titolo `.h3`

---

## 16. Release history cards _(da kit docs)_

| Data | Versione | Modifica |
|------|----------|---------|
| 03/04/2026 | 1.2.1 | Card Simple Reactive: rimossa classe `.btn-sm` dalla config con titolo linkato |
| 26/02/2026 | 1.2 | Aggiornati titoli card (eccetto card-icon): aggiunta classe `.h4` per aggiornamento tipografico |
| 27/01/2026 | 1.2 | Card Icon: rimossa `.card-text` e `.caption`; aggiunta casistica titolo `.h3` |
| 27/01/2026 | 1.2 | Documentazione Card Portrait aggiornata (dimensioni export @1x e @2x) |
| 24/11/2025 | 1.2 | Aggiunta config `.ratio-9x10` alle Card Portrait (solo variabile CSS `$aspect-ratios`) |
| 16/06/2025 | 1.0 | Rilascio iniziale |
