# Blocco vetrine — le famiglie contro i loro provini

Decisione dell'utente del 18/09. È il passo che l'ordine di lavoro del 17/09 prevedeva
(«fondamenta → famiglie contro le vetrine `docs/ui-*.shtml` → pagine») e che abbiamo
scavalcato andando dritti alle pagine.

## Perché serve, dopo che le pagine tornano

Le dieci pagine esercitano **una combinazione per componente**: quella che il kit usa lì.
Il collaudo delle altezze di pagina quindi non dice niente su tutto il resto della matrice —
stati, temi, tipi, dimensioni. I provini della vetrina invece **sono** la matrice: il provino
dei bottoni mostra 6 tipi × 4 blocchi, quello del form mostra gli stati, quello dei bottoni in
tema scuro mostra un asse che nelle pagine non compare mai.

Prima famiglia fatta, e la prova: il bottone è il componente più usato della library (855
istanze nelle sole pagine) e dalle pagine risultava giusto. Contro i suoi cinque provini sono
usciti quattro difetti, tutti in zone che nessuna pagina tocca.

## Metodo

1. **Misura del kit**: `misura_elementi.mjs --provini=<include-id>`, che risolve l'involucro
   del provino da sé (il viewer del kit lo sceglie con un condizionale sulla QUERY_STRING che
   `ssi_inline.mjs` non valuta). Con `--temi=light,dark` misura lo stesso provino nei due temi.
2. **Lettura del componente**: tutte le varianti, con fill, stroke, padding e i **legami di
   variabile**, non solo i valori.
3. **Confronto per matrice**, non per campione: la tavola di verità del kit contro quella di
   Figma, cella per cella.
4. **Prima di correggere un token condiviso, si contano i consumatori** (CODA 4.178) e si legge
   la descrizione: dove la library ha preso una decisione coerente che il kit non contraddice,
   il rilievo resta un rilievo e non diventa una correzione.
5. Rastrello e ri-censimento delle 54 tavole dopo ogni lotto.

⚠ Gli stati `hover` non si misurano dal DOM: la sonda non può simulare il puntatore. Si leggono
le regole CSS (`--bs-btn-hover-*`) e si confrontano con le varianti `state=hover`.

## La mappa: 67 frammenti, 47 provini, 17 vetrine

| vetrina | provini | componente Figma | stato |
|---|---|---|---|
| ui-button | 5 | `.atom-button` [36] | **fatta il 18/09** |
| ui-cards | 9 (+ 13 casi) | `comp-card-simple-text`, `-reactive`, `comp-card-link`, `comp-card-portrait` [11], `comp-card-icon` [6], `comp-card-mini` | da fare |
| ui-module | 8 | `mod-intro-boxed`, `mod-intro-background`, `.atom-intro-boxed-element` [9], `.atom-intro-photo-element` [7] | da fare |
| ui-form | 4 | `comp-input-field` [36], `comp-select` [14], `comp-selection`, `comp-text-area` [12], `.atom-checkbox-item` [10], `.atom-radio-item` [10] | **stati fatti il 19/09** (5 difetti, CODA 4.275-4.276); restano da collaudare i controlli di selezione |
| ui-content | 4 | (prosa: non è un componente) + `mod-lancio` | da fare |
| ui-carousel | 2 | `mod-cardset-carousel` [10], `mod-gallery` | da fare |
| ui-contextual | 3 | `mod-contextual` [2], `.atom-contextual-*` | da fare |
| ui-visual | 2 | `mod-visual-minimal` [3] | da fare |
| ui-tabs | 2 | `.atom-nav-tabs` [3], `.atom-list-toggle` | **appena costruiti** (18/09) |
| ui-paths | 2 | `.atom-breadcrumbs`, `comp-navigazione-pager` | da fare — **la paginazione non è mai stata collaudata** |
| ui-masonry | 1 | `mod-masonry-gallery` | da fare — **mai collaudato, e nel kit è spento in tutte le pagine** |
| ui-tabelle | 1 | `mod-tabella` [4], `comp-figure-table` | **fatta il 19/09** (CODA 4.273-4.274) |
| ui-timeline | 1 | `mod-v-steps`, `.atom-v-steps` [6] | da fare |
| ui-accordion | 1 | `.atom-accordion-element` [2], `mod-accordion` | da fare — **mai collaudato** |
| ui-box | 1 | — | **buco**: il rack del kit non è in Figma (CODA 4.4) |
| ui-modal | 1 | — | **buco**: nessun componente modale |
| (non citato) | 1 | — | **buco**: `uiscrollablebutton0001`, una variante di carosello che nessuna vetrina cita |

