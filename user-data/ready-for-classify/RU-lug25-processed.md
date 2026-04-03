# RU Restyling posteitaliane.it — Estratto Strutturato
**Fonte:** RU_Restyling sito corporate posteitaliane.it lug25.docx
**Versione:** 4.1 — 17/07/2025 ← **versione ufficiale condivisa col gruppo di lavoro**
**Codice iniziativa:** PRJ0038340 / GoTo: 135479
**Autori:** Matteo Sgambato, Andrea Meriggioli, Gianluca Vicini, Cristina Pantaleo (COM/DM)
**Approvazione:** Luigi Midolo (COM/DM)
**Classificazione Kipi:** Requisiti Utente — ufficiale
**Processato:** 2026-04-03

---

## 1. Descrizione del Progetto

Restyling del sito corporate **posteitaliane.it** con obiettivi:
- Ammodernamento UI/UX, allineamento alle tendenze design digitale
- Miglioramento accessibilità (**WCAG 2.1 AA**, Direttiva UE 2016/2102, UNI EN 301549:2018)
- Ottimizzazione SEO
- Coerenza brand con altri canali digitali Poste Italiane
- Isofunzionalità rispetto all'as-is (nessuna funzione esistente rimossa senza esplicita richiesta)
- **Massimo riuso di quanto sviluppato su Hugo per poste.it**

**Traffico attuale (2023):** 900 pagine, 4.8M visitatori unici (459k/mese), 7.2M visite, 11.9M pagine viste.

**CMS:** Hugo. **Framework:** Bootstrap 5. **62% utenti da mobile.**

---

## 2. Requisiti Generali

- Responsive su tutti i dispositivi (desktop, tablet, smartphone)
- Caricamento < 3 secondi
- Contenuti/asset UI diversificabili per dispositivo dove previsto
- Pubblicazione real-time o max 2 minuti di delay
- Accessibilità WCAG 2.1 livello AA
- Tutto ciò non trattato nel documento → isofunzionale all'as-is

---

## 3. Architettura Modulare (gerarchia)

```
Template
  └── Layout (struttura aree della pagina)
        └── Pagina (istanza concreta del template)
              └── Modulo (sezione dell'area contenuti)
                    └── Componente (unità base: testo, immagine, card…)
```

**Principio chiave: nessun elemento è obbligatorio se non esplicitamente indicato.**

### 3.1 Aree del Layout (fisse per tutti)

| Area | Presenza | Note |
|------|----------|------|
| Header | Fisso sempre | Barra federata + main header |
| Intro | Sempre presente | Breadcrumb, titolo, sottotitolo, CTA, hero, abstract |
| Contenuti | Centrale | 1 o 2 colonne (nav + principale, oppure principale + extra) |
| Prefooter | Opzionale | Fascia card o fascia visual |
| Footer | Fisso sempre | Top + main + bottom footer |

### 3.2 Tipologie di Layout

1. **Una sezione** (con/senza prefooter) → home, sub-home
2. **Due sezioni: nav + principale** (con/senza prefooter) → foglia con spalla sinistra
3. **Due sezioni: principale + extra** (con/senza prefooter) → foglia con spalla destra

---

## 4. Moduli per Area

### Header
- **Barra federata** (sempre presente): navigazione tra portali PI, stock PST, switch lingua
- **Main header** (può essere omesso per pagine legacy): logo, menu hamburger, ricerca

### Area Intro
- **Modulo intro** (istanza singola, sempre presente):
  - Breadcrumb (default tranne home)
  - Titolo pagina (sempre)
  - Sottotitolo (facoltativo, default sì)
  - CTA (facoltative, default no) — link interno/esterno, video, streaming; seconda CTA possibile
  - Immagine hero (facoltativa, default no)
  - Abstract (facoltativo, default no)
  - Varianti grafiche: Background (home/sub-home), Boxed (pagine foglia)

### Sezione Navigazione (solo layout 2-colonne)
- **Navigazione verticale** (singola, facoltativa): link pagine figlie, personalizzabile, evidenzia posizione corrente
- **Widget utility** (singola, facoltativa): contatto email, link personalizzabili
- **Link condivisione/download** (singola, facoltativa): share intent + social (LinkedIn, FB, X, Whatsapp), download PDF accessibile

### Sezione Principale
| Modulo | Istanze | Note |
|--------|---------|------|
| Intestazione | Multiple | Light/dark, con/senza separatore, caption facoltativa |
| Blocco di testo | Multiple | WYSIWYG, stili: lead/default/quote/in evidenza |
| Call-to-action | Multiple | Bottone personalizzabile, preset o custom sfondo/label/icona |
| Card | Multiple | Vedi § 5 |
| Fascia card (rows) | Multiple | Card su riga, colonna o binario (carousel se overflow) |
| Fascia card colonne | Multiple | 2-3 colonne con intestazione per colonna, paginazione a carousel |
| Tabella | Multiple | N colonne configurabile, header opzionale, overflow gestito |
| Media carousel | Multiple | Foto/video, autoplay off default, didascalie, thumbnail on/off, modale |
| Masonry gallery | Multiple | Foto/video layout masonry, click → modale, categorie, "mostra altri" |
| Modale | Multiple | Pop-in per foto/video/testi, chiusura con X o click esterno |
| Accordion | Multiple | Apertura alternativa (default) o indipendente, deep-link per accordion aperto |
| Fascia visual | Multiple | Ritmo visivo, varianti: layout/sfondo/titolo/CTA/card |
| Step verticali | Multiple | Linea verticale cronologica: titolo obbligatorio, data/desc/media facoltativi |
| Elenco link | Multiple | Colonne su desktop, verticale su mobile |
| iframe | Multiple | Contenuto embed |

