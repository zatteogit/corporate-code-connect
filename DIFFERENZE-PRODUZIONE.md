# Differenze fra produzione e kit

Cosa fa `posteitaliane.it` in modo diverso dal kit Corporate **v1.2.2** (`html kit/`). Sono
appunti presi componendo le pagine di produzione in Figma: ogni voce dice cosa rende la
produzione, cosa rende il kit e come è stata trattata in Figma.

Le misure vengono dal DOM renderizzato: `tools/gate/prod.mjs` per la produzione e
`tools/gate/misura_elementi.mjs` per il kit. Le cartelle `scratchpad/prod-render/*` hanno i
TSV di ogni sonda.

**⚠ 24/09 — i telai sono stati portati al kit** (fra produzione e kit vince il kit). La colonna «Figma» e le note
**pagina** descrivono come la produzione era stata riprodotta prima; lo stato di oggi, voce per voce, è in
`SEGNALAZIONI-PRODUZIONE.md`, «Stato dei telai Figma». Due voci qui sotto non sono differenze: la data maiuscola del
comunicato (la `.caption` del kit è già `uppercase`) e il nome del manager che va a capo nel bottone (è il `.btn` del
kit).

**⚠ 24/09, seconda passata — contenuti di produzione, tutto il resto kit.** Anche le forme che il kit non ha sono state sostituite con la forma del kit più vicina (caroselli 01 · 03a · 05b · 06, `list-file`, paginazione, fisarmonica): le voci su `swiper-fascia`, `swiper-tab`, `list-arrow`, `custom-pagination` e «Filtri» descrivono la produzione, non più i telai. La tabella è in `SEGNALAZIONI-PRODUZIONE.md`, sezione 2. E una voce di quelle sezioni non è una differenza: i caroselli **senza controlli da lg** sono il blocco di Swiper del kit (slide ≤ `slidesPerView`).

**Come si legge la colonna «Figma»**
- **pagina**: override sulle istanze della pagina di produzione. Il componente resta fedele al kit.
- **residuo**: lasciato diverso e nominato in `CODA.md`.
- **componente**: la differenza ha fatto emergere un errore del componente rispetto al **kit**,
  corretto lì.

Le differenze sono fatti misurati. Se siano scelte volute della produzione o suoi difetti non lo
sappiamo: dove una voce sembra un difetto lo dico, ma resta un'ipotesi.

---

## In generale

- **Fra produzione e kit vince il kit** (decisione dell'utente, 23/09). Le differenze da portare a chi mantiene
  la produzione sono raccolte in `SEGNALAZIONI-PRODUZIONE.md`; questo file resta il registro pagina per pagina.
- **La produzione usa forme che nella v1.2.2 non esistono**: `swiper-card`, `swiper-fascia` (con `swiper-grid` e
  `data-slides-per-view-*`), `card-text-ellipsis`, `box-search`, `list-arrow`, `custom-pagination`,
  `text-bg-gray`. Stessa `core.min.css` e stesso `sprite.svg` per il resto.
  ⚠ Corretto il 23/09: `bg-primary-light` **c'è** nel kit (`core.css:16332`, «predisposta» nel changelog),
  `concept-boxed mode-minimal` c'è (`foglia-manager`, `menu`), e `section-split` è nella vetrina del kit
  (`ui-content`), mentre le pagine del kit scrivono `section-spit` (refuso del kit).
- **Metà delle pagine monta il corpo col JavaScript**: per quelle pagine il sorgente HTML non
  basta e vale solo il DOM renderizzato.
- **Le foto sono vere** (da `media.poste.it`), mentre il kit usa `picsum.photos`. In Figma stanno
  su «Image assets», sezione «produzione — home».
- **Le foto sono art-directed**: il `<picture>` carica un file diverso per fascia di larghezza —
  `-s` a xs e sm, `-m` a md, `-l` da lg (misurato su intro e assemblea della Home). La scatola
  dell'immagine è centrata e in `cover`, quindi in Figma si mette il file giusto su ogni tela.
  Il kit usa un'immagine sola.

## Header

**24/09 — sull'header vince la produzione** (decisione dell'utente), anche nel componente della library: le tre
righe qui sotto ora descrivono il kit, che è quello che differisce (`SEGNALAZIONI-KIT.md`). **Tranne il badge PST**, che
resta una differenza della produzione: la library ha verde (`positive`) e il grigio del kit `#46474A` con testo bianco
(`negative`), non il `#C6C6C9` del sito.

| | produzione | kit | Figma |
|---|---|---|---|
| Barra alta, a sinistra | «I nostri siti ⌄» (bottone con tendina, `p-md-0`: da md niente padding) + logo TG, a ogni larghezza (il TG sparisce a xs) | navigazione Privati · Business · Premium · Chi siamo + TG da md; sotto md solo «Privati» | pagina |
| Badge del titolo PST | grigio (`text-bg-gray`, `#C6C6C9`, testo scuro), valore in tempo reale | verde (`text-bg-success`), «PST 9,12 € +1,46» fisso | **componente**: `positive` verde / `negative` `#46474A` testo bianco (grigio del kit); il `#C6C6C9` del sito non entra |
| Icona di «English» | globo (un `<img>`) | `042a-panorama-m`, il segnaposto dello sprite | pagina (`base/083-language` della library esterna) |

Nota: l'icona del «Menu» senza cerchio **non** è una differenza. Kit e produzione rendono
entrambi l'icona nuda; è il componente Figma che aveva il cerchio (corretto) e il kit che
dichiara una regola morta (v. `SEGNALAZIONI-KIT.md`).

## Intro fotografica (fascia 1 della Home)

- Stessa struttura del kit (`col-md-5 col-xxl-4`). La Home usa l'overlay **chiaro**, che nessuna
  pagina del kit usa.
- A md il titolo è lungo e la CTA finisce **sotto** i 470 della scatola, tagliata: in produzione
  a 834 «Scopri di più» non si vede. In Figma l'intro taglia come la produzione.

## «Chi siamo»

- Testo con «mostra tutto» (`btn-link` con collapse). Lo stacco sopra il bottone è
  `mt-3 mt-lg-4`: 16 sotto lg, 24 da lg. In Figma: token `page/cta-gap/mt-3-lg-4`.

## Widget del titolo PST

- In produzione è un **iframe di terzi** (`resizableIFrame`), alto 663,56 a lg, 689,97 sotto lg
  e 493,59 da xl. Nel kit non c'è un modulo equivalente (in `sub-investitori` c'è solo
  un'immagine segnaposto).
- In Figma si usa `mod-infografica` con `.atom-PST-card`, che ha altezze proprie. **residuo**.

## Highlights

- I tre pittogrammi sono SVG di `media.poste.it` e la library esterna non li ha: restano i
  segnaposto `.atom-1_1ico-placeholder`. **residuo**.

## Calendario finanziario (timeline)

- La timeline è `col-12` a ogni larghezza. Nel kit è `col-12 col-xl-10 offset-xl-1`, quindi da
  xl più stretta.
- La data è in grassetto (`fw-bold`); nel kit è una `card-date` normale e grigia. **pagina**.

## «Bilanci e relazioni»

