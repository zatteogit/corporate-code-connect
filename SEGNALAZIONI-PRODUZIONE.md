# Scostamenti di posteitaliane.it dal kit Corporate, da segnalare

**Regola (decisione dell'utente, 23/09): fra la produzione e il kit vince il kit.** Il riferimento è il kit
Corporate **v1.2.2** (`html kit/`); dove la produzione rende in un altro modo, è la produzione a doversi
allineare, oppure la differenza va portata nel kit con una decisione esplicita.

Le voci vengono dalle 22 pagine di produzione ricostruite in Figma (sezioni «… - Produzione» della page
«Pages»). Le misure sono sul DOM renderizzato: `tools/gate/prod.mjs` per la produzione,
`tools/gate/misura_elementi.mjs` per il kit; i TSV di ogni sonda stanno in `scratchpad/prod-render/*`. Il
registro completo, pagina per pagina, è `DIFFERENZE-PRODUZIONE.md`: qui ci sono solo le voci da segnalare,
raggruppate per che cosa chiedono.

1. **Scostamenti da una regola del kit**: la produzione fa diversamente da quel che il kit dichiara. Va allineata.
2. **Forme che il kit non ha**: classi, moduli e comportamenti assenti dal kit. Va deciso se entrano nel kit o
   se la produzione torna a una forma del kit.
3. **Difetti di resa e di markup**: sbagliati a prescindere dal kit.
4. **Errori di contenuto**: redazione.

Le larghezze citate sono le sei tele di progetto: 375 · 744 · 834 · 1024 · 1280 · 1920.

---

## 1. Scostamenti da una regola del kit

### 1.1 Frecce del carosello a 46 invece di 38

Il kit usa `btn btn-cta btn-sm btn-primary-accent` per le frecce (38×38) in 38 caroselli su 39; la produzione usa
`btn btn-cta btn-primary-accent`, senza `btn-sm` (46×46), in tutti i caroselli misurati. Ogni fascia con i controlli è 8 px più alta.
**Dove**: tutte le pagine con caroselli (Home, Investitori, Carriere, Sostenibilità, Governance, Media, Trend di
mercato, La nostra storia, Polis, Casina Poste).

### 1.2 Testo della card reattiva a 16/24 invece di 18/140 %

Il `p` del corpo della card è 16 px con interlinea 24 in produzione; nel kit è 18 px al 140 % (25,2). Sulle card
lunghe cambia il numero di righe e quindi l'altezza della fila.
**Dove**: Home, Carriere, La nostra storia, Polis, Casina Poste, I nostri manager.

### 1.3 `margin-bottom: 1rem` sul `.card-title`

Dove il titolo chiude il corpo della card (card senza testo), la produzione lascia 16 px sotto il `.card-title`;
nel kit il margine è 0. Non vale per tutte le card: su quelle dei comunicati l'`h3` misura `margin: 0`.
**Dove**: Home, Investitori («Risultati»). Da ri-misurare card per card prima di estendere la voce.

### 1.4 Pareggio JavaScript delle altezze delle card

Le classi `equalizeHeightCard-*` fanno prendere a tutte le card di un gruppo l'altezza della più alta, da md in
su, **comprese le slide fuori vista** e le card di altre righe. Nel kit il codice di equalizzazione c'è ma non si
attiva su nessuna pagina (`utilita.js`, v. `SEGNALAZIONI-KIT.md` n. 12): ogni card ha la sua altezza.
Esempio misurato: «Principali obiettivi» di Polis, nove card tutte a 282,4 · 302,4 · 282,4 · 251,2 (834 · 1024 ·
1280 · 1920).
**Dove**: Home, Investitori, Carriere, Governance, I nostri manager, Polis, Casina Poste.

### 1.5 Card dei comunicati

| | produzione | kit |
|---|---|---|
| «PDF» accanto a «Scarica» | visibile | commentato nell'HTML |
| riga data / «Price sensitive» | `d-flex`: stacco 12, e la data va a riga da 22,39 (lo `span` diventa un blocco e conta la sua `line-height: 1.4`) | due `span` in linea: stacco 16,5, riga da 24 |
| larghezza della card | larga quanto il contenuto (manca `w-100`): 308,38 invece di 416 a 1920 | larga quanto la slide |
| nell'indice comunicati | card con ombra, 32 fra l'una e l'altra | card senza ombra, 24 |

**Dove**: Home, Investitori, Media (carosello); Comunicati, Calendario finanziario, Eventi, Presentazioni, Bilanci
(indici).

### 1.6 `section-visual` senza `.container`

Il `.visual-body` della produzione non ha il `.container`: il titolo è largo quanto la tela meno 96 (928 · 1184 ·
1824 da lg). Nel kit il container c'è e il titolo sta in una colonna da 517 · 546 · 636. A 834 e 1280 il titolo va a
capo in punti diversi.
**Dove**: Home («Entra a far parte…»).

### 1.7 Timeline del calendario finanziario

`col-12` a ogni larghezza; nel kit è `col-12 col-xl-10 offset-xl-1`, cioè più stretta da xl. La data è in
grassetto (`fw-bold`); nel kit è una `card-date` normale e grigia.
**Dove**: Home, Investitori.

### 1.8 Header

**Decisione dell'utente (24/09): sull'header vince la produzione**, anche nella library: il componente è passato alla
forma del sito e la differenza è diventata una segnalazione al kit (`SEGNALAZIONI-KIT.md`, «La barra federata del
kit non è quella del sito»). **Eccezione, il badge PST** (decisione dell'utente, 24/09: «un solo grigio, quello del
kit, l'importante è che il contrasto sia giusto»): la library ha due stati, verde (`positive`) e grigio `#46474A`
con testo bianco (`negative`, il `.bg-neutral-30` del kit, 9,29:1). Il grigio chiaro del sito resta una differenza
della produzione, qui sotto.

- Barra federata: «I nostri siti ⌄» e logo TG Poste; il kit ha Privati · Business · Premium · Chi siamo più il TG.
- Il logo TG sparisce sotto sm (assente a 375 su tutte le pagine misurate).
- Badge del titolo PST grigio chiaro per ogni valore (`text-bg-gray`: fondo `#C6C6C9`, testo `#1A1C1E`, 10,03:1),
  classe che nel kit non esiste; nel kit è verde (`text-bg-success`). **Resta una differenza**: la library non usa quel
  grigio. Mostra il verde per una variazione positiva e il grigio del kit `#46474A` con testo bianco per una negativa
  o nulla. Da fare in produzione: `text-bg-gray` → uno stato per segno, col grigio `.bg-neutral-30` e testo bianco.

### 1.9 Footer

| | produzione | kit |
|---|---|---|
| logo | 194×25 | 128×16 |
| icone social | facebook · X · linkedin · instagram · youtube | facebook · X · linkedin · youtube · instagram |
| link in fondo | 14/21, sottolineati | 16/24 |
| stacco badge → testi, sotto lg | 16 (`mb-3`) | 24 (`row g-4`) |
| blocco societario | senza «Informazioni societarie» e «Capitale Sociale…» | con |
| badge dei partner | tre | due |

**Dove**: tutte le pagine.

### 1.10 Briciola

- Scheda manager: `d-none d-lg-block breadcrumb-lg-trim-a` (sparisce sotto lg, livello intermedio «...»); nel
  kit `d-none d-sm-block`, senza taglio.
- Intro boxed (Codice etico, Database finanziario, Comunicati, Presentazioni, Bilanci e relazioni, Trend di
  mercato, La nostra storia): la briciola sta **dentro** la colonna del testo, sopra il titolo, e c'è solo da lg.
  Nel kit (`module-intro-01`) sta in una riga sopra testo e foto ed è `d-none d-sm-block breadcrumb-sm-trim-a`:
  si vede già da 576. A 1024 la colonna di produzione è larga 296 e la briciola va a capo (80 px d'altezza).

### 1.11 Comunicato stampa (foglia)

- Il titolo del comunicato è nel `module-intro` in cima; nel kit l'intro porta «Comunicato stampa» con la
  briciola «Media › Comunicati stampa», e il titolo (`h1.heading.h2.fw-medium`) sta nella `content-heading` del
  corpo, sotto la data.
- L'abstract è un `h3.h4.fw-medium` 20/500; nel kit è un `.content > p` normale (v. anche 3.4).
- I paragrafi stanno in una `.row` (24 fra l'uno e l'altro); nel kit in una `.content.d-flex.flex-column.gap-3`
  (16 di gap più i 24 del `p`: 40).
- «Scarica PDF»; nel kit l'etichetta è «Scarica in PDF».

**Dove**: `/it/comunicati-stampa/benetton-group-17-04-2026` (e quindi il modello di tutti i comunicati).

### 1.12 Indici applicativi (comunicati, calendario, eventi, presentazioni, bilanci)

- Intro boxed con foto; nella pagina `comunicati` del kit l'intro è fotografica.
- Il bottone della ricerca è la lente; nel kit è la freccia `001b`.
- Pillole dei filtri: cinque, nessuna attiva; nel kit quattro, con la prima piena.

### 1.13 Card-icon: una forma che mescola le due del kit

Il kit ha due card-icon: `icon-xl` con titolo `h2` 28/600 e testo `.caption` maiuscolo, oppure `icon-l` con
titolo `h3` 24/600 e testo in corsivo. La produzione usa `icon-xl` con titolo `h3` 24/600 e `.caption`
maiuscola, cioè l'icona della prima forma e il titolo della seconda.
**Dove**: Polis (15 card, verificato sul markup). Gli highlight di Home, Investitori e Sostenibilità usano la
stessa card, ma il markup non è stato letto riga per riga: da confermare.

### 1.14 Colore del ruolo nelle card dei manager

Il ruolo è un `p` senza classe, quindi prende il colore di serie di Bootstrap (`#212529`) invece del `#46474A`
del `.card-text` del kit.
**Dove**: I nostri manager.

### 1.15 Titolo della fascia foto «Persone di Poste»

`h2.carousel-text-heading` Bold 700 (classe che nel kit non esiste), preceduto da un `h2.heading` vuoto (v. 3.3).
Nel kit i titoli di fascia sono `fw-medium` (500).
**Dove**: Carriere.

---

## 2. Forme che il kit non ha

Per ognuna va deciso se entra nel kit (e allora serve una vetrina e una regola) o se la produzione torna a una
forma esistente.

La colonna «forma del kit» dice con che cosa la si sostituisce; dal 24/09 i telai Figma usano già quella
(decisione dell'utente: contenuti di produzione, tutto il resto kit).

| forma | cosa fa | dove | forma del kit |
|---|---|---|---|
| `swiper-fascia` con `data-view=grid` e `data-slides-per-view-*` | carosello in una `col-lg-10 offset-lg-1`, profili di slide non previsti dal kit (1·3·3·3 in `col-lg-10` e a traccia piena; 1·1·2·2); `swiper-grid` a griglia 3×3; Polis senza `bg-track` | Home, Investitori, Carriere, Sostenibilità, Governance, Trend, La nostra storia, Polis, Casina Poste | card reattive → carosello **01** (traccia piena, 1·2·3·3); griglie di card-icon → **06**; card-icon in fila → **05b** |
| `swiper-card`, `swiper-tab` | carosello a slide verticali di due card, traccia `bg-track-over` | Investitori («Bilanci e relazioni») | carosello **03a** (1·2·3·4), una card per slide, CTA «Approfondisci» |
| `card-text-ellipsis` | testo della card tagliato a 4 righe con i puntini; nel kit non c'è nessun `line-clamp` | indici comunicati ed eventi | testo intero |
| `white-space-normal` sul titolo-CTA | il nome va su due righe dentro un bottone alto 46 (v. 3.1) | I nostri manager | è il `.btn` del kit (v. 3.1) |
| `box-search` | ricerca a bordo intero, raggio 30, testo 16 | Glossario, Cerca, indici applicativi | `.input-search` (solo bordo sotto, raggio 32, testo 20): i telai usavano già `comp-input-search` senza override di forma |
| `list-arrow` | elenco di link con freccia che vanno a capo, due colonne da xl | Governance («Documenti») | `ul.list-file` di `.content` (icona documento a sinistra, una colonna) |
| `custom-pagination` | paginazione a tondi da 38 con «primo» e «ultimo» | indici applicativi | `ul.pagination gap-1 gap-md-2` della vetrina `ui-paths`: ‹ numeri ›, `btn-cta btn-sm`, attivo `btn-primary`, gli altri `btn-tertiary`, frecce `btn-secondary` |
| alfabeto del glossario | 26 `btn-cta btn-sm` in una `nav-tabs` che scorre | Glossario | fatto di soli pezzi del kit: resta |
| fisarmonica «Filtri» a xs | barra con fondo `rgba(226,226,230,.5)`, testo 20/500, icona cursori | Cerca | `.accordion-item` del kit, chiuso |
| widget PST | iframe di terzi, alto 663–690 sotto xl e 494 da xl | Home, Investitori | resta (decisione dell'utente) |
| timeline con immagine | tappa con immagine tonda 140×140 a misura naturale; nel kit la timeline ha card di testo | La nostra storia | resta (decisione dell'utente) |
| `text-bg-gray`, `carousel-text-heading` | v. 1.8 e 1.15 | Header, Carriere | v. 1.8 e 1.15 |

**Non è una differenza** (lo credevo, 23/09): i caroselli di produzione **senza frecce né pallini da lg**. È il
kit: Swiper ha `watchOverflow` attivo, e quando le slide sono ≤ `slidesPerView` aggiunge
`swiper-button-lock`/`swiper-pagination-lock`, che `swiper-corporate.css` e il CSS di Swiper nascondono; se non
c'è nemmeno la CTA, la riga dei controlli sparisce e il margine sotto la `.swiper` va a 0
(`.swiper:is(.swiper-container:has(.swiper-pagination-lock, .swiper-button-lock):not(:has(.swiper-action > .btn)) .swiper)`).
Misurato sul DOM del kit (carosello 01 con 2 e 3 slide, con e senza CTA, alle sei tele): con 3 slide a 1024 la
fascia passa da 594,58 a 552,58 (−38 di controlli −4 di margine), a 1280 da 621,16 a 559,16 (−38 −24).

---

## 3. Difetti di resa e di markup

### 3.1 Testo che sborda

- ~~Nomi dei manager su due righe dentro un bottone da 46~~ (14 nomi su 27 a 834, 2 a 1024): **non è della
  produzione**. Nel kit il `.btn` ha l'altezza dichiarata (46) e nessun `white-space: nowrap`, quindi un nome lungo
  va a capo e sborda anche col kit; la classe `white-space-normal` della produzione non cambia niente. Spostata in
  `SEGNALAZIONI-KIT.md`.
- **Etichetta del bottone che esce a sinistra** a 375 nella fascia in evidenza di Comunicati: si legge «ai ai
  Documenti…».
- **Pillole dei filtri fuori dalla colonna** a 375: 466 px di contenuto in 351.
- **CTA dell'intro della Home tagliata a 834**: il titolo è lungo e «Scopri di più» finisce sotto i 470 della
  scatola, invisibile. La scatola fissa è del kit: il limite va dato ai redattori (lunghezza del titolo) o al kit
  (altezza minima invece che fissa).

### 3.2 Righe vuote fatte col contenuto

La spaziatura è affidata a `&nbsp;` nel testo invece che al CSS:
- `<br>&nbsp;` a fine paragrafo (Governance, due paragrafi): +24 su tutta la fila di card pareggiate;
- `<p>&nbsp;</p>` in testa a tre didascalie di Polis («Principali obiettivi»): +20 per card;
- due paragrafi vuoti prima della CTA (Codice etico): +98,38 sulla fascia.

### 3.3 Markup vuoto che occupa spazio

- `.caption` vuota nell'intestazione di «Bilanci e relazioni» (Investitori): porta i suoi 4 di margine.
- `card-wrap mb-3` vuoto nelle card senza data (Bilanci e relazioni, indice): il titolo parte a 32 invece di 16.
- `h2.heading` vuoto sopra il titolo di «Persone di Poste» (Carriere) e di «Il nostro approccio» (Sostenibilità):
  8 di margine.
- `p.note` vuoto nel corpo del comunicato.
- `section` vuota del modale video dopo l'intro del Codice etico: lo stacco intro → contenuti diventa 72 a ogni
  larghezza.

### 3.4 Markup non valido o fuori Bootstrap 5

- `p` dentro `h3` nell'abstract del comunicato (`h3.h4.fw-medium > p`): HTML non valido.
- Classi `col-xs-12` e `spacer-xs-top-20` nei contatti del comunicato: non esistono in Bootstrap 5 né nel kit, non
  fanno niente.
- Attributi sui tag di chiusura: `</a data-activity-linkid="…">` in 8 punti (Casina Poste, Comunicato, La nostra
  storia).

### 3.5 Art direction rotta

Le foto di «Per saperne di più» (Investitori) esistono solo in `/lg/`: le varianti `/md/` e `/sm/` rispondono 403,
quindi su mobile si scarica l'immagine grande.

### 3.6 Barra federata senza stato di hover visibile

Al passaggio del mouse «I nostri siti» e «English» restano `#1A1C1E` (misurato il 26/09 con `tools/gate/hover.mjs`).
Il difetto viene dal CSS del kit, che ha un selettore a discendente: è in `SEGNALAZIONI-KIT.md`, e la produzione si
sistema insieme al kit. In Figma l'hover della barra coincide col riposo (CODA 4.229).

---

## 4. Errori di contenuto

- La nostra storia: la prima tappa della timeline ha l'anno «**19862**»; il «Progetto Polis» è datato «**2003**»
  (l'immagine è `2023-polis`).
- Sostenibilità: le foto di «Contrastiamo il cambiamento climatico» e «Agiamo con etica e trasparenza» sono
  **scambiate**; «parita» e «comunita» senza accento.
- Media: il titolo della fascia è «**Media Galley**».
- Casina Poste: «un’ area», «l’ allenamento» con lo spazio dopo l'apostrofo.

---

## Nota: che cosa **non** è una differenza

Il registro delle differenze diceva che `bg-primary-light` e `concept-boxed mode-minimal` sono solo della
produzione. **Non è così**: `bg-primary-light` è in `core.css:16332` (il changelog del kit la dice «predisposta»)
e `mode-minimal` è usata da `foglia-manager` e `menu`. `section-split` è nella vetrina del kit (`ui-content`,
`code-html-ui-content-evidence-*`), mentre le pagine del kit scrivono `section-spit`: il refuso è del kit ed è
segnalato in `SEGNALAZIONI-KIT.md`. Anche «Slide precendente» (`aria-label` delle frecce) viene dal kit.

Anche la **data in maiuscolo** del comunicato non è una differenza: nel kit la `.caption` è già
`text-transform: uppercase` (`core.css:15488`). E il nome del manager che va a capo nel bottone è un difetto del
kit (v. 3.1).

---

## Stato dei telai Figma (24/09)

I telai «… - Produzione» sono stati **portati al kit**: dove la produzione si scosta da una regola del kit, il
telaio segue il kit. Restano come in produzione i contenuti (testi, foto, numero di card) e le forme che il kit
non ha (sezione 2), perché lì non c'è un kit da seguire.

| voce | in Figma ora |
|---|---|
| 1.1 frecce | già a 38, come nel kit |
| 1.2 · 1.3 · 1.4 · 1.13 · 1.14 card | tutte le 1.014 istanze di card riportate alla main: testo 18/140 %, niente 16 sotto il titolo, **pareggiate** (decisione dell'utente del 24/09, v. riga «pareggio»), card-icon con titolo `h2` 28/600, ruolo dei manager `#46474A` |
| 1.5 card dei comunicati | «PDF» spento, riga della data a 24 con 16,5 di stacco, niente taglio a 4 righe; nelle liste `elevation=none` a 24 fra le card e 48 fra i mesi |
| 1.6 `section-visual` | già col `.container` del kit |
| 1.7 timeline | colonna `col-xl-10`, stacchi e data della main |
| 1.8 header | **della produzione, nel componente** (24/09): `comp-header-barra-federata` ha «I nostri siti ⌄» a ogni tela (padding su `comp-header-barra-federata/sites-padding-left`/`-right`, 6/12 sotto md e 4/0 da md) e il logo TG (`has-tgposte` legata a `BS/is-sm-up`); le voci del kit e «Sei in» sono tolte, il globo è il default. PST: telai di produzione `status=negative` (grigio del kit `#46474A`, testo bianco) con «PST 25,46€ −0,59%», il valore della sonda del 24/09 — il grigio chiaro del sito resta una differenza (v. 1.8); telai del kit `positive` verde. Residuo: il TG sta 3,39 più a sinistra (Figma rende «I nostri siti» largo 81, il browser 84,39) |
| 1.9 footer | sostituito con quello dei telai del kit della stessa tela |
| 1.10 briciole | nella riga sopra, visibili da 744; scheda manager senza taglio |
| 1.11 comunicato | intro «Comunicato stampa» con briciola, titolo sotto la data, abstract in prosa, paragrafi a 40 |
| 1.15 titoli delle fasce foto | Medium 500 (`strong` a 600), senza gli 8 dell'`h2` vuoto |
| 3.2 · 3.3 righe e blocchi vuoti | tolti: `<br>&nbsp;`, `<p>&nbsp;</p>`, paragrafi vuoti, `.caption` vuota, `p.note` vuoto, lo stacco di 72 del modale (ora 8/24 come dopo ogni intro boxed) |
| 2 caroselli (24/09) | 17 fasce di card reattive → `mod-cardset-carousel` del carosello **01** clonato da `index`; Investitori «Highlight» e Polis «impatti» → **06** (carosello sotto lg, griglia 3 colonne da lg); Sostenibilità «Highlight 2025» → **05b**; Investitori «Bilanci e Relazioni» → **03a**. Slide mostrate = min(card, `slidesPerView` del kit); bloccato quando card ≤ `slidesPerView` (niente frecce né pallini, e senza CTA niente riga dei controlli) |
| pareggio e buchi (24/09) | decisione dell'utente: card pareggiate e niente posti vuoti **in tutti i telai**, anche se il kit non pareggia. Caroselli: la più alta `HUG`, le altre `FILL`; griglie (Polis «Principali obiettivi», manager, «Bilanci e relazioni» della Home): `FIXED` al massimo del gruppo, da md. Le fasce a due card di Carriere, Polis e Casina Poste sono in `col-lg-10` come sul sito (card 376 · 451 · 526); Trend e le card-icon a 744 centrate; «Highlight 2025» e le griglie 06 a 1280/1920 con la slide a traccia piena del sito (356; 378 centrata nella slide da 416) invece di quella con il rientro delle frecce |
| 2 `list-arrow` | `ul.list-file` del kit (clonata da `foglia-customerexp`), una colonna, senza sottotitolo di formato che la produzione non dà |
| 2 paginazione | ‹ 1 2 3 (4 5) › in `.atom-button` `size=sm`, 38×38; gap 4 sotto md, 8 da md; «primo» e «ultimo» tolti |
| 2 «Filtri» di Cerca | `.atom-accordion-element` chiuso, largo quanto la colonna (`BS/col-inner/12`) |

**Non riportati**, e perché:
- 1.12 intro boxed invece di fotografica negli indici: sono due moduli del kit, la scelta è di composizione.
  Pillole senza filtro attivo: è uno stato della pagina, non una regola. La lente della ricerca era già la
  freccia `001b` del kit.
- Il lato dell'icona nei CTA (in testa o in coda) cambia di pagina in pagina anche nel kit: non c'è una regola da
  seguire.
- Widget PST e timeline con immagine: restano come in produzione (decisione dell'utente, 24/09). L'alfabeto del
  glossario è già fatto di pezzi del kit. Il margine sopra e sotto la paginazione (32/16) resta quello della
  produzione: il kit non la usa in nessuna pagina, quindi non c'è una regola di composizione da seguire.
- Token tolti perché senza più consumatori: `track-lg-10/1-3-3-3`, `…/1-2-3-3`, `…/1-1-2-2`,
  `track-full/1-3-3-3`, `page/list-arrow/item-width`, `…/item-padding-y`. `track/margin-top-from-xl` resta: lo usa
  la griglia statica di Polis 03.