### Sezione Extra
- **Widget foto** (singola): card portrait con immagine + didascalia
- **Widget utility** (singola): vedi sezione nav
- **Widget allegati/download** (singola): condivisione + download PDF

### Prefooter
- Fascia card (singola)
- Fascia visual (singola)

### Footer
- **Top footer** (facoltativo): logo PI, link social (personalizzabili)
- **Main footer** (facoltativo): informazioni societarie + link utili
- **Bottom footer** (sempre): copyright, link servizio (privacy, lingua EN)
- "Footer ridotto" possibile per pagine applicative (disabilitazione fasce facoltative)

---

## 5. Card — Varianti

| Tipo | Struttura | Uso tipico |
|------|-----------|-----------|
| **Card simple — text** | Titolo/sottotitolo/top-label, testo, CTA opzionale | Schede testuali, link PDF |
| **Card simple — graphic** | Immagine laterale (destra, fissa), titolo, testo, CTA, data/top-label opzionali | News, eventi, contenuti informativi |
| **Card picture** | Immagine principale (h definita, w variabile), titolo, testo, CTA, data/top-label; su mobile diventa verticale | Promozione contenuti con immagine prominente |
| **Card portrait** | Immagine verticale, testo/didascalia sotto (nome, ruolo), CTA opzionale | Team, testimonial, relatori |
| **Card reactive** | Come simple ma immagine scala proporzionalmente entrambe le dimensioni | Gallery card dove l'immagine non deve essere croppata |
| **Card icon** | Icona/immagine ridotta in primo piano, valore numerico o titolo prominente, testo breve | KPI, metriche, step con icona/numero |
| **Card logo** | Logo centrale, label/link opzionali | Partner, sponsor, riconoscimenti brand esterni |

**Principio:** ogni elemento della card è facoltativo.

---

## 6. Moduli Deprecati in v4.1

- **Tab verticali** → deprecato
- **Passi** → deprecato (sostituito da "Step verticali")
- **Widget allegati** → sostituito da "Link condivisione/download"

---

## 7. Funzionalità Cross-Site

- **Multilingua**: IT + EN in fase 1; struttura scalabile per altre lingue; gestione CMS centralizzata; switch in header
- **Ricerca avanzata**: campo in header, autocomplete, pagina risultati con: buca fissa, contatore, lista ordinata, filtri (area/tipologia/data/ordine), paginazione configurabile, area correlati, messaggio di cortesia se 0 risultati
- **Infografiche**: integrazione servizi esterni (es. Flourish/Canva)
- **SEO**: tag title/meta description, URL semantici/vanity, schema markup, Google Analytics, Google Search Console
- **Video**: player custom CDN, embed YouTube/Vimeo/social, modale, og:video
- **Social-media ready**: Open Graph, Twitter Card, og:video, immagini 1200×630px

---

## 8. Pagine Predefinite

| Template | Layout | Visual intro | Spalla |
|----------|--------|-------------|--------|
| Pagina 1 colonna (home/sub-home) | Una sezione | Background | — |
| Pagina foglia spalla sx | Due sezioni: nav + principale | Boxed | Sinistra (nav verticale) |
| Pagina foglia spalla dx | Due sezioni: principale + extra | Boxed | Destra (widget) |

---

## 9. Applicazioni ed Ecosistema

- **Applicazioni** (es. Whistleblowing): header/footer personalizzabili, accesso pre/post login
- **Minisiti** (es. Progetto Polis): identità propria, condividono header federato con corporate
- **Siti società del gruppo**: sotto cappello corporate, header semplificato condiviso
- **CMS-driven**: struttura menu generata automaticamente, personalizzabile editorialmente

---

## 10. Design Language System (DLS)

Dal documento RU (§ "Design Language System"):
> Il DLS include specifiche su colori, tipografia, icone e componenti dell'interfaccia utente. La palette di colori utilizza tonalità di **blu e giallo**, che riflettono l'identità del marchio. […] Le griglie grafiche e i diversi breakpoint sono ereditati dal framework scelto per l'implementazione, ovvero **Bootstrap 5**.

Figma di riferimento allegato: `https://www.figma.com/design/TsCKq704PWLBmc8mXPXHha/DLS-Library---Corporate-(241031)`
(nota: questo è il file DLS library originale; il file attivo del progetto è `UI-Library---Corporate`)

---

## 11. Modalità di Inserimento Contenuti nei Moduli

1. Editoriale tramite CMS (manuale)
2. File CSV/XLSX (import massivo)
3. Servizi/database (real-time, es. dati finanziari)
4. Mix: sorgente automatica + override editoriale

---

*Nota: documento classificato "ad uso interno" — non destinato a diffusione esterna senza autorizzazione.*