- Nell'intestazione resta nel DOM una `.caption` **vuota**, che porta comunque il suo
  `margin-bottom: 4`: l'intestazione fa 64,41 invece di 60,41. **pagina** (`paddingBottom: 4`).

## Card dei comunicati

| | produzione | kit | Figma |
|---|---|---|---|
| «PDF» a destra di «Scarica» | visibile | nello stesso punto, ma **commentato** nell'HTML | componente (il dettaglio stava impilato sotto: ora sulla riga del link) + pagina (acceso) |
| Riga data / «Price sensitive» | `d-flex`: stacco 12; se lo spazio manca la data si restringe e va a capo da sola, col tag a filo destro | blocco con due `span` in linea: stacco 16,5 (12 di margine + lo spazio) | pagina |
| Larghezza della card | larga quanto il **contenuto** e centrata nella slide (la slide ha `justify-content: center`, la card non ha `w-100`): 308,38 contro 416 a 1920 | larga quanto la **slide** (misurato su `foglia-educazione-finanziaria`: 336 a 834, 416 a 1920) | pagina, per scelta dell'utente (23/09) |
| Altezze pareggiate | sì, col JavaScript, su **tutte** le slide, anche quelle fuori vista | no: l'equalizzazione è nel codice ma non si attiva su nessuna pagina del Corporate | pagina (a 834 la slide fuori vista resta nella fila a opacità 0) |

## Caroselli

- **Controlli**: frecce tonde da 46 (`btn-cta`). Nel kit i controlli sono alti 38. **residuo**
  (−8 su ogni fascia con controlli).
- **`swiper-fascia`**: carosello dentro una `col-lg-10 offset-lg-1` (traccia 824 · 974 · 1124
  da lg), senza controlli da lg in su. Il kit non ha questa forma. In Figma è composta con la
  traccia e le card della library, con tre token di larghezza di slide
  (`mod-cardset/carousel/slide-width/track-lg-10/*`).
- **Pareggio delle altezze sotto md**: a 744 le card del carosello a fascia e di «In evidenza»
  **non** sono pareggiate (444 · 418 · 444 e 418 · 442 · 442), ma la traccia è alta quanto la card
  più alta della fila, anche se è fuori vista. A 834 invece «In evidenza» pareggia (365,13 × 3).
- **Controlli senza CTA sotto md**: alti 70 — frecce 46 + il `row-gap` di 24 verso una
  `.swiper-action` vuota che resta nel markup (`flex-column-reverse`). In Figma: `paddingBottom: 24`.
- **Paginazione**: puntini dinamici pieni (8 · 5,28 · 2,64). In Figma `.atom-dots` ha il secondo
  vuoto. Da verificare anche contro il kit.

## Card reattiva

- Il paragrafo è 16/24; nel kit è 18/140 %. **residuo** (+1 a riga).
- Dove il titolo chiude il corpo della card, la produzione lascia 16 sotto il `.card-title`
  (`margin-bottom: 1rem`) e il kit no (v. `CODA.md` 4.298). **pagina** (`paddingBottom: 16` sul
  corpo). ⚠ Sulle card dei comunicati l'`h3` misura invece `margin: 0`: la regola va
  ri-misurata card per card prima di applicarla a un'altra pagina.

## Section visual (fascia «Entra a far parte…»)

- Il `.visual-body` **non ha `.container`**: il titolo è largo quanto la tela meno 96
  (928 · 1184 · 1824). Nel kit il container c'è e il titolo sta in una colonna da 517 a lg, 546
  a xl e 636 a xxl.
- In Figma a 834 e 1280 il titolo va a capo dove in produzione no. La fascia ha altezza fissa,
  quindi l'altezza non cambia; il `maxWidth` di un figlio d'istanza però non si può scrivere.
  **residuo**.

## Assemblea degli azionisti

- Stessa geometria del kit (`col-md-5 col-xxl-4`, pannello giallo largo colonna + 24).
- Sotto md è impilata: blocco giallo al vivo (32 · testo · 32), poi foto al vivo alta 300.
- In Figma è una fascia in auto-layout legata agli stessi token dell'intro, impilata a 744 (v.
  `CODA.md` 4.305).

## Footer

