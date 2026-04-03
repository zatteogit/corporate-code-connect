# SAL Redesign Corporate — Estratto strutturato (ott 2025 – gen 2026)

**Fonti:**
- `20251010 - SAL Restyling Corporate - Editoriale.pptx`
- `20251029 - Corporate - redesign - stato di avanzamento.pptx`
- `20251119 - Corporate - redesign - stato di avanzamento.pptx`
- `20251127 - Corporate - redesign - stato di avanzamento.pptx`
- `20251204 - Corporate - redesign - stato di avanzamento.pptx`
- `20260107 - Corporate - redesign - stato di avanzamento.pptx`
- `20260121 - Corporate - redesign - stato di avanzamento.pptx`
- `20260128 - Corporate - redesign - stato di avanzamento.pptx`
- `SAL_Restyling_Corporate_2025-2026.pptx` (documento di setup aprile 2025)

**Classificazione Kipi:** SAL di progetto — stato avanzamento, decisioni tecniche, open point
**Processato:** 2026-04-03

---

## 1. Obiettivi e Driver di Progetto

*(da SAL_Restyling_Corporate_2025-2026.pptx — aprile 2025)*

### Obiettivi
- Ridefinire la comunicazione visiva in linea con i trend di riferimento
- Rendere l'esperienza più semplice, chiara ed esplorativa
- Valorizzare: ricerca talenti, progetti per il territorio, sostenibilità
- Soddisfare WCAG 2.1 per fruibilità senza limitazioni
- Approccio **mobile-first**

### Driver tecnologici
- Framework: **Bootstrap 5** (Flexbox, CSS Grid, SASS precompilato)
- jQuery **abbandonato** → **Vanilla JS**
- CMS: **Hugo** (nuovo)
- Design: modulare, orientato al riuso dei componenti
- SEO: ottimizzazione architettura informativa
- Navigazione: integrazione con **navigazione federata**
- Linea guida HTML: codice su standard recenti + best practice, corredata da documentazione con esempi

### Assunzioni di piano
- Il piano **non include** la revisione delle applicazioni, dei verticali e delle pagine applicative
- Le pagine applicative saranno riviste in base agli asset/template/plugin disponibili sul nuovo CMS
- **Nessuna contingency** prevista nel piano (tempi sfidanti)

---

## 2. Timeline e Milestone Principali

| Data | Milestone |
|------|-----------|
| 17/06/2025 | QA + Kit-html: 1° rilascio ufficiale |
| 15/07/2025 | Review moduli + Kit-html: anticipo menu |
| 13/10/2025 | Kit-html: 2° rilascio |
| 17/11/2025 | Passaggio in Collaudo + Inizio contribuzione editoriale (TBC) |
| nov–dic 2025 | Training editoriale in ambiente di produzione |
| gen 2026 | Contribuzione in corso (50% al 21/01) |
| fine gen 2026 | Previsto passaggio in produzione (multilingua + URL /it) |
| 09/02/2026 | Previsto rilascio applicativi/servizi Noovle (Cerca + widget) |

**Fasi ambiente:** Sviluppo → Collaudo (Col) → Certificazione (Cert) → Business Simulation (BS) → Produzione

---

## 3. Gruppi di Lavoro e Attori

| Sigla/Ruolo | Descrizione |
|-------------|-------------|
| COM/DM | Comunicazione / Digital Media — team cliente |
| DTO | Development & Technology Operations — team tecnico (Reply) |
| Gruppo Markup | Team kit HTML (CSS/JS, QA del kit) |
| Gruppo UI | Team progettazione/grafica Figma |
| Gruppo Editoriale | Team contribuzione contenuti nel CMS |
| Noovle | Fornitore del motore di ricerca |
| Beolchi / Gibiino | Referenti DTO per funzionalità Cerca |
| Cattapan | Referente Capgemini |
| Accoroni | Referente asset grafici (COM) |

---

## 4. Decisioni Tecniche Chiave

### 4.1 Gestione Multilingua (ITA/ENG)
- **Problema:** nessuna data disponibilità iniziale; bloccante per contribuzione EN
- **Soluzione adottata (19/11/2025):** script di "conversione" che replica struttura e moduli creando correlazioni tra pagine IT e EN; eseguibile on-demand sulla singola pagina
- **Scelte redazionali:** veicolate al gruppo Reply (DTO)
- **Stato gen 2026:** rilasciato in collaudo; passaggio in produzione previsto fine gennaio 2026
- **Problema retroattività:** necessario coprire le pagine già contribuite con gestione /it retroattiva

### 4.2 Gestione URL — suffisso `/it`
- **Decisione:** presenza del suffisso `/it` confermata dal gruppo editoriale
- **Implementazione:** configurabile lato DTO; installazione su collaudo testata e funzionante (link aggiornati anche nei tiny editor)
- **Retroattività:** richiesta esplicitamente per le pagine già contribuite

### 4.3 Funzionalità "Cerca" (Noovle)
- Sviluppo concluso, ma **problemi contrattuali e di integrazione** con Noovle
- Installata su collaudo: cerca globale + cerca comunicato ✓; pagine presentazioni bilanci/dicono di noi ✗ (ancora in corso a dic 2025)
- **Problemi indicizzazione** su collaudo (persistono a gen 2026)
- Soluzione accelerata: uso crawler di collaudo puntato su preview/produzione per Business Simulation (evitare nuova installazione in prod con tempi lunghi)
- **Scadenza prevista:** rilascio entro 09/02/2026
- Documento "Evoluzione Ricerca Corporate con ausilio AI" consegnato a DTO; stima economica ricevuta

