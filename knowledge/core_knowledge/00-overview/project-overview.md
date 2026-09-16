---
chapter: "00-overview/project-overview"
title: "Project Overview"
status: complete
priority: high
last-updated: "2026-04-03"
user-data-source:
  - "20251127 Segnalazioni Corporate.xlsx"
  - "dati aggiornati.png"
  - "RU_Restyling sito corporate posteitaliane.it lug25.docx"
  - "mail-operativi-completo-processed.md"
  - "sal-ppt-oct25-jan26-processed.md"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/core.scss
ru-source: "RU_Restyling sito corporate posteitaliane.it lug25.docx (v4.1 — ufficiale)"
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Summary

Il **Design System (DS) / Kit Corporate** è la libreria di componenti HTML, SCSS e JavaScript realizzata per supportare il restyling del sito **posteitaliane.it** (iniziativa PRJ0038340). Fornisce i building block — token di design, componenti UI, include HTML, pagine di esempio — che vengono poi consumati dal CMS Hugo per comporre le pagine del sito corporate.

> [!IMPORTANT]
> **Il kit è costruito interamente su Bootstrap 5.** Non è un framework CSS custom: è una **personalizzazione e estensione di Bootstrap 5** (via SCSS override). Il pattern architetturale è:
>
> 1. **`_variables.scss`** — sovrascrive le variabili Bootstrap _prima_ dell'import (colori, font, spacing, border-radius)
> 2. **`core.scss`** — importa Bootstrap 5 completo (`@import "bootstrap"`)
> 3. **`_base-element.scss`** — aggiunge stili custom DS _dopo_ l'import (componenti custom come `.visual-object`, `.card-simple`, `.contextual-object`)
>
> Tutte le classi Bootstrap 5 standard (`.container`, `.row`, `.col-*`, `.btn`, `.form-control`, `.modal`, `.accordion`, `.nav-tabs`, `.table`, `.d-*`, `.flex-*`, `.text-*`, `.bg-*`, `data-bs-*`) sono **disponibili e attivamente usate**. Il DS è un layer sopra Bootstrap, non un sostituto.


## Table of Contents

