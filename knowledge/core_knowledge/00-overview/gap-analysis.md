
## Summary

Incrocio sistematico tra i **Requisiti Utente** (RU v4.1, luglio 2025), l'**Analisi Funzionale** (AF Draft5, agosto 2025), il **tracker ufficiale dei gap** (Recap modifiche RU V2.0) e lo **stato di implementazione** verificato su core_knowledge, Open Points SAL e Segnalazioni grafiche al 09 aprile 2026.

### Legenda Verdetti

| Icona | Significato |
|-------|-------------|
| 🟢 | **Conforme** — requisito coperto, nessun gap rilevante |
| 🟡 | **Parziale / Disallineato** — funzionante ma con deroghe, limitazioni o delta rispetto a RU |
| 🔴 | **Critico / Bloccato** — non implementato, bloccato da terze parti, o con bug grave |
| ⬜ | **Fuori perimetro** — escluso esplicitamente dagli sprint attuali |

---

## Table of Contents

- [1. Architettura e Piattaforma](#1-architettura-e-piattaforma)
- [2. Template e Layout](#2-template-e-layout)
- [3. Moduli Strutturali (Header, Intro, Footer)](#3-moduli-strutturali-header-intro-footer)
- [4. Moduli Sezione Principale](#4-moduli-sezione-principale)
- [5. Widget Applicativi](#5-widget-applicativi)
- [6. Card e CTA](#6-card-e-cta)
- [7. Funzionalità Cross-Site](#7-funzionalità-cross-site)
- [8. Design Tokens — Figma vs Codice](#8-design-tokens--figma-vs-codice)
- [9. Open Points ancora aperti](#9-open-points-ancora-aperti)
- [10. Segnalazioni Grafiche aperte](#10-segnalazioni-grafiche-aperte)
- [11. Matrice di Rischio](#11-matrice-di-rischio)

---

## 1. Architettura e Piattaforma

| Elemento | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:---------|:---------|:----------|:----------------|:---------|
| **CMS Hugo + SSG** | CMS custom Git-based, Netlify per redazione, Hugo per rendering | Confermato. Template a "pagina libera" con aree modulari | Implementato e operativo su `fd-test.posteitaliane.it` e `preview.posteitaliane.it` | 🟢 |
| **Framework Bootstrap 5** | Esplicito: "Le griglie e breakpoint sono ereditati da Bootstrap 5" | Confermato in architettura SCSS | `core.scss` importa Bootstrap 5 completo; override via `_variables.scss` + `_base-element.scss` | 🟢 |
| **Motore di ricerca Noovle** | Estendere a widget funzionali (News, Bilanci, Eventi, Mappe) | AF §3.5: Cerca in Sprint 3, modello dati definito, pagina risultati specificata | **FE completo** (pagina risultati, filtri, highlight query). **BE fermo**: in attesa certificati/risposta da Noovle. Open Point #16 senza data completamento | 🔴 **CRITICO** |
| **Alimentazione mista** (auto + editoriale) | Richiesta opzione mista: flusso automatico + override redazionale | Non esplicitamente trattata in AF | Forte dipendenza dalla staticizzazione Hugo. Quotazioni PST hanno source automatizzata; altri flussi d'archivio ricadono su data-entry manuale | 🟡 |
| **Import CSV/XLSX** | RU §11: "File CSV/XLSX (import massivo)" come modalità inserimento | **Escluso.** Recap GAP #5: "Non è previsto il caricamento di file CSV/XLSX negli sviluppi attuali in quanto presuppongono modifiche alla release del CMS" | Non implementato | 🟡 **DEROGA** |
| **Pubblicazione real-time** | "Pubblicazione real-time o max 2 minuti di delay" | Dipende da pipeline Hugo build | Conforme — Hugo SSG ha tempi di build nell'ordine dei secondi/minuti | 🟢 |

---

## 2. Template e Layout

| Elemento | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:---------|:---------|:----------|:----------------|:---------|
| **Template a pagina libera** | 3 layout: una sezione, nav+principale (spalla sx), principale+extra (spalla dx) | AF §3.1: confermato, campo "Tipo Template" con default/spalla sx/spalla dx | Tutti e 3 i layout implementati. core_knowledge documenta include `header/`, `footer/`, `navigation/` con varianti per ogni layout | 🟢 |
| **Aree del layout** | Header, Intro, Contenuti, Prefooter, Footer | AF conferma 5 aree. Moduli inseribili per area con obbligatorietà e max istanze | Tutte le aree implementate con include SSI (`.shtml`) | 🟢 |
| **Versioning pagine** | Richiesto versioning delle pagine | AF: "Sarà previsto il versioning delle pagine" | Gestito nativamente da Hugo/Git | 🟢 |
| **Pagine predefinite duplicabili** | Richiesto: pagine predefinite duplicabili mantenendo struttura | AF: confermato | Funzionalità CMS — non verificabile da kit HTML | 🟢 |
| **Campi trasversali pagine** (Target, Content type, Pillar, Topic, Data, Luogo) | RU: non esplicitati a questo livello di dettaglio | AF §3.1, Tab.4: 6 campi trasversali definiti per tassonomie e cerca | Tassonomie configurate in Hugo — conforme | 🟢 |

---

## 3. Moduli Strutturali (Header, Intro, Footer)

### 3.1 Header

| Elemento | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:---------|:---------|:----------|:----------------|:---------|
| **Barra federata** | Sempre presente: link verticali, titolo PST, switch lingua | AF §3.1.1: confermato con dettagli campi | Implementata. Titolo PST presente in header. Switch lingua operativo | 🟢 |
| **Coefficiente PST** | Andamento titolo in barra federata | Open Point #28 (Recap): "in attesa di riscontri da dove recuperare il dato". Risolto: CAP valuta recupero dall'iframe | Implementato — Open Point chiuso | 🟢 |
| **Main header omissibile** | RU: "può essere omesso per pagine legacy" | Recap GAP #6: **"Non è possibile rendere il main header opzionale in questa fase. Da analizzare tecnicamente."** Stato: **APERTO** | Main header sempre presente — non disattivabile | 🟡 **APERTO** |
| **Menu hamburger** | Burger menu che apre menu a ventaglio | AF §3.4: Menu di navigazione Sprint 1, voci editoriali | Implementato. Menu a ventaglio operativo. Chiusura con click outside (#14 Open Points, completato) | 🟢 |

### 3.2 Intro

| Elemento | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:---------|:---------|:----------|:----------------|:---------|
| **Modulo intro** | Singola istanza, sempre presente. Breadcrumb, titolo, sottotitolo, CTA, hero, abstract | AF §3.1.2: 3 configurazioni (sfondo trasparente, semitrasparente, diviso). Tab.14: breadcrumb nascondibile/personalizzabile | Implementato con varianti Background (home/sub-home) e Boxed (foglie). CTA primaria + secondaria operative | 🟢 |
| **Breadcrumb** | Default tranne home. Riflette posizione corrente | Recap GAP #8: "breadcrumb riflette struttura URL, non l'UI". Open Point #30: eliminata prima e ultima voce | Segnalazione grafica aperta: "comportamento anomalo, non si estendono pur avendo spazio". Altra segnalazione: "non rispettano pattern condiviso". Ottimizzazioni a11y necessarie | 🟡 |

### 3.3 Footer

| Elemento | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:---------|:---------|:----------|:----------------|:---------|
| **Top footer** (facoltativo) | Logo PI + link social personalizzabili | AF §3.1.5: confermato, Tab.44 con campi dettagliati | Implementato | 🟢 |
| **Main footer** (facoltativo) | Informazioni societarie + link utili | AF: confermato | Implementato | 🟢 |
| **Bottom footer** (sempre) | Copyright + link servizio | AF: confermato | Implementato | 🟢 |
| **Footer ridotto per pagine applicative** | Disabilitazione fasce facoltative | Recap GAP #14: "2 elementi opzionali e 1 obbligatorio — da rendere disponibile". Stato: **APERTO** | Non verificabile — dipende da configurazione CMS | 🟡 **APERTO** |
| **Loghi nel footer** | Immagini social nel footer | Open Point #8: completato 2026-03-18 | Implementato. **Segnalazione aperta [Bassa]**: mancano alt/title sulle immagini social | 🟡 |
| **A11y footer** | WCAG 2.1 AA | — | Segnalazione: "Ottimizzazioni screenreader necessarie — contribuire info su link social e logo" | 🟡 |

---

## 4. Moduli Sezione Principale

| Modulo | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:-------|:---------|:----------|:----------------|:---------|
| **Intestazione fascia** | Light/dark, con/senza separatore, caption facoltativa | AF §3.4: 3 configurazioni (centrata, sx, sx con sfondo decorativo) | Documentato in `03-components/intestazione-fascia.md` — completo con 3 varianti | 🟢 |
| **Blocco di testo (Descrizione)** | WYSIWYG, stili lead/default/quote/in evidenza | AF: "Modulo Descrizione" con Tab.40 | Implementato. CTA mapping conferma 1 CTA a fine descrizione. **Segnalazione CTA**: "si deve poter inserire più di una CTA" — desiderata non ancora implementata | 🟡 |
| **Call-to-action** | Bottone personalizzabile, preset o custom sfondo/label/icona | AF: dettagliato per ogni modulo. CTA xlsx: mapping completo per 49 moduli con 6 tipi + 6 icone | Implementato. Open Point #33 (Scelta tipologia e icons CTA) completato 2026-03-09. SVG per CTA configurata (#35) | 🟢 |
| **Fascia card** | Card su riga, colonna o binario (carousel se overflow) | AF: Fascia Card + Fascia Colonne come moduli distinti | Implementato. `03-components/cards.md` documenta tutte le varianti. **Griglia 10 col vs 12 col**: gap esistente segnalato — Config CMS pendente | 🟡 |
| **Tabella** | N colonne configurabile, header opzionale, overflow gestito | AF §3.3.1: "Accodamento tabella" marcato **Fuori perimetro** | Modulo tabella base implementato. **Segnalazione [Alta]**: copia-incolla errato, stili non ripuliti (TinyMCE). Manca `caption-top` in diverse istanze | 🟡 |
| **Media carousel** | Foto/video, autoplay off, didascalie, thumbnail on/off, modale | AF: confermato Sprint 2 | Implementato con Swiper. `03-components/carousels.md` documenta 7 varianti (00–06). CTA mapping OK | 🟢 |
| **Masonry gallery** | Foto/video layout masonry, click → modale, categorie, "mostra altri" | Recap GAP #12: "v1 senza video, senza categorie, senza click su immagini. Da chiarire ulteriori concetti" | **Parziale.** v1 rilasciata Sprint 1. Manca: video in masonry, categorie, click → modale. "Eventualmente in Sprint 2" | 🟡 |
| **Modale** | Pop-in per foto/video/testi, chiusura X o click esterno | Recap GAP #13: **"Serve consulto lato CMS. Sviluppo bloccato."** Stato: **BLOCCATO** | Modulo modale implementato per video (Open Point #32, completato 2026-03-09) e per testo/immagine. Carousel di immagini/video gestito separatamente da masonry. core_knowledge `03-components/modale.md` presente | 🟡 |
| **Accordion** | Apertura alternativa/indipendente, deep-link | AF §3.1.3: confermato con Tab.36 | Implementato. Open Point #15: grafici in accordion completato. Open Point #24: accordion per asset multipli completato. **Segnalazione [Bassa]**: lista come primo elemento ha spaziatura incoerente; heading interni da scalare | 🟡 |
| **Fascia visual** | Ritmo visivo, varianti layout/sfondo/titolo/CTA/card | AF §3.1.3: Tab.41, confermato Sprint 1 | Implementato. Gestione sfondi bg img (#26) e colori bg (#27) completata 2026-03-20. Social media room implementata via fascia visual + plugin social (come da nota AF) | 🟢 |
| **Step verticali (Timeline)** | Linea verticale cronologica: titolo, data/desc/media facoltativi | AF §3.1.3: "Modulo Passi" | Implementato. `03-components/timeline.md` completo. Fix timeline calendario (#20) completato. **Segnalazione [Bassa]**: "Impostare su 10 col come da progettazione" | 🟡 |
| **Elenco link (Link Utili)** | Colonne su desktop, verticale su mobile | AF §3.1.3: Tab.39 | Implementato | 🟢 |
| **iframe** | Contenuto embed | AF §3.1.3: Tab.42 | Implementato. Open Point #38: iframe con calcolo automatico height, completato 2026-03-25 | 🟢 |
| **Glossario** | — (non in RU lug25 come modulo distinto, ma vocaboli e pillole citati) | AF §3.1.3: Modulo Glossario Sprint 1, dettagliato con ricerca alfabetica, voci correlate, "mostra altri" | Implementato. Accessibile in produzione | 🟢 |
| **Organizzazione (SVG)** | Organigramma come SVG con link | AF §3.1.3: "inserimento di codice HTML" | Open Point #9: rilasciato modulo per inserimento SVG, completato 2025-11-27 | 🟢 |
| **Tab verticali** | **Deprecato in RU v4.1** | AF ancora li include (Tab.38) | Presente nel kit ma marcato come legacy | ⬜ **DEPRECATO** |
| **Passi** | **Deprecato in RU v4.1** (sostituito da Step verticali) | AF li include come "Modulo Passi" (Tab.37) | Sostituito da Timeline/Step verticali | ⬜ **DEPRECATO** |

### 4.1 Moduli Spalla

| Modulo | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:-------|:---------|:----------|:----------------|:---------|
| **Navigazione verticale** | Link pagine figlie, personalizzabile, evidenzia posizione corrente | Recap GAP #7: **"Non viene popolato automaticamente — pagine assegnate manualmente."** KO TECNICO | Implementato ma **non auto-popolato** — editing manuale necessario. Diverge dal requisito RU di navigazione automatica | 🟡 **KO TECNICO** |
| **Widget utility** | Contatto email, link personalizzabili | Recap GAP #9: "Modulo modificato, parte spostata in nuovo modulo afferenza comunicati" | Implementato con refactoring. Condividi/scarica spostati nell'intestazione comunicati | 🟢 |
| **Widget allegati** | **Deprecato in RU v4.1** → sostituito da "Link condivisione/download" | Recap GAP #10: confermato, evoluzione con aggiunta condivisione | Implementato come nuovo modulo "Link condivisione/download" | 🟢 |
| **Widget foto** | Card portrait con immagine + didascalia | AF: confermato | Implementato | 🟢 |

---

## 5. Widget Applicativi

| Widget | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:-------|:---------|:----------|:----------------|:---------|
| **Widget Calendario** (PaginaIntera + Home) | Calendario finanziario con prossimi/passati, paginazione, ICS | AF §3.1.3: 2 varianti dettagliate (Tab.16-19), Sprint 2. Ordine per data o priorità (nuovo requisito) | Implementato. Open Point #20 (fix timeline) completato. Ordinamento data/priorità disponibile | 🟢 |
| **Widget Bilancio** (PaginaIntera + Home) | Elenco bilanci raggruppati per anno, cerca e filtri | AF §3.1.3: 2 varianti (Tab.20-21), filtri su tipologia e data | Implementato. Recap GAP #25 (Archivio Bilanci): chiuso, inserito in AF | 🟢 |
| **Widget Comunicato** (PaginaIntera + FasciaColonne + FasciaBinario) | 3 varianti listing, filtri per tipologia/data, price sensitive | AF §3.1.3: 3 varianti dettagliate (Tab.22-27). Subtitle aggiunto (Recap #30) | Implementato. Open Points: rivisti in SAL 2025-09-05, tags inseriti, chips price sensitive presenti. **Pubblicazione semplificata**: Recap GAP #16 APERTO (owner Reply) | 🟡 |
| **Widget EventiEducazione** | Elenco eventi edu con filtri zona/data/regione | AF: marcato **Fuori perimetro** | **Fuori perimetro** nell'AF. Tuttavia il verticale Education è stato completato come hub tematico con iframe (bypass scroll via postMessage). Widget specifico non implementato | ⬜ |
| **Widget Dicono di Noi** (Main + Media) | 2 varianti: elenco completo Stampa/TV + versione media | AF §3.1.3: 2 varianti (Tab.30-31). Recap GAP: tipo visualizzazione card/elenco aggiunto | Implementato. Tipo visualizzazione (card vs elenco) operativo | 🟢 |
| **Widget Evento** (PaginaIntera + Media) | 2 varianti: elenco completo + ultimi 4 | AF §3.1.3: (Tab.32-33) | Implementato | 🟢 |
| **Widget Presentazioni** | Contenuti organizzati per anno, accordion aperta per anno recente | AF §3.1.3: (Tab.34). Recap GAP #27: **"Non in SP1 né SP2 — manca Figma e Kit"** | **Non implementato nel kit HTML.** Mancano sia il design Figma sia il componente kit. Chiuso nel tracker ma di fatto non rilasciato | 🔴 |
| **Widget Internal Dealing** | Dati finanziari | AF §3.1.3: Tab.45 con campi definiti | Presente nel sito, alimentazione dedicata | 🟢 |

---

## 6. Card e CTA

### 6.1 Varianti Card

| Tipo Card | RU lug25 | AF Draft5 | Kit HTML | Verdetto |
|:----------|:---------|:----------|:---------|:---------|
| **Card simple — text** | Titolo, testo, CTA opzionale | AF §3.1.3: confermata come "Card Base - Text" | `card-simple` in kit — completa | 🟢 |
| **Card simple — graphic** | Immagine laterale, titolo, testo, CTA, data/top-label | AF: confermata come "Card Base - Picture" | `card-simple` con immagine — completa | 🟢 |
| **Card picture** | Immagine principale, dimensioni definite | AF: confermata | `card-picture` in kit — completa | 🟢 |
| **Card portrait** | Immagine verticale, nome, ruolo, CTA | AF: confermata. Open Point #5: nuovo formato 9x10 rilasciato | `card-portrait` in kit — completa. Formato 9x10 operativo | 🟢 |
| **Card reactive** | Immagine scala proporzionalmente entrambe le dimensioni | AF: confermata | `card-reactive` in kit — completa | 🟢 |
| **Card icon** | Icona/valore numerico prominente, testo breve | AF: confermata | `card-icon` in kit — completa | 🟢 |
| **Card logo** | Logo centrale, label/link opzionali | AF: confermata | `card-logo` in kit — completa | 🟢 |
| **Card mini** | **Non in RU.** Nuova richiesta emersa durante sviluppo | Recap GAP #11: "Nuovo inserimento, non presente nella versione precedente. Serve rilascio Figma e UI Kit." Stato: **APERTO** | **Non nel kit HTML, non nel Figma.** Uso esclusivo per cardine menu. Da verificare in collaudo grafico | 🔴 **APERTO** |

### 6.2 CTA — Copertura Moduli

Dalla mappatura `CTA nei moduli Hugo.xlsx`, 49 moduli censiti. Tutti i moduli con CTA supportano:
- **6 tipi**: primary, primary-accent, primary-basic, secondary, tertiary, link
- **6 icone**: nessuna, allegato, calendario, download, freccia destra, play

**Desiderata non ancora soddisfatte** (dalla colonna "Desiderata" dell'xlsx):
- **Descrizione**: deve poter inserire più di una CTA (attualmente solo 1)
- **Modale**: dare possibilità di almeno un'altra CTA
- **Card portrait**: non è possibile modificare stile link né icona

Open Point #33 (Scelta tipologia e icons CTA) completato 2026-03-09. Open Point #35 (SVG per CTA) completato 2026-03-11.

---

## 7. Funzionalità Cross-Site

| Funzionalità | RU lug25 | AF Draft5 | Implementazione | Verdetto |
|:-------------|:---------|:----------|:----------------|:---------|
| **Multilingua IT+EN** | Navigazione speculare, root `/it/` e `/en/`, switch in header, struttura scalabile | AF §3.6: Sprint 1. Recap GAP #22: **"Facilitatore multilingua in analisi tecnica con Reply. KO tecnico di prodotto CMS."** Stato: **APERTO** | Struttura `/it/`+`/en/` operativa. Plugin/script Reply attivo. **Problemi residui**: redirect 302 vs 301 (Open Point #34, APERTO, owner SOM Produzione). Facilitatore editoriale per navigazione tra lingue **non disponibile** (KO tecnico CMS) | 🟡 |
| **Ricerca avanzata** | Campo header, autocomplete, pagina risultati con filtri (area/tipologia/data/ordine), paginazione, correlati, messaggio 0 risultati | AF §3.5: Sprint 3. Tab.46 struttura pagina. Tab.47-48 modello dati. Filtro tipo file: "agirà esclusivamente sul set dei dati" (Recap GAP #0) | FE pagina risultati implementato. Highlight query (#21) completato. Error page (#13) completata. **Cerca widget applicativi** (Bilanci, Comunicati, etc. via Noovle): **Open Point #16, APERTO, in attesa di Noovle** | 🔴 |
| **SEO** | Tag title/meta description, URL semantici/vanity, schema markup, GA, GSC | AF: confermato, redirect con nuova architettura (Recap GAP #3) | Tag SEO implementati. H1 gestito per SEO compliance (#6 Open Points). **Redirect 301 vs 302**: Open Point #34 ancora aperto (owner SOM Produzione) | 🟡 |
| **Video** | Player custom CDN, embed YouTube/Vimeo/social, modale, og:video | AF §3.2: Modulo Video Sprint 1. Recap GAP #1: "accettate solo sorgenti YouTube e interne a Poste" | Implementato. Video in modale operativo (#32 completato). **Limitazione**: Vimeo e social embed esclusi — solo YouTube e interni | 🟡 **DEROGA** |
| **Social-media ready** | Open Graph, Twitter Card, og:video, immagini 1200×630 | Recap GAP #2: "Media tag presenti, ma non immagini ottimizzate né video/multimediali con supporto tag social" | og tags presenti. **Immagini non ottimizzate** per social. og:video non implementato | 🟡 |
| **Infografiche** | Integrazione servizi esterni (Flourish/Canva) | AF §3.3.2: Plugin grafici/diagrammi marcato **Fuori perimetro**. ECharts iniettato dinamicamente da CMS | ECharts operativo con gestione valori assoluti/percentuali (#22) e formato lingua (#23). **Bug noto**: mancato rendering in container chiusi (accordion). **Cartina**: slegata da ECharts, componente standalone. **A11y infografiche**: fuori perimetro | 🟡 |
| **Accessibilità WCAG 2.1 AA** | Requisito trasversale obbligatorio | AF: non trattata come sezione dedicata | Segnalazioni a11y aperte: breadcrumb, footer, intro (hover CTA su sfondo scuro), menu (WAI-ARIA), cartina (focus/interazione). Implementazione parziale — necessario audit dedicato | 🟡 |
| **Crawler posizioni aperte** | — (non esplicito in RU) | AF §3.3.3: marcato **Fuori perimetro** | Non implementato | ⬜ |

---

## 8. Design Tokens — Figma vs Codice

Delta documentato nel core_knowledge (`naming-concordance.md`, `design-tokens.md`):

| Token | Figma | Codice SCSS | Gap |
|:------|:------|:------------|:----|
| **Colore primario** | `atom-button/surface/primary` → `#00297a` (navy) | `$color_primary_25` → `#03338f` | 🟡 **Delta cromatico** |
| **Bottone default size** | Default = 38px, Large = 46px | `.btn` nativo = 46px, `.btn-sm` = 38px | 🟡 **Inversione naming** |
| **Ghost button** | `primary-transparent` | `.btn-tertiary` (SCSS) / `.btn-secondary` per outline nativo BS | 🟡 **Semantic gap** |
| **Griglia fasce card** | Frame Figma su **10 colonne** (layout boxed) | Hugo hardcoded default su **12 colonne** | 🟡 **Config CMS pendente** |

Il delta Figma↔Codice è documentato in `naming-concordance.md` con mappatura bidirezionale completa. Il gap è **strutturale e noto** — non rappresenta un difetto di implementazione ma una divergenza tra le due source of truth.

---

## 9. Open Points ancora aperti

Estratto da `135479 Open Points SAL Corporate.xlsx` — punti **senza data di completamento** al 09/04/2026:

| # | Data | Descrizione | Tipo | Owner | Note |
|:--|:-----|:------------|:-----|:------|:-----|
| 16 | 2026-01-21 | **Cerca widgets** (Bilanci, Comunicati via Noovle) | Sviluppo | CAP/Noovle | In attesa di risposta da Noovle |
| 25 | 2026-02-11 | **Description/"modulo contenitore"** per gestione multipla di asset e grafici | CR | COM | Senza stato |
| 28 | 2026-02-11 | **Punto elenco con link/documenti**: stili editor dedicati | CR | COM | In attesa dello stile da progettazione |
| 29 | 2026-02-13 | **Edufin come sottodominio** di posteitaliane | CR | CAP/SOM | **Attività stoppata** |
| 34 | 2026-03-04 | **Redirect 301 vs 302** in produzione | Sviluppo | SOM Produzione | Senza stato |

Estratto da `Recap modifiche RU V2.0 — GAP Req-AF-Svil` — stati **APERTO** o **BLOCCATO**:

| Elemento | Stato | Dettaglio |
|:---------|:------|:----------|
| Header (main opzionale) | APERTO | Non possibile tecnicamente in questa fase |
| Card (card mini) | APERTO | Manca UI Kit e Figma; da verificare in collaudo grafico |
| Footer (configurazione ridotta) | APERTO | 2 opzionali + 1 obbligatorio da rendere disponibile |
| Comunicati Stampa (pubblicazione semplificata) | APERTO | Owner Reply |
| Facilitatore Multilingua | APERTO | KO tecnico prodotto CMS; owner Reply |
| Modale (evoluzione) | BLOCCATO | Serve consulto lato CMS |

---

## 10. Segnalazioni Grafiche aperte

Fonte: `20260311_Segnalazioni_grafiche_Corporate.xlsx` — **37 aperte**, 2 fixed.

### Per priorità

| Priorità | Count | Esempi chiave |
|:---------|------:|:--------------|
| **Alta** | 2 | Menu terzo livello: nome errato; Tabelle: copia-incolla non ripulito (TinyMCE) |
| **Media** | 3 | Menu: prima voce resta sottolineata; Menu contestuale mal formattato; Card carousel: larghezza incoerente |
| **Bassa** | 23 | A11y (breadcrumb, footer, menu ARIA, intro); spaziature; heading hierarchy; immagini fuori formato; caption-top mancante |
| **Non classificata** | 9 | Cartina non accessibile; breadcrumb anomale; asset CTA sovrapposta; grafico float errato |

### Pattern ricorrenti nelle segnalazioni

1. **Accessibilità**: 8+ segnalazioni su ARIA, screenreader, contrasto, focus — nessuna bloccante ma cumulativamente significative per conformità WCAG 2.1 AA
2. **Heading hierarchy**: titolazioni in accordion e comunicati non scalate correttamente
3. **Layout 10 vs 12 colonne**: timeline e contenuti post-carousel non incolonnati come da progettazione
4. **TinyMCE**: stili non ripuliti al copia-incolla, caption-top manuale

---

## 11. Matrice di Rischio

| Rischio | Impatto | Probabilità | Mitigazione |
|:--------|:--------|:------------|:------------|
| 🔴 **Cerca widget (Noovle)** | Alto — funzionalità core non operativa | Alta — dipendenza esterna senza data | Escalation su Noovle; FE pronto, serve solo integrazione BE |
| 🔴 **Widget Presentazioni** | Medio — sezione investor relations incompleta | Alta — manca sia Figma che kit | Richiedere priorità a progettazione per rilascio design |
| 🔴 **Card mini** | Basso — uso esclusivo menu | Media — manca Figma e kit | Valutare se necessaria o gestibile con card esistenti |
| 🟡 **Redirect 301 vs 302** | Alto — penalizzazione SEO | Media — owner SOM Produzione non ha risposto | Sollecitare SOM; verificare stato redirect attuali |
| 🟡 **Facilitatore multilingua** | Medio — overhead editoriale | Alta — KO tecnico CMS | Workaround manuale; valutare in roadmap CMS successiva |
| 🟡 **A11y WCAG 2.1 AA** | Alto — requisito legale/normativo | Media — 8+ segnalazioni aperte | Audit dedicato; prioritizzare ARIA e contrasto |
| 🟡 **Masonry v2** (video, categorie, click) | Basso — v1 funzionale | Bassa — in roadmap Sprint 2 | Pianificare in sprint successivo |
| 🟡 **Griglia 10 vs 12 col** | Medio — coerenza visiva | Bassa — fix configurazione CMS | Config change in Hugo, non richiede sviluppo FE |

---

## Conclusioni

Il progetto ha una **copertura funzionale solida** sulla quasi totalità dei requisiti RU v4.1. I gap critici si concentrano su:

1. **Dipendenze esterne bloccanti**: Noovle (cerca), Reply (multilingua, pubblicazione semplificata, modale evoluta)
2. **Lacune di design**: Widget Presentazioni e Card mini senza Figma/Kit
3. **Conformità normativa**: WCAG 2.1 AA richiede un audit sistematico — le segnalazioni indicano gap puntuali ma diffusi

La maggior parte dei gap tra RU e AF è stata formalmente tracciata nel "Recap modifiche" e gestita con stati CHIUSO/APERTO. I gap rimanenti sono prevalentemente di **integrazione terze parti** e **rifinitura grafica**, non di struttura o design system.
