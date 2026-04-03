# Mail Operativi Corporate — Estratto completo (gen–apr 2026)

**Fonti:** 338 file `.eml` in `user-data/mail/`
**Periodo:** gennaio 2026 – 2 aprile 2026
**Classificazione Kipi:** Thread operativi — decisioni CMS/Hugo, specifiche tecniche componenti, bug/fix, milestone, architettura
**Processato:** 2026-04-03

---

## Attori principali

| Nome | Team/Ruolo |
|------|-----------|
| Midolo Luigi | COM — sponsor/responsabile |
| Garzia Paolo | COM |
| De Sandi Gaetano | COM — design, QA grafico |
| Ulanio Daniele | COM — Digital Media, sviluppo kit |
| Pantaleo Cristina | COM — PM lato COM |
| Montini Cristina | COM — redazione/contribuzione |
| Meriggioli Andrea | COM — grafica |
| Vicini Gianluca | COM — design |
| Sgambato Matteo | COM |
| Cappucci Antonella | COM |
| Pizzoli Manolo | COM — redazione |
| Accoroni Sabrina | COM — asset grafici |
| Santostasi Marta | COM |
| Marseglia Giuseppe | Capgemini — sviluppo Hugo |
| Cattapan Filippo | Capgemini — PM, recap SAL |
| Casula Roberto | Capgemini |
| Pugliese Nicola | Sytel Reply — CMS/infra |
| Marzullo Vito | Reply |
| Gibiino Nicoletta | DTO — PM lato IT |
| Beolchi Mauro | DTO |
| Coscia Daniela | DTO |
| Delle Vedove Ilaria | RUO — Education Digitale |
| Mazza Giovanni | RUO — Education Finanziaria |

---

## 1. SAL Operativo — Timeline release e milestone

**Cadenza:** settimanale (mercoledì); recap scritto da Cattapan

### Freeze WCS e go-live

| Data | Evento |
|------|--------|
| 05/02/2026 | Gibiino: attività in ambiente esercizio — stop contribuzione 9-10/02 per rilascio multilingua |
| 09–10/02/2026 | Blocco contribuzione per migrazione/traduzione multilingua |
| 05/03/2026 | Freeze WCS 12:00–18:00 (prolungato al giorno dopo) |
| 12/03/2026 | Freeze WCS 08:00–18:00 — installazione in produzione/BS Nuovo Portale Corporate |
| 18/03/2026 | **Freeze della release** (da questo punto: solo hotfix) |
| ~20/03/2026 | Go-live previsto in Produzione/BS |
| 30/03/2026 | Terzo slot freeze richiesto da Canale Parola (esercizio) |

**Nota strategica (Midolo, 26/03/2026):** OPA Poste su TIM rende il sito ancora più strategico — accelerare.

### Sequenza release Capgemini (Marseglia)

| Data | Rilascio |
|------|---------|
| 28/01/2026 | Grafici disponibili in produzione; demo da pianificare |
| 06/02/2026 | Larghezza moduli editoriali: configurabilità rilasciata in prod/preview |
| 11/02/2026 | Multilingua BS terminato; url /it /en rilasciati; contribuzioni EN ripartono |
| 25/02/2026 | Education come area di ricerca: rilasciato 25/02; configurazioni CMS Education in BS |
| 03/03/2026 | **UIKIT 1.2 installato in BS** + integrazioni template Hugo |
| 03/03/2026 | Kit HTML v1.2 distribuito (`html-kit-corporate_1.2.tar.gz`) |
| 11/03/2026 | Fix multipli (vedi §5 Bug/fix) |
| 18/03/2026 | Nuova griglia card; footer layout "right"; breadcrumb senza radice |
| 20/03/2026 | Modulo Whistleblowing; card icon selezionabile; background colore vs immagine; fix logo footer; box-rack; glossario |
| 23/03/2026 | H2/H3 con heading alternativo + separatore giallo facoltativi su tutti i moduli di sezione |
| 01–02/04/2026 | Tabelle: wrapping configurabile per site (Reply/Pugliese) |

---

## 2. Kit HTML v1.2