- [Contesto di Progetto](#contesto-di-progetto)
- [Stack Tecnologico](#stack-tecnologico)
- [Architettura Modulare](#architettura-modulare)
- [Struttura del Repository](#struttura-del-repository)
- [Principi di Design](#principi-di-design)
- [Relazione Figma ↔ Codice](#relazione-figma--codice)
- [Vincoli e Requisiti Chiave](#vincoli-e-requisiti-chiave)
- [Gap Analysis (Aprile 2026)](#gap-analysis-aprile-2026)
- [Versioning](#versioning)

---

## Contesto di Progetto

| Campo | Valore |
|-------|--------|
| **Progetto** | Restyling sito corporate posteitaliane.it |
| **Codice iniziativa** | PRJ0038340 / GoTo: 135479 |
| **Team DS** | COM/DM — Matteo Sgambato, Andrea Meriggioli, Gianluca Vicini, Cristina Pantaleo |
| **Approvazione RU** | Luigi Midolo (COM/DM) |
| **Versione RU ufficiale** | 4.1 — 17/07/2025 |
| **CMS** | Hugo |
| **Dominio** | posteitaliane.it |
| **Audience** | ~4.8M visitatori unici/anno · 62% da mobile |

**Obiettivi del progetto:**
1. Ammodernamento UI/UX, allineamento alle tendenze design digitale
2. Accessibilità **WCAG 2.1 AA** (Direttiva UE 2016/2102, UNI EN 301549:2018)
3. Ottimizzazione SEO (tag title/meta, URL semantici, schema markup, Google Analytics, GSC)
4. Coerenza brand con tutti i touchpoint digitali di Poste Italiane
5. **Isofunzionalità** rispetto all'as-is: tutto ciò che esiste ora deve essere mantenuto a meno di deroga esplicita
6. **Massimo riuso** di quanto sviluppato su Hugo per poste.it (retail)

---

## Stack Tecnologico

| Layer | Tecnologia | Note |
|-------|-----------|------|
| **CSS Framework** | Bootstrap 5 | Override via `_variables.scss` prima dell'import |
| **CSS preprocessor** | SCSS | Entry point: `core.scss` |
| **Font** | Inter | Tutti i pesi 300–700 |
| **Carousel** | Swiper.js | Versione inclusa in `dist/assets/vendor/swiper/` |
| **DOM utility** | jQuery | Versione inclusa in `dist/assets/vendor/jquery/` |
| **Layout masonry** | Masonry.js | Versione inclusa in `dist/assets/vendor/masonry/` |
| **Icon set** | Bootstrap Icons | Incluso in `docs/assets/vendor/bootstrap-icons/` |
| **CMS** | Hugo | Consuma il kit come libreria di componenti |
| **Templating pagine** | SSI (`.shtml`) | Pattern `<!--#include virtual="...">` per include server-side |
| **Build output** | Flat `dist/` | CSS compilato + HTML componenti + vendor |

**Flag Bootstrap rilevanti:**
- `$enable-rfs: false` — dimensioni tipografiche **fisse** (non responsive automaticamente)
- `$enable-negative-margins: true` — utility `-m-*` abilitate

---

## Architettura Modulare

Il sito è strutturato su 5 livelli gerarchici. **Nessun elemento è obbligatorio se non esplicitamente indicato.**

```
Template          → definisce la configurazione dei moduli in un layout
  └── Layout      → struttura delle aree principali (header/intro/contenuti/prefooter/footer)
        └── Pagina → istanza concreta del template, popolata con contenuti
              └── Modulo     → sezione dell'area contenuti (fascia card, tabella, accordion…)
                    └── Componente → unità base (testo, immagine, card, CTA…)
```

### Aree del Layout

| Area | Presenza | Descrizione |
|------|----------|-------------|
| **Header** | Sempre presente | Barra federata (nav portali PI + PST + lingua) + main header (logo + hamburger + ricerca) |
| **Intro** | Sempre presente | Breadcrumb, titolo, sottotitolo, CTA, hero, abstract — tutto configurabile |
| **Contenuti** | Sempre presente | 1 o 2 colonne. Sezioni: navigazione (spalla sx), principale, extra (spalla dx) |
| **Prefooter** | Opzionale | Fascia card o fascia visual |
| **Footer** | Sempre presente | Top + main + bottom (ridotto possibile per app) |

### Tipologie di Layout

| Layout | Sezioni area contenuti | Uso tipico |
|--------|----------------------|-----------|
| Una sezione | Solo principale | Home, sub-home |
| Due sezioni: nav + principale | Spalla sx + principale | Pagine foglia con navigazione verticale |
| Due sezioni: principale + extra | Principale + spalla dx | Pagine foglia con widget correlati |

Tutte le tipologie possono avere o meno il prefooter.

### Varianti intro (visual)

| Variante | Uso |
|----------|-----|
| **Background** | Home e sub-home — visual a piena larghezza |
| **Boxed** | Pagine foglia — visual contenuto in box |

---

## Struttura del Repository

```
posteit-digital-corporate/
├── dist/                          ← output distribuibile
│   ├── assets/
│   │   ├── core/
│   │   │   ├── css/               ← core.css, core.min.css (+ sourcemaps)
│   │   │   ├── fonts/             ← Inter (woff2/woff)
│   │   │   ├── images/            ← immagini di sistema
│   │   │   ├── js/                ← script custom
│   │   │   └── scss/
│   │   │       ├── core.scss      ← entry point SCSS
│   │   │       ├── dls/
│   │   │       │   └── _variables.scss   ← TUTTI i token (override BS5)
│   │   │       └── css/
│   │   │           ├── _mixins.scss
│   │   │           ├── _fonts.scss
│   │   │           ├── _typography.scss
│   │   │           ├── _utilities.scss
│   │   │           └── _base-element.scss
│   │   └── vendor/                ← Bootstrap, jQuery, Swiper, Masonry
│   ├── includes/                  ← componenti HTML riutilizzabili
│   │   ├── header/
│   │   ├── footer/
│   │   ├── navigation/
│   │   ├── object/                ← card, carousel, content modules, tables
│   │   └── utilities/             ← head-tag.shtml, footer-tag.shtml
│   └── pages/                     ← pagine di esempio (.shtml)
└── docs/                          ← sito documentazione interna
    ├── assets/                    ← CSS/JS/icone per la docs
    ├── esempi/
    ├── includes/                  ← header/footer/nav della docs stessa
    ├── search/
    └── viewer/                    ← component viewer
```

---

## Principi di Design

1. **Modularità**: ogni componente è indipendente e componibile liberamente
2. **Facoltatività**: nessun elemento di modulo è obbligatorio per default
3. **Token-driven**: ogni decisione visiva è espressa come token Figma → SCSS variable
4. **Bootstrap-first**: il DS estende Bootstrap 5 invece di sostituirlo
5. **Isofunzionalità con poste.it**: dove possibile, componenti del retail vengono riusati con reskin corporate
6. **Preset editoriali**: moduli e componenti offrono preset pronti all'uso (configurati in Figma)
7. **CMS-agnostic**: il kit produce HTML/CSS/JS puri, consumati da Hugo

---

## Relazione Figma ↔ Codice

| Risorsa Figma | Ruolo | Note |
|--------------|-------|------|
| **UI-Library---Corporate** (`QWgXy1MfSjIrA8SHMT6Snk`) | Libreria componenti attiva — fonte di verità per UI | File usato in questo progetto |
| **DLS-Library---Corporate** (`TsCKq704PWLBmc8mXPXHha`) | Design Language System originale | Allegato al documento RU |

Il file Figma è organizzato in sezioni che corrispondono al kit:
- **Spec**: typography, colori, grid → `_variables.scss`
- **Template**: layout delle pagine → `dist/pages/`
- **Moduli**: i moduli di pagina → `dist/includes/object/`
- **Componenti**: building block atomici → `dist/includes/`
- **Pagine**: esempi di pagina completa
- **Reskin**: comparazione componenti corporate vs poste.it

---

## Vincoli e Requisiti Chiave

| Vincolo | Dettaglio |
|---------|-----------|
| **Accessibilità** | WCAG 2.1 AA obbligatoria — verifiche periodiche previste |
| **Performance** | Caricamento < 3 secondi; supporto picchi traffico con dirette video |
| **Responsive** | Desktop/tablet/smartphone; alcune UI diversificabili per device |
| **Pubblicazione** | Real-time o max 2 minuti di delay |
| **Multilingua** | IT + EN (fase 1); struttura scalabile per altre lingue |
| **SEO** | Tag title/meta, URL semantici/vanity, schema markup |
| **Isofunzionalità** | Tutto quanto non indicato diversamente → invariato rispetto all'as-is |

---

## Modalità di Inserimento Contenuti nei Moduli

*Fonte: RU v4.1 lug25 — §11*

I contenuti nei moduli del sito possono essere gestiti in quattro modalità distinte:

| Modalità | Descrizione |
|----------|-------------|
| **Editoriale tramite CMS** | Inserimento manuale da parte del redattore tramite interfaccia Hugo/WCS |
| **Import CSV/XLSX** | Caricamento massivo di contenuti strutturati tramite file tabellare |
| **Servizi/database** | Alimentazione automatica real-time (es. dati finanziari, quotazioni PST, grafici ECharts) |
| **Mix** | Sorgente automatica con possibilità di override editoriale (es. notizie + selezione manuale in evidenza) |

**Principio:** la modalità di inserimento è configurabile per singolo modulo/pagina — lo stesso componente può usare modalità diverse in contesti diversi.

---

## Scale & KPI del Sito in Produzione

*Fonte: slide "Posteitaliane.it — Il sito istituzionale — Attività e KPI" (user-data/dati aggiornati.png, 2025)*

| KPI | Valore |
|-----|--------|
| Comunicati stampa pubblicati | ~150 (2025) |
| Pagine web gestite | ~600 con >300 aggiornamenti/mese |
| Visite medie al giorno | 22.000 |
| Visitatori unici medi al giorno | 21.000 |
| Pagine viste per sessione | 2,3 |
| Visite/giorno per utente | 1,1 |
| Tempo medio sul sito per utente/giorno | 2m 05s |
| Webranking Europe 2025 (Comprend) | 🥇 1° posto assoluto tra le 500 aziende quotate + 1° nel settore assicurativo |
| Top Employer | 7° anno consecutivo |

---

## Known Issues — Log Segnalazioni (2025-11-27)

*Fonte: `user-data/20251127 Segnalazioni Corporate.xlsx`, sheet PRODUZIONE — 283 righe totali.*

**Sommario al 27/11/2025:**
- 74 issue **rilasciate** ✅
- **15 issue aperte** (da ricontrollare COM / Aperto / CR / In attesa di Noovle)
- 15 CR · 27 BUG (di cui la maggior parte rilasciati)
- Ownership: DTO (13 ticket), Reply (12 ticket)

### Issue Aperte

| Stato | Tipo | Priorità | Feature | Descrizione |
|-------|------|----------|---------|-------------|
| Aperto | — | 🔴 Alta | **Tabelle** | Copia/incolla da editor non ripulisce gli stili; configurazione TinyMCE non aggiornata rispetto alla linea guida |
| Aperto | — | — | **Modulo descrizione** | Link a PDF con ancora su pagina specifica impedisce il salvataggio ("Uno o più contenuti relazionati non sono stati trovati") |
| da rilasciare | — | — | **CTA Modale** | CTA impostata come centrata rimane posizionata a sinistra |
| CR | CR | — | **Accordion** | Deve essere inseribile come sezione del modulo descrizione, non come modulo separato |
| CR | CR | — | **Modulo descrizione** | Spaziatura tra moduli dentro l'editor deve essere ridotta rispetto alla spaziatura standard tra moduli di pagina |
| CR | CR | — | **Cartina geografica** | Miglioramenti widget mappa — specifiche da progettazione in arrivo |
| da ricontrollare COM | — | — | **Tabelle** | Stile base tabella non selezionabile nell'editor come su poste.it |
| da ricontrollare COM | — | — | **Live preview** | Live non allineata all'anteprima CMS |
| da ricontrollare COM | — | — | **Media** | Eventi non visibili in media sulla live |
| da ricontrollare COM | — | — | **Lista Card con Video** | Sottotitolo e descrizione non visibili |
| da ricontrollare COM | — | — | **Fascia Cards** | In live preview, fascia cards in modalità grid è a scorrimento e ordine diverso da WCS |
| da ricontrollare COM | — | — | **Fascia Cards** | Dopo modifica path pagine in CTA, live preview mostra "localhost" → 404 |
| ricontrollare COM | — | — | **Interlinking** | Link interno corretto in live preview ma in staging aggiunge "posteitaliane" superfluo nell'URL |
| Verificare COM | — | — | **Landing Page** | Pagina "Risultati di Gruppo" mostra contenuto di "Analisti"; breadcrumb triplica il nome pagina |
| In attesa di Noovle | — | — | **Widget** | Widget Eventi/Bilanci/Comunicati/Articoli non ancora disponibili |

> **Nota:** La colonna "Stato" nel file sorgente contiene valori molto eterogenei. Le issue senza stato esplicito (162 righe NaN) includono probabilmente sia issue chiuse in modo informale che note di lavorazione.

---

## Gap Analysis (Aprile 2026)

L'artefatto formale di *Super Gap-Analysis* (Aprile 2026) ha incrociato **Requisiti Executive**, **Specifiche Figma** e **UI-Kit (As-Is)**, cristallizzando i focus critici e le divergenze tutt'ora in pendenza:

1. **Backend / Servizi**: Il search engine (Noovle) è bloccato sui certificati server, lasciando monche le funzionalità di ricerca interne.
2. **Data Viz (Infografiche)**: Apache ECharts perde il rendering in blocchi lazy come l'Accordion; la mappa geografica è stata ufficialmente scorporata, e lo scope sull'accessibilità delle infografiche è slittato fuori dal corrente progetto.
3. **Automazione Dati**: Il flusso di dati nei moduli resta sbilanciato sul manual-entry redazionale (anziché API JSON come da concept), disallineando le aspettative.
4. **Editor CMS (Hugo)**: La griglia di fallback è erroneamente impostata su 12 colonne anziché 10; le tabelle WYSIWYG importano spam-tags esterni e perdono le caption in top senza override forzato manuale della classe `.caption-top`.
5. **Design Tokens**: I ghost button Figma ("Primary-Transparent") non matchano semanticamente con lo SCSS (che li mappa su `.btn-tertiary`), e il Color Token primario differisce cromaticamente tra i due layer (`#00297a` vs `#03338f`).

*Vedi l'artefatto testuale `gap-analysis.md` per l'esteso della review.*

---

## Versioning

### Timeline di Progetto

> **Go-live: fine maggio 2026** (slittato rispetto alla pianificazione precedente)

| Fase | Contenuto |
|------|-----------|
| **Foundation** | Nuova struttura, navigazione, template, Siti iniziative (Polis) |
| **Lancio (fine maggio 2026)** | ~900 pagine informative + Applicazioni: Comunicati Stampa, Dicono di Noi, Calendario Finanziario, Bilanci e relazioni, Organizzazione, Presentazione risultati, Informazioni sul Titolo, Internal Dealing, Social Media, Eventi, Foto e Media Gallery, Distribuzione geografica |
| **Fase successiva (2026/27)** | Educazione finanziaria/digitale, Sponsorizzazioni, Vetrina immobiliare, Contratti aperti e trasparenti, Whistleblowing |

### Versioni documento RU

| Ver. | Data | Note principali |
|------|------|----------------|
| 1.0 | 07/06/2024 | Prima versione |
| 2.0 | 16/09/2024 | Dettagliata progettazione grafica |
| 3.0 | 31/10/2024 | Rivista logica template |
| 3.1 | 14/11/2024 | Multilingua, comunicati, calendario finanziario |
| 3.2 | 24/12/2024 | Educazione finanziaria, bilanci, strategia omnicanale, distribuzione geografica |
| 4.0 | 14/01/2025 | Ricerca, menu navigazione, media gallery; header applicativi |
| **4.1** | **17/07/2025** | **Deprecati "Tab verticali" e "Passi". Widget allegati → Link condivisione/download. Card "Picture" rivista. Card base → "simple". Footer aggiornato. Video. Social media ready.** |

### Kit CSS

Dal commento in `core.scss`:
```
Theme Name: Corporate site
Version: Pack 1.2.0
Last modified: 02/03/2026
Based on Bootstrap v 5.x
```

### Timeline operativa (gen–apr 2026)

*Fonte: `mail-operativi-completo-processed.md` — thread SAL operativo*

| Data | Evento |
|------|--------|
| 28/01/2026 | Grafici disponibili in produzione; demo pianificata |
| 06/02/2026 | Larghezza moduli editoriali: configurabilità rilasciata in prod/preview |
| 09–10/02/2026 | Freeze contribuzione per migrazione/traduzione multilingua |
| 11/02/2026 | Multilingua BS: url `/it` e `/en` rilasciati; contribuzioni EN riprendono |
| 25/02/2026 | Education come area di ricerca rilasciata; configurazioni CMS Education in BS |
| 03/03/2026 | **UIKIT 1.2 installato in BS** + `html-kit-corporate_1.2.tar.gz` distribuito |
| 05/03/2026 | Freeze WCS 12:00–18:00 (prolungato al giorno dopo) |
| 12/03/2026 | Freeze WCS 08:00–18:00 — installazione BS Nuovo Portale Corporate |
| 18/03/2026 | **Freeze iniziale** (solo hotfix) |
| ~20/03/2026 | Go-live in Produzione/BS |
| 26/03/2026 | Nota Midolo: OPA Poste su TIM — il sito è ancora più strategico, accelerare |
| 30/03/2026 | Terzo slot freeze richiesto da Canale Parola (esercizio) |
| 08/04/2026 | **Collaudo tabelle ed editor**: completata sistemazione; integrazione UIKit in corso |
| 09/04/2026 | **Nuovo Freeze della release** (per collaudo UiKit); sollecito certificati motore di ricerca Noovle |

**Ambienti:** Sviluppo → Collaudo (Col) → Certificazione (Cert) → Business Simulation (BS) → Produzione

---

### CR approvate — Pacchetto 17K€

*Fonte: `mail-operativi-completo-processed.md` — Gibiino, 27/02/2026*

| ID | Attività | Tecnologia |
|----|----------|------------|
| 1-REQ | Footer: nuova gestione doppi loghi e struttura | Hugo |
| 2-REQ | CTA generale sotto fascia cards: gestione tipologia e posizionamento | Hugo |
| 3-REQ | Timeline: modulo trasversale senza automatismo calendario finanziario | Hugo |
| 4-REQ | Background moduli: bianco/default, grigio, azzurro | Hugo |
| 5-REQ | Nuova gestione margin per moduli (legato a nuovo UIKit 1.2) | Hugo |
| 6-REQ | CTA primaria/secondaria: posizionamento inizio o fine testo | Hugo |
| 7-REQ | Punto elenco con link/documenti: stili nell'editor (icone) | Hugo |

**Budget totale approvato:** Education (28K€) + CR trasversali (17K€) = **45K€ totali**