Più due forme note come mancanti: il bottone **solo icona** (`btn-cta`, 46×46 e 38×38, oggi
aggirato con un `FIXED 38` sulle istanze, CODA 4.11) e i rapporti **21:9** e **21:5** della card
ritratto (CODA 4.5).

## Ordine proposto

1. ~~**bottoni**~~ — fatta. Il componente più usato: se sbaglia lui, sbaglia tutto.
2. **form** — la matrice più grande mai verificata (36 varianti di campo, più select, textarea,
   check e radio) e l'unico provino che mostra gli **stati**.
3. **card** — nove provini e tredici casi, la famiglia più numerosa.
4. **accordion, paginazione, masonry** — tre componenti che esistono e non sono mai stati
   misurati contro niente.
5. **moduli intro, contenuto, carosello, contestuale, visual, tabelle, timeline** — già
   esercitati dalle pagine: qui si cerca la parte di matrice che le pagine non toccano.
6. **i tre buchi** (rack, modale, scrollable button) e le due forme mancanti: costruire o
   dichiarare fuori perimetro.

---

## 1. Bottoni — fatta il 18/09

Cinque provini: `uibutton0001` (6 tipi × 4 blocchi: button/href × default/disabled),
`uibutton0002` (solo icona), `uibutton0003` (sm), `uibutton0004` (con icona),
`uibutton0005` (tema scuro).

### La tavola di verità del kit, misurata sul DOM

Geometria: **le altezze sono dichiarate**, non derivate dal padding — `.btn { height: 2.875rem }`
= **46** e `.btn.btn-sm { height: 2.375rem }` = **38**, esattamente come per i campi del form.
Padding 6/14 (default) e 6/12 (sm), più 2 di bordo: l'inserto è **8/16** e **8/14**, che è quello
che Figma dichiara come padding con gli stroke esclusi dal layout. **Le due codifiche
coincidono al pixel.** Raggio 32, testo 20/600/30 e 16/600/24.

| tipo | fondo | testo | bordo |
|---|---|---|---|
| primary | `#03338F` | `#FFF` | `#03338F` |
| primary-accent | `#EEDC00` | `#03338F` | `#EEDC00` |
| primary-basic | `#C5CEE1` | `#03338F` | `#C5CEE1` |
| secondary | trasparente | `#03338F` | `#03338F` |
| tertiary | trasparente | `#03338F` | trasparente |
| link | trasparente | `#03338F` | nessuno (`border-width: 0`, padding `6px 0`) |

**Il disabilitato collassa tutti e sei i tipi** nello stesso fantasma: fondo trasparente, testo
e icona `#C6C6C9`, bordo trasparente (`.btn[disabled]`, core.css:17440). Vale anche per l'`a`
con la classe `.disabled`.

**Tema scuro**: primary si inverte (fondo bianco, testo blu), secondary/tertiary/link passano a
bianco, accent e basic **non cambiano**, il disabilitato **non cambia** — la regola del
disabilitato non è dentro nessun selettore di tema.

### Cosa è risultato giusto

Tutte e 36 le varianti in **luce**: tipi, fondi, testi, bordi, stati. I colori **sono legati** a
token di `Theme` (`atom-button/surface/*`, `atom-label/*`, `atom-button/icon/*`), quindi il tema
scuro esiste davvero e non è dipinto a mano. Il disabilitato ricolora anche l'icona. Il gap
dell'icona è 4 come il kit, l'icona è 24×24. La geometria 46/38 combacia.

### Quattro correzioni

1. **`atom-label/disabled`, modo scuro**: valeva `#AAABAE`. Il kit non tematizza il
   disabilitato — `#C6C6C9` in luce e in scuro, misurato sul DOM di `uibutton0005` — e su fondo
   scuro `#AAABAE` ha **meno** contrasto, non più. Portato a `#C6C6C9`.
2. **`atom-button/icon/disabled`, modo scuro**: valeva `#909194`, stessa storia, stessa
   correzione. (Consumatori dei due token: 19, di cui 12 su `.atom-button` e 7 su
   `.comp-pill-button`, che è ritirato.)