**File:** `html-kit-corporate_1.2.tar.gz`
**Data:** 3 marzo 2026 (Marseglia → Ulanio/COM)
**Percorso SharePoint:** `Digital Application Solutions > Documenti > UI-kit HTML > html-kit-corporate > 2026`

**Contenuto:**
- Decomprimere su web server con **SSI abilitato** (obbligatorio per includes)
- `changelog.txt` incluso
- 3 pagine di esempio + 1 pagina contestuale di **tipografia complessa**

**Integrazione con Hugo:** UIKIT 1.2 installato in BS il 3/3; integrazione completata 9/3.

**Nota Ulanio (6/3 e 9/3):** finché non confermata l'integrazione UIKit aggiornata, le verifiche sulla resa tipografica non sono attendibili. Dopo l'integrazione: ok procedere con verifiche.

---

## 3. Specifiche tecniche componenti

### 3.1 Breadcrumb — specifiche definitive

- ❌ NON mostrare "Home" come prima voce
- ❌ NON mostrare il nome della pagina corrente come ultima voce
- ✅ Nomi per esteso (no ellipsis/troncatura)
- ✅ Freccia prima della prima voce
- ❌ NON visualizzato sotto breakpoint LG
- **Fix Hugo (11/3):** prende title da campo "Meta Head"; sovrascrivibile con "Label Pagina in Breadcrumb"

### 3.2 Larghezze moduli — colonne su griglia 12

| Componente Hugo | Default attuale | Default richiesto | Selezionabile editorialmente |
|-----------------|----------------|-------------------|------------------------------|
| Descrizione (Content/Lead) | 8 | 8 | Sì (8/10/12) |
| Accordion | 10 | 10 | Sì |
| Timeline | 10 | 10 | Sì |
| Citazione (Blockquote) | 10 | 10 | Sì |
| Fascia card / Lista card con video | 12 | **10** (da correggere) | Sì |
| Media Carousel | 12 | 12 | Sì |
| Tabelle (TinyMCE) | 12 | 12 | — |
| Fascia Tabs | 12 | 12 | Sì |
| Modulo Cartina | xl-10 | xl-10 | — |

**Decisione (Montini, 25/2):** richiedere default 10 su "Fascia card" e "Lista card con video".

### 3.3 Classi CSS colori fasce

```scss
.bg-primary        → #03338f  (blu scuro)
.bg-primary-accent → #eedc00  (giallo)
.bg-primary-light  → #eef0ff  (azzurro chiaro)
.bg-neutral        → #f5f5f7  (grigio chiarissimo)
```

### 3.4 Classe `.section-context`

- **Scopo:** ridurre spazio tra sezioni consecutive
- **Uso:** aggiungere sulla fascia *seguente* (non sulla precedente)
- **Decisione:** rimuovere vincolo di obbligatorietà su titoli/sottotitoli all'interno di fasce contestuali

### 3.5 Titoli facoltativi H2/H3 con heading alternativo (23/3)

- Disponibile su **tutti** i moduli di sezione
- Heading alternativo: facoltativo
- Separatore giallo: facoltativo (configurabile CMS)
- Configurazione: una prop per tipo di heading, una per visibilità separatore

### 3.6 Accordion

**Gerarchia heading:**
```
H2 "Titolo sezione"
  └── H3 [voce accordion — titolo]
        └── H4 [contenuto interno alla voce]
```
**Moduli titolo OBBLIGATORIO:** Accordion, Banner, Calendario finanziario - timeline, Evento cerca widget, Lista comunicati, Modulo video, Timeline (editoriale), Visual.

**Bug aperti:**
- Icona "−" per chiusura: mancante (segnalato Vicini 6/3; in sviluppo)
- Grafici in accordion non visualizzati (segnalato Pizzoli 23/2; in analisi)
- Non è possibile inserire foto liberamente nell'accordion

### 3.7 Modulo Cartina (nuovi campi — 24/3)

Nuovi campi aggiunti:
- Caption (sopra il titolo di sezione)
- Area di testo (sotto il titolo di sezione)
- Label su legenda

Layout specificato:
```html
<div class="row g-lg-6">
  <div class="col-xl-10"><!-- mappa --></div>
</div>
```

### 3.8 Footer — layout "right" (18/3)

