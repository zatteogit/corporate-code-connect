---
title: "Design System Corporate — Guida al Sistema"
description: "Una lettura guidata attraverso il DS di posteitaliane.it: principi, palette, tipografia, componenti e architettura."
status: complete
last-updated: "2026-04-04"
audience: "team misto — developer, designer, stakeholder"
---

# Design System Corporate
### Il linguaggio visivo di posteitaliane.it

---

posteitaliane.it riceve **22.000 visite al giorno**, gestisce **600 pagine web** con oltre 300 aggiornamenti mensili e si è classificato **primo in Europa** tra le 500 aziende quotate per qualità del sito istituzionale (Webranking 2025, Comprend). Per un sito di questa portata, la coerenza non è un'opzione estetica — è un requisito operativo.

Il Design System Corporate è la risposta a questa necessità: una libreria di componenti HTML, SCSS e JavaScript che fornisce a redattori, sviluppatori e designer un vocabolario condiviso per costruire e mantenere l'identità digitale di Poste Italiane.

---

## Indice

1. [Filosofia del sistema](#filosofia-del-sistema)
2. [La palette](#la-palette)
3. [Tipografia](#tipografia)
4. [Griglia e spaziatura](#griglia-e-spaziatura)
5. [Componenti principali](#componenti-principali)
6. [Architettura SCSS](#architettura-scss)
7. [Struttura del kit](#struttura-del-kit)
8. [Dove trovare le risorse](#dove-trovare-le-risorse)

---

## Filosofia del sistema

Il DS Corporate non è scritto da zero. È costruito **sopra Bootstrap 5** — una scelta deliberata, non un compromesso.

Bootstrap offre una base solida, ben testata, accessibile e familiare alla maggior parte degli sviluppatori front-end. Il DS si sovrappone a questa base in tre strati precisi:

```
1. _variables.scss    ← sovrascrive i valori Bootstrap PRIMA dell'import
                         (colori, font, spacing, border-radius...)

2. bootstrap          ← importato intero, con tutte le utility classes

3. _base-element.scss ← aggiunge componenti custom DOPO l'import
                         (.card-simple, .visual-object, .contextual-object...)
```

Il risultato pratico: tutte le classi Bootstrap che conosci (`.container`, `.row`, `.col-*`, `.btn`, `.modal`, `.accordion`, `.d-flex`, `.text-*`...) funzionano esattamente come ti aspetti. Il DS non le sostituisce — le personalizza e le estende con l'identità Poste.

**Tre principi guida:**

- **Modularità** — ogni componente funziona in isolamento. Nessuna dipendenza implicita.
- **Facoltatività** — nessun elemento di modulo è obbligatorio per default. Si aggiunge ciò che serve.
- **Token-driven** — ogni decisione visiva è espressa come variabile SCSS, e quelle variabili si sincronizzano con Figma.

---

## La palette

La palette del DS Corporate nasce da due colori fondativi e si espande in sette famiglie cromatiche.

### I colori brand

**Blu Poste** (`#0047bb`) è il colore che tutti riconoscono — link, icone, CTA, il cuore dell'identità digitale. Nelle interfacce lo si trova quasi sempre nella sua variante scura, il blu heading (`#03338f`), usato sui titoli di sezione e come sfondo dei moduli primari.

**Giallo Poste** (`#eedc00`, Pantone 102 U) è l'accento. Compare sui bottoni accent, come separatore nell'intestazione di sezione, come sfondo delle icone arrotondate. Non invade — segnala, accende, guida l'occhio.

```scss
$color_primary_33:    #0047bb;  // blu brand — link, icone, CTA primario
$color_primary_25:    #03338f;  // blu scuro — headings, .bg-primary, titoli
$color_secondary_87:  #eedc00;  // giallo accento — separatori, btn-accent
```

### La scala neutri

Undici toni dal quasi-nero al bianco puro, numerati 0→100. Più alto il numero, più chiaro il tono — una logica ereditata da Material Design 3 che rende la scala intuitiva da leggere nel codice.

| Tono | Hex | Dove lo trovi |
|------|-----|---------------|
| 10 | `#1a1c1e` | Testo body, label darker |
| 30 | `#46474a` | Testo contenuto (.content, .card-text) |
| 40 | `#5d5e61` | Testo secondario, caption contestuale |
| 60 | `#909194` | Testo disabilitato, placeholder |
| 80 | `#c6c6c9` | Bordi leggeri, icone disabilitate |
| 90 | `#e2e2e6` | Bordi default (`$border-color`) |
| 97 | `#f5f5f7` | Sfondo sezioni alternate (`.bg-neutral`) |
| 99 | `#fdfdfd` | Sfondo base del body |
| 100 | `#ffffff` | Bianco puro — superfici card, testo invertito |

### Colori semantici

Tre famiglie per gli stati funzionali — success, warning, error — ciascuna con quattro toni (testo scuro, icona, sfondo chiaro, sfondo chiarissimo):

```scss
$color_green_40:   #006d36;  // success — icone, testo stato positivo
$color_orange_40:  #df7400;  // warning / evidenza
$color_red_40:     #ba1b1b;  // error
```

### Sfondo e overlay

Lo sfondo del corpo è un bianco quasi impercettibilmente sporco (`#fdfdfd`) — una scelta che riduce l'affaticamento visivo sulle sessioni lunghe. I moduli alternano questo sfondo con il grigio neutro `#f5f5f7` per creare ritmo verticale senza ricorrere al colore.

Gli overlay usano il bianco con opacità (`80%` e `90%`) per le fasce visual con testo sovrapposto.

---

## Tipografia

**Inter** è l'unico typeface del sistema. Non esistono font alternativi per i diversi tipi di contenuto.

Questa scelta ha una logica: Inter è progettato specificamente per gli schermi, ottimizzato per la leggibilità a tutte le dimensioni, con metriche chiare che si integrano perfettamente con le utility Bootstrap. Usare un solo font elimina alla radice il problema della gerarchia visiva incoerente.

I pesi disponibili nel kit sono cinque: Light (300), Regular (400), Medium (500), SemiBold (600), Bold (700). I file sono caricati localmente in formato woff2/woff — nessuna dipendenza da Google Fonts.

### La scala dimensionale

Il sistema usa una scala numerica da `.fs-1` (60px) a `.fs-13` (12px) — tredici gradini che coprono qualsiasi esigenza editoriale. La base è 16px (`1rem`).

```
.fs-1  → 60px   .fs-2  → 52px   .fs-3  → 44px
.fs-4  → 40px   .fs-5  → 36px   .fs-6  → 32px
.fs-7  → 28px   .fs-8  → 24px   .fs-9  → 20px
.fs-10 → 18px   .fs-11 → 16px   .fs-12 → 14px   .fs-13 → 12px
```

> **Nota:** RFS è disabilitato (`$enable-rfs: false`). Le dimensioni sono fisse — il layout responsive è gestito esplicitamente con breakpoint, non con fluid scaling automatico.

### Headings

Le sei classi heading hanno taglie fisse e peso Bold (700) con line-height al 130%:

| Tag | Dimensione |
|-----|-----------|
| H1  | 36px |
| H2  | 28px |
| H3  | 24px |
| H4  | 20px |
| H5  | 16px |

### Utility semantiche

Tre classi portano significato di struttura, non solo di dimensione:

- **`.heading`** — titolo di sezione, in blu scuro (`#03338f`), peso 500, da usare sui moduli
- **`.caption`** — didascalia o label secondaria, neutro 30, dimensione 14px
- **`.lead`** — paragrafo introduttivo, leggermente più grande del corpo

### Il testo corpo

Il testo di default (`body/body-default` in Figma) è Inter Regular 18px, line-height 1.40, letter-spacing 0.3px. Una dimensione leggermente generosa rispetto ai 16px standard — una scelta di leggibilità che tiene conto del pubblico ampio di posteitaliane.it.

---

## Griglia e spaziatura

### La griglia

Il DS usa la **griglia Bootstrap 5 invariata**: 12 colonne, gutter 24px, breakpoint standard (sm 576px, md 768px, lg 992px, xl 1200px, xxl 1400px).

Il target design primario è il breakpoint `lg` (992px) per i layout multi-colonna. Il container a quella soglia ha max-width 960px con 24px di padding per lato.

```html
<!-- Struttura di pagina tipica -->
<div class="container">
  <div class="row g-4">
    <div class="col-12 col-md-6 col-lg-4"><!-- card --></div>
    <div class="col-12 col-md-6 col-lg-4"><!-- card --></div>
    <div class="col-12 col-md-6 col-lg-4"><!-- card --></div>
  </div>
</div>
```

`g-4` — il gutter più usato nelle griglie card — corrisponde a 24px sia orizzontale che verticale.

### La scala spacing

`$spacer` base = 16px. I moltiplicatori generano le utility Bootstrap `.m-*`, `.p-*`:

| Classe | Valore |
|--------|--------|
| `*-1` | 4px |
| `*-2` | 8px |
| `*-3` | 16px |
| `*-4` | 24px |
| `*-5` | 32px |
| `*-6` | 48px |
| `*-7` | 64px |
| `*-8` | 80px |
| `*-9` | 96px |

Due valori semantici importanti: `section-spacer` (48px) separa le sezioni di pagina; `default-spacer` (24px) è la spaziatura generica tra elementi correlati.

I margini negativi sono abilitati (`$enable-negative-margins: true`) — le utility `-m-*` funzionano.

---

## Componenti principali

### Card

Le card sono i building block più usati del sito. Tutte le varianti condividono la stessa struttura di base Bootstrap + un wrapper interno custom:

```html
<div class="card">
    <div class="card-body">
        <div class="card-wrap">
            <!-- titolo, testo, date, tag -->
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <!-- CTA link -->
        </div>
    </div>
</div>
```

L'ombra standard (`0px 3px 24px 0px rgba(0,0,0,0.12)`) è applicata globalmente a tutte le `.card` — nessun bordo, solo elevazione. Il `border-radius` è 16px (`$border-radius-lg`), angoli morbidi ma non arrotondati.

**Le varianti principali:**

| Variante | Uso |
|----------|-----|
| `card-simple` | Card testuale — titolo, corpo, CTA link |
| `card-reactive` | Card con immagine superiore |
| `card-icon` | KPI numerici con icona grande |
| `card-portrait` | Foto verticale con overlay testo |
| `card-picture` | Immagine di sfondo full-card |
| `card-flat` | Versione senza ombra per sfondo già colorato |
| `card-mini` | Compatta per liste in colonna |

Specializzazioni tipologiche pronte all'uso: **Card Evento** (con data in evidenza), **Card Comunicato Stampa** (con tag categoria), **Card Download** (con tipo file e dimensione).

### Bottoni

Il sistema di bottoni estende Bootstrap 5 con sei varianti. Tutti i bottoni hanno:
- Forma pill (`border-radius: 50rem`)
- Altezza fissa 46px (38px nella variante `.btn-sm`)
- Font SemiBold 20px
- Bordo 2px
- Zero `transition` — feedback immediato

Le sei varianti:

| Classe | Aspetto | Uso |
|--------|---------|-----|
| `.btn-primary` | Blu pieno, testo bianco | Azione principale |
| `.btn-primary-accent` | Giallo, testo blu | Evidenza / promozione |
| `.btn-primary-basic` | Azzurro chiaro, testo blu | Alternativa soft al primary |
| `.btn-secondary` | Outline blu, sfondo trasparente | Azione secondaria |
| `.btn-tertiary` | Solo testo blu con icona | Link navigazionale |
| `.btn-link` | Testo puro, nessun padding | Link inline |

Il modificatore `.btn-icon` aggiunge uno `<span class="icon">` laterale — l'SVG è dimensionato automaticamente. Il modificatore `.btn-cta` trasforma il bottone in un quadrato per le icone standalone (usato nelle card e nei moduli intro).

```html
<!-- Bottone primario con icona -->
<a href="#" class="btn btn-icon btn-primary">
    <span class="icon">
        <svg><!-- bootstrap icon svg --></svg>
    </span>
    Scopri di più
</a>

<!-- Bottone accent small -->
<a href="#" class="btn btn-icon btn-sm btn-primary-accent">
    <span class="icon"><!-- svg --></span>
    Candidati
</a>
```

### Accordion

L'accordion ridefinisce gli stili Bootstrap nativi con spaziature, colori e gestione del focus propri. Il bordo inferiore di ogni item cambia da grigio (`#c6c6c9`) a blu scuro (`#00297a`) quando quell'item è attivo — segnalando la selezione con il colore, non solo con l'icona.

Il contenuto dell'`accordion-body` deve essere racchiuso in un `.content` (obbligatorio da v1.2.1):

```html
<div class="accordion-body">
    <div class="content">
        <p>Il testo del contenuto...</p>
    </div>
</div>
```

### Intestazione di sezione

Ogni modulo di contenuto è preceduto da un'intestazione (`comp-intestazione`) composta da:
- **Separatore giallo** — una lineetta in `#eedc00` che precede il titolo
- **Titolo** in blu scuro `#00297a`, dimensione heading-3 o heading-4
- **Sottotitolo** opzionale in neutro

È il pattern di sezione più ricorrente nel sito. Ne esistono varianti per sfondo chiaro e sfondo scuro.

### Carousel

Basato su **Swiper.js**, il carousel supporta tre layout:
- **Slider standard** — una card alla volta, frecce laterali
- **Multi-card** — 2 o 3 card visibili, scorrimento laterale con parziale di anteprima
- **Masonry** — griglia asimmetrica con mix di card small e large

### Timeline

Componente trasversale rilasciato nella CR del pacchetto 17K€ (marzo 2026). Mostra eventi in sequenza cronologica senza l'automatismo del calendario finanziario — usabile per qualsiasi contenuto storico o narrativo.

---

## Architettura SCSS

L'entry point è un unico file: **`dist/assets/core/scss/core.scss`**.

```scss
// 1. Token DLS (override Bootstrap PRIMA dell'import)
@import "dls/variables";

// 2. Bootstrap 5 completo
@import "../../vendor/bootstrap/scss/functions";
@import "../../vendor/bootstrap/scss/variables";
@import "../../vendor/bootstrap/scss/mixins";
// ... tutti i moduli Bootstrap ...

// 3. Estensioni DLS (DOPO Bootstrap)
@import "dls/mixins";
@import "dls/fonts";
@import "dls/typography";
@import "dls/utilities";
@import "dls/base-element";
```

L'ordine è critico. Le variabili in `_variables.scss` devono essere lette da Bootstrap durante la sua compilazione — se importate dopo, Bootstrap userebbe i suoi default. Le estensioni custom in `_base-element.scss` devono venire dopo Bootstrap perché possono fare riferimento a classi e mixin che Bootstrap stesso genera.

### Il file `_variables.scss`

Contiene tutti i token del sistema: colori, tipografia, spaziatura, border-radius, shadow, configurazioni dei componenti Bootstrap. È il file da modificare per customizzare l'aspetto globale del DS.

### Il file `_base-element.scss`

Contiene tutti i componenti custom che Bootstrap non offre: le varianti di card (`.card-simple`, `.card-reactive`, `.card-icon`...), i bottoni custom, `.heading`, `.caption`, `.visual-object`, `.contextual-object`, i pattern di sezione e le intestazioni.

### Output

Il build produce:
- `dist/assets/core/css/core.css` — CSS non minificato (con sourcemap)
- `dist/assets/core/css/core.min.css` — CSS minificato per produzione

**Versione attuale:** Pack 1.2.0 (ultima modifica: 02/03/2026)

---

## Struttura del kit

Il kit è organizzato in quattro livelli gerarchici:

```
Template
  └── Layout          → aree: header · intro · contenuti · prefooter · footer
        └── Pagina    → istanza concreta del template, popolata con contenuti
              └── Modulo     → fascia cards, tabella, accordion, timeline...
                    └── Componente  → card, bottone, immagine, CTA...
```

Nessun livello è obbligatorio in assoluto — ogni area del layout può essere omessa (tranne le tre obbligatorie: header, intro, footer). Questa facoltatività è intenzionale: permette di costruire pagine molto diverse con lo stesso sistema.

### Le tre tipologie di layout

| Layout | Struttura | Uso tipico |
|--------|-----------|-----------|
| **Una sezione** | Solo colonna principale | Home, sub-home |
| **Nav + principale** | Spalla sinistra con navigazione verticale + contenuto | Pagine foglia con menu contestuale |
| **Principale + extra** | Contenuto + spalla destra con widget | Pagine foglia con correlati |

Tutte e tre le tipologie possono avere o meno il **prefooter** — una fascia card o visual prima del footer.

### Include HTML (SSI)

I componenti fissi del layout (header, footer, navigazione) sono inclusi via SSI (Server-Side Includes):

```html
<!--#include virtual="/includes/header/header.shtml" -->
```

Questo pattern permette di aggiornare header e footer su tutte le pagine modificando un solo file. Hugo consuma questi include durante il build.

---

## Dove trovare le risorse

| Risorsa | Dove |
|---------|------|
| **Kit HTML** (source of truth) | `posteit-digital-corporate/dist/` |
| **Figma UI Library** | `UI-Library---Corporate` (`QWgXy1MfSjIrA8SHMT6Snk`) |
| **Sito docs interno** | `posteit-digital-corporate/docs/` |
| **Component viewer** | `docs/viewer/` |
| **SCSS entry point** | `dist/assets/core/scss/core.scss` |
| **Token variabili** | `dist/assets/core/scss/dls/_variables.scss` |
| **Componenti custom** | `dist/assets/core/scss/dls/_base-element.scss` |
| **Pagine di esempio** | `dist/pages/*.shtml` |

> **Regola fondamentale:** il kit HTML è la fonte di verità. In caso di discrepanza tra Figma e il codice, il codice è corretto — Figma va aggiornato, non viceversa.

---

*Guide generata il 2026-04-04 — basata su kit v1.2.0, RU v4.1 (17/07/2025)*