3. **`type=link, state=hover`**: mancava il sottolineato. Il kit ha
   `.btn.btn-link:hover { text-decoration: underline }`. Messo su entrambe le dimensioni.
4. **`type=primary-accent, size=sm, state=hover`**: portava **due fill identici** sovrapposti.
   Ridotto a uno.

Rastrello su 3901 TEXT e ri-censimento: **zero frame mossi**.

### Due rilievi che non ho corretto, e perché

Sono i casi in cui il kit dice una cosa e la library ne ha decisa un'altra **in modo coerente**,
quindi non sono errori da chiudere in autonomia.

- **`atom-button/border/default`, modo scuro** vale `#F2F8FF` (`colors/subtle/97`) dove il kit
  mette `#fff` sul bordo del secondary in scuro. Ha **43 consumatori** (rail, elementi di intro,
  controlli del carosello), e il kit ne ancora due: cambiarlo per quei due sposterebbe gli altri
  quarantuno.
- **L'hover in scuro di tutta la famiglia**: `atom-label/hover`, `atom-button/border/hover` e
  `atom-button/icon/hover` valgono in scuro `colors/primary/60` = `#C5CEE1`, dove il kit — che
  in scuro **non ridefinisce l'hover** — resterebbe su `#4270E4`. Non è una svista: è la stessa
  scelta applicata a tre token, e su fondo scuro `#C5CEE1` si legge dove `#4270E4` no.
  Se la scelta è voluta va scritta nelle descrizioni; se non lo è, si allinea al kit.

---

## 2. Form — fatta il 18/09 (prima passata: campo, select, stati)

Quattro provini: `uiform0001` (generica), `uiform0002` (inline), `uiform0003` (**stati**, 116
elementi con classe), `uiform0004` (switch).

### La tavola di verità del kit, misurata sul DOM

**Il campo ha solo il bordo inferiore.** `.form-control` è alta **40** (dichiarata, come i
bottoni), padding `6px 8px`, testo 16/400/24 `#1A1C1E`, fondo trasparente, raggio 0.

| stato | bordo inferiore | fondo | testo |
|---|---|---|---|
| default | 1px solid **`#909194`** | trasparente | `#1A1C1E` |
| `is-valid` | 1px solid **`#198754`** | trasparente | `#1A1C1E` |
| `is-invalid` | 1px solid **`#DC3545`** | trasparente | `#1A1C1E` |
| `:disabled` | **2px dashed `#C6C6C9`** | **`#FFFFFF`** | **`#909194`** |

