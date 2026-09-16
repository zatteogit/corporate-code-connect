---
chapter: "03-components/tables"
title: "Tables"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/dist/includes/object/tabelle.html"
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss"
  - "posteit-digital-corporate/dist/assets/core/js/poste-it.js"
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata + design context letti via MCP Figma desktop"
figma-nodes:
  pagina-componenti-id: "2203:3156"
  atom-table-heading: "4341:11664"
  atom-table-row: "3189:14659"
  pagina-moduli-id: "4292:29517"
  mod-tabella-frame: "2641:2907"
  variant-3col: "4341:12755"
  variant-4col: "8253:9512"
  variant-5col: "8253:9904"
  variant-6col: "8253:10592"
---

## Sommario

Il Design System Corporate prevede un unico template di tabella, raccolto nell'include `object/tabelle.html`. La struttura segue Bootstrap 5 con override SCSS dedicati in `_base-element.scss`. Il meccanismo di espansione righe è custom (non Bootstrap collapse) e viene gestito dalla funzione `piShowHide()` in `poste-it.js`. La funzione `tableIndicators()` aggiunge indicatori visivi sullo scroll orizzontale.

---

## Table of Contents

1. [Struttura HTML](#struttura-html)
2. [Classi wrapper e tabella](#classi-wrapper-e-tabella)
3. [Header della sezione: content-heading separator](#header-della-sezione-content-heading-separator)
4. [Caption](#caption)
5. [Thead, tbody, tfoot](#thead-tbody-tfoot)
6. [Righe collassabili: pi-collapse pi-multi-collapse](#righe-collassabili-pi-collapse-pi-multi-collapse)
7. [Pulsante toggle Mostra altro](#pulsante-toggle-mostra-altro)
8. [Stili SCSS: table-wrap e varianti](#stili-scss-table-wrap-e-varianti)
9. [Indicatori di scroll orizzontale](#indicatori-di-scroll-orizzontale)
10. [Figure Table: integrazione figcaption](#figure-table-integrazione-figcaption)
11. [Accessibilità](#accessibilità)
12. [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Struttura HTML

Il template completo si trova in:

```
/dist/includes/object/tabelle.html
```

La struttura è composta da tre blocchi distinti nell'ordine:

1. Un header di sezione con `.content-heading.separator`
2. Il wrapper responsive `.table-wrap.table-responsive` con l'elemento `<table>` al suo interno
3. Un div `text-center border-top border-2` che ospita il pulsante di espansione

> **Regola d'oro (aggiornamento 08/04/2026):** A prescindere dal contesto, tutte le tabelle (anche quelle generate nativamente dall'editor CMS in collaudo) **devono sempre essere racchiuse nell'elemento `div` con classi `.table-wrap.table-responsive`**. Questo avviene in automatico via CMS, come confermato dal team di sviluppo. Se è necessaria una descrizione avanzata, bisogna affiancare al table wrapper il tag `<figure>` (vedi sezione [Figure Table](#figure-table-integrazione-figcaption)).

```html
<div class="content-heading separator">
    <span class="caption">Posteitaliane per il Paese</span>
    <h2 class="heading fw-normal">Contribuire allo sviluppo dell'Italia</h2>
</div>

<div class="table-wrap table-responsive">
    <table class="table table-hover mb-0">
        <!-- ... -->
    </table>
</div>

<div class="text-center border-top border-2">
    <button class="btn btn-icon btn-sm btn-tertiary fs-9" type="button"
        data-pi-toggle="pi-collapse"
        data-pi-target=".pi-multi-collapse"
        aria-expanded="false"
        aria-controls="row11 row12 row13 row14 row15 tfoot">
        <span class="icon">...</span>Mostra altro
    </button>
</div>
```

---

## Classi wrapper e tabella

| Elemento | Classi | Scopo |
|---|---|---|
| Wrapper esterno | `table-wrap table-responsive` | Positioning relativo + scroll orizzontale Bootstrap |
| Elemento `<table>` | `table table-hover mb-0` | Base Bootstrap + hover state + rimozione margin-bottom |

La classe `table-wrap` è definita nel DS con `position: relative` ed è il punto di ancoraggio per gli indicatori di overflow. La classe `table-responsive` è Bootstrap nativa e abilita lo scroll orizzontale su schermi stretti.

---

## Header della sezione: content-heading separator

Prima della tabella compare un blocco `.content-heading.separator` che funge da intestazione di sezione. Contiene:

- `<span class="caption">` — sottotitolo/etichetta in uppercase
- `<h2 class="heading fw-normal">` — titolo principale della sezione

Questo pattern è condiviso con altri moduli del DS e non è specifico delle tabelle; viene incluso nel template per mostrare il contesto d'uso tipico di una tabella in pagina.

---

## Caption

La didascalia della tabella usa l'attributo nativo HTML con classe Bootstrap:

```html
<caption class="caption-top">Anagrafica clienti</caption>
```

`caption-top` è una classe Bootstrap nativa che posiziona la caption sopra la tabella. 
> **Nota QA (Segnalazioni Grafiche 03/2026):** Per le tabelle destinate a mostrare il titolo superiormente (quasi tutte quelle previste as-is), è diventato **obbligatorio** inserire sempre e deliberatamente la classe `.caption-top` nell'HTML per prevenire comportamenti anomali su design system ibridi.

```scss
& caption,
& .caption {
    color: $color_neutral_10;
    font-weight: $font-weight-semibold;
    font-size: $font-size-base;
    line-height: 1.3;
    text-transform: none;
    padding: 0 0 1rem 0;
}
```

Il testo è semibold, colore neutro scuro, senza trasformazione maiuscolo, con padding inferiore di 1rem.

---

## Thead, tbody, tfoot

La struttura segue il pattern standard HTML con le tre sezioni semantiche:

```html
<thead>
    <tr>
        <th scope="col">Titolo colonna</th>
        <!-- altre colonne -->
    </tr>
</thead>
<tbody>
    <tr>
        <th scope="row">Lorem</th>
        <td>473</td>
        <!-- altre celle -->
    </tr>
    <!-- righe normali ... -->
    <!-- righe collassabili con id e classi pi-collapse -->
</tbody>
<tfoot id="tfoot">
    <tr class="pi-collapse pi-multi-collapse">
        <td>cella footer 1</td>
        <!-- ... -->
    </tr>
</tfoot>
```

Gli stili SCSS comuni a tutte le sezioni (da `_base-element.scss` riga 1891):

```scss
>thead, >tbody, >tfoot {
    >tr {
        >th, >td {
            line-height: 1.5;
            font-size: $font-size-default;
            padding: .75rem;
            color: $color_neutral_10;
            border-top: none;
        }
        >th {
            background-color: $color_neutral_95;
        }
    }
}
```

Il `<thead>` ha `vertical-align: middle` e un `border-bottom: 1px solid $color_neutral_80` sulle celle `<th>`. Esistono due varianti per intestazioni alternative:

#### `.thead-light` — Thead sfondo bianco

Imposta `background-color: #fff` sulle intestazioni, usando il bianco invece del grigio chiaro default.

#### `.tbody-light` — Tbody con righe header alternate _(aggiunto 2026-04-03)_

Applica `font-weight: $font-weight-medium` (500) alle celle `<th>` dentro il `<tbody>`. Usato per tabelle con intestazioni di riga evidenziate ma non di colore diverso. Pattern osservato in `foglia-customerexp.shtml` (tabella governance CdA):

```html
<table class="table table-bordered">
  <thead>
    <tr>
      <th scope="col">Componente</th>
      <th scope="col">Carica</th>
      <th scope="col">Indip.</th>
    </tr>
  </thead>
  <tbody class="tbody-light">
    <tr>
      <th scope="row">Silvia Maria Rovere</th>
      <td>Presidente</td>
      <td class="text-center">
        <span class="icon icon-success">
          <svg><use href="sprite.svg#010a-check-m"></use></svg>
        </span>
      </td>
    </tr>
  </tbody>
</table>
```

> **Nota:** in combinazione con `.icon-success` / `.icon-error` nelle celle, le SVG diventano indicatori visivi check/cross (verde/rosso) senza testo. Richiedono un `<title>` nel SVG per accessibilità.

---


## Righe collassabili: pi-collapse pi-multi-collapse

Le ultime righe del tbody e la riga del tfoot sono nascoste di default tramite le classi custom `pi-collapse pi-multi-collapse`:

```html
<tr id="row11" class="pi-collapse pi-multi-collapse">...</tr>
<tr id="row12" class="pi-collapse pi-multi-collapse">...</tr>
<tr id="row13" class="pi-collapse pi-multi-collapse">...</tr>
<tr id="row14" class="pi-collapse pi-multi-collapse">...</tr>
<tr id="row15" class="pi-collapse pi-multi-collapse">...</tr>
<tfoot id="tfoot">
    <tr class="pi-collapse pi-multi-collapse">...</tr>
</tfoot>
```

Ogni riga collassabile deve avere un `id` univoco referenziato nell'attributo `aria-controls` del pulsante toggle.

Gli stili in `_utilities.scss` gestiscono lo stato nascosto/visibile:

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

La regola `:is(tr)` è fondamentale: `display: initial` non funziona correttamente per le righe di tabella, quindi viene sovrascritto con `display: table-row` quando l'elemento che riceve `pi-show` è un `<tr>`.

---

## Pulsante toggle Mostra altro

Il pulsante che espande le righe nascoste usa il pattern `btn-icon`:

```html
<button
    class="btn btn-icon btn-sm btn-tertiary fs-9"
    type="button"
    data-pi-toggle="pi-collapse"
    data-pi-target=".pi-multi-collapse"
    aria-expanded="false"
    aria-controls="row11 row12 row13 row14 row15 tfoot">
    <span class="icon">
        <svg focusable="false">
            <use xlink:href="...#001b-arrow-forward-m" href="...#001b-arrow-forward-m"></use>
        </svg>
    </span>
    Mostra altro
</button>
```

Attributi data rilevanti:

| Attributo | Valore | Scopo |
|---|---|---|
| `data-pi-toggle` | `"pi-collapse"` | Identifica il tipo di interazione custom per il listener in `piShowHide()` |
| `data-pi-target` | `".pi-multi-collapse"` | Selettore CSS degli elementi da mostrare/nascondere |
| `aria-expanded` | `"false"` (stato iniziale) | Stato di accessibilità; aggiornato via JS |
| `aria-controls` | Lista di id separati da spazio | Associazione semantica con le righe controllate |

Quando viene cliccato, la funzione `piShowHide()` in `poste-it.js` cambia `aria-expanded` da `"false"` a `"true"` e sostituisce l'innerHTML del bottone con la stringa `nascondi_it` (icona `007b-expand-less-m` + testo "Mostra meno"). Al click successivo ripristina `mostra_it` (icona `007a-expand-more-m` + testo "Mostra altro").

---

## Stili SCSS: table-wrap e varianti

Il blocco SCSS principale parte dalla riga 1873 di `_base-element.scss`.

### Struttura principale

```scss
.table-wrap {
    position: relative;

    &.table-responsive {
        &.table-overflow-start {
            border-left: 2px solid $color_outline_onlight !important;
        }
        &.table-overflow-end {
            border-right: 2px solid $color_outline_onlight !important;
        }
    }

    & .table {
        margin: 1rem 0 0 0;
    }
}
```

### Varianti di tabella

| Classe modificatrice | Comportamento |
|---|---|
| `.table-bordered` | Bordi `1px solid $color_neutral_80` su tutte le celle; `caption-bottom` ottiene anche bordo inferiore |
| `.table-striped` | Sfondo `$color_neutral_97` sulle righe dispari del tbody |
| `.table-striped-even` | Sfondo `$color_neutral_97` sulle righe pari del tbody (variante custom del DS) |
| `.table-hover` | Sfondo `$color_neutral_90` al passaggio del mouse via CSS variable Bootstrap `--bs-table-bg-state` |

---

## Figure Table: integrazione figcaption

Per tabelle integrate con didascalia descrittiva estesa esiste la classe `.figure-table` (riga 1982 di `_base-element.scss`):

```scss
.figure-table {
    font-size: $font-size-default;
    color: $color_neutral_30;

    & figcaption {
        color: $color_neutral_10;
        margin-bottom: .5rem;
        font-weight: $font-weight-semibold;
        line-height: 1.3;
    }

    & .figure-extra {
        padding: .875rem 0;

        &-bordered {
            padding: .875rem;
            border: 1px solid $color_neutral_80;
            border-top: 0;
        }
    }
}
```

Permette di affiancare alla tabella un `<figcaption>` con titolo in semibold e un elemento `.figure-extra` (opzionalmente `.figure-extra-bordered`) per note o legende.

---

## Accessibilità

- `<caption>` è l'elemento semantico HTML nativo per la didascalia; il DS lo usa con `caption-top` invece di un elemento generico esterno alla tabella.
- `<th scope="col">` nelle intestazioni e `<th scope="row">` nelle celle di testa di ogni riga garantiscono la corretta associazione cella/intestazione per gli screen reader.
- Il pulsante di espansione usa `aria-expanded` e `aria-controls` aggiornati dinamicamente da JS.
- L'icona SVG usa `focusable="false"` per evitare che riceva focus autonomamente da tastiera.
- Gli `id` delle righe (`row11`–`row15`, `tfoot`) sono referenziati in `aria-controls` per creare l'associazione semantica tra controllo e contenuto.

---

## Figma — Node IDs e struttura confermata

> Lettura del 2026-04-03 via MCP Figma desktop — design context di `mod-tabella` (2641:2907).

| Frame / Symbol | Node ID | Descrizione |
|----------------|---------|-------------|
| `mod-tabella` (frame) | `2641:2907` | Container con 4 varianti |
| `Property 1=3` | `4341:12755` | Tabella 3 colonne |
| `Property 1=4` | `8253:9512` | Tabella 4 colonne |
| `Property 1=5` | `8253:9904` | Tabella 5 colonne |
| `Property 1=6` | `8253:10592` | Tabella 6 colonne |

### Struttura interna confermata dal design context

- L'intestazione della sezione usa `comp-intestazione-fascia` con separator giallo e titolo h2 (28px, Medium 500, `#00297a`*)
- Il container tabella ha `comp-card/border/corner` = 16px (angoli arrotondati) e `py-[16px]`
- Il gap tra elementi interni usa `global/default-spacer` = 24px
- La caption row ha background `body/background/alt` = `#f3f3f3` (solo per varianti 3/4/5 col)
- Header colonne (`.atom-table-heading`): Regular 400, 18px, `atom-label/default` = #1a1c1e
- Righe dati (`.atom-table-row`): SemiBold 600, 14px, `base-text/default` = #46474a; bordo bottom `atom-separator/default` = #e2e2e6

*vedi discrepanza primary color in design-tokens.md (#00297a Figma ≠ #03338f SCSS)

## Delta Kit ↔ Figma

| Elemento | Kit HTML (SoT) | Figma (da lettura MCP 2026-04-03) | Azione | Priorità |
|---|---|---|---|---|
| Variante hover | `table-hover` attiva, sfondo `$color_neutral_90` (#e2e2e6) | `atom-separator/default` = #e2e2e6 — coerente. Stato hover non verificabile da variabili statiche | Verificare nel design context degli stati | 🟡 media |
| Border-radius tabella | Probabilmente da SCSS | ✅ Confermato: `comp-card/border/corner` = 16px | Allineato | 🟢 bassa |
| Caption row background | `$color_neutral_97` circa | ✅ Confermato: `body/background/alt` = #f3f3f3 | Allineato | 🟢 bassa |
| Righe collassabili | Presenti con pattern `pi-collapse` custom | Non rappresentate — Figma ha solo stato statico | Aggiungere variante expanded/collapsed in Figma | 🟡 media |
| Indicatori di scroll | Bordo 2px `$color_outline_onlight` su overflow laterale | Non trovati | Aggiungere come stato del componente in Figma | 🟡 media |
| `table-striped-even` | Variante custom DS (righe pari) | Non trovata nelle varianti Figma (solo 3/4/5/6 col) | Aggiungere variante Figma se necessario | 🟢 bassa |

---

## Known Issues — Tabelle (Log 2025-11-27)

*Fonte: `user-data/20251127 Segnalazioni Corporate.xlsx`*

| Priorità | Ownership | Descrizione | Stato |
|----------|-----------|-------------|-------|
| 🔴 Alta | Reply | **Copia/incolla da editor:** incollando contenuto da Word o altri editor nel TinyMCE del CMS, gli stili non vengono ripuliti (grassetto, dimensioni, colori inline) — la configurazione TinyMCE non è aggiornata rispetto alla linea guida | Aperto |
| — | — | **Stile base tabella non selezionabile** nell'editor CMS, diversamente da quanto avviene su poste.it retail | da ricontrollare COM |

> **Implicazione per il kit:** Verificare se la configurazione TinyMCE del CMS prevede un paste cleaner (`paste_as_text: true` o equivalente) e che corrisponda alle regole stilistiche definite in `_base-element.scss` per le tabelle.