| | produzione | kit | Figma |
|---|---|---|---|
| Blocco societario | «Poste Italiane S.p.A.» in grassetto, poi C.F. (con «n.»), REA, P.IVA | «Informazioni societarie», «Poste Italiane S.p.A.», «Capitale Sociale…», C.F., REA, P.IVA | pagina |
| Logo | 194×25 | 128×16 (PNG, inchiostro 124) | residuo (in Figma 118×16) |
| Icone social | facebook · X · linkedin · **instagram · youtube** | facebook · X · linkedin · **youtube · instagram** | residuo (i vettori stanno nel componente e sull'istanza non si riordinano) |
| Link in fondo | 14/21, sottolineati | 16/24 | pagina |
| Stacco badge → testi, sotto lg | 16 (`mb-3`) | 24 (`row g-4`) | pagina |
| Badge dei partner | tre: due Webranking e Top Employer | due immagini nel markup: `webranking-badge` e `top-employer-badge` | pagina |

---

# Investitori (`/it/investitori`)

Otto fasce: intro fotografica · widget PST · comunicati price sensitive · risultati (`section-split`) ·
bilanci e relazioni (`swiper-tab`) · calendario finanziario · highlight 2025 · per saperne di più.
Intro, calendario e footer sono quelli della Home: valgono le voci sopra.

## Widget PST

- Qui il widget ha un titolo sopra l'iframe («Poste Italiane - PST», `h2` 28/500 centrato, `mb` 8) e
  una CTA sotto, «Approfondisci» (`btn-secondary btn-sm`, freccia a sinistra, 24 di stacco).
  Sulla Home non ci sono. In Figma: TEXT e `.atom-button` aggiunti nella colonna. **pagina**.
- L'iframe è alto 689,97 sotto lg, 663,56 a lg e 493,59 da xl. **residuo**, come sulla Home.

## Risultati (`section-split`)

- Classe che il kit usa nella vetrina `ui-content`; le pagine del kit scrivono `section-spit`. Due colonne da lg: a sinistra
  titolo e `.content-evidence`, **centrati in verticale** (`justify-content-center`); a destra due card.
- I bottoni delle card sono `btn-secondary btn-sm` con l'icona **a destra** (`flex-row-reverse`):
  «Scarica» con `017a-file-download-m`, «Ascolta» con `056a-play-arrow-m`. Sulla Home le card
  simili hanno un `btn-link` con l'icona a sinistra. **pagina**.
- Il `.card-title` qui ha `margin-bottom: 16` (sulle card dei comunicati è 0). **pagina**.

## Bilanci e relazioni (`swiper-tab`)

- Carosello a slide **verticali**: ogni slide è una colonna di due card. Due slide per vista da md,
  una sotto md. Traccia `bg-track-over`: parte dal bordo alto della `.swiper` (niente rientro di 40
  in cima) e rientra di 40 in fondo.
- È `col-lg-10 offset-lg-1` **solo da lg** (traccia 824 · 974 · 1124); sotto lg è a tutta riga.
  In Figma: token `mod-cardset/carousel/slide-width/track-lg-10/1-1-2-2` (351 · 516 · 336 · 376 · 451 · 526).
- Il titolo ha `mb-4 mb-lg-0`: 24 in più fra titolo e traccia **sotto lg**. **pagina** (`paddingBottom` 24
  sull'istanza di `comp-intestazione-fascia` a 375, 744 e 834).
- Il corpo della card ha un `card-wrap mb-3` **vuoto** sopra il titolo: il titolo parte a 32 dal bordo
  invece di 16. **pagina** (`paddingTop` 16 sul `body`).
- Da md in su le card sono **pareggiate** col JavaScript (154 da lg, 180 a md); sotto md no. In Figma
  altezza `FIXED` da md in su, `HUG` sotto. **pagina**.
- Controlli: solo la CTA «Approfondisci» (`btn-primary`) da md; sotto md CTA più frecce, come gli
  altri caroselli.

## Card dei comunicati price sensitive

- Stessa card della Home. Il pareggio col JavaScript prende il massimo su **tutte** le 14 slide,
  quindi l'altezza non si deduce dalle tre in vista: 471 a lg, 372 a md e xl, 320 a xxl. Sotto md
  niente pareggio, ma la traccia è alta quanto la card più alta della fila (294 a 744, 372 a 375).
  In Figma: una card `FIXED` a quell'altezza, le altre in `FILL`. **pagina**.
- A md e da xl la seconda card è larga quanto il contenuto (308,38), come sulla Home. In Figma resta
  larga quanto la slide, come si è deciso per la Home.
- La data va a capo in due righe da 22,4 (44,78); in Figma la riga è 24. Non cambia l'altezza della
  card, che è pareggiata. **residuo**.

## Highlight 2025

- Da lg è una **griglia** 3×3 dentro la traccia (`swiper-grid`, nessun controllo); sotto lg è un
  carosello a una riga con le frecce (due slide per vista a md, una sotto md).
- La card è la `card-icon` degli highlight della Home, con `max-width: 378` (a 744 è 378 dentro una
  slide da 516, centrata).
- In Figma: da lg la `.swiper` è un `WRAP` largo quanto la traccia; sotto lg `NO_WRAP` con clip e le
  slide fuori vista nascoste. I pittogrammi restano segnaposto. **residuo**.

## Per saperne di più

- Carosello a traccia piena (non `col-lg-10` come lo `swiper-fascia` della Home), tre card reattive
  senza abstract, niente controlli da lg.
- Le foto sono in un solo formato (`/lg/`): le varianti `/md/` e `/sm/` rispondono 403, quindi qui non
  c'è art direction.

---

# Carriere (`/it/carriere`)

Cinque fasce: intro fotografica · carosello a fascia a due card («Perché scegliere Poste») ·
«I nostri riconoscimenti» · fascia foto «Persone di Poste» · «Lavora con noi». I tre caroselli sono
`section-context swiper-fascia` (`col-lg-10 offset-lg-1`), la stessa forma della Home.

## Intro

- Solo il titolo: niente sottotitolo e niente CTA. Il titolo mantiene il suo `margin-bottom: 8`
  anche senza niente sotto; a 375 e 744, dove l'intro è impilata e alta quanto il contenuto, sono 8 in
  più. **pagina** (`paddingBottom` 8 sull'istanza di `.atom-main-headings`).
- Foto art-directed come sulla Home (`-s` · `-m` · `-l`).

## Caroselli a fascia

- Carosello a **due** card: slide 351 · 516 · 336 · 376 · 451 · 526, la stessa geometria dei bilanci di
  «Investitori» (token `…/track-lg-10/1-1-2-2`).
- Card reattive **con** abstract, e il paragrafo è **16/24**. Nel kit (e nel componente) è 18/140 %:
  qui la differenza costa una riga su quasi ogni card, quindi il paragrafo prende `body/body-small`.
  **pagina**. (Sulla Home la stessa differenza era rimasta un residuo.)
- Da md in su le card sono **pareggiate** e l'altezza la detta la card più alta, anche se è fuori vista:
  a 834 la terza card dei riconoscimenti resta nella fila a opacità 0. Sotto md niente pareggio.
- Il lato della freccia nel «Scopri di più» cambia card per card (`flex-row-reverse` su alcune):
  seconda card del primo carosello a sinistra, terza card di «Lavora con noi» a destra. **pagina**.
- Lo stacco fra due `section-context` di fila, quando la seconda ha la traccia, è 40 sotto md e 24 da md.
  Token nuovo `page/section-gap-before-context-track`.

## «Persone di Poste» (`module-display concept-photo module-overlay`)

- Stessa geometria dell'Assemblea della Home, ma col velo **chiaro**: pannello bianco a opacità 0,7
  (il `::before`) invece del giallo, titolo `#1A1C1E`, testo `#46474A`. Sotto md il blocco del testo
  non ha nessun fondo.
- Il titolo è un `h2.carousel-text-heading` **Bold 700** (28/36,4), preceduto da un `h2.heading` vuoto
  che porta solo i suoi 8 di margine. In Figma: `heading/heading-2` e 8 di `paddingTop` sul blocco.
- CTA «Guarda i video» (`btn-primary btn-sm`) con `043a-video-library-m` a sinistra.

---

# Sostenibilità (`/it/sostenibilita`)

Sette fasce: intro · «Highlight 2025» · fascia foto «Il nostro approccio alla sostenibilità» · testo
«Guidiamo la transizione sostenibile dell'Italia» · due caroselli di card reattive · split «Polis».

## Highlight 2025

- Tre `card-icon` in una fila con la traccia (`swiper bg-track`), niente controlli da lg. Il paragrafo
  va a capo in modo diverso per card: pareggiate da md col JavaScript. Pittogrammi SVG di
  `media.poste.it`, assenti dalla library esterna: segnaposto. **residuo**.

## «Il nostro approccio alla sostenibilità»

- Fascia foto col velo **giallo** (`data-pi-overlay=primary-accent`), come l'Assemblea della Home, ma
  senza testo sotto il titolo. Il titolo è `h2.heading.fw-normal` (**400**) con «sostenibilità» in
  `strong` (600), preceduto dall'`h2` vuoto da 8. In Figma il TEXT è a due pesi (stile staccato).
- Sotto md lo stacco titolo → bottone è 24, da md 32 (il margine dell'`h2` si somma al `mt-4`).
  **pagina**.

## «Guidiamo la transizione sostenibile»

- Titolo a tutta riga, testo in una `col-lg-8 offset-lg-2` **annidata** dentro una `.content` a tutta
  riga: 327 · 492 · 672 · 600 · 720 · 840 di testo (token nuovo
  `page/body-column/lg-8-offset-2-nested-text`). Tre paragrafi centrati con un pezzo in `strong` (600),
  poi una `section` a scomparsa e il bottone «mostra tutto»: lo stacco prima del bottone è il
  `margin-bottom` della `section`, 32 sotto md e 48 da md (`page/section-gap`).

## I due caroselli di card reattive

- Senza titolo e **senza traccia dipinta** (`swiper card-set`, niente `bg-track`). Tre card per vista
  da lg, pareggiate da md.
- ⚠ Le foto sono **scambiate** fra due card: «Contrastiamo il cambiamento climatico» mostra la foto
  `agireconeticaetrasparenza` e «Agiamo con etica e trasparenza» quella
  `contrastareilcambiamentoclimatico`. Sembra un errore di redazione; in Figma è riprodotto com'è.
- I testi della produzione hanno «parita» e «comunita» senza accento: riprodotti com'è.

## «Polis» (`section-split`, senza fondo)

- Immagine a sinistra (`col-lg-6 d-none d-lg-flex`, raggio 16, centrata in verticale) e testo a destra:
  titolo, `.content-evidence`, CTA `btn-primary-accent`. Sotto lg l'immagine passa **dentro** la colonna
  del testo, fra titolo e paragrafo (`col-12 d-lg-none`).

---

# Governance (`/it/governance`)

Sei fasce: intro · testo · due caroselli a fascia di card reattive (senza titolo) · Assemblea (la stessa
della Home) · «Documenti».

## Caroselli

- `col-lg-10` con **tre** slide per vista già da md (216 a 834): il profilo `track-lg-10/1-3-3-3`, non il
  `1-2-3-3` di Carriere. A md le tre card stanno in vista e i controlli non ci sono.
- ⚠ Due paragrafi finiscono con `<br>&nbsp;` nell'HTML («Il collegio sindacale…» e «Un portale per
  segnalare…»): una riga vuota in più che, col pareggio, allunga tutta la fila di 24. In Figma è un
  ` ` più uno spazio non separabile in coda al testo. **pagina**. Sembra un residuo di redazione.

## «Documenti»

- Titolo centrato **senza** barretta gialla (`content-heading text-center`, 36,41) e una card con una
  `ul.list-arrow`: dieci link `btn-sm btn-link` con la freccia a sinistra, `text-wrap-auto h-auto` (vanno a
  capo e l'altezza segue il testo, 36 su una riga), `my-1` sotto md, due colonne da xl (`col-xl-6`). La
  `ul` tiene i suoi 16 di margine sotto.
- La classe `list-arrow` non esiste nel kit e la library non ha un componente per un elenco di link che
  vanno a capo (`.atom-button` ha l'altezza fissa 38). In Figma: card composta sui token della card
  (`comp-card/surface/default`, `corner/smooth`, `card-shadow`) con righe icona + TEXT sugli stessi
  colori del bottone link, e due token per la larghezza e il padding delle voci
  (`page/list-arrow/item-width`, `page/list-arrow/item-padding-y`). **pagina**.

---

# Media (`/it/media`)

Quattro fasce: intro · comunicati stampa (lo stesso carosello di «Investitori», titolo «Comunicati Stampa»)
· `section-visual` a due riquadri («TG Poste», «Dicono di noi») · split «Media Galley» su fondo.

- **Comunicati**: stesse card, ma la fila da pareggiare è un'altra, quindi l'altezza cambia: 419 a lg, 346
  a xl, 320 a xxl (Investitori: 471 · 372 · 320). **pagina**.
- **`section-visual`**: `visual mode-multi` a due `visual-object` col velo scuro, titolo 28/600 bianco e
  CTA `btn-primary` (in tema scuro: fondo bianco) con la freccia **a destra**. Da md due riquadri
  affiancati da 400, sotto md impilati. In Figma `mod-visual-minimal type=double`.
  Il confronto ha fatto emergere un difetto del **componente** rispetto al kit: il `.visual-body` ha 24 sotto
  **più** i 16 del `mb-3` del `.btn-container`, e `.atom-visual-multiple-element` ne aveva 16 in tutto
  (il titolo stava 24 più in basso; l'altezza del riquadro è fissa, quindi il collaudo non lo vedeva).
  **componente**.
- **Split «Media Galley»**: `section-bg bg-primary-light` (fondo `#EEF0FF`, classe del kit che nessuna pagina del kit usa) con 48
  di padding (32 sotto md), immagine a sinistra da lg, CTA `btn-primary-accent` **senza icona**. Il titolo è
  «Media Galley» (sic) in produzione. Essendo l'ultima fascia con un fondo, fra lei e il footer non c'è stacco:
  in Figma `main` senza `paddingBottom`. **pagina**.

---

# I nostri manager (`/it/azienda/chi-siamo/i-nostri-manager`)

Tre fasce: intro `concept-boxed mode-minimal` (solo titolo e briciole) · i tre vertici · i 24 manager.
Ogni fascia di card è una `col-10 col-md-12 col-lg-10` con dentro una riga di `col-12 col-md-4 my-3`:
**una card per riga fino a sm, tre da md**. Larghezze di card 288,5 · 426 · 216 · 242,66 · 292,66 ·
342,66 (token `page/manager-grid/card-width` e `…/width`).

- **La card è una reattiva col titolo-CTA** (`card-title` che contiene un `btn-link stretched-link`, foto
  4:3, ruolo in un `p`). Il kit v1.2.2 non ha questa forma: le due card reattive del kit hanno il link nel
  `.card-footer`. In Figma è la variante `CTA-position=title` di `comp-card-simple-reactive`. **pagina**.
- **Il nome va a capo dentro un bottone alto 46.** Il link porta `white-space-normal` (classe che nel kit
  non esiste) e `.btn { height: 2.875rem }` resta dichiarata: un nome che non entra va su due righe
  centrate (60) che **sbordano** dal bottone, sopra e sotto. Succede a 14 nomi su 27 a 834 e a 2 a 1024
  («Silvia Maria Rovere», «Francesca Giannone»). In Figma si riproduce per istanza: bottone, etichetta e
  TEXT a `FILL`, testo in `HEIGHT` e centrato, solo dove il bottone naturale supera la colonna. Misurato
  il bottone di ogni card in produzione (`prod.mjs --selettori='main .card h3 a'`): Figma manda a capo
  **gli stessi 14** a 834; a 1024 misura «Andreana Esposito» ~0,3 più larga del browser (210,375 contro
  210,66 disponibili) e la lascia su una riga a mano. **pagina**, e un difetto di produzione: un titolo a
  due righe in una scatola a una.
- **Il ruolo non è un `.card-text`**: è un `p` senza classe, quindi prende il colore del `.card` di
  Bootstrap (`var(--bs-body-color)` = `#212529`) e non il `#46474A` del kit. In Figma
  `comp-card/text/darker` (`#1A1C1E`): la library non adotta i colori di serie di Bootstrap (stessa scelta
  del form). Il corpo è 16/24 come nelle altre pagine di produzione (`body/body-small`). **pagina**.
- **Pareggio per sezione da md**: 290/338 a 834, 286/334 a 1024, 323,5/371,5 a 1280, 361/385 a 1920
  (vertici/manager). Sotto md ogni card ha la sua altezza. In Figma le card sono in una `WRAP`, dove il
  `FILL` verticale non funziona: altezza `FIXED` al massimo naturale della sezione. **pagina**.
- L'intro è la `mode-minimal` del kit (`foglia-manager`, `menu`) e ha dato due difetti di **componente**,
  non di produzione: il fondo `#f5f5f7` da lg e la briciola radice in maiuscolo (v. CODA 4.313).

---

# Scheda di un manager (`/it/azienda/chi-siamo/i-nostri-manager/paolo-iammatteo`)

Composta prima su `laura-furlan`; dal 24/09 i telai portano Paolo Iammatteo (richiesta dell'utente). Stessa struttura,
stesse regole: cambiano testi, foto e numero di paragrafi.

È la `foglia-manager` del kit, con poche differenze:

- **Briciola**: `d-none d-lg-block breadcrumb-lg-trim-a` (nel kit `d-none d-sm-block`, senza taglio). Sotto
  lg non c'è; da lg il livello intermedio diventa «...» (la regola `breadcrumb-lg-trim-a` sta nel CSS del
  kit, ma il markup del kit non la usa). **pagina**.
- **Rail**: foto `formatolibero` **4:3** (280 · 340 · 400 da lg, contro la foto verticale del kit) e sotto
  nome in `.caption` maiuscola più ruolo: è il blocco che nella `foglia-manager` del kit è commentato e
  nella `menu` c'è. **Nessuna** `contextual-share`. Sotto lg il rail è una colonna vuota da 24 (il `mb-4`).
  In Figma: rail clonato da `menu`, condivisione spenta, e sotto lg la colonna `FIXED` a 24 (senza figli
  visibili terrebbe l'ultima altezza). **pagina**.
- **Corpo**: quattro paragrafi (sette per Furlan) di prosa 18/25,2 con 24 fra l'uno e l'altro, una `section` con 96 sotto (64
  sotto md, `page/section-gap-double`) e una nota in una seconda `section` con due link sottolineati
  `#0047BB`. Niente `lead`, niente citazione. **pagina**.

# Header a xs: il logo TG Poste

- In produzione il logo «TG Poste» della barra federata **non c'è sotto sm** (a 375 manca su tutte le
  pagine misurate, a 744 c'è). La barra federata di produzione non è quella del kit (che ha «Privati» e
  un'altra struttura), quindi non c'è una regola del kit da citare. In Figma: `tgposte` spento
  sull'istanza in tutti i telai di produzione a 375 (sei ce l'avevano ancora, clonati da tele più larghe).
  **pagina**.

---

# Codice etico (`/it/governance/sistema-di-governance/codice-etico`)

Tre fasce: intro `concept-boxed` con foto e CTA «Guarda il video» · «Principi e finalità» (testo e CTA PDF) ·
«Ambiti e valori» (fisarmonica di otto voci, la prima aperta). Fra intro e contenuti c'è una `section` vuota
col modale del video (alta 0).

- **Briciola dentro la colonna di testo.** Nel kit (`code-html-ui-module-intro-concept-boxed.html`) la
  briciola sta in una `row` sopra testo e foto, come nel componente; in produzione sta **dentro la
  `col-lg-4`**, sopra il titolo, e a 1024 va a capo (296 di colonna: «GOVERNANCE» / «• Sistema di
  Governance», 80 d'altezza). L'intro non cresce perché la detta la foto (390). In Figma: briciola del
  componente spenta, una copia `ABSOLUTE` in cima alla colonna (dentro `main`: l'intro è un'istanza e non
  accetta figli), `paddingTop` della colonna = briciola + 32. **pagina**.
- **Stacco intro → prima fascia: 72 a ogni tela.** È il margine dell'intro che collassa con quello della
  `section` vuota del modale. In Figma `paddingBottom: 72` sull'intro, valore misurato. **pagina**.
- **«Principi e finalità»**: primo paragrafo in grassetto (`strong`, 600) e **due paragrafi vuoti**
  (`&nbsp;`) prima della CTA, che allungano la fascia di 2 × 49,19. Riprodotti come due capoversi con uno
  spazio non separabile. CTA `btn-sm btn-secondary` con la freccia a sinistra. **pagina**.
- **Fisarmonica**: rende esattamente le regole del kit (`core.css:17948`); il difetto era del componente
  (v. CODA 4.315). **Il testo della voce aperta**: il primo paragrafo ha un `<br>` (in Figma ` `) e
  i valori hanno il nome in grassetto. A 834 un paragrafo va a capo una riga prima in produzione (6 contro
  5, verificato su un TEXT nuovo): **−25,19**, metrica del font, nominato. **pagina**.

---

# Database finanziario (`/it/investitori/database-finanziario`)

Intro boxed (solo titolo, briciola a un livello «INVESTITORI») e una fisarmonica per anno, 2026 aperta con
due `ul.list-file` (link XLS). Tutto è kit, tranne:

- **Titolo senza sottotitolo**: il `margin-bottom: 8` dell'`h2` resta dentro la colonna (con il
  sottotitolo collassava col suo `mt-3`). Sotto lg la colonna porta 8 sotto il titolo, come nelle pagine
  dei manager. **pagina**.
- ~~Link della `list-file` sottolineati~~: **non è una differenza**. Il kit rende lo stesso (`underline`,
  `#0047BB`, misurato su `foglia-customerexp`); erano i 12 link dei telai del kit a essere composti senza
  sottolineatura, corretti (CODA 4.316).
- **Residuo nominato**: ogni voce della `list-file` è un TEXT da 25,19 che Figma arrotonda a 26: +0,81 a
  voce, **+1,62** sulla fascia.

---

# Glossario (`/it/education/educazione-finanziaria/glossario`)

Intro `mode-minimal` con sottotitolo · ricerca · alfabeto · le voci della lettera **A** (52: la pagina carica
tutte le lettere nel DOM e mostra la A). Pagina lunga 14–27 mila px. Le voci sono estratte dall'HTML grezzo
(renderizzato lato server) con `scratchpad/prod-render/glo-src/glo_parse.py` → `glo-data.json`.

- **Ricerca**: `form-control box-search` con **bordo intero** 1px `#646568`, raggio 30, testo 16, e il bottone
  tondo `btn-primary` dentro. Il kit ha `.input-search` (solo bordo sotto, raggio 32, testo 20), che è quello
  di `comp-input-search`: la classe `box-search` nel kit non c'è. In Figma resta `comp-input-search` a misura
  (50 d'altezza, larghezza `page/glossary/search-width`). **residuo nominato**.
- **Alfabeto**: 26 `btn-cta btn-sm` tondi da 38 (A `btn-primary`, le altre `btn-tertiary`) in una `nav-tabs`
  con `gap-2` che **scorre** in orizzontale (1188 di contenuto): in Figma bottoni `.atom-button` portati a
  38 × 38 in un contenitore con il clip. La riga che si vede sotto nello scatto è la barra di scorrimento
  del browser, non un bordo. **pagina**.
- **Voce**: intestazione a sinistra con barretta (`content-heading separator`) e `.card.shadow-none` bianca con
  raggio 16 (sul fondo `#FDFDFD` si vede appena), `card-body py-2`; testo in un `card-wrap my-3`, gruppi di
  link («Si parla di … in:», «Puoi anche approfondire:») in `card-wrap` a parte con bottoni `btn-sm btn-link`
  e icona play o freccia. **pagina**.
- **Elenchi**: il kit disegna il pallino come un quadrato giallo (`li:before`); in Figma l'elenco è la lista
  del TEXT, col pallino tondo del colore del testo. Come nei telai del kit. **residuo nominato**.

---

# Cerca nel sito (`/it/cerca-nel-sito`)

Intro con solo titolo (nessuna briciola) e un widget Angular (`cerca-globale-widget`): ricerca, pannello
filtri, risultati (vuoti senza query). Il corpo è montato col JavaScript: vale solo il DOM.

- **Ricerca**: lo stesso `input-search` con **bordo intero** e `rounded-5` del glossario, largo quanto una
  `col-lg-10` (in Figma `page/body-column/lg-10-offset-1`). Stesso residuo nominato. **pagina**.
- **Icona del bottone di ricerca**: la produzione mette la lente `#025a-search-m` nel `btn-cta`; il kit, sullo stesso
  `input-search` di `comunicati`, la freccia `#001b-arrow-forward-m`. Vince il kit: in Figma resta la freccia
  (verificato il 30/09 su commento dell'utente). **componente**.
- **Filtri**: pannello `bg-neutral-97 py-4` con cinque campi — `Area di ricerca` e `Ordina per` (select,
  `col-sm-6 col-xl-3`), `Tipologia` (select, `col-xl-2`), `Dal` e `Al` (date, `col-6 col-xl-2`) —: due per riga
  da sm a lg, una riga sola da xl. Il pannello del kit (`comunicati`) ne ha tre `col-md-4`. In Figma: colonne
  clonate dal kit, larghezze su due token nuovi (`page/search-filters/col-3`, `…/col-2`). **pagina**.
- **A xs** il pannello sparisce e al suo posto c'è una fisarmonica chiusa «Filtri» con uno stile che il kit non
  ha: fondo `rgba(226,226,230,.5)`, padding 8/12, niente bordo, testo 20/500 blu, icona dei cursori a sinistra e
  «+» a destra, alta 46. In Figma è una barra composta (`dettaglio/option` dalla library esterna). **pagina**.
- Dopo il pannello c'è il `mb-5` (32) prima della `section` dei risultati, vuota: in Figma è il
  `paddingBottom` della fascia.

---

# Comunicati stampa, indice (`/it/media/comunicati`)

È la pagina `comunicati` del kit con tre differenze vistose: intro boxed con foto (il kit ha l'intro
fotografica), una fascia `bg-primary-light` con una notizia in evidenza, e i comunicati veri (7 di settembre,
3 di agosto) in card con l'ombra, più la paginazione. Il corpo è montato con Angular (`app-card`): vale solo il DOM.

- **Fascia in evidenza**: `section-context section-bg bg-primary-light` (`#EEF0FF`, `colors/primary/95`) con
  titolo `h2 fw-medium` a sinistra con barretta e `btn-sm btn-secondary` con freccia in coda, centrato sotto lg e
  a sinistra da lg. A 375 il bottone è largo quanto la colonna e l'etichetta **sborda** a sinistra («ai ai
  Documenti…»): in Figma l'etichetta ci sta. **pagina** (lo sbordo è un difetto della produzione).
- **Ricerca**: lo stesso `input-search` con bordo intero e `rounded-5` di glossario e cerca, e in più la **lente**
  (`btn-primary` tondo) dove il kit e `comp-input-search` hanno la freccia `001b`. Stesso residuo nominato.
- **Pillole dei filtri**: cinque `btn-sm btn-secondary` («Filtri» con l'icona dei cursori, «Ultimi 12 mesi»,
  «2026», «2025», «2024»), nessuna attiva. Il kit ne ha quattro e la prima piena. A xs e sm stanno a sinistra e a
  375 **escono** dalla colonna (466 di contenuto su 351): in Figma la riga ha il clip; da md sono centrate.
  **pagina**.
- **Titolo del mese** `h2 heading fw-bold` (700, `heading/heading-2`): lo stesso del kit.
- **Card** `comp-card-simple-text` `elevation=default` (bianca, raggio 16, ombra) invece della `elevation=none`
  del kit, 32 fra l'una e l'altra (il kit 24). Anatomia 16 · data · 16 · titolo · 16 · testo · 16 · CTA · 16.
  Tre differenze di markup:
  - la data sta in un `card-wrap mb-3 d-flex`: il **flex** fa della `span.card-date` un blocco e la sua
    `line-height: 1.4` (`core.css:17797`) conta, quindi la riga è **22,39**, non i 24 del kit (dove lo `span` è
    in linea e la riga la detta il blocco). Con il `tag-dot` «Price sensitive» accanto torna 24. In Figma
    `lineHeight` 22,4 px sulla data delle card senza tag;
  - `p.card-text.card-text-ellipsis` taglia a **4 righe** con i puntini: la classe nel kit **non c'è**, e il testo
    arriva già accorciato dal server («…»). In Figma `maxLines: 4` con troncamento `ENDING`;
  - i CTA sono «Scopri di più» (freccia in testa) e «Scarica» (download in testa), `btn-sm btn-link` a 24 l'uno
    dall'altro; la prima card non ha «Scarica», la sesta non ha il testo.
- **Paginazione** `ul.pagination.custom-pagination`: tondi da 38 a passo 51, testo 16/500, « e ‹ disabilitati
  `#C6C6C9`, la pagina attiva piena `#03338F` col testo bianco, le altre blu. Cinque pagine da sm, tre a xs. Il kit
  non ha paginazione e la library non ha un componente: in Figma è composta a mano. **pagina**, da portare in
  library se torna su altre pagine.
- **Foto dell'intro a sm e md**: 32 sotto la foto, perché la fascia dopo è una `section-bg` (la regola
  `:has(+ .section-bg)` già vista su `foglia-customerexp`). Sull'istanza, non sul componente.

---

# Comunicato stampa, foglia (`/it/comunicati-stampa/benetton-group-17-04-2026`)

È la `foglia-comunicati` del kit, con il titolo spostato e senza le parti accessorie (tabella, nota, evento,
contatti strutturati, carosello). Sorgente in `scratchpad/prod-render/cof-src/` (`cof_parse.py` → `cof-data.json`).

- **Titolo nell'intro**: la produzione mette l'`h1.heading.h2.fw-medium` in una `section-module module-intro`
  semplice (fondo `#f5f5f7` a ogni larghezza, 32 sopra e 32 sotto, nessuna briciola), 28/36,4 sotto md e
  32/41,6 da md. Il kit lo tiene dentro la `content-heading` del corpo, sotto la data. In Figma: intro di «Cerca»
  col titolo a **Medium** (override sul nodo: `heading/intro-title` è Bold, ed è quello del kit) e il fondo
  `body/background/neutral` sull'istanza sotto lg. **pagina**.
- **Data in maiuscolo**: `.content-heading .caption` è `text-transform: uppercase` in produzione; nel CSS del kit
  la regola non c'è. In Figma il testo è scritto in maiuscolo (un `textCase` sul nodo staccherebbe lo stile).
- **«Scarica PDF»** invece di «Scarica in PDF».
- **Abstract** in un `h3.h4.fw-medium > p` (20/500/26, `#1A1C1E`) con i 24 del `p` in cima e i 24 del `h3` in
  fondo; il kit ha un `.content > p` normale. Poi i `p` del corpo in una `.row` (24 fra l'uno e l'altro), un
  `p.note` vuoto che lascia solo il suo margine, e cinque `p.col-xs-12.spacer-xs-top-20` di contatti (il primo
  è un `&nbsp;`). **pagina**.
- **I `&nbsp;` dell'HTML contano**: «2026 –&nbsp;**Accordo**» e «Group.&nbsp;**Nasce**» non vanno a capo lì;
  con uno spazio normale Figma faceva una riga in meno a 375 (−25). Ripristinati nel TEXT.

---

# Calendario finanziario (`/it/investitori/calendario-finanziario`)

Stesso impianto dei comunicati (widget Angular): intro boxed con foto, ricerca «Cerca fra gli eventi», le
stesse cinque pillole, due gruppi — «Prossimi eventi» (3) ed «Eventi passati» (7) — e la paginazione. Niente
fascia in evidenza: lo stacco dopo l'intro è la `section` normale (32/48).

- **Intro senza briciola** anche da lg: il titolo sta in cima alla colonna. In Figma la colonna del titolo
  dell'intro boxed perde i 56 che tiene per la briciola (override `paddingTop` 0 sull'istanza). **pagina**.
- **Card senza testo**: data (22,39, come nei comunicati: `card-wrap` flex), titolo, CTA «Scopri di più» e
  «Scarica» con l'icona **`013a-today-m`** (il calendario: scarica l'evento). L'«Assemblea Straordinaria» del
  18 giugno ha solo «Scarica». **pagina**.

---

# Iniziative ed eventi (`/it/media/eventi`)

Stesso widget di comunicati e calendario: intro boxed con foto e **solo titolo** («Iniziative ed eventi»,
niente sottotitolo né briciola), ricerca «Cerca fra gli eventi», pillole, tre gruppi per anno (2026: 4 ·
2024: 5 · 2023: 1), paginazione a tre pagine a ogni larghezza.

- **Card** con data, titolo, testo a 4 righe con i puntini (`card-text-ellipsis`) e il solo «Scopri di più».
  Una data porta la città («Roma - 19 Giugno 2024»), le altre no. **pagina**.

---

# Presentazioni e risultati (`/it/investitori/presentazioni`)

Stesso widget: intro boxed con briciola «Investitori» e sottotitolo, ricerca «Cerca anno» **senza pillole**,
tre gruppi per anno (2026: 4 · 2025: 5 · 2024: 1), paginazione a cinque pagine (tre a xs). Lo stacco dopo
l'intro è 8/24 come nei comunicati (la sezione è uno `swiper-container`).

- **Card** con data e titolo; CTA «Scarica» (`017a-file-download-m`) e «Ascolta» (`058a-volume-up-m`, il file
  audio della conference call). Due card hanno solo «Scarica». **pagina**.

---

# Risultati e Bilanci (`/it/investitori/bilanci-e-relazioni`)

Stesso widget di «Presentazioni»: briciola «Investitori», sottotitolo, ricerca «Cerca anno», tre gruppi per
anno (2026: 2 · 2025: 6 · 2024: 2), paginazione a cinque pagine (tre a xs).

- **Card senza data**: il `card-wrap mb-3` della data resta nel DOM anche vuoto, quindi il titolo parte a
  **32** dal bordo (16 + 16) e sotto ci sono solo gli 8 del `card-body`. In Figma `has-meta` spento e
  `paddingTop` 16 sul `body` dell'istanza. Una sola CTA: «File pdf» e «File code» con
  `076a-description-m`, «File archivio» con `022a-folder-open-m`. **pagina**.

---

# Trend di mercato (`/it/investitori/bilanci-e-relazioni/trend-di-mercato`)

Intro boxed con foto e briciola **a due livelli** («Investitori • Bilanci e relazioni»), quattro `section-context`
di prosa (intestazione centrata con barretta, colonna `col-lg-10 offset-lg-1`, capoversi con grassetti, `h4`
di sottosezione) e il carosello «Per saperne di più» con **due** card. Pagina lunga (7 000 … 16 000 px). Prosa
estratta dall'HTML con `scratchpad/prod-render/tdm-src/tdm_parse.py` → `tdm-data.json`.

- **`h4` di sottosezione**: 20/500/26 `#1A1C1E`, `margin-bottom: 24`; quando non è il primo della `.content`
  porta `padding-top: 48`. In Figma un TEXT in un frame con 24 in cima (più i 24 di gap). **pagina**.
- **Stacchi**: 8/24 dopo l'intro, 40/72 fra le sezioni (`page/section-gap-double-before-track`: la `row g-4`
  della sezione dopo si mangia 24 dei 64/96).
- **Carosello con due card**: da md le due card stanno **centrate** sulla traccia e i controlli spariscono
  (a 834 `slidesPerView` 2 basta). In Figma la banda di «Investitori» con la terza card tolta, fila centrata e
  controlli spenti da md. **pagina**.
- **Foto dell'intro**: nello scatto della sonda resta vuota (la `picture` è 0×0 al momento della misura), ma
  l'`img` è quella della `media.poste.it` ed è stata messa.

---

# La nostra storia (`/it/azienda/la-nostra-storia`)

Intro boxed con foto e briciola «Azienda», tre `section` di prosa a tutta colonna (`col-12`, non `col-lg-10`)
con elenchi, `h3` e nota, un carosello di tre articoli, e la **timeline** del kit (`.timeline > ul.timeline-tree`)
con 13 tappe. Contenuti estratti dall'HTML con `scratchpad/prod-render/sto-src/sto_parse.py` → `sto-data.json`.

- **Timeline con le immagini**: il kit la usa con card di testo (`mod-v-steps` / `.atom-v-steps` in Figma); qui
  ogni tappa ha l'anno come titolo (`h3.h4.fw-medium`), un'**immagine tonda 140×140 a misura naturale** dentro il
  `p` e una riga di testo. La variante 1:1 di `.atom-v-steps` porta l'immagine a tutta larghezza e dentro
  un'istanza non si ridimensiona: la timeline è **composta** sulla geometria del kit (metà da 468 con 2/12 e
  14/0 di padding come le metà di `.atom-v-steps`, pallino 12, linea 2 px al centro da md e a sinistra sotto md,
  tutto spostato di 12 in su per il `margin-top: -1.75rem` del `card-body`). Da portare in library come variante
  se torna. **pagina**.
- **Refusi di contenuto** in produzione: la prima tappa ha l'anno «19862», e il «Progetto Polis» è datato «2003»
  (l'immagine è `2023-polis`). Riportati come sono.
- **Carosello degli articoli**: tre card reattive con abstract **16/24** (`body/body-small`, non il 18/25 delle
  card di «Investitori»), «Leggi l'articolo», e sotto la CTA «Leggi tutti gli articoli» (`btn-sm btn-secondary`,
  freccia in coda) nella riga dei controlli. Da lg i controlli sono bloccati (tre card in vista) e resta la sola CTA.
- **Elenchi**: `ul` con i `li` a 4 sopra e sotto e il **quadratino giallo** del kit; in Figma il pallino della
  lista del TEXT, come negli altri telai. **residuo nominato**.
- **`h3` «Informazioni»** 24/500/31,2 con `padding-top: 48`, e un capoverso di righe separate da `<br>` (in Figma
  ` `), con link `#0047BB` sottolineati.

---

# Progetto Polis (`/it/progetto-polis`)

Intro fotografica con tre foto (s/m/l), cinque `section` di prosa a `col-lg-10` e tre `swiper-fascia` in
`data-view=grid`: «Sportello Unico / Spazi per l'Italia» (due card reattive), «Principali obiettivi» in una
`section-bg bg-neutral` (nove card-icon e la CTA «Gli interventi già realizzati»), sei card-icon di numeri
d'impatto, e «L'evento di presentazione» (tre card con CTA «Leggi le ultime news dal territorio»). Testi da
`scratchpad/prod-render/pol-src/pol_parse.py`, testi delle card dalla sonda.

- **Nessuna delle tre swiper ha `bg-track`**: il markup è `swiper card-set swiper-grid`, e a nessuna tela c'è la
  traccia grigia dipinta. Le fasce clonate da «Investitori» se la portavano dietro: spenta (`bg-wrap` nascosto) e
  tolto `.bg-track` dal nome. **pagina**.
- **Card-icon della produzione**: titolo `h3 fw-semibold` 24/600/31,2 (il box dello `span` è 29, la riga 31,2),
  `.caption` 16/600/20 maiuscola a 0,16 px, con `mt-3`. È la `size=large` della library.
- **`<p>&nbsp;</p>` in testa alla didascalia** in tre card su nove di «Principali obiettivi»: una riga vuota da 20
  sopra il testo. In Figma `  ` in testa al TEXT. Senza, la card a 375 e 744 era 20 più bassa. **pagina**.
- **`p.note` dentro la didascalia** (due card d'impatto): 14/400/21 maiuscola a 0,042 px, dopo una riga 16/600 —
  un TEXT solo con ` ` e lo stile a range sulla nota. **pagina**.
- **Pareggio JavaScript delle card** (`equalizeHeightCard-*`): da md tutte le card di un gruppo prendono l'altezza
  della più alta, **anche fuori riga**. «Principali obiettivi» 282,4 · 302,4 · 282,4 · 251,2 (834 · 1024 · 1280 ·
  1920), impatti 295,2 · 315,2 · 274,2 · 274,2. In Figma altezza `FIXED` per tela sulle istanze e contenuto in
  cima (`primaryAxisAlignItems: MIN`: la card-icon centra). Sotto md il pareggio è spento. Nelle due card reattive
  il pareggio è la card più alta in `HUG` e l'altra in `FILL` fino al corpo. **pagina**.
- **Fascia senza intestazione**: i 24 di `padding-top` della `.content-heading` restavano sulle fasce 2 e 5 anche
  con l'intestazione spenta. A 834 e 1024 compensavano un'immagine di card più bassa di 24 (il `FILL` stava sulla
  card sbagliata). Tolti. **pagina**.
- **Da xl la `.swiper` ha 24 di `margin-bottom`** anche senza controlli: un frame da 24 dopo la swiper nelle
  fasce 2 e 5. Nella fascia 7 il `.btn-container` perde il suo `padding-top: 4` da xl.
- **CTA «Leggi le ultime news dal territorio»**: freccia **in testa**, non in coda come le CTA di sezione di
  «Investitori». **pagina**.
- **Pittogrammi** delle 15 card-icon: PNG di `media.poste.it`, la library esterna non li ha. Restano segnaposto.
  **residuo**.
- **Frecce del carosello** 38 contro 46 della produzione: −8 per fascia sotto lg (tre fasce a 375 e 744, due a
  834). **residuo nominato**.

---

# Casina Poste (`/it/azienda/casina-poste`)

Sei fasce: intro fotografica col velo **chiaro** (`module-intro concept-photo module-overlay`, 470 a ogni
tela da md) · prosa a tutta riga (`col-12 col-lg-12`) · carosello di due card (`col-lg-10 offset-lg-1`,
2 per vista da md) · `section-visual` `mode-multi` a due riquadri · carosello «In evidenza» di tre card ·
`section-split bg-neutral` «Contatti». Composta clonando i telai di «Polis» (header, prosa, due card), della
Home (intro, «In evidenza») e di «Media» (visual, split) della stessa tela.

- **Foto dell'intro sotto md**: non è `cover`. È l'`img` a **misura naturale** (768×300, la `@2x` da 1536×600),
  `position: absolute` centrata e ritagliata dalla scatola da 220: si vede la fascia centrale della foto, non
  la foto ridotta. In Figma `scaleMode: CROP` con la trasformazione calcolata (375: 48,8 % della larghezza a
  partire dal 25,6 %; 744: 96,9 % dall'1,6 %; in verticale il 73,3 % dal 13,3 %). Da md è `cover`. **pagina**.
- **«In evidenza» con tre slide da md** (`data-slides-per-view-md=3`): a 834 le card sono larghe **216**, non
  336. Profilo nuovo, token `mod-cardset/carousel/slide-width/track-full/1-3-3-3` (351 · 516 · 216 · 296 ·
  356 · 416). Da md tre card in tre slide: niente controlli. **token**.
- **Abstract delle card** 16/24 (`body/body-small`) in entrambi i caroselli, come in «La nostra storia».
- **CTA**: «Guarda il video» con `043a-video-library-m` in testa; nel visual «Guarda la mediagallery» e «Scopri
  di più» con la **freccia in testa** (su «Media» la freccia era in coda); «Seguici su Instagram»
  `btn-primary-accent` con la freccia in testa. **pagina**.
- **Contatti**: `.content-evidence` col filetto sinistro `#03338F` da 2 e `padding: 8px 8px 8px 16px`, righe
  separate da `<br>` (in Figma ` `), link sottolineati `#0047BB`, un `h3.heading.fw-medium.h2` «Orari»
  28/500/36,4 `#03338F` con 48 sopra e 24 sotto. Immagine **1392:716** (non 16:9), a sinistra da lg e sotto
  il titolo sotto lg. Fondo `#F5F5F7` (su «Media» era `bg-primary-light`). **pagina**.
- **Frecce del carosello** 38 contro 46: −8 per carosello sotto md (due caroselli). **residuo nominato**.
- **Icone social del footer** nell'ordine della Home di produzione: residuo già nominato sopra.

## Il menu (drilldown e «I nostri siti», 26/09)

Misurato con `tools/gate/menu-prod.mjs` alle sei tele.

- **Voci**: l'albero di produzione (7 voci di primo livello, 32 pannelli) è diverso dal contenuto d'esempio del kit.
  Il prototipo usa quello di produzione; i sei telai `menu` del kit restano col contenuto del kit. **pagina**.
- **Card mini**: il kit ne mette due (primo livello da lg con l'illustrazione, terzo livello col bordo e la foto); la
  produzione **nessuna** (63 sezioni, zero `.card`). Il prototipo segue la produzione, i telai del kit il kit. **pagina**.
- **Apertura del menu**: in produzione `transition: all 0.4s ease-in`, nel kit 0s. Sull'header vince la produzione:
  il prototipo usa 0,4 s. **header**.
- **Comando a menu aperto**: «✕ Chiudi» (`#mn-btn-ctrl-close`) da md; nel kit c'è solo `#mn-ctrl` «☰ Menu». **header**,
  nella library.
- **Banner dei cookie** (TrustArc): esiste solo in produzione, è un servizio esterno. In «Extra» come utility, spento
  nel prototipo. **non del kit**.