Gli stati aggiungono `padding-right: 12` invece di 8. La `.form-label` è 21 alta, 14/400/21,
**`#5D5E61`**; con `is-valid` diventa `#006D36` e con `is-invalid` `#BA1B1B`, entrambe con
`padding-left: 24` (il posto dell'icona). I messaggi `.valid-feedback` / `.invalid-feedback`
sono 18 alti, 12/400/18.

### ⚠ Il kit mescola due sistemi di colore sul form

L'**etichetta** usa i colori del DLS — `#006D36` e `#BA1B1B` — mentre il **bordo del campo** e
il **testo del messaggio** usano quelli di serie di Bootstrap: `#198754` e `#DC3545`. Due verdi
e due rossi diversi nello stesso stato, a un gradino di distanza.

In Figma il DLS è applicato ovunque, quindi su questo punto **la library è più coerente del
kit**. Non l'ho allineata al kit: importerebbe l'incoerenza. Segnalato al kit, e la divergenza
resta dichiarata.

### Tre correzioni

1. **`comp-input/label/default`** valeva `#1A1C1E` — il colore del testo *dentro* il campo, non
   dell'etichetta sopra. Portato a **`#5D5E61`** (`colors/neutral/40`), che è quello che il kit
   rende su tutte e 14 le occorrenze. 36 consumatori, tutti nella famiglia form.
2. **`comp-input/field-border/default`** valeva `#5D5E61` — il colore dell'etichetta. Portato a
   **`#909194`** (`colors/neutral/60`). 12 consumatori, tutti nella famiglia form.
   ⚠ Sbagliato al primo colpo: avevo scritto **entrambi** i modi, schiacciando i valori scuri
   che la library aveva disegnato. Il kit non ha regole di tema per il form, quindi lì non c'è
   un'ancora da rispettare: modo scuro ripristinato (`#FFFFFF` e `#E2E2E6`) e la cosa è scritta
   nelle descrizioni.
3. **Lo stato `disabled` non era modellato**: le tre varianti erano identiche a `default`.
   Aggiunti `comp-input/field-surface/disabled` (`#FFFFFF`), `comp-input/field-border/disabled`
   (`#C6C6C9`) e `comp-input/value/disabled` (`#909194`), e applicati alle tre varianti con
   bordo **solo inferiore da 2** e tratteggio. Il tratteggio di Figma (`dashPattern [4,4]`) è
   un'approssimazione del `dashed` del browser, che non espone il passo: nominato.

### Un difetto strutturale: `comp-select` era schiacciato

Dieci varianti su quattordici erano larghe **40,4** invece di 131, e alte **141** invece di 93
perché il testo di supporto andava a tre righe in quarant'anta pixel. È la trappola nota — un
`COMPONENT_SET` orizzontale in `WRAP` con le varianti a `FILL` — e non si vedeva dalle pagine,
dove le istanze fanno `FILL` e si rimettono a posto da sole. Si vedeva solo trascinando il
componente dal pannello. Tutte e quattordici portate a `FIXED` **131×93**, con il campo a 40
come il kit.

### Un asse senza àncora: `warning`

`comp-input-field`, `comp-select` e `comp-text-area` hanno uno stato **`warning`** (bordo
arancio `#DF7400`). Nel kit non esiste: **zero** occorrenze in CSS, markup e JavaScript. E in
Figma è modellato a metà — il bordo cambia, etichetta e messaggio restano quelli di default.
Dieci varianti su tre set. Non l'ho tolto: è la stessa classe di decisione della CODA 4.23.

### Seconda passata: checkbox e radio

Il provino degli stati porta **14** `.form-check`: radio e checkbox, ognuno in
default · checked · `is-valid` · `is-invalid` · disabled · disabled+checked.

**La tavola del kit.** La casella è **18×18** con bordo **1px** e fondo bianco, margine
`4px 0 0 -24px` (il `.form-check` ha 24 di rientro). Il radio ha `border-radius: 50%`, la
checkbox **4**.

| stato | bordo | fondo se selezionato |
|---|---|---|
| default | **`#0047BB`** | radio **bianco** + pallino `#0047BB` da **12**; checkbox **piena** `#0047BB` |
| `is-invalid` | `#BA1B1B` | radio bianco + pallino rosso; checkbox piena rossa |
| `is-valid` | `#006D36` | radio bianco + pallino verde; checkbox piena verde |
| `:disabled` | come default, con **`opacity: 0.5`** — sull'input **e** sull'etichetta |

E l'etichetta segue lo stato: `.is-invalid ~ .form-check-label { color: #ba1b1b }`.

⚠ **Il blu dei controlli non è il blu dell'interfaccia.** Il kit usa **`#0047BB`**
(`colors/primary/33`) su checkbox e radio, dove bottoni e link usano `#03338F`
(`colors/primary/30`). Un gradino di distanza, e deliberato: la regola lo scrive per esteso.

**Cosa era già giusto in Figma**: la geometria (18×18, raggio 9 e 4, bordo 1), gli assi
(`selected` × `status`), la checkbox selezionata (fondo pieno del colore di stato con la
spunta bianca) e il colore dell'etichetta negli stati.

**Tre correzioni:**

1. **`atom-selection-element/default`** valeva `#03338F`. Portato a **`#0047BB`**
   (`colors/primary/33`). 41 consumatori, tutti nella famiglia selezione; descrizione
   generica, nessuna intenzione dichiarata. Scritto **solo il modo chiaro**.
2. **Il radio selezionato era rovesciato**: Figma disegnava un cerchio **pieno** del colore di
   stato con un pallino **bianco da 6**; il kit tiene il cerchio **bianco** e mette dentro un
   pallino **del colore di stato da 12** (`background-size: .75rem`). Rifatte tutte e cinque le
   varianti `type=radio, selected=true`.
3. **Il disabilitato aveva l'opacità sbagliata e sul nodo sbagliato**: `0,15` (non
   selezionato) e `0,20` (selezionato) sulla sola casella, con l'etichetta piena. Il kit mette
   **`0,5`** sull'input **e** `0,5` sull'etichetta, due regole distinte. Allineate su tutte e
   quattro le varianti disabilitate dei due atomi.