Nuova opzione: logo posizionato a **destra** (es. per pagine Milano-Cortina / co-branding).
Configurabile nel CMS per pagina/sezione.

**CR doppio footer (dalle CR 17K€):** nuova gestione doppi loghi e struttura footer — incluso nel pacchetto CR approvato.

### 3.9 Card comunicato — sottotitolo (25/3)

**Problema:** ellipsis sul sottotitolo funziona con min 1 riga ma non lo nasconde completamente.
**Decisione:** nuovo flag CMS per nascondere completamente il sottotitolo (separato dall'ellipsis).

### 3.10 Card Reactive / Link Utili

**Fix (11/3, Marseglia):**
- Title del documento nel modulo "Link Utili": se compilato prende testo editoriale; altrimenti default = title documento da media gallery
- Title linkabile anche su Card Reactive

**Bug card allineamento (12/3, Pizzoli):**
- Inserendo allineamento a sinistra di copy e CTA:
  - Titolo con CTA → spostato a destra ← **bug**
  - Descrizione → rimane a sinistra ← corretto

### 3.11 Pagina Manager — card grid

**Configurazione "Always Grid":**
- Sovrascrive la "Visualizzazione delle Cards" (config esistente)
- Layout: 3 card affiancate fino a MD; stackate sotto MD
- Dimensione card: **medium** (ridotta da large — sembravano troppo grandi)
- Data rilascio: 18/3

**Comportamenti confermati:**
- Freccia in card reactive: NON opzionale — è strutturale (non configurabile editorialmente)
- Cornice blu al hover: comportamento UIKIT standard — non customizzabile editorialmente

**Dimensioni immagini Manager:** `1272 × 954 px`

### 3.12 Card Icons — aggiornamento (20/3)

- Dimensione icona SVG: selezionabile
- Font testo: selezionabile
- Mapping icone SVG per CTA: lista fornita da Meriggioli, integrata su Figma (11/3)

### 3.13 Box-rack (20/3)

- Background color: non più obbligatorio
- Testo/CTA: non più obbligatori
- Background: scelta tra colore OPPURE immagine (anche per moduli description, banner, fascia card)
- Intro del box-rack: scelta background + toggle display modulo

### 3.14 Modulo Whistleblowing (20/3)

Nuovo modulo dedicato rilasciato. Nessun dettaglio tecnico aggiuntivo nelle mail.

### 3.15 Tabelle — architettura e wrapping

**Stack tecnico:**
- Capgemini: inietta output TinyMCE nel DOM (Hugo)
- Reply: configura CMS/TinyMCE (per istanza/site)

**Wrapper obbligatorio:**
```html
<div class="table-wrap table-responsive">
  <!-- output TinyMCE -->
</div>
```

**Aggiornamento (2/4, Reply/Pugliese):** wrapping e classe CSS configurabili per singolo site — retrocompatibile con POSTEIT.
**Richiesta aperta COM:** confermare se abilitare wrapping per Corporate e quale classe usare.

**Stili disponibili:** default, righe alternate, hover sulle righe.
**Stile richiesto (Montini):** celle con bordi visibili come poste.it — non ancora implementato.
**Copy-paste:** causa HTML sporco — configurare funzione "paste" per pulizia.

### 3.16 CTA e stili punti elenco (TinyMCE)

**File di riferimento:** `CTA nei moduli Hugo.xlsx` (SharePoint: CMSHUGO-PosteCorporate/Generale/)

**Stato punti elenco nell'editor:**
- Ad oggi impossibile applicare stili diversi dal default (quadratini gialli)
- Liste link/documenti/video nel tiny editor: NON hanno icone
- **CR 17K€ — incluso:** Punto elenco con link/documenti: stili nell'editor (icone)

**CR 17K€ — dettaglio completo (Gibiino, 27/2):**

| ID | Attività | Tecnologia |
|----|----------|------------|
| 1-REQ | Footer: nuova gestione doppi loghi e struttura | Hugo |
| 2-REQ | CTA generale sotto fascia cards: gestione tipologia e posizionamento | Hugo |
| 3-REQ | Timeline: modulo trasversale senza automatismo calendario finanziario | Hugo |
| 4-REQ | Background moduli: bianco/default, grigio, azzurro | Hugo |
| 5-REQ | Nuova gestione margin per moduli (legato a nuovo UIKit) | Hugo |
| 6-REQ | CTA primaria/secondaria: posizionamento inizio o fine testo | Hugo |
| 7-REQ | Punto elenco con link/documenti: stili nell'editor (icone) | Hugo |

### 3.17 Redirect 301 vs 302 (9/3, Ulanio)

**Problema SEO:** redirect "stabili" in produzione risultano 302 invece di 301.
**Azione:** inserito nel perimetro QA (file segnalazioni).

---

## 4. Multilingua ITA/EN — cronologia completa

| Data | Evento |
|------|--------|
| 28/01/2026 | UAT con Reply da fissare; contenuti preview da ripubblicare manualmente in prod |
| 03/02/2026 | Pizzoli: multilingua ok in mattinata; procedere con pubblicazione in prod |
| 04/02/2026 | SAL: pubblicazione contenuti EN entro 09/02 (urgente) |
| 05/02/2026 | Gibiino: stop contribuzione 9-10/02 per migrazione/traduzione |
| 06/02/2026 | Caravaggio (esercizio): lingua abilitata erroneamente prima del tempo → bug immediato → fix immediato |
| 06/02/2026 | Post-fix: lista siti abilitati non adeguata per utente (Montini) |
| 11/02/2026 | Marseglia: installazioni multilingua BS terminate; url /it /en rilasciati |
| 11/02/2026 | SAL: contribuzioni inglese possono riprendere |
| 16/02/2026 | Montini: follow-up su "lista siti abilitati" |
| 18–19/02/2026 | Reply: fix installato in produzione |

**Bug post-abilitazione (5-6/2, Montini):**
1. Albero del sito non visibile durante creazione pagine/slug
2. Errore nella modifica di moduli già esistenti
3. Moduli precedentemente creati non visibili in nessun modulo

**Root cause:** lingua abilitata da Caravaggio prima del tempo. Fix immediato.

---

## 5. Bug e fix catalogati

| # | Bug/Problema | Data | Segnalato da | Stato/Fix |
|---|-------------|------|-------------|----------|
| 1 | Multilingua: 3 problemi CMS post-abilitazione | 5–6/02 | Montini | Fix immediato (Caravaggio) |
| 2 | Lista siti abilitati non adeguata per utente | 6/02 | Montini | Reply: fix prod 18-19/02 |
| 3 | Grafici non visualizzati in accordion | 23/02 | Pizzoli | In analisi (Marseglia) |
| 4 | Accordion: icona "−" chiusura mancante | 6/03 | Vicini | Segnalato a sviluppo |
| 5 | Card Reactive: title link perso dopo fix allineamento (regressione) | 12/03 | Pizzoli | Fix stesso giorno (Marseglia) |
| 6 | Manager: immagini 1052×1052 invece di 1272×954 | 12/03 | Ulanio | Redazione: caricate immagini corrette |
| 7 | Manager: pubblicazioni "appese" in coda | 12/03 | Pizzoli | Sblocco manuale (Pizzoli) |
| 8 | Config "Always Grid" applicata su sito EN invece di IT | 18/03 | Marseglia | Errore utente: corretta configurazione |
| 9 | Fascia Tabs: non visualizzata correttamente | 27/02 | Montini | Segnalato a sviluppo |
| 10 | Redirect 302 invece di 301 in produzione | 9/03 | Ulanio | Inserito in perimetro QA |
| 11 | Copy-paste TinyMCE genera HTML sporco | strutturale | generale | Da configurare: funzione "paste" |
| 12 | Card simple: blocchi HTML vuoti non nascosti | strutturale | De Sandi | Evitare div CTA se non ci sono CTA |
| 13 | Card allineamento: titolo+CTA sinistra → titolo shifta a destra | 12/03 | Pizzoli | Aperto |

---

## 6. Area Educational — architettura e specifiche

### 6.1 Decisione architetturale

**Dominio:** `education.posteitaliane.it` (terzo livello)
**Tecnologia:** Hugo + configurazione rotte; topbar WCS per Edufin; configurazione cloud
**Temporaneamente:** sezione rimane sotto "Sostenibilità" nell'albero Hugo

**Stima economica approvata (25/2, Gibiino → Pantaleo):**
- Education (sottodominio + topbar WCS): **28K€**
- CR trasversali: **17K€**
- **Totale: 45K€ (i.e.)**

**CMS rilasciato (25/2, Marseglia):** configurazioni Hugo per sottodominio education; possibilità di iniziare a contribuire pagine e menu. Menu associato automaticamente. "Menu personalizzato": proprietà di pagina.

### 6.2 Struttura contenuti

**4 aree:** Educazione Finanziaria, Educazione Digitale, Connecting Business, Sostenibilità

**Homepage Education:** card per tema/argomento (8-9 temi) — NON per tipologia formato

**Educazione Digitale (Delle Vedove, 19/3):**
- Alberatura: 9 blocchi tematici
- Sezioni HP Digitale: Glossario, Sezione media, Test europeo, Iscrizioni webinar
- LIS: ripristino sezione con nuove produzioni

**Educazione Finanziaria (Mazza, 23/3):**
- Alberatura: invariata rispetto al sito attuale
- Nuove sezioni: "Podcast di Educazione Finanziaria" (3ª collana, 7 podcast); "A scuola di economia" (3º percorso, 6 guide studenti scuola secondaria)
- ⚠️ **Open point critico:** scrolling su iframe guide "A scuola di economia" da risolvere prima del lancio

**CTA Glossario nelle modali (2/4, Delle Vedove):**
- ✅ Educazione Digitale: CTA al glossario in tutte le modali
- ✅ Educazione Finanziaria: CTA al glossario in tutte le modali
- ❌ Connecting Business: NO glossario
- ❌ Sostenibilità: NO glossario

### 6.3 Iframe Education — postMessage

**Uso:** auto-sizing iframe per guide "A scuola di economia"
**Soluzione confermata (Ulanio, 1/4):**

```javascript
// Listener nel parent
window.addEventListener('message', (e) => {
  const height = e.data.height; // valore height nel data object
  iframe.style.height = height + 'px';
});

// Nel documento iframe — emettere:
window.parent.postMessage({ height: document.body.scrollHeight }, '*');
```

Il valore `height` nell'oggetto `data` sovrascrive il default — confermato via console JS e sorgente markup.

---

## 7. Pagine speciali — stato e decisioni

### 7.1 Storia di Poste

**Modulo Timeline editoriale:**
- Campi: Titolo (con anno), Data (facoltativa, render in grassetto), Descrizione, CTA per voce + CTA finale
- Larghezza: sempre **large/12** indipendentemente da grid/carousel
- Immagini per voce: assenti al lancio (workaround editoriale)

**Gallery:**
- Formati: cerchio, 1:1, 16:9
- Masonry: disponibile ma non in uso per questa pagina
- Video in gallery: necessita poster image; valutare icona play in thumbnail

**Pagina Archivio:**
- Decisione Midolo: da card grid → lista di link

### 7.2 Progetto Polis

- **Posizione menu:** Polis sotto "Azienda" (navigazione principale)
- **Indicizzazione ricerca:** sotto area "Azienda"
- **Versione EN:** pagina singola, menu EN generico
- **Bug:** card-icon spacing fix — inserito in file segnalazioni (24/3)

### 7.3 Immobiliare / Alloggi

**Decisione definitiva (Laureti Marina → Gibiino, 6-9/3):** la parte applicativa (caricamento immobili via WCS, ID pagina: `1453901530640`) **NON è oggetto di porting su Hugo**. Rimane as-is su WCS. Gli editori continuano ad aggiornare normalmente.

### 7.4 Bilanci e Relazioni (Investitori)

- Pagina in demo prioritaria per Luigi Midolo
- Preview: `preview.posteitaliane.it/it/investitori/bilanci-e-relazioni`
- Richiesta: intro box + card reactive declinata da creatività intro "Le aree di business"

### 7.5 Pagine con look & feel ibrido

- Applicazione: nuovo header/footer + vecchio corpo pagina (WCS)
- WCS: analisi in corso per mantenere autonomia pubblicazione senza staticizzazione

---

## 8. Processo QA e file di riferimento

### 8.1 Struttura file segnalazioni

| File | Scopo | Ownership |
|------|-------|-----------|
| `20260311_Segnalazioni_grafiche_Corporate.xlsx` | Segnalazioni grafiche interne DM | COM |
| File separato DTO (preesistente) | Segnalazioni con ownership DTO | DTO |
| `135479 Open Points SAL Corporate.xlsx` | Open point trasversali SAL | COM+DTO |
| `CTA nei moduli Hugo.xlsx` | Censimento CTA per modulo del site Corporate | COM |

**Percorso SharePoint:** `teams/CMSHUGO-PosteCorporate/Shared Documents/Generale/`
(Open Points e Segnalazioni: sottocartella `/Attivita/`)

**Regola (De Sandi, 19/3):**
- Issue chiaramente DTO → file DTO
- Issue interna COM (redazione/grafica) → file interno DM

### 8.2 Redirect SEO

**Problema:** redirect stabili in prod sono 302 invece di 301.
**Azione:** inserito in perimetro QA attivo (Ulanio, 9/3).

---

## 9. Mapping → Core-Knowledge

| Contenuto estratto | Capitolo target | Tipo aggiornamento |
|-------------------|-----------------|--------------------|
| Kit HTML v1.2 — specifiche deployment | `00-overview/project-overview.md` | Append: sezione "Releases" |
| Timeline milestone e freeze | `00-overview/project-overview.md` | Append: sezione "Timeline" |
| CR approvate 45K€ (dettaglio) | `00-overview/project-overview.md` | Append: sezione "Decisioni economiche" |
| Breadcrumb — specifiche definitive | `02-layout/navigation.md` | Update sezione breadcrumb |
| Footer layout "right" / doppi loghi | `02-layout/footer.md` | Append: variante co-branding |
| `.section-context` | `01-foundations/spacing-grid.md` | Append: utility class contestuale |
| Classi CSS colori fasce | `01-foundations/color-system.md` | Conferma/append |
| Larghezze moduli (tabella corretta) | `03-components/content-modules.md` | Update tabella colonne |
| Heading H2/H3 alternativi + separatore | `03-components/content-modules.md` | Append: feature configurabile |
| Accordion: gerarchia heading, bug | `03-components/content-modules.md` | Append sezione accordion |
| Card Reactive: bug allineamento, freccia | `03-components/cards.md` | Append: bug noti + comportamento |
| Card Manager: Always Grid, dimensioni | `03-components/cards.md` | Append: variante Manager |
| Card Icons: SVG selezionabile | `03-components/cards.md` | Append: variante Icons |
| Card comunicato: flag sottotitolo | `03-components/cards.md` | Append: comportamento sottotitolo |
| Tabelle: wrapper, TinyMCE, stili | `03-components/tables.md` | Update completo |
| Box-rack: background opzionale | `03-components/content-modules.md` | Update sezione box-rack |
| Modulo Whistleblowing | `03-components/content-modules.md` | Append: nuovo modulo |
| Cartina: nuovi campi + layout | `03-components/content-modules.md` | Append: modulo cartina |
| CTA punti elenco (stato + CR) | `03-components/utilities-components.md` | Append: stato e roadmap |
| Multilingua: soluzione tecnica | `04-pages/page-types.md` | Append: sezione multilingua |
| Educational: architettura, aree, CMS | `04-pages/page-types.md` | Append: area Educational |
| Storia di Poste: timeline, gallery | `04-pages/page-types.md` | Append: pagina Storia di Poste |
| Polis: navigazione, versione EN | `04-pages/page-types.md` | Append: Progetto Polis |
| Immobiliare: rimane su WCS | `04-pages/page-types.md` | Append: area Immobiliare |
| iframe postMessage Education | `05-assets/javascript.md` | Append: pattern postMessage |
| Redirect 301 vs 302 | `00-overview/live-site-audit.md` | Append: problema SEO attivo |
| Bug list completa | `00-overview/project-overview.md` | Append: sezione "Bug noti" |

---

*Estratto Kipi completo — non distribuire senza autorizzazione*
