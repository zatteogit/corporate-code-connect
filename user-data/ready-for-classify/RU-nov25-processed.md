# RU Restyling posteitaliane.it — Delta nov2025 vs lug2025
**Fonte:** RU_Restyling sito corporate posteitaliane.it nov2025.docx
**Data file:** 04/02/2025 (versione avanzata)
**Status:** ⚠️ NON condivisa ufficialmente col gruppo di lavoro — uso interno / work in progress
**Classificazione Kipi:** Requisiti Utente — bozza avanzata
**Processato:** 2026-04-03

---

## Note di Lettura

Questo documento è più lungo (3095 righe vs 1800 di lug25) e contiene alcune differenze rispetto alla versione ufficiale. Le principali variazioni documentate di seguito.

---

## Differenze e Aggiunte rispetto a lug25

### Ricerca — filtri
- Nella versione nov25 i **filtri sono raccolti in un accordion** (variante UX rispetto a lug25 che li elenca semplicemente). Questo suggerisce che la UI della pagina risultati sia ancora in evoluzione.

### Video — maggiore dettaglio
Sezione video più articolata in nov25:
- Player custom basato su CDN, compatibile cross-device, accessibile (sottotitoli, controlli tastiera, poster)
- Embed YouTube, Vimeo, social (iframe o embed)
- Gestione og:video e thumbnail personalizzabile
- Inserimento in pagina o in modale

### Modale — maggiore dettaglio
- Riferimento esplicito a un modulo "player video" integrabile in modale
- Indica un componente `4.2.4` dedicato al video player

### Sezione extra — "Widget allegati" ancora presente
Nella nov25 il "Widget allegati" è ancora citato (a differenza di lug25 dove è stato sostituito). Conferma che la deprecazione è avvenuta nella revisione luglio 2025 (v4.1 lug25).

### Social media room
Nella nov25 è presente una sezione "Social media room" più dettagliata:
- Feed real-time dai canali social aziendali selezionati da editoriale
- Snippet per integrazione su siti terzi
- Link ad altri social senza feed diretto
- Integrazione con comunicati e eventi

### Altre applicazioni nel dettaglio (presenti in nov25)
- **Presentazioni e Risultati**: documenti, video e grafici delle presentazioni; modulo video integrato
- **Comunicati stampa**: condivisione via mail/social (LinkedIn, FB, X, Whatsapp)
- **Dicono di noi**: articoli e video di terze parti
- **Media gallery**: foto gallery (album) + video gallery (correlati a eventi/comunicati)
  - Asset fields: nome, tag, titolo, sottotitolo
- **Calendario finanziario, Informazioni sul Titolo, Internal dealing**: applicazioni finanziarie
- **Educazione Finanziaria, Glossario, Pillole**: sezioni educative
- **Bilanci e relazioni, Strategia omnicanale, Distribuzione geografica**: sezioni istituzionali
- **Pagine applicative** (Whistleblowing, etc.): header/footer personalizzabili, fasi successive

### Pagine applicative
Stessa struttura di lug25 con aggiunta: "Pagine applicative" esplicitate come sezione separata con possibilità di personalizzare header (pulsanti, link, loghi) oltre alle fasce.

---

## Elementi Comuni (confermati in entrambe le versioni)

Tutto quanto descritto in `RU-lug25-processed.md` è presente anche nella nov25. Le differenze sono additive o di dettaglio, non contraddittorie.

---

## Raccomandazione Kipi

Usare **lug25 come versione di riferimento ufficiale** per la documentazione. Usare **nov25 solo per dettagli di implementazione** non coperti da lug25 (video player, filtri ricerca, social room).

Quando lug25 verrà aggiornata e condivisa, verificare se le variazioni nov25 vengono incorporate.

---

*⚠️ Non condividere questo estratto al di fuori del gruppo di lavoro senza autorizzazione.*