### Cosa resta da fare sul form

- **`comp-text-area`**: nel kit la textarea ha il bordo **intero** (1px `#909194` su quattro
  lati, misurato h 86), non solo inferiore come l'input. In Figma il campo bordato sta più in
  fondo nell'albero e non l'ho ancora isolato.
- **`uiform0004` non è uno switch**: è `btn-check`, i bottoni a interruttore di Bootstrap
  (checkbox e radio nascosti con l'etichetta vestita da bottone) in checked · unchecked ·
  disabled. È lo stesso meccanismo della barra a pillole di `index`.
- **`uiform0002`** (forma inline) e lo stato **`read-only`**, che la sonda non ha misurato
  perché il selettore con attributo non ha trovato nodi.

### Terza passata: textarea, `btn-check`, `read-only` — il form è chiuso

- **`comp-text-area` era già giusta.** La textarea del kit ha il bordo **intero** (1px
  `#909194` su quattro lati) e **raggio 4**, dove l'input ha solo il bordo inferiore e raggio 0,
  con padding `6px 8px` e `min-height: 38`. Figma dichiara esattamente questo. L'unico
  scostamento è l'altezza del riquadro di testo (88 contro 86), che dipende da quante righe di
  esempio mostra la variante, non dal modello.
- **`uiform0004` non è uno switch.** È `btn-check`: checkbox e radio nascosti con l'etichetta
  vestita da `.btn.btn-secondary.btn-sm`, dentro una `ul.list-toggle.gap-2.p-1.pb-3` — cioè
  **la stessa barra a pillole** che avevamo già costruito per `index`. I due componenti che
  servono (`.atom-button` e `.atom-list-toggle`) sono entrambi verificati. Resta
  nominato che `.atom-list-toggle` ha quattro pillole fisse (una attiva e tre no) invece di un
  asse `selected`: va bene per `index`, non è un componente generale.
- **`read-only` non ha àncora**: `grep readonly core.css` non trova **una sola regola**. È il
  secondo valore d'asse senza appiglio dopo `warning`, sugli stessi tre set.

---

## 3. Card — fatta il 18/09 (prima passata)

Nove provini e tredici casi. Le card sono la famiglia più esercitata dalle pagine, quindi qui
il provino serve a controllare la **matrice**, non la geometria di base.

### Quello che il kit dice, misurato

`.card`: raggio **16**, fondo bianco, ombra `rgba(0,0,0,.12) 0 3px 24px`, bordo trasparente.
`.card-title.h4.fw-medium` **20 / 26 / 500**; `.card-text` **18 / 25,2 / 400** senza
interlettera. Il `.card-body` è `16px 16px 8px` sulla card semplice e **16 su quattro lati**
sulla card-icon.

**La card-icon ha due forme nel kit**, e non sono due dimensioni a caso:

| caso | icona | titolo | corpo |
|---|---|---|---|
| `card-icon-case-01` | `icon-xl` | `h2.card-title.fw-semibold` → **28 / 600 / `#03338F`** | `span.caption` — **maiuscolo**, 16 Semi Bold |
| `card-icon-case-02` | `icon-l` | `h3.card-title.fw-semibold` → **24 / 600 / `#03338F`** | `span.fst-italic` — **corsivo**, 16 |

Figma le mappa bene: `size=large` sul primo, `size=medium` sul secondo.

### Cosa era già giusto

Raggio, ombra, fondo. Gli stili di testo: `heading/heading-4` (20 / 130 % / Medium) sul titolo
della card semplice — che è esattamente il `20/26/500` del kit — e `body/body-default`
(18 / 140 % = 25,2) sul corpo. I titoli della card-icon: **28 e 24, Semi Bold, `#03338F`** su
tutte e sei le varianti. Il corpo corsivo della `size=medium`.

### Una correzione

**Il corpo della `size=large` aveva i valori giusti e lo stile staccato.** Portava 16 / Semi
Bold / UPPER / ls 0,16px / 150 % — cioè esattamente `asset-specific/card/caption` — ma
`textStyleId` era vuoto su entrambe le varianti `size=large`. È la trappola della CODA 4.177
(qualunque scrittura di livello range dopo `setTextStyleIdAsync` stacca lo stile), trovata
preesistente. Riapplicato lo stile **e basta**: stessi valori, stessa altezza (24), legame che
regge.

### Un rilievo che non è (ancora) un difetto

Il `.card-body` del kit è `16px 16px 8px`; in Figma la card porta **16 su quattro lati**. Ma
la card resa **combacia al pixel**: 224 nel kit e 224 in Figma su `foglia-comunicati @1024`.
Gli 8 di differenza sono quindi compensati da qualcos'altro dentro la scatola, e correggere il
solo padding romperebbe un totale che oggi torna. Va decomposto prima di toccarlo — è la
regola dei due errori che si compensano, applicata al contrario: qui il totale è giusto e sono
gli addendi da verificare.

### Cosa resta da fare sulle card

Le nove famiglie di provino che non ho ancora aperto una per una — `card-simple-comunicato`
(due casi), `card-simple-news`, `card-simple-eventi` (due casi **colorati**, `bg-primary` e
`bg-primary-accent`, che nelle pagine non compaiono mai), `card-simple-download`,
`card-simple-reactive` (due casi), `card-picture`, e i **sei casi** di `card-portrait` con i
cinque rapporti.

## 3bis. Card — seconda passata: le card colorate (18/09)

### Il provino `uicard0005`, misurato sul DOM a 1024

Tre card affiancate in un `row g-4` di `col-12 col-md-6`, tutte 456×178:

| | fondo | `.card-date` | `.card-title` | `.btn-link` | testo ereditato |
|---|---|---|---|---|---|
| case-01 (nuda) | `#FFFFFF` | `#5D5E61` | `#1A1C1E` | `#03338F` | `#212529` |
| case-02 `bg-primary` | `#03338F` | `#E2E2E6` | `#FFFFFF` | `#FFFFFF` | `#DEE2E6` |
| case-03 `bg-primary-accent` | `#EEDC00` | `#5D5E61` | `#1A1C1E` | `#03338F` | `#212529` |

Ombra identica su tutte e tre: `rgba(0,0,0,.12) 0 3px 24px 0`.

### Due assi, non uno

Il case-03 ha gli stessi colori di testo del case-01 perché **il colore del fondo e il tema
sono indipendenti**:

- il fondo lo dà una **utility globale** — `.bg-primary { background-color: #03338f
  !important }`, `.bg-primary-accent { #eedc00 }`. La classe `.card-bg` che le accompagna
  **non dichiara niente**: nel CSS compare solo come negazione in
  `.timeline .tl-element .card:not(.card-bg)`;
- il tema lo porta un `data-bs-theme="dark"` sulla **colonna** che avvolge il case-02
  (`code-html-ui-card-simple-eventi.html`), non sulla card. La vetrina lo dice per esteso:
  le due classi di fondo «possono essere combinate con l'attributo `data-bs-theme`, che
  supporta i valori dark e light».

`card-bg` compare **due volte in tutto il kit**, entrambe qui: **zero** occorrenze nelle
dieci pagine.

### La scelta di modellazione

La library ha già i due token giusti e **inutilizzati**: `comp-card/surface/primary` =
`#03338F` (`colors/primary/30`) e `comp-card/surface/accent` = `#EEDC00` (`colors/accent/87`),
zero consumatori.

**Non aggiungo un asse di variante** a `comp-card-simple-text`: sarebbero 6 → 18 varianti per
una forma che il kit usa due volte in una vetrina, e nel kit il colore è una utility applicata
alla card, non una proprietà della card. Si riproduce sovrascrivendo il `fill` dell'istanza
con quei token e appuntando il modo di `Theme` sul contenitore. Se si vuole comunque l'asse,
la ricetta è nota (CODA 4.161).

### Una correzione: il grigio chiaro in tema scuro era di un gradino

Il kit scrive **due** regole esplicite:

```css
[data-bs-theme=dark] .card .card-date, [data-bs-theme=dark] .card .card-category { color: #e2e2e6 }
[data-bs-theme=dark] .caption { color: #e2e2e6 }
```

`#E2E2E6` è `colors/neutral/90`. In Figma valevano entrambi **neutral/95** (`#F3F3F3`):

- `comp-card/text/lighter` — 33 consumatori, tutte le date e le categorie;
- `atom-label/lighter` — 19 consumatori: nove `.caption` di card, dieci etichette di tab e la
  caption dell'intestazione di fascia.

Portati a neutral/90 **nel solo modo scuro** (il chiaro, `#5D5E61`, era giusto). Le etichette
di tab non hanno regola di tema nel kit: seguono la caption.

### Quello che era già giusto

- `comp-card/surface/default` è **bianco in entrambi i modi**, con la descrizione che cita
  `[data-bs-theme=dark] .card { --bs-card-bg: #fff }` — la card del kit in scuro resta bianca;
- `comp-card/text/darker` (titolo) dark = `#FFFFFF` ✓ (regola sugli `h*`);
- `atom-label/primary` (etichetta del `btn-link`) dark = `#FFFFFF` ✓;
- `heading/heading-4` è Inter **Medium** 20/130 % = 26, cioè l'`h3.card-title.h4.fw-medium`
  del kit: qui il tranello del `fw-medium` (CODA 4.166) **non** scatta.

### Il rilievo della prima passata è chiuso

Il `.card-body` `16px 16px 8px` non è un difetto: gli 8 in fondo al body incontrano gli 8 in
cima al footer e fanno **16**, che è l'`itemSpacing` fra `body` e `bottom` in Figma.
Decomposto addendo per addendo sulla card eventi a 1024:

- kit: 16 + 24 + 16 + 52 + 8 + 8 + 38 + 16 = **178**
- Figma: 16 + 24 + 16 + 52 + 16 + 38 + 16 = **178**

(il 24 è la line box del `.mb-3`: lo `span.card-date` misura 20, ma la riga la detta il
`.card-wrap` che lo contiene, come già visto sulla `.caption`).

### Due divergenze nominate

- `comp-card/text/default` dark vale `#FDFDFD` (neutral/99) dove il kit rende `#DEE2E6`: ma
  quel valore il kit non lo scrive, lo eredita dal `--bs-body-color` di serie di Bootstrap.
  Stessa classe della 4.185 — non allineato (CODA 4.203);
- `comp-card/text/link`, `comp-card/text/inverted` e `comp-card/text/accent` non hanno né
  consumatori né àncora nel kit (CODA 4.204).

## 3ter. Card — terza passata: reattiva, ritratto, tag, e i buchi (18/09)

Provini aperti: `uicard0001` (simple), `uicard0003` (comunicato, 2 casi), `uicard0004` (news),
`uicard0006` (download), `uicard0007` (reattiva, 2 casi), `uicard0008` (picture),
`uicard0009` (ritratto, 6 casi).

### Le costanti della famiglia, misurate a 1024

`.card-body` `16 16 8` · `.card-footer` `8 16 16` · raggio 16 (angoli bassi del footer 16) ·
`.card-title` 20/500/26 · `.card-text` **18**/25,2 · `.card-date` 16/400/22,4 in una line box
da 24 · `.btn.btn-sm` 38 · il `btn-link` che fa da titolo 46 (20/600/30).

⚠ Gli **8** del body esistono **solo se c'è il footer**: `.card .card-body:has(+ .card-footer)`.
Senza footer il body è 16 su quattro lati.

### Quattro correzioni sulla card reattiva

1. **`CTA-position=title`, due errori che si compensavano.** Il kit alza il titolo-CTA di 6 e
   lascia 8 sotto (`.card-title:has(> a.btn)`): il body parte a **10** dal bordo e lo stacco al
   testo è **8**. In Figma era `paddingTop 16` + `itemSpacing 0` → 128 invece di 130,375.
   Corretto sulle quattro varianti (→ 130).
2. **La combinazione del provino non esisteva.** Il case-02 è un 636×358, cioè **16:9**, con la
   CTA nel titolo, e `16:9` c'era solo con `CTA-position=bottom`. Creata la settima variante.
   ⚠ L'inserimento ha rifatto scattare la trappola del set orizzontale `FIXED` con varianti a
   `FILL`: da 334 a 281 tutte e sette. Rimesse a `FIXED` col set a `HUG`.
3. **`has-abstract` non governava niente** sulle cinque varianti `title`: nessun nodo portava il
   riferimento. Puntata al frame `text`.
4. **Sei riquadri immagine su sette erano vuoti** (`fills` a zero): dal pannello la card usciva
   come una scatola bianca. Applicato il `fill` IMAGE del 9:10.

### Tre correzioni sulla card ritratto e sul tag

5. **La CTA tonda era 56 invece di 46.** Il kit la **dichiara**: `.btn.btn-cta { width: 2.875rem }`
   sopra il `height: 2.875rem` di `.btn`. Padding a 11 sulle undici varianti, e riposizionata:
   `default` in alto a sinistra (il `.card-header`), `minimal` in basso a destra (il
   `.card-footer`), 16/16 in entrambi i casi — misurato sul provino.
6. **`has-top-cta` era cablata su 3 varianti su 7** del lato `default`: su `1:1` e `16:9` la CTA
   si vedeva sempre. Cablate e spente per difetto.
7. **Il pallino del tag**: il kit ha `.tag.tag-dot` trasparente, **#00297A**, pallino **8×8** in un
   `padding-left: 14`; Figma aveva 6×6 e #03338F. Corretti pallino, colore ed `itemSpacing`
   (8 → 6, perché il testo resti a 14).

E lo stacco data → tag è **16,5**, non 8: `margin-left: 12` più il glifo spazio fra due `span`
inline. Corretto sulle sei varianti di `comp-card-simple-text`.

### Tre forme che il kit ha solo in vetrina

Come `card-bg`, non compaiono in nessuna delle dieci pagine:

| forma | occorrenze nel kit | stato |
|---|---|---|
| `.card.card-picture` | 1 (il suo provino) | **creato** (v. sotto) |
| `.card-category` (+ icona a `space-between`) | 1 (comunicato case-01) | non modellabile: il `meta` è data + slot tag |
| `.card.shadow-none .picture-wrap` | **0** | CSS inerte (raggio 16 su 4 lati, `margin: 0 1rem`) |

La `card-picture` ha una geometria sua: scatola alta **315 fissi**, `picture` **assoluta a
`left: 50%`**, quindi la foto resta a misura naturale (636×315) e sta **centrata** — non si
stira come nella reattiva.

### Una divergenza in più della stessa famiglia

«1.2 MB - PDF» è `.text-secondary.fw-semibold` = **#6C757D**, il `$gray-600` di serie di
Bootstrap, dove `atom-label/lighter` vale #5D5E61. Terza dopo la 4.185 (form) e la 4.203
(testo di card in scuro).

### Collaudo

Dopo il lotto: 17 frame di pagina «mossi» fino a +131 — tutti **latch**. Passato il rastrello
(3901 TEXT su 3961), le 54 altezze sono tornate esatte: 11 entro ±1, 41 entro ±5, massimo
230,57. Zero frame mossi davvero: le correzioni sono tutte di vetrina, come prevede la regola
della matrice e della cella.


### `comp-card-picture`, creato

Clonata la variante `16:9/bottom` della reattiva e staccata dal set; rifatta la scatola foto:
**315 fissi**, `clipsContent`, raggio `16 16 0 0`, e dentro un rettangolo **636×315** in
`ABSOLUTE` con `constraints CENTER/MIN`. È il comportamento del kit a ogni larghezza, misurato:

| tela | card | scatola | foto | x della foto |
|---|---|---|---|---|
| 375 | 319 | 319×315 | 636×315 | −130,5 (sborda per lato) |
| 744 | 516 | 516×315 | 636×315 | −60 |
| 1024 | 936 | 936×315 | 636×315 | +150 (due bande bianche) |
| 1920 | 1296 | 1296×315 | 636×315 | +330 |

Tolto il blocco `top` (la card-picture non ha meta), ripuliti i riferimenti ereditati — il
`clone()` li aveva già persi tutti — e dichiarata una `has-abstract` propria. Il piede torna al
kit: 8 + 38 + 16 = **62**.

### Cosa resta delle card

Nulla di misurabile: le nove famiglie di provino sono state aperte tutte. Restano **decisioni**,
non lavoro: la meta «categoria + icona» del comunicato case-01 (1 occorrenza in tutto il kit),
il `.card.shadow-none .picture-wrap` (CSS inerte), `img-ratio=4:3, content=default` sul ritratto
(nessun àncora), i tre token di card senza consumatori (CODA 4.204) e le due divergenze
DLS/Bootstrap (CODA 4.203, 4.215).
