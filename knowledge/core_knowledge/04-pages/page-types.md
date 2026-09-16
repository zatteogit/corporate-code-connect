---
chapter: "04-pages/page-types"
title: "Page Types"
status: complete
priority: high
last-updated: "2026-04-03"
user-data-source:
  - "sal-ppt-oct25-jan26-processed.md"
  - "mail-operativi-completo-processed.md"
source-files:
  - posteit-digital-corporate/dist/pages/index.shtml
  - posteit-digital-corporate/dist/pages/foglia-customerexp.shtml
  - posteit-digital-corporate/dist/pages/sub-sostenibilita.shtml
  - posteit-digital-corporate/dist/pages/comunicati.shtml
  - posteit-digital-corporate/dist/pages/foglia-comunicati.shtml
  - posteit-digital-corporate/dist/pages/foglia-manager.shtml
  - knowledge/core_knowledge/00-overview/live-site-audit.md
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

Il kit HTML definisce cinque tipologie di pagina tramite `<body id="...">`: homepage, sub-home, foglia, foglia comunicati e foglia manager. Ogni tipo ha un profilo fisso di moduli intro, section class patterns (`concept-photo`, `concept-boxed`, `concept-boxed mode-minimal`) e un insieme di SSI flags. Il live site audit conferma la corrispondenza con la struttura reale in staging.

---

## Table of Contents