### 4.4 Grafici — Libreria Apache ECharts
- **Libreria adottata:** [Apache ECharts](https://echarts.apache.org/) — sostituisce libreria precedente
- Adeguamento stilistico richiesto: gestione palette e possibilità di sovrascrittura
- Accessibilità: DTO conferma buon esito verifiche (su sollecito DM)
- **Cartina geografica:** svincolata dalla gestione grafici (gestita separatamente)
- Fornito Figma per adeguamento grafici

### 4.5 Pagine Non in Perimetro
- Applicazione **look & feel ibrido**: nuovo header/footer + vecchio corpo pagina
- **WCS (vecchio CMS):** per le pagine che rimangono su WCS, possibilità di mantenere autonomia nelle pubblicazioni (senza staticizzarle) — in fase di analisi
- Disattivazione workflow WCS in produzione potrebbe causare problemi su aree specifiche (es. area immobiliare) → necessario test completo

### 4.6 Footer — Doppio Template
- Richiesta gestione **doppio template per il footer**: in progress a gennaio 2026

### 4.7 Iframe Teleborsa (indice di borsa)
- Progettazione Figma inviata a DTO
- Aggiornamento iframe richiesto; in attesa di riscontro DTO/Teleborsa

### 4.8 Redirects
- In valutazione gestione redirect tramite "provenienza" (vecchio CMS) per evitare lista estesa di URL specifiche

### 4.9 DB Comunicati
- **DTO conferma non fattibilità tecnica** a seguito di analisi interne — definitivo

### 4.10 Tipografia
- Aggiornamento tipografico **in analisi** (dicembre 2025 → gennaio 2026)
- Test tipografico in predisposizione (Gruppo Markup)
- Demo tipografia eseguita; predisposizione aggiornamenti asset a valle

---

## 5. Stato per Area/Sezione Sito

### 5.1 Contribuzione editoriale (al 21/01/2026)
- **Progress complessivo: 50%**
- **Aree completate:** Comunicati stampa
- **Work in progress:** Homepage, Pagine foglia, Pagina esemplificativa Liv 1, Pagina esemplificativa Liv 2
- **Training completato** (dicembre 2025)

### 5.2 Progettazioni UI chiuse (al gen 2026)
- Homepage ✓
- Foglia Chi Siamo ✓
- Sub Sostenibilità ✓
- Area Casina Poste ✓ (approfondimenti in corso)
- Area Storie di Poste ✓
- Area Sponsorizzazioni ✓
- Area Polis ✓ (update in progress)
- Vetrina Immobiliare — in chiusura

### 5.3 Aree in studio / aperte
- **Area Educational:** in studio come site separato; seconda stima economica DTO ricevuta ma non modulare; in attesa chiarimenti; incontri dedicati pianificati
- **Storia di Poste:** da approfondire lato progettazione
- **Immobiliare:** include parte gestita esternamente e funnel di contatto; necessario test WCS
- **Polis:** progettazione pronta con aggiornamenti in corso

### 5.4 Asset grafici
- Setup repository asset grafici in corso (@Accoroni + gruppo progettazione)
- Produzione immagini in progress

---

## 6. Open Point Ricorrenti (tracciati nei SAL)

| Topic | Prima citazione | Stato al 28/01/2026 |
|-------|----------------|---------------------|
| Multilingua ITA/EN | ott 2025 | Passaggio prod fine gen 2026 |
| Funzionalità Cerca (Noovle) | ott 2025 | Rilascio previsto 09/02 |
| Ambienti (pre-prod) | ott 2025 | Ancora TBD |
| Area Educational | nov 2025 | Seconda stima, non modulare |
| Grafici (ECharts) | nov 2025 | ✓ Integrata, accessibilità OK |
| Redirects | ott 2025 | In valutazione |
| Iframe Teleborsa | nov 2025 | Figma inviata, attesa riscontro |
| Doppio footer template | nov 2025 | In progress |
| URL /it | nov 2025 | ✓ Su collaudo, attesa prod |
| Infografiche accessibili | nov 2025 | In approfondimento |
| WCS autonomia pubblicazione | gen 2026 | In analisi |

---

## 7. Metriche di Contribuzione

- **Volume:** 1.000+ pagine + documentazione
- **Risorse:** 2 persone full-time sul porting
- **Durata:** 4 mesi di contribuzione editoriale
- **Blocchi:** 3 blocchi editoriali + extra blocco (on demand)

---

## 8. Mappatura Core-Knowledge

| Contenuto estratto | Capitolo target |
|-------------------|----------------|
| Obiettivi, driver, stack tecnologico | `00-overview/project-overview.md` — append sezione "Contesto progetto" |
| Timeline milestone | `00-overview/project-overview.md` — append sezione "Timeline" |
| Bootstrap 5, Vanilla JS, Hugo CMS, ECharts | `00-overview/project-overview.md` + `05-assets/javascript.md` |
| Multilingua /it URL structure | `04-pages/page-types.md` + `02-layout/navigation.md` |
| Doppio template footer | `02-layout/footer.md` |
| Apache ECharts come libreria grafici | `05-assets/javascript.md` |
| Pagine in scope / out scope / look&feel ibrido | `04-pages/page-types.md` |
| Funzionalità Cerca Noovle | `00-overview/project-overview.md` |
| WCS e staticizzazione | `00-overview/project-overview.md` |

---

*Estratto Kipi — non distribuire senza autorizzazione*
