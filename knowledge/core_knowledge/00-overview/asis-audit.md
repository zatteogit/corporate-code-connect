---
chapter: "00-overview/asis-audit"
title: "As-Is Audit — www.posteitaliane.it (produzione attuale)"
status: complete
priority: high
last-updated: "2026-04-03"
source: "Navigazione diretta su https://www.posteitaliane.it — 03/04/2026"
note: "Sito WCS di produzione attuale, pre-restyling Hugo. Documento di riferimento per isofunzionalità."
---

## Sommario

Audit del sito **attuale** di produzione `www.posteitaliane.it` eseguito il 2026-04-03. Copre: stack tecnico, struttura header/footer, menu di navigazione, layout delle pagine, componenti chiave, tipologie di moduli e pagine campione visitate. Documento di riferimento per garantire **isofunzionalità** nel restyling Hugo.

---

## Table of Contents

- [Stack Tecnico](#stack-tecnico)
- [Struttura Header](#struttura-header)
- [Menu Principale](#menu-principale)
- [Struttura Footer](#struttura-footer)
- [Homepage — Layout e Moduli](#homepage--layout-e-moduli)
- [Pagine Campione Visitate](#pagine-campione-visitate)
- [Componenti Chiave](#componenti-chiave)
- [Pattern URL](#pattern-url)
- [Delta As-Is vs Nuovo DS](#delta-as-is-vs-nuovo-ds)

---

## Stack Tecnico

| Layer | Tecnologia | Note |
|-------|-----------|------|
| **CMS** | Oracle WebCenter Sites (WCS) | Indiziato dai pattern URL (`posteitalianeinfo-[ID].html`) e dalle classi CSS dei widget |
| **CSS Framework** | Bootstrap (versione legacy) | Non Bootstrap 5 — versione precedente con classi e strutture datate |
| **JavaScript** | jQuery **1.12.4** | Versione datata, usata per la maggior parte delle interazioni e plugin |
| **Bootstrap JS** | Incluso | Per modal, dropdown, tab |
| **Font principale** | **Texta** (sans-serif) | Diverso dal nuovo DS che usa **Inter** |
| **Responsive** | Sì | Adattamenti mobile via Bootstrap grid |
| **Lingua** | IT + EN | Switch in header |

> ⚠️ **Delta critico:** il nuovo DS abbandona jQuery (→ Vanilla JS), aggiorna Bootstrap a v5, e sostituisce Texta con Inter.

---

## Struttura Header

### Layout visivo osservato

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [PRIVATI] [BUSINESS ▾] [PREMIUM] [POSTE ITALIANE (active)] [TG Poste]  ENGLISH │  ← Top bar / fedbar
├──────────────────────────────────────────────────────────────────────────────┤
│ [Logo Poste Italiane]  AZIENDA  INVESTITORI  GOVERNANCE  MEDIA              │
│                        CONTRATTI TRASPARENTI  SOSTENIBILITÀ  CARRIERE  [🔍] │  ← Main nav + cerca
└──────────────────────────────────────────────────────────────────────────────┘
```

### Top Bar (Fedbar)
- 5 voci: **Privati** / **Business** (con dropdown) / **Premium** / **Poste Italiane** (active su corporate) / **TG Poste** (logo)
- A destra: switch lingua **ENGLISH**
- Business apre un drawer/dropdown separato

### Main Header
- **Logo** Poste Italiane — a sinistra, cliccabile
- **Menu principale** orizzontale — voci L1 in uppercase
- **Ricerca** — icona lente a destra, attiva overlay di ricerca (input + close btn)
- L'header **non è sticky** nella versione as-is (o lo è solo parzialmente)

---

## Menu Principale

### Voci L1 (7 sezioni — identiche al nuovo DS)

| # | Voce | URL tipico |
|---|------|-----------|
| 1 | **Azienda** | `/it/azienda.html` |
| 2 | **Investitori** | `/it/investitori.html` |
| 3 | **Governance** | `/it/governance.html` |
| 4 | **Media** | `/it/media.html` |
| 5 | **Contratti Trasparenti** | `/it/contratti-trasparenti.html` |
| 6 | **Sostenibilità** | `/it/sostenibilita.html` |
| 7 | **Carriere** | `/it/carriere.html` |

> ✅ **Continuità:** le 7 voci L1 sono **identiche** al nuovo DS. L'architettura informativa principale è confermata isofunzionale.

### Navigazione secondaria
- Menu a tendina (dropdown) al passaggio del mouse su ogni voce L1
- Struttura flat (L1 → L2 diretti, non drilldown a 3 layer come il nuovo DS)
- Il nuovo DS introduce il pattern **drilldown a 3 layer** (panel animato) — discontinuità rispetto all'as-is

### Ricerca
- Attivata da icona lente nell'header
- **Pattern as-is:** overlay bar a comparsa che copre l'intero menu orizzontale
- Campo input `placeholder="Cerca nel sito"` + btn invia + btn chiudi
- **Nel nuovo DS:** search integrata nella navbar + pagina risultati dedicata con filtri avanzati (Noovle)

---

## Struttura Footer

Structure osservata dal DOM:

| Sezione | Contenuto |
|---------|-----------|
| **Area logo e social** | Logo Poste Italiane + link ai canali social (Facebook, Twitter/X, LinkedIn, YouTube, Instagram) con label "Seguici su" |
| **Area informazioni societarie** | Denominazione legale, sede, P.IVA, capitale sociale, CCIAA |
| **Area link utili** | Link policy (Privacy, Cookie, Accessibilità), link lingue |
| **Badge certificazioni** | Loghi Top Employer e altri riconoscimenti istituzionali |
| **Area colore** | Sfondo bianco + fascia gialla (colore brand accent) in basso |

---

## Homepage — Layout e Moduli

La homepage segue un layout a **blocchi verticali** (moduli sequenziali). Struttura dall'alto in basso:

| # | Modulo | Tipo | Note |
|---|--------|------|------|
| 1 | **Header** | Fisso/sticky | Top bar + main nav |
| 2 | **Hero Slider** | Carousel full-width | Immagine/gradiente + titolo H1 grande + CTA gialla. Es: OPA TIM. Nessun testo alternativo rilevante da mobile |
| 3 | **Chi siamo** | Testo centrato | Titolo H2 blu + paragrafo descrittivo. Layout a colonna singola centrata |
| 4 | **Stock Ticker PST** | Widget real-time | Quotazione in tempo reale del titolo Poste (PST). Probabilmente iframe o widget JS |
| 5 | **Calendario / Timeline** | Widget interattivo | Prossime date chiave finanziarie. Link "Mostra tutti" |
| 6 | **News & Comunicati** | Slider card | Carousel orizzontale di card con anteprima comunicati stampa |
| 7 | **In evidenza** | Card grid statica | Link rapidi (es. Lavorare in Poste, Top Employer) |
| 8 | **Footer** | Fisso | Logo + social + dati societari + badge |

### Stile visivo homepage as-is
- Palette: **blu scuro** (header/hero) + **giallo** (CTA principali) + **bianco** (sfondo contenuto)
- Tipografia: Texta, uppercase per le etichette di menu
- CTA principale: bottone rettangolare, sfondo giallo, testo scuro (invertito rispetto al nuovo DS dove il giallo è l'accent e il primario è il blu)

---

## Pagine Campione Visitate

### `/it/azienda.html` — Sub-home Azienda

**Layout:**
- Hero banner dedicato alla sezione (immagine + titolo)
- Breadcrumb: `Poste Italiane / Azienda`
- Navigazione contestuale secondaria (dropdown o aside con link alle sottosezioni)

**Componenti:**
- **KPI Highlight:** modulo con numeri grandi (Ricavi, Utile netto, ecc.) — stile grafico molto specifico
- **Card Grid:** griglia di card quadrate con icone o immagini per le sotto-sezioni (Chi siamo, Organizzazione, Manager, ecc.)

---

### `/it/investitori.html` — Sub-home Investitori

**Componenti chiave:**
- **Tabs Module:** alternava tra "Comunicati stampa", "Bilanci e relazioni", "Risultati" senza reload
- **Elenco documenti PDF:** liste strutturate di file scaricabili con icona, titolo, peso
- **Widget Borsa:** quotazione PST embedded

---

### `/it/media.html` — Sub-home Media

**Componenti chiave:**
- **Filter/Tab navigation:** navigazione secondaria per filtrare (Comunicati, News, Rassegna stampa, Video, Foto)
- **Article Cards:** card verticali con Immagine + Data + Tag categorico + Titolo breve

---

### Pagina foglia Comunicato Stampa

**URL pattern:** `/it/comunicati/posteitalianeinfo-[ID].html`

**Layout:**
- Colonna singola centrata
- Breadcrumb presente
- Struttura: Titolo (H1), sottotitolo con Luogo + Data, Corpo testo, sezione finale contatti (Investor Relations, Media Relations), link a documenti PDF allegati

---

## Componenti Chiave

| Componente | Uso as-is | Delta con nuovo DS |
|-----------|-----------|-------------------|
| **Hero Slider** | Carousel full-width con img+titolo+CTA | → `module-intro concept-photo module-overlay` nel nuovo DS |
| **Card comunicato** | img + data + tag + titolo | → `card-simple-comunicato-01.shtml` nel nuovo DS |
| **Card KPI/numeri** | Numeri grandi + label | → `card-icon` nel nuovo DS |
| **Tabs** | Bootstrap tabs per sezioni Investitori | → Mantenuto come pattern, aggiornato BS5 |
| **Elenco PDF** | List con icona download | → `card-download` nel nuovo DS |
| **Timeline** | Lista cronologica eventi storici | → `timeline` modulo nel nuovo DS |
| **Widget PST** | Real-time quotazione, probabilmente iframe | → Iframe Teleborsa (in discussione in SAL) |
| **Widget Calendario** | Date eventi finanziari | → Angular widget nel nuovo DS (Noovle) |
| **Accordion** | FAQ / contenuti espandibili | → `accordion` nel nuovo DS (con fix bug icona) |
| **Navigazione spalla** | Menu contestuale nelle foglie | → `panel-menu drilldown-layer` nel nuovo DS |
| **Footer social** | Link ai canali social | → `top-footer` (facoltativo) nel nuovo DS |
| **Ricerca** | Overlay inline nell'header | → Soluzione Noovle dedicata con pagina risultati |

---

## Pattern URL

### As-is (WCS)
```
/it/home.html
/it/azienda.html
/it/{sezione}/{pagina}.html
/it/comunicati/posteitalianeinfo-[ID].html     ← comunicati
/it/investitori/azionisti/assemblee.html        ← foglie profonde
```

### Nuovo DS (Hugo)
```
/it/                                            ← homepage
/it/{sezione}/                                  ← sub-home
/it/{sezione}/{pagina}/                         ← foglia L2
/it/{sezione}/{sotto-sezione}/{pagina}/         ← foglia L3
/it/media/comunicati/{slug}/                    ← comunicati (slug editoriale)
```

> ⚠️ **Redirect:** il passaggio da URL `.html` WCS a URL semantici Hugo richiede una mappatura redirect (301). Al 09/03/2026 alcuni redirect risultano 302 invece di 301 — problema SEO attivo.

---

## Delta As-Is vs Nuovo DS

| Area | As-Is (WCS) | Nuovo DS (Hugo) | Impatto |
|------|------------|-----------------|---------|
| **Font** | Texta | Inter | Tutte le pagine vanno rifatte |
| **JS** | jQuery 1.12.4 | Vanilla JS | Tutti i plugin jQuery vanno riscritti |
| **Bootstrap** | Legacy (v3 o v4) | Bootstrap 5 | Classi CSS diverse (es. `d-flex`, naming utility) |
| **Menu** | Dropdown flat hover | Drilldown a 3 layer animato | Nuova UX navigazione |
| **Ricerca** | Overlay inline | Engine Noovle con pagina dedicata e filtri | Funzionalità molto più ricca |
| **URL** | `.html` WCS | Slug semantici `/it/sezione/pagina/` | Redirect massiccio (301) |
| **CMS** | Oracle WCS | Hugo (headless) | Workflow redazionale completamente diverso |
| **Widget finanziari** | Probabilmente jQuery/iframe | Angular (Web Components) + Noovle | Migrazione tecnologica |
| **Grafici** | Plugin jQuery o immagini | Apache ECharts | Nuova libreria |
| **Timeline** | Lista HTML custom | `timeline` modulo Hugo | Isofunzionale — struttura diversa |
| **Accessibilità** | Non WCAG 2.1 AA | WCAG 2.1 AA obbligatoria | Interventi su ogni componente |

---

*Audit Kipi — sito di produzione posteitaliane.it — 2026-04-03. Non distribuire senza autorizzazione.*