- [Tassonomia delle Tipologie di Pagina](#tassonomia-delle-tipologie-di-pagina)
- [Valori `body id`](#valori-body-id)
- [SSI Flags per Pagina](#ssi-flags-per-pagina)
- [Section Class Patterns](#section-class-patterns)
- [Composizione Moduli per Tipo](#composizione-moduli-per-tipo)
  - [Homepage](#homepage--bodyid-homepage)
  - [Sub-Home](#sub-home--bodyid-sub-home)
  - [Foglia (generica e comunicati)](#foglia-generica-e-comunicati--bodyid-foglia)
  - [Foglia Manager](#foglia-manager--bodyid-foglia-con-concept-boxed-mode-minimal)
  - [Listing Comunicati](#listing-comunicati--bodyid-foglia-con-intro-photo)
- [Struttura Comune a Tutte le Pagine](#struttura-comune-a-tutte-le-pagine)
- [Navigazione Accessibile](#navigazione-accessibile)
- [Delta Kit vs Figma](#delta-kit--figma)

---

## Tassonomia delle Tipologie di Pagina

Il DS Corporate struttura le pagine in cinque pattern distinti. Il discriminante tecnico primario è il valore dell'attributo `id` sul `<body>`, che condiziona eventualmente regole CSS specifiche per tipo. Il discriminante secondario è la classe del `section-module` di apertura (il modulo intro).

| Tipo | File kit | `body id` | Intro module class | Live URL esempio |
|------|----------|-----------|-------------------|-----------------|
| Homepage | `index.shtml` | `homepage` | `concept-photo module-overlay` | `/it` |
| Sub-Home | `sub-sostenibilita.shtml` | `sub-home` | `concept-boxed` | `/it/sostenibilita` |
| Foglia (tematica) | `foglia-customerexp.shtml` | `foglia` | `concept-boxed` | `/it/governance/sistema-di-governance` |
| Foglia Comunicati | `foglia-comunicati.shtml` | `foglia` | nessun intro module (testo diretto) | `/it/media/comunicati/{slug}` |
| Foglia Manager | `foglia-manager.shtml` | `foglia` | `concept-boxed mode-minimal` | `/it/azienda/chi-siamo/organizzazione` |
| Listing Comunicati | `comunicati.shtml` | `foglia` | `concept-photo module-overlay` | `/it/media/comunicati` |

**Nota:** le tipologie "foglia", "foglia comunicati", "foglia manager" e "listing comunicati" condividono tutte `body id="foglia"`. La differenziazione tra questi sotto-tipi è determinata esclusivamente dalla classe del modulo intro e dalla composizione dei moduli interni.

---

## Valori `body id`

Dal sorgente dei file del kit:

```html
<!-- index.shtml -->
<body id="homepage" class="no-js">

<!-- sub-sostenibilita.shtml -->
<body id="sub-home" class="no-js">

<!-- foglia-customerexp.shtml -->
<body id="foglia" class="no-js">

<!-- comunicati.shtml -->
<body id="foglia" class="no-js">

<!-- foglia-comunicati.shtml -->
<body id="foglia" class="no-js">

<!-- foglia-manager.shtml -->
<body id="foglia" class="no-js">
```

La classe `no-js` è presente su tutti i file. Viene rimossa via JavaScript al termine del caricamento della pagina, consentendo di gestire progressive enhancement (stili e comportamenti condizionati alla disponibilità di JS). Il meccanismo è gestito da `start-script.js` caricato tramite `footer-tag.shtml`.

---

## SSI Flags per Pagina

Ogni pagina dichiara tre variabili SSI nell'`<head>` prima dell'include di `head-tag.shtml`. I valori `"on"` / `"off"` controllano il caricamento condizionale di CSS e JS nella head e nel footer.

```html
<!--#set var="core_resources" value="on" -->
<!--#set var="swiper_resources" value="on" -->
<!--#set var="masonry_resources" value="off" -->
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
```

| File pagina | `core_resources` | `swiper_resources` | `masonry_resources` |
|-------------|-----------------|-------------------|---------------------|
| `index.shtml` | on | on | off |
| `sub-sostenibilita.shtml` | on | on | off |
| `foglia-customerexp.shtml` | on | on | off |
| `comunicati.shtml` | on | on | off |
| `foglia-comunicati.shtml` | on | on | off |
| `foglia-manager.shtml` | on | on | off |

Tutti i file del kit attivano `core_resources` e `swiper_resources`. `masonry_resources` è sempre `off` nei file del kit: la dipendenza Masonry è gestita lato server (CMS Hugo) dove necessario, non nei template statici.

---

## Section Class Patterns

### `concept-photo`

Il modulo intro occupa il pieno viewport in larghezza, con un'immagine di sfondo e overlay di colore. Viene usato sull'homepage e sulla listing comunicati.

```html
<section class="section section-module module-intro concept-photo module-overlay"
    data-pi-overlay="dark"
    data-pi-theme-switch="true"
    data-bs-theme="dark">
  <!--#include virtual="/dist/includes/object/module-intro-photo-01.html" -->
</section>
```

Attributi data rilevanti:
- `data-pi-overlay="dark"` — attiva overlay scuro sull'immagine
- `data-pi-theme-switch="true"` — segnala che il modulo cambia tema (dark) per elementi figli
- `data-bs-theme="dark"` — Bootstrap 5 color mode dark

Variante con overlay diverso (usata in foglia-customerexp come modulo secondario):
```html
<section class="section section-module module-display concept-photo module-overlay"
    data-pi-overlay="primary-accent" data-bs-theme="light">
```

### `concept-boxed`

L'intro a layout boxed è usato da sub-home e foglie tematiche. Il modulo occupa il container standard e divide lo spazio in due colonne: heading/breadcrumb (sinistra) e immagine (destra).

```html
<section class="section section-module module-intro concept-boxed">
  <!--#include virtual="/dist/includes/object/module-intro-boxed-02.html" -->
</section>
```

La struttura interna dell'include (da live site audit) è:
```
container > row
  col-lg-4  ← breadcrumb + heading + abstract
  col-lg-8  ← immagine hero
```

### `concept-boxed mode-minimal`

Variante compatta di `concept-boxed`, senza l'immagine a destra. Usata per la foglia manager (`foglia-manager.shtml`) e per pagine di profilo / schede persona.

```html
<section class="section section-module module-intro concept-boxed mode-minimal">
  <!--#include virtual="/dist/includes/object/module-intro-boxed-minimal-01.html" -->
</section>
```

Occupa meno spazio verticale. Nessun `col-lg-8` per l'immagine: solo heading e breadcrumb su tutta la larghezza disponibile (o col-lg-4 senza contrappeso visivo).

### Foglia comunicati — nessun intro module

`foglia-comunicati.shtml` è l'unico tipo che non apre con un `section-module`. La prima `<section>` è direttamente un `section section-module module-intro` senza concept class, che include `module-intro-01.html` (intro testuale senza immagine prominente):

```html
<section class="section section-module module-intro">
  <!--#include virtual="/dist/includes/object/module-intro-01.html" -->
</section>
```

---

## Composizione Moduli per Tipo

### Homepage — `body#homepage`

File: `index.shtml`. Sequenza di sezioni nell'ordine del kit:

| # | Classe section | Contenuto / include |
|---|---------------|---------------------|
| 1 | `section-module module-intro concept-photo module-overlay` | `module-intro-photo-01.html` — intro carousel hero |
| 2 | `section-bg bg-neutral swiper-container` | Tab KPI (Performance/Environment/Social/Governance) + `carousel-swiper-00` |
| 3 | `swiper-container` #swiper001 | Heading "Aree di Business" + `carousel-swiper-01` |
| 4 | `section-bg section-spit bg-primary` | `content-evidence-dark-01.html` |
| 5 | `swiper-container` #swiper002 | Heading "Persone di Poste" + `carousel-swiper-02` |
| 6 | `section-visual` | Visual 2 pannelli affiancati (`col-12 col-md-6`) |
| 7 | `swiper-container` #swiper003 | Heading "Comunicati stampa" + `carousel-swiper-03a` |
| 8 | `section` | Tab "Calendario finanziario / Bilancio e relazioni" + `carousel-swiper-04a` |

L'homepage è l'unica pagina a usare il pattern di tab KPI e la sezione `section-visual` (doppio pannello). I swiper sono numerati progressivamente (#swiper001–#swiper004).

### Sub-Home — `body#sub-home`

File: `sub-sostenibilita.shtml`. Template più snello rispetto all'homepage:

| # | Classe section | Contenuto / include |
|---|---------------|---------------------|
| 1 | `section-module module-intro concept-boxed` | `module-intro-boxed-02.html` |
| 2 | `swiper-container` #swiper005 | KPI numbers + `carousel-swiper-05b` |
| 3 | `section` | Testo lead + blockquote (`col-12 col-lg-8 offset-lg-2`) |
| 4 | `swiper-container` #swiper006 | KPI secondari + `carousel-swiper-06` |
| 5 | `section-bg section-spit bg-neutral mb-0` | `content-evidence-01.html` |

Le sub-home usano `concept-boxed` (non `concept-photo`) e non hanno `section-visual`. La sezione di chiusura è sempre una `section-spit` con sfondo neutro o primario.

### Foglia (generica e comunicati) — `body#foglia`

File: `foglia-customerexp.shtml`. Layout di lettura a colonna centrata:

| # | Classe section | Contenuto |
|---|---------------|-----------|
| 1 | `section-module module-intro concept-boxed` | `module-intro-boxed-02.html` |
| 2 | `section-bg section-spit bg-primary` | `content-evidence-dark-01.html` |
| 3 | `section` | Testo in `col-12 col-lg-8 offset-lg-2` (max 8 col centrate) |
| 4 | `section section-context` | Tabella con `figure-table figure-table-bordered` |
| 5 | `section section-context section-bg bg-pattern` | Testo su sfondo pattern scuro |
| 6 | `section` | Card icone `col-12 col-md-6` (2 card affiancate) |
| 7 | `section` | Testo con `fs-base`, `fs-small` per note |
| 8 | `section section-module module-display concept-photo module-overlay` | Banner visuale secondario |
| 9 | `section` | Testo conclusivo |
| 10 | `swiper-container` #swiper005 | "Argomenti correlati" + `carousel-swiper-05c` |

La foglia tematica è la tipologia con più moduli. Il pattern `col-12 col-lg-8 offset-lg-2` è il canone per tutto il contenuto testuale.

### Foglia Manager — `body#foglia` con `concept-boxed mode-minimal`

File: `foglia-manager.shtml`. Layout a due colonne inverse (testo sinistra, foto destra):

| # | Classe section | Contenuto |
|---|---------------|-----------|
| 1 | `section-module module-intro concept-boxed mode-minimal` | `module-intro-boxed-minimal-01.html` |
| 2 | `section` | Layout `flex-lg-row-reverse gx-lg-6`: `col-lg-4` (foto + share) + `col-lg-8` (bio testo) |

La peculiarità di questa foglia è il layout `flex-lg-row-reverse` che inverte l'ordine delle colonne su desktop: la foto è a destra del testo in DOM ma visivamente a sinistra (o destra, a seconda della variante). La sezione di contenuto usa classi `content lead` per il paragrafo di apertura e `content` per il resto della biografia.

### Listing Comunicati — `body#foglia` con intro photo

File: `comunicati.shtml`. Struttura ibrida: intro come homepage ma contenuto come foglia:

| # | Classe section | Contenuto |
|---|---------------|-----------|
| 1 | `section-module module-intro concept-photo module-overlay` | `module-intro-photo-01.html` |
| 2 | `section mb-3` | Barra di ricerca (`col-lg-10 offset-lg-1`) + filtri rapidi a btn-check |
| 3 | `collapse show` + `section bg-neutral-97` | Pannello filtri avanzati (3 col `col-md-4`: tipologia, dal, al) |
| 4 | `section` | Lista comunicati raggruppati per mese (card `shadow-none` per ogni comunicato) |

La listing usa `data-bs-toggle="collapse"` per mostrare/nascondere il pannello filtri avanzati. I comunicati sono `card shadow-none` con bordo rimosso, `card-body px-0` e `card-footer px-0` per allinearsi al margine del container senza padding laterale.

---

## Struttura Comune a Tutte le Pagine

Ogni pagina `.shtml` del kit segue questa struttura fissa:

```html
<!DOCTYPE html>
<html lang="it">
<head>
  <title>PosteItaliane.it</title>

  <!--#set var="core_resources" value="on" -->
  <!--#set var="swiper_resources" value="on/off" -->
  <!--#set var="masonry_resources" value="off" -->
  <!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->

  <meta name="description" content="…">
</head>

<body id="{tipo-pagina}" class="no-js">

  <!-- 1. Skiplink accessibilità -->
  <nav id="skiplink" aria-label="Navigazione di pagina">
    <ul>
      <li><a … href="#accessibility-anchor">Passa al contenuto principale</a></li>
      <li><a … href="#footer">Passa al footer di pagina</a></li>
    </ul>
  </nav>

  <!-- 2. Header sticky -->
  <header class="sticky">
    <div class="sticky-wrap">
      <section class="section section-fedbar">…fedbar…</section>
      <section class="section section-navbar">…navbar…</section>
    </div>
  </header>

  <!-- 3. Main content -->
  <main id="accessibility-anchor">
    <h1 class="visually-hidden">…titolo nascosto per screen reader…</h1>
    <!-- sezioni contenuto -->
  </main>

  <!-- 4. Footer -->
  <footer id="footer">
    <section class="section section-footer section-footer-info">…</section>
    <section class="section section-footer section-footer-extra">…</section>
    <!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
  </footer>

</body>
</html>
```

L'`<h1>` è sistematicamente `class="visually-hidden"` su tutte le pagine: il titolo visivo è sempre un `<h2>` nel modulo intro. Questo rispetta WCAG 2.1 mantenendo la gerarchia semantica senza duplicare il heading visivamente.

---

## Navigazione Accessibile

Lo `skiplink` (`nav#skiplink`) è presente e identico su tutte le pagine del kit. Contiene due link:

1. `href="#accessibility-anchor"` — salta al `<main id="accessibility-anchor">` (contenuto principale)
2. `href="#footer"` — salta al `<footer id="footer">`

Entrambi usano la classe `visually-hidden-focusable-abs` (variante con `position: absolute` della utility Bootstrap `visually-hidden-focusable`), rendendoli invisibili finché non ricevono focus da tastiera.

---

## Delta Kit vs Figma

| # | Area | Kit (fonte di verità) | Figma | Direzione fix | Priorità |
|---|------|-----------------------|-------|---------------|----------|
| 1 | `body id` values | `homepage`, `sub-home`, `foglia` | Da verificare in Figma annotations | Allineare naming nei frame Figma | 🟡 |
| 2 | `concept-photo` con `data-pi-overlay` | Attributi `data-pi-overlay` e `data-pi-theme-switch` presenti | Probabile assenza nei frame Figma | Documentare in Figma come annotation | 🟡 |
| 3 | `concept-boxed mode-minimal` | Terza variante di intro documentata | Da verificare presenza frame Figma separato | Creare frame dedicato se mancante | 🔴 |
| 4 | `no-js` su `<body>` | Presente su tutte le pagine | Non rilevante in Figma | Solo nota documentativa | 🟢 |
| 5 | `h1 visually-hidden` | Sistematico su tutte le pagine | Non visibile in Figma | Aggiungere come annotation WCAG | 🟡 |
| 6 | Listing comunicati: card `shadow-none px-0` | Pattern specifico senza box-shadow né padding | Da verificare se in Figma esiste variante card-no-shadow | Allineare componente card Figma | 🔴 |
| 7 | `section-spit` come sezione di chiusura | Presente in homepage e sub-home | Da verificare | Documentare come pattern di chiusura sezione | 🟡 |

---

## URL Structure — Suffisso `/it`

*Fonte: `sal-ppt-oct25-jan26-processed.md` + `mail-operativi-completo-processed.md`*

**Decisione confermata:** tutte le pagine del sito corporate in italiano portano il prefisso `/it` nell'URL.

- **Configurazione:** gestita lato DTO, configurabile da CMS
- **Retroattività:** richiesta esplicitamente per le pagine già contribuite prima dell'attivazione
- **Stato (gen 2026):** installazione su collaudo testata e funzionante; link aggiornati anche all'interno del tiny editor
- **Passaggio in produzione:** previsto fine gennaio 2026

### Struttura URL

```
https://www.posteitaliane.it/it/{sezione}/{pagina}
https://www.posteitaliane.it/en/{sezione}/{pagina}  ← versione inglese
```

### Nota SEO — Redirect

Al 09/03/2026 è stato rilevato che alcuni redirect "stabili" in produzione sono **302 invece di 301** — problema SEO inserito nel perimetro QA attivo.

---

## Gestione Multilingua ITA/EN

*Fonte: `sal-ppt-oct25-jan26-processed.md` + `mail-operativi-completo-processed.md`*

### Soluzione tecnica

**Script di conversione Reply:** replica struttura e moduli delle pagine IT creando correlazioni tra pagine IT e EN. Eseguibile on-demand sulla singola pagina.

- Correlazione tra pagine e asset preservata
- Eseguibile anche retroattivamente sulle pagine già contribuite

### Ciclo di vita contribuzione

1. Contribuzione in italiano (fase 1, avviata 17/11/2025)
2. Training EN (avviato dopo attivazione url /it /en, febbraio 2026)
3. Contribuzione EN: in attesa di data utile (al 28/01/2026)

### Bug attivazione (6/02/2026)

La lingua EN era stata abilitata prematuramente da esercizio → 3 bug CMS:
1. Albero sito non visibile durante creazione pagine/slug
2. Errore nella modifica di moduli esistenti
3. Moduli precedentemente creati non visibili
Fix immediato; problema residuo "lista siti abilitati" risolto il 18-19/02 da Reply.

---

## Pagine con look & feel ibrido

*Fonte: `sal-ppt-oct25-jan26-processed.md`*

Le pagine **non in perimetro** di porting Hugo mantengono un **look & feel ibrido**:
- Header e footer: nuovi (Hugo)
- Corpo pagina: vecchio (WCS)

### Pagine su WCS — Gestione autonomia pubblicazione

Per le aree/pagine che rimangono su WCS, è in analisi la possibilità di mantenere autonomia nelle pubblicazioni **senza staticizzazione** (che causa problemi nella gestione di aree specifiche).

**Area Immobiliare (decisione definitiva):** la parte applicativa del portale immobiliare (ID pagina WCS: `1453901530640`) **NON viene portata su Hugo**. Gli editori continuano ad aggiornare normalmente via WCS.

---

## Area Educational

*Fonte: `sal-ppt-oct25-jan26-processed.md` + `mail-operativi-completo-processed.md`*

### Architettura

**Dominio:** `education.posteitaliane.it` (terzo livello)

**Stack tecnico:**
- Hugo (nuovi template + configurazione rotte)
- Topbar WCS per Educazione Finanziaria
- Configurazione cloud separata

**Stima approvata (25/02/2026):** 28K€ per Education + 17K€ CR trasversali = **45K€ totali**

**CMS:** configurazioni rilasciate in BS dal 25/02/2026. Menu associato automaticamente alle pagine education. Property "Menu personalizzato" disponibile per menu specifico per pagina.

### 4 Aree principali

| Area | Stato al 2026-04 |
|------|-----------------|
| Educazione Finanziaria | In contribuzione (con iframe legacy "A scuola di economia") |
| Educazione Digitale | In contribuzione (9 blocchi tematici) |
| Connecting Business | In strutturazione |
| Sostenibilità | In strutturazione (obiettivi agenda ONU 2030) |

### Struttura contenuti

**Homepage Education:** card per tema/argomento (8-9 temi) — **NON** per tipologia di formato

**Pagine hub per area:**
- Fasce per tipologia: video, podcast, infografiche, guide, giochi
- Contenuti in evidenza per ogni pagina lista (facoltativi)

**CTA Glossario nelle modali (decisione 02/04/2026):**
- ✅ Educazione Digitale: CTA al glossario in tutte le modali
- ✅ Educazione Finanziaria: CTA al glossario in tutte le modali
- ❌ Connecting Business: nessun glossario
- ❌ Sostenibilità: nessun glossario

### Educazione Finanziaria — Nuove sezioni

- "Podcast di Educazione Finanziaria" (3ª collana, 7 podcast)
- "A scuola di economia" (3º percorso, 6 guide studenti scuola secondaria)

✅ **Risoluzione iframe:** Il problema di calcolo altezza / scrolling sull'iframe delle guide "A scuola di economia" è stato risolto e completato con successo (SAL 25/03/2026), gestito via `postMessage` (vedi `05-assets/javascript.md`).

### Navigazione Education

- Menu dedicato con categorie al primo livello
- Breadcrumb: prima voce = verticale di appartenenza (es. Educazione Finanziaria / Videopillole)
- Punti di ingresso da posteitaliane.it: mini-card nel menu principale

---

## Pagina Storia di Poste

*Fonte: `mail-operativi-completo-processed.md`*

### Modulo Timeline editoriale

**Campi per voce:**
- Titolo (tipicamente l'anno)
- Data (facoltativa — render in grassetto se presente)
- Descrizione
- CTA per voce
- CTA finale del modulo

**Larghezza:** sempre **large/12** indipendentemente dalla modalità grid/carousel

**Immagini per voce:** non disponibili al lancio iniziale (workaround editoriale) ma integrate in seguito. Al 07/04/2026 sono statti confermati gli inserimenti dei relativi **poster video** per la gallery (inclusi 1955-primo spot e lotteria-libretti) e le immagini per gli articoli specifici (es. elettrizzante-il-nuovo-telegrafo).

### Gallery

- Formati accettati: cerchio, 1:1, 16:9
- Masonry: disponibile ma non in uso per questa pagina
- Video in gallery: necessita poster image; valutare visibilità icona play in thumbnail

### Pagina Archivio

**Decisione Midolo:** layout cambiato da card grid → **lista di link**

---

## Progetto Polis

*Fonte: `mail-operativi-completo-processed.md`*

### Navigazione

- **Posizione nel menu:** Polis sotto "Azienda" (navigazione principale)
- **Indicizzazione ricerca:** sotto area "Azienda"

### Versione EN

- Pagina singola
- Usa il menu EN generico (non menu custom)

### Bug noti

- Card-icon spacing: fix richiesto (24/03/2026 — inserito in file segnalazioni)

---

## Pagine speciali — Whistleblowing

*Fonte: `mail-operativi-completo-processed.md` — rilascio 20/03/2026*

Nuovo modulo CMS dedicato: **Whistleblowing**. Rilasciato il 20/03/2026 come template Hugo separato. Nessun dettaglio tecnico aggiuntivo disponibile dalle mail.
