# Verifica visiva Figma ⇄ kit — fase 3

Metodo: scatti del kit a scala 1 (`tools/gate/scatta_pagine.mjs --larghezze=375,744,834,1024,1280,1920`,
in `scratchpad/kit-render/`) contro export dei frame Figma a scala 1 (`get_screenshot` con
`maxDimension` = altezza del frame, in `scratchpad/figma-render/`), affiancati per fascia e
confrontati a occhio; ogni sospetto si **misura** prima di chiamarlo difetto (la riduzione del
montaggio inganna: la fascia filtri di `comunicati` sembrava rientrata di 40 per lato ed è
full-bleed identica in entrambi).

⚠ Le foto del kit sono rettangoli grigi (`eager.mjs` sostituisce `picsum.photos`): le aree
fotografiche non si confrontano.

## Trovati e chiusi

1. **`comp-card-portrait`, varianti `content=default`** — il kit (`card-portrait-01`, e i provini
   01/02/05) ha nel `.card-body` il link col nome («Elisabetta Rossi →», `btn btn-icon btn-link`
   20/600, 46 alto) sopra il `.card-text`; Figma aveva quel bottone **nascosto** e in cima alla
   card un bottone-icona `085-copy` che il kit non ha lì (l'ancora del bottone in cima è il
   provino 04, che però ha un blockquote nel corpo). Inoltre il `row` aveva padding 32 dove il
   kit ha 16 e un `minHeight: 113` che il kit non dichiara: la banda chiara veniva 113 invece
   di 102 **senza che l'altezza di pagina lo mostrasse**, perché la card è a rapporto bloccato.
   Fatto: bottone etichetta visibile, `has-top-cta#17708:0` (BOOLEAN, default `false`) puntato
   sui bottoni in cima delle tre varianti che il kit ancora (2:3 · 4:5 · 9:10), padding legato a
   `BS/spacer/3` (16), `minHeight` rimosso (anche su 1:1), e «Elisabetta Rossi» sulle 14 istanze
   di `index`.
2. **`.atom-intro-photo-element`, `carousel-controls`** — i controlli (autoplay + dots) erano
   **sempre visibili** su 5 varianti, con la booleana `is-carousel#4359:14` (default `false`)
   che non era puntata a niente. Nessuna delle dieci pagine del kit ha un carosello
   nell'intro (verificato su tutte: zero `swiper` dentro `section-module module-intro`).
   Fatto: `componentPropertyReferences.visible = 'is-carousel#4359:14'` sui 5 nodi.
3. **`has-2nd-CTA` dell'intro fotografica** — le varianti `lg/dark`, `lg/gradient` e `md/dark`
   portavano il secondo CTA acceso: il `.btn-container` del kit in quelle tre pagine
   (`index`, `comunicati`, `foglia-educazione-finanziaria`) ha **un** bottone. Spento sul
   componente; le 12 istanze di pagina lo hanno seguito (nessun override locale).

4. **Fondo pagina** — il `body` del kit e' `rgb(253,253,253)`; i 54 frame erano bianchi.
   Fatto: fill legato a `colors/neutral/99` (Semantic, descritta «Almost white neutral (L99),
   page background»), su tutti e 54.
5. **Scatole immagine vuote** — 63 nodi `img` (16:9) delle card `comp-card-simple-reactive`
   non avevano alcun fill e rendevano bianchi dove il kit ha una foto. Il componente stesso
   nasce senza fill su `img`, quindi e' condizione di library, non errore di composizione.
   Fatto: fill col segnaposto che la library ha gia' — l'immagine di
   `.atom-16_9img-placeholder` (`13204e07…`, usata 17 volte nel file) — sulle 63 istanze.
   Le foto vere non ci sono nel kit (`picsum.photos`, SEGNALAZIONI §7).
6. **Footer, badge in basso** — il kit ha due `<img>`: `webranking-badge` (**una** immagine che
   contiene i due tondi blu «#1 EUROPE 500») a 220x110, e `top-employer-badge` a 150x70, con 16
   di stacco. La geometria in Figma era gia' giusta, ma il rettangolo del webranking portava
   **l'immagine del top-employer** («segnaposto — asset non in library»).
   Fatto: `webranking-badge@2x.webp` caricato dal kit con `upload_assets` (hash
   `5019a110…`) e messo come fill sui 54 nodi, uno per frame.
7. **Footer, icone social** — ordine del kit (dal markup, non dallo scatto): Facebook ·
   Twitter · **Linkedin** · **Youtube** · Instagram; in Figma YouTube e Instagram erano
   invertiti in entrambe le varianti (`breakpoint=xs` e `breakpoint=md`). E nella variante md
   il glifo di YouTube era **30x21** invece di ~20x14: sbordava dal cerchio da 32 e rendeva una
   banda bianca attraverso la pastiglia. Fatto: YouTube spostato all'indice 3 (si sposta
   *indietro*, cosi' l'indice di `insertChild` non e' ambiguo) e la pastiglia md sostituita con
   un clone di quella xs, che era corretta.
8. **Intro fotografica, il «rack»** — il kit ha in basso a destra `.rack-wrap` (logo Top
   Employers + testo + freccia) su `index`, `comunicati` e `foglia-educazione-finanziaria`;
   in Figma `has-card-overlay` era spento su tutte e 18 le istanze, e la booleana non era
   nemmeno **puntata** sui box di 4 delle 7 varianti (sm/none, md/dark, lg/primary-accent,
   lg/gradient), quindi lì non si sarebbe accesa. Il box era anche **378** di larghezza dove
   il kit ne ha 335 · 330 · 320 · 320 · 320 · 320, e non si può correggere sull'istanza
   (`resize` passa senza fare niente, `x` risponde *This property cannot be overridden in an
   instance: relative-transform*). Fatto: riferimento aggiunto, larghezza legata a
   `comp-intro/card-overlay/width` (`VariableID:17720:38`), box centrato nella riga a xs/sm e
   a **24 dal bordo destro del container** da md — che è il bordo destro della `.row` del kit,
   e vale a tutte e sei le tele. Verificato: 20,5 · 207 · 433 · 648 · 866 · 1276 contro
   20 · 207 · 433 · 648 · 866 · 1276 del kit.
9. **Il modo `Layout` appuntato su `.atom-intro-photo-element`** — la variante `breakpoint=lg`
   appuntava `Layout` a **lg**, e l'appuntamento passa a ogni istanza: nei frame a 1280 e 1920
   il `container` dell'intro restava **960** invece di 1140 e 1320. Sei nodi in tutto (index,
   `foglia-educazione-finanziaria`, `comunicati` a xl e xxl), trovati con un censimento di
   *tutti* i nodi che appuntano un modo diverso da quello della pagina — gli altri 48 frame
   sono puliti. Fatto: `clearExplicitVariableModeForCollection` sul solo `Layout` (il pin di
   `Theme` serve per l'overlay scuro e resta). L'altezza non si muove, ed è per questo che il
   collaudo delle altezze non l'aveva mai visto.

10. **Le slide di troppo negli slot dei caroselli** — 29 slot `cards` avevano piu' card di
    quante il kit ne mostri (sei dove il kit ne mostra una, due o tre), e con
    `primaryAxisAlignItems: 'CENTER'` la fila risultava **centrata e sbordante**: a `index`
    fascia 7 la prima card partiva a −436 dal bordo dello slot e una quarta si vedeva tagliata
    a destra. Il conto giusto e' il `slidesPerView` del kit (1·2·3·4 per 00 · 02 · 03,
    1·2·3·3 per 01 · 05 · 06, 1·2·2·2 per 04): con quel numero la fila riempie lo slot
    esattamente e `CENTER` coincide con `MIN`. ⚠ Uno **sbordo positivo** non e' un difetto:
    per i caroselli a traccia rientrata (`slide-width-outer-nav`) il centraggio riproduce
    esattamente il rientro del kit (+95,02 a xl e +110,02 a xxl), e per `card-portrait` e
    `card-icon` riproduce il `m-auto` dentro una slide piu' larga della `max-width` della card
    (+69 a sm, +80).
11. **Peso dei titoli di fascia** — il kit rende ogni `h2.heading` con `fw-medium` (**500**,
    misurato: 28px/36,4/normal/500); le 60 istanze di pagina portavano `heading/heading-2`,
    che e' **Bold 700**, come override sul TEXT. Il componente `comp-intestazione-fascia` era
    gia' giusto (`heading/heading-2-medium`, che la library **ha gia'**): l'errore era negli
    override. Costo reale: il titolo di `foglia-comunicati` fascia 3 a 375 faceva **tre** righe
    invece di due (+35,19 sulla fascia). Chiuso applicando `heading/heading-2-medium` ai 60.
12. **`.card-text` ha `letter-spacing: normal`** — quarta applicazione della CODA 4.147: il
    `p` delle card e' `.card-text` senza classe `.fs-*`, quindi il kit non gli mette
    interlettera, mentre `body/body-default` ne porta 0,3 %. Su `foglia-educazione-finanziaria`
    fascia 4 l'abstract faceva **tre** righe invece di due a 375 · 744 · 1280 · 1920
    (+25 per tela). Azzerata su 69 TEXT `p` da 18 dentro le istanze; gli 828 TEXT con 0,3 %
    restanti sono corretti, perche' modellano le utility `.fs-*` che quel valore lo dichiarano.
13. **Il rack dell'intro, dentro** — il logo Top Employers non c'era (scatola senza fill), il
    testo era «Lorem ipsum dolor sit amet…» invece di «Ipsum dolor sit amet…», la colonna del
    logo aveva 8 di padding in piu' per lato e lo stacco fra testo e freccia era 4 invece di 8.
    Chiusi: `logo-top-employers@2x.png` caricato dal kit (hash `f1d5aa65…`), testo del kit
    sulle 18 istanze, padding a 0, `itemSpacing` a 8, e la colonna della freccia portata a
    **24** (il `minWidth: 38` del bottone e' un pavimento che sull'istanza non si sovrascrive:
    si fissa la colonna e il bottone sborda di 7 per lato senza farsi vedere). Risultato: il
    testo e' 199 · 194 · 184 · 184 · 184 · 184 contro 199 · 194 · 184 · 184 · 184 · 184 del
    kit, su tre righe come il kit.
14. **Due altezze latch, e il rastrello che le scioglie** — durante il giro sono emerse due
    misure **congelate** che nessuna lettura scioglieva:
    (a) i footer di `sub-sostenibilita @1920` e `foglia-customerexp @1280` leggevano `HUG`
    con figli che sommano 451 e rispondevano **160** (−267 sulla pagina). Il rastrello sui
    TEXT non bastava: ha ceduto solo il giro `layoutSizingVertical = 'FIXED'` → `'HUG'`.
    (b) 45 TEXT tenevano un'altezza vecchia: un titolo di card leggeva 52 (due righe) in una
    scatola da 324 dove lo stesso testo appena creato misura **306** di larghezza naturale.
    Anche qui `textAutoResize` riassegnato non serviva: ha ceduto solo **riscrivendo
    `characters`** (una spazio in piu' e poi il testo di nuovo).
    Dopo il rastrello forte su tutti e 54 i frame (3.865 TEXT, 45 mossi) le altezze sono
    tornate esattamente quelle di prima del giro, con `comunicati @375` migliorata da
    −3,47 a −1,47. **I numeri letti prima del rastrello non valevano niente.**

15. **Le icone dei CTA, censite contro il kit** — dal kit si estrae la mappa
    etichetta → icona leggendo gli `xlink:href` dentro ogni `.btn` delle dieci pagine
    risolte (14 etichette, dal «Approfondisci» con `001b-arrow-forward-m` al «Salva in
    agenda» con `013a-today-m`), e la si confronta con le `componentProperties` dei bottoni
    dei 54 frame. Sbagliate: **96** «Salva in agenda» (freccia invece del calendario),
    **42** «Scarica» su 84 (freccia invece di `017a-file-download-m`), 12 «Scarica il
    documento», 6 «Condividi» (che vuole `077a-share-m`), più la lente del bottone di
    ricerca e la freccia della pillola «Filtri» di `comunicati`. Tutte corrette; il
    censimento ora torna pulito su 14 etichette.
16. **Le frecce dei caroselli** — il kit usa `001a-arrow-back-m` / `001b-arrow-forward-m`
    (34 occorrenze di `001a`, tutte su `.swiper-btn`), Figma i chevron
    `008b-navigate-before-m` / `008a-navigate-next-m`. Nel kit i chevron ci sono, ma **solo**
    nel drilldown del menu (4 volte), quindi non sono l'icona del carosello. Corrette sulle
    sei varianti di `.atom-card-carousel-controls` — non su `.atoms-rail-controls`, che serve
    anche il rail: 76 + 76 istanze di pagina hanno seguito. `001a-arrow-back-m` non era
    istanziata da nessuna parte nel file e si e' importata con
    `importComponentByKeyAsync` (la sua **key** viene da `search_design_system`, ma il
    valore di un INSTANCE_SWAP e' l'**id**, che si ha solo dopo l'import).
17. **Il protocollo che questo giro ha imposto**: dopo **ogni** lotto di mutazioni su istanze
    si passa il rastrello forte (riscrittura di `characters` sui TEXT a segmento unico) e si
    **ri-censiscono** le altezze. Provato tre volte: lo scambio di 156 icone ha mosso 15
    pagine fino a **−325**, e dopo il rastrello tutte e 54 sono tornate al numero di prima.
    Senza il rastrello si sarebbero rincorsi difetti che non esistono.

18. **La barra federata del header, chiusa** — il kit mostra sotto md un solo bottone
    («Privati», `d-md-none`) e da md cinque voci (`Privati` attivo · Business · Premium ·
    Chi siamo · logo TG Poste, 495,39 di riga), col valore `PST` che compare **solo da lg**
    (`d-none d-lg-flex`). In Figma il frame `extended` esisteva con dentro le voci giuste, ma
    era nascosto, e con lui le quattro voci. La catena che lo teneva spento era **doppia**:
    (a) il nodo era `visible = false` sul componente, (b) e soprattutto dentro
    `mod-header` (page «Moduli») l'istanza della barra portava un **override su `visible`**
    del nodo `extended`, che vince su qualunque binding o proprietà messa sul componente
    sotto. Lo ha detto `instance.overrides`, non un'ispezione a occhio.
    Chiuso così: due booleane sul set (`has-fedbar-extended`, `has-fedbar-collapsed`)
    puntate ai due frame; `resetOverrides()` sulle due istanze dentro `mod-header` per
    togliere l'override che le bloccava; e sulle **54** istanze di pagina le due booleane
    legate come **alias di variabile** a `BS/is-md-up` e `BS/is-below-md` (booleane nuove
    nella collection `Responsive`, più `BS/is-lg-up` per il PST). Una sola variante serve
    tutte e sei le tele, senza toccare l'altezza del header (96 · 96 · 108 · 108 · 108 · 108).
    Reso: `collapsed` a 375 e 744, `extended` da 834, PST da 1024. E il PST ora dice
    «PST 9,12€ +1,46» come il kit, su componente e su 52 nodi di istanza.
    ⚠ Due trappole pagate qui: **scrivere `visible` cancella il binding di variabile** (si
    mette prima il valore statico, *poi* si lega), e **un binding su `visible` non basta se
    un antenato ha un override sullo stesso campo** — che è il motivo per cui `extended`
    compariva a xl e xxl e non a md e lg.

19. **Interlettera: spostata dagli stili `body/*` alle utility `utility/fs-*`**
    (decisione dell'utente, 18/09). Il kit dichiara `letter-spacing: 0.3 %` **solo** sulle
    utility `.fs-default` · `.fs-base` · `.fs-small` · `.fs-extrasmall`; la prosa di
    `.content`, il `p` delle card, `.card-date`, `.tag`, `cite`, `.card-title`,
    `.blockquote`, `.base-footer a` e `.list-file a` rendono `normal`, cioè **zero**. Gli
    stili pubblicati `body/*` portavano il 0,3 % addosso, quindi lo mettevano dappertutto:
    le quattro applicazioni della CODA 4.147/4.158 erano quattro sintomi di una causa sola.
    Chiuso alla radice: creati i quattro stili **`utility/fs-default` · `utility/fs-base` ·
    `utility/fs-small` · `utility/fs-extrasmall`** (geometria clonata da
    `body/body-default` · `body-small` · `body-extrasmall` · `body-note`, interlettera 0,3 %,
    descrizione che spiega a cosa servono); **azzerata** l'interlettera sui **12** stili
    `body/*`, con una nota in coda a ogni descrizione; applicati gli `utility/fs-*` ai **200**
    TEXT che il markup del kit mette davvero dentro un elemento `.fs-*` (match per stringa
    esatta o per prefisso estratta dalle pagine risolte, su `index` · `foglia-comunicati` ·
    `foglia-customerexp`, `fontSize` ∈ {12, 14, 16}, escludendo i nodi dentro istanze diverse
    da `comp-card-portrait`).
    ⚠ **Errore mio, pagato e corretto nello stesso giro**: i 36 titoli dentro i blocchi
    `.content.fs-base` li avevo puntati a `utility/fs-base`, ma **una classe `.fs-*` del kit
    dichiara solo dimensione e interlettera** — peso e interlinea restano quelli
    dell'elemento. Puntandoci uno stile completo il titolo passava da Semi Bold 130 % a
    Regular 150 % e `foglia-comunicati` peggiorava da ~+6 a ~+23 per tela. Rimesso
    `heading/heading-5` (16 · Semi Bold · 130 %) e scritto `letterSpacing` **sul nodo**
    (0,3 %). Dopo il rastrello la pagina chiude **meglio** di prima del giro:
    +3,48 · +2,88 · +4,23 · +4,91 · +4,91 · +4,78 (era +6,48 … +7,91). Le altre 48 tavole
    non si muovono di un centesimo.
20. **Icona del link «English»** — il kit usa `042a-panorama-m`, Figma usava il globo
    `083-language`. **Decisione dell'utente (18/09): si rispecchia il kit**, perché il criterio
    è la fedeltà di resa e la stranezza del glifo resta una segnalazione (§22), non una licenza
    a discostarsi. L'icona sta sul componente come `dettaglio/000a-placeholder-c` e il globo era
    uno **scambio per istanza**: corretto il percorso sul componente più i **54** nodi di
    pagina con `swapComponent`. Verificato 54 su 54, zero variazione di altezza.

21. **Le due barre di `index`** (decisione dell'utente, 18/09: «entrambe adesso»). Dopo
    queste due, sulla page «Pagine del kit» non resta **nessun** frame «DA COMPORRE»: le dieci
    pagine sono composte per intero da istanze.

    **Barra a tab (sopra la fascia 8).** Il componente c'era già: `.atom-nav-tabs`, con gap 48
    fino a md e 60 da lg e altezza etichetta + 16 (52 · 52 · 58 · 58 · 58 · 58). Messa in un
    involucro con i rientri legati a `BS/container/inset-x`, `clipsContent` (nel kit la barra
    sborda e scorre: 773 di contenuto in 351 a xs), tre voci col testo del kit e la quarta
    spenta. In Figma la fascia 8 portava **34 di `paddingTop`** come segnaposto e un carosello
    **24 più alto** del `.tab-content` del kit: due errori che si compensavano, quindi il totale
    di fascia era giusto e il collaudo non vedeva niente. Togliendo il padding, mettendo la
    barra vera e levando 24 al `paddingTop` del modulo, il totale non si muove di un centesimo
    e lo **spacchettamento** diventa quello del kit: barra 52/58 e `.tab-content`
    816 · 734 · 750 · 672 · 692 · 516, esatti a tutte e sei le tele.

    ⚠ **Difetto trovato per strada su `.atom-intestazione-tab-item`**: la booleana
    `has-dropdown` era puntata al nodo `dropdown` su **3 varianti su 8**. Sulle altre cinque il
    chevron era `visible: true` senza riferimento, quindi si vedeva sempre e la voce era 179
    invece di 151 (157 invece di 129 a xs). Il kit non ha dropdown nelle nav-tabs. Chiuso
    puntando il riferimento e spegnendo il valore statico su tutte e cinque.

    **Barra a pillole (fascia 2).** Costruito `.atom-list-toggle` con quattro
    `comp-standard-button` a `size=sm` (la prima `primary` con l'icona, le altre tre
    `secondary` senza), altezza **56,4531** fino a sm e **60,3594** da md, portata da
    `atom-list-toggle/padding-bottom`. Il CSS di questa barra dichiara **due cose che non
    rende**: il `gap: 8`, inerte perché la `ul` è `display: block` (lo stacco vero è il glifo
    spazio: 6,7656 a 24px, 7,8906 a 28px, legato in `atom-list-toggle/item-gap`), e il
    centraggio, che non viene da `justify-content` (vale `normal`) ma da `text-align: center`
    su una `ul` larga quanto la riga. La prima pillola cade a **13 · 115 · 119,66 · 214,66 ·
    342,66 · 662,66** contro i **13 · 115 · 120,27 · 215,27 · 343,27 · 663,27** del kit: esatta
    sotto md, −0,61 da md, che è la larghezza in più dei bottoni della library.
    Sotto md la fila sborda e il browser la incolla a sinistra: le istanze xs e sm vanno a
    `primaryAxisAlignItems: MIN`, le altre restano centrate.
    L'icona della pillola attiva è un **SVG scritto dentro l'HTML**: nello `sprite.svg` del kit
    (100 simboli) non c'è un grafico. Ricreata come componente locale
    `icon-inline/000-bar-chart-m` dal path del kit, come per `icon-blockquote.svg`, e usata
    come valore dell'`INSTANCE_SWAP` del bottone (segnalata al kit, §23).

22. **Lato dell'icona nei CTA: censito, non guardato.** Il difetto notato sulla fascia 4 di
    `index` (nel kit la freccia sta **prima** del testo, in Figma dopo) non era un caso isolato,
    e nemmeno una regola per etichetta: nel kit «Approfondisci» è 19 volte *trailing* e 5
    *leading*, «Scopri di più» 41 *leading* e 3 *trailing*, quindi la posizione dipende
    dall'occorrenza. Un censimento per etichetta decide **solo dove il kit è unanime**, e lì
    decide: estratta dalle dieci pagine risolte la posizione di ogni `.btn` che porta un
    `span.icon` (20 etichette) e confrontata con le `componentProperties` degli 855 bottoni dei
    54 frame. Concordi: `Scarica` (84), `Salva in agenda` (96), `Condividi` (24), `Leggi` (18),
    `Maggiori dettagli` (18), `Scarica il documento` (12), `Scarica in PDF` (6),
    `Elisabetta Rossi` (14, *trailing* anche nel kit), `Performance finanziarie` (6).
    **Sbagliati 36**: 18 `Contratti trasparenti` e 18 `Lorem ipsum`, tutti con la freccia dopo
    dove il kit la mette prima — corretti su `index`, `sub-sostenibilita`,
    `foglia-customerexp` e `foglia-educazione-finanziaria`, larghezza invariata.
    ⚠ La fascia 4 non era «una pastiglia bianca»: il tipo era già `primary-accent`, cioè il
    giallo `#EEDC00` del kit. Sbagliato era solo il lato. E i 182 bottoni che leggono ancora
    «Button label» **non** sono un difetto di contenuto: hanno `show-label = false`, sono le
    frecce dei caroselli e del rail.
23. **«© Poste Italiane 2026»** — nel kit è un solo `span.text-nowrap` largo **164,875**; in
    Figma erano due TEXT in fila con `itemSpacing 8` invece di uno spazio (169, +4,13).
    Uniti in un TEXT solo sulle due varianti di `comp-footer-bottom`: 165, +0,125.
    ⚠ Sul componente non bastava: tutte e **54** le istanze di pagina portavano un **override di
    testo** su quel nodo e continuavano a leggere «© Poste Italiane» (il «2026», che era un nodo
    a sé, era invece sparito col componente). Riscritte una per una. È la cugina della regola
    sul contenuto degli slot: un difetto di testo dentro un'istanza si chiude sull'istanza.

24. **I titoli `h5.text-uppercase` dentro `.content.fs-base`** — il kit li rende
    **MAIUSCOLI**, in Figma erano `textCase: ORIGINAL`. Sono **30** nodi (cinque intestazioni di
    `foglia-comunicati` per sei tele) e sono le uniche maiuscole di tutto il kit.
    Valori resi dal kit: 16 · Semi Bold (600) · **20,7969** per riga (130 %) · interlettera
    **0,048 px** (lo 0,3 % che `.content.fs-base` passa per eredità) · `text-transform:
    uppercase`.
    ⚠ Provato prima a mettere `heading/heading-5` + `textCase` come override, e il risultato ha
    allargato una trappola già nota: **qualunque** scrittura di livello range dopo
    `setTextStyleIdAsync` stacca lo stile — non solo `fontSize` e `lineHeight` (CODA 4.155),
    anche `letterSpacing` e `textCase`. I 30 nodi restavano senza legame allo stile e senza
    l'interlettera. Quando la combinazione del kit non sta nella scala, il portatore deve essere
    uno **stile**, non un override: creato `heading/heading-5-uppercase` (i quattro valori
    insieme, con la descrizione che dice da dove vengono) e applicato da solo. Legame verificato
    in una chiamata separata, altezza invariata su tutte e sei le tele.

25. **Fill della fascia chiara di `card-portrait`.** Il kit dichiara
    `.card.card-portrait .card-overlay .card-body { background-color: rgba(255,255,255,0.8) }`
    (core.css:17772) — letterale, **senza alcun override `[data-bs-theme=dark]`**, perché la
    fascia sta sopra una fotografia. In Figma il frame era legato a
    `comp-card/surface/background-transparent` della collection `Theme`, che valeva **#FAFCFE a
    0,88** in light e **#0D1D3D a 0,88** in dark: nessuno dei due valori ha un'ancora nel kit.
    Avevo lasciato la voce aperta temendo di toccare un colore condiviso della library; il
    censimento dei consumatori dice il contrario: sono **sei**, tutti il frame `row` di
    `comp-card-portrait`, nonostante il nome e la descrizione generici («Transparent card
    background for ghost cards»). Con un consumatore solo il valore sbagliato sta nel **token**,
    non nel nodo: portato a bianco 0,8 in **entrambi** i modi, con la descrizione che dice
    perché i due modi coincidono (il kit non ha un asse di tema qui) e dove andrebbe messa una
    regola di dark se il kit la aggiungesse. Nome storico lasciato com'è: rinominare un token
    pubblicato è un rischio che non paga niente.
    Verificato in una chiamata separata: sei varianti e **tutte** le istanze di pagina rendono
    `255,255,255 / 0,8` col legame intatto e la fascia a **102** come il kit (nessun override di
    fill per istanza, al contrario del copyright del giro 23). Lo stato hover del kit
    (`rgba(255,255,255,0.9019607843)` = `colors/white/100-alpha-90`, che la library ha già) non
    è modellato perché `comp-card-portrait` non ha un asse di stato: nominato, non chiuso.

## Trovati, da chiudere

Niente: tutte le voci di questo giro sono chiuse. Restano, dichiarate e volute, le tre
divergenze verso il kit di `SEGNALAZIONI-KIT.md` (§21 il refuso «COMUMNICATI STAMPA», §22 il
glifo del cambio lingua, §23 il `gap` inerte e le quattro icone inline) e la fascia 3 di
`sub-investitori`, fuori scala per la decisione dell'utente su `mod-infografica` (CODA 4.139).

## 26 — Ombre mozzate dal `clipsContent` (18/09)

**Origine**: richiesta dell'utente («guarda bene i clip content: sono importanti per rendere
correttamente le ombre»).

**Ancora misurata sul DOM** (`index` e `foglia-educazione-finanziaria` a 1024):

| selettore | overflow |
|---|---|
| `body` | `auto` (il viewport) |
| `main`, `.section`, `.container`, `.row`, `.col-*`, `.card-wrap`, `.card-overlay`, `.box-rack`, `.row.masonry` | `visible` |
| `.swiper-wrapper`, `.swiper-slide`, `.card` | `visible` |
| `.swiper` (= `.card-set` quando è carosello) | **`hidden`**, con `padding: 24` (12 a xs) |
| `.concept-photo`, `.module-overlay`, `.visual-object` | **`hidden`** |
| `.nav-tabs` con `.scroll-content-x`, `.table-responsive` | **`hidden`** (scorrono) |

L'ombra della card è `rgba(0,0,0,.12) 0 3px 24px 0` → esce **21** sopra, **27** sotto,
**24** ai lati.

**Censimento prima**: 355 nodi con ombra sulla page «Pagine del kit», **157** antenati che
ne tagliavano una, fino a **27** di taglio (i frame `riga di slide` e `swiper-wrapper` della
griglia 3×3, le `col-*`, le `row`, le fasce, `main`).

**Fatto**:
- 129 frame che tagliavano → clip spento;
- 47 `main` → clip spento (il kit li ha `visible`);
- 12 frame dentro lo slot `cards` del carosello a griglia → clip spento (la scrittura
  attacca anche su una catena d'istanza);
- passata generale «spegni dove è inerte»: **1120** frame sulle pagine, **267** su
  Componenti ⚙️, **27** su Moduli;
- rimessi i 54 telai di pagina (sono il viewport) e i 6 `.box-rack` (cerchio con raggio).

**Residui, tutti con ancora**: i telai a **375** tagliano 12 (il kit taglia al bordo del
viewport allo stesso modo, perché a xs il container è a filo con 12 di gutter);
`.atom-intro-photo-element` e `module-display.concept-photo.module-overlay` tagliano 11
(il kit ha `overflow: hidden` lì).

**Tenuti perché il clip lavora davvero**: `barra tab (.nav-tabs)` (sbordo 410 e 121),
`.table-wrap.table-responsive` (94,19), `row.mb-2 .scroll-content-x` (115) — nel kit sono
gli unici blocchi che scorrono in orizzontale.

**Verifica**: le 54 altezze di pagina non si sono mosse di un centesimo (11 entro ±1, 41
entro ±5, massimo 230,57 = la decisione nota su `mod-infografica`). Scatto della fascia 4
di `sub-sostenibilita` a 1024: le otto card della griglia hanno l'ombra intera, comprese
quelle al bordo della traccia.

## 27 — Verifica visiva accurata, pagina per pagina e a tutte le tele (18/09)

**Richiesta dell'utente**: verifica visiva ACCURATA, pagina per pagina, sezione per sezione,
su tutti i breakpoint. E: usare il gap per distanziare le fasce, non dei frame.

### Due strumenti nuovi

`tools/gate/blocchi_foto.py` — diff a blocchi che **maschera i segnaposto di foto**.
`eager.mjs` sostituisce ogni `picsum` con un PNG piatto `#DDDDDD` (l'overlay dell'intro lo
scurisce, quindi la tinta varia): un diff normale accendeva dal 36 % al 47 % dei blocchi di
`index`, quasi tutti foto. La regola: si cercano le **macchie** di blocchi piatti nel kit (≥36
blocchi, grigio non bianco), e se dentro la macchia Figma ha almeno un blocco testurato si
maschera **tutta la macchia** — perché una foto ha anche zone lisce (un cielo, un fondo
sfocato) che contro il grigio del kit resterebbero accese. Più una dilatazione di 2 blocchi,
per il testo che sta sopra la foto. Risultato su `index @1024`: 33 % mascherato, 12 % acceso,
e le bande in cima alla lista sono difetti veri.

`tools/gate/affianca.py` — montaggio kit|figma di una banda, per guardarla.

### Il metodo, a tre livelli

1. **altezza di pagina** (il collaudo di sempre): vede solo il totale;
2. **fascia per fascia**: `main > section` del kit (y e h) contro i figli di `main` in Figma.
   Questo trova le fasce spostate;
3. **diff mascherato + occhio** sulle bande accese. Questo trova ciò che *dentro* una fascia
   si compensa.

⚠ **Gli scatti di Figma in `scratchpad/figma-render/` erano vecchi**: i nove a 1024 venivano
da una sessione precedente e mostravano le due barre di `index` assenti e il header nella
forma compatta. Tre falsi difetti. Prima di guardare, si riesporta.

### Sei difetti trovati e corretti

1. **La card del rack dell'intro fotografica, a xs e sm, stava 45 troppo in alto**: le varianti
   `breakpoint=xs` e `sm` la mettevano a **52** dal fondo della foto, il kit la mette a **8**
   (a 375: foto 337..557, card 465..549). Corretto sulle due varianti.
2. **Da xl la `.swiper` perde il margine negativo in cima e il suo padding di 24 si vede.**
   Fino a lg `margin-top: -1.5rem` annulla il `padding: 1.5rem`, quindi le card stanno al
   bordo della traccia; da xl il margine è 0 e le card scendono di 24. In Figma quei 24 erano
   finiti *tutti* nello stacco verso i controlli (72 invece di 48): la fascia tornava esatta e
   le card stavano 24 troppo in alto. **Due errori che si compensano, su ogni carosello a
   xl e xxl.** Corretti i due token: `gap-heading` 24·24·24·24·**48**·**48**,
   `gap-controls` 32·28·28·28·**48**·**48**.
3. **`index` fascia 2**: l'intestazione e la barra a pillole stanno **fuori** dal modulo,
   quindi il suo `paddingTop` è lo stacco verso la traccia: legato allo stesso token
   (24 fino a lg, 48 da xl). Prima era 24 fisso.
4. **`index` fascia 8**: il modulo non ha intestazione dentro (sopra c'è la barra a tab) e
   aveva `paddingTop 0` con gap 72; il kit dà 24 e 48. Corretto a mano sulle due tele.
5. **Il piede del footer**: copyright e link stavano **sulla stessa riga**, larghi 642 in una
   scatola da 468, quindi i link finivano sopra le badge. Il kit li impila con 16 di stacco
   fino a xxl (`flex-column flex-xxl-row`). `left` della variante `breakpoint=md` portata a
   VERTICAL, gap 16, allineata a sinistra. L'altezza della riga non cambia: la detta la
   colonna delle badge (110).
6. **Il marchio del footer** (logo + social) era allineato a sinistra a xs e sm; il kit lo
   **centra** sotto md (logo a 123,5 su 375 e a 308 su 744, cioè centrato; a 834 e oltre a
   sinistra). `counterAxisAlignItems` della colonna portata a CENTER sulla variante xs.

Le 54 altezze di pagina non si sono mosse: 11 entro ±1, 41 entro ±5, massimo 230,57.

### Trovati e nominati, non ancora corretti

- **Il footer cambia variante a lg, il kit cambia allineamento a md**: le due varianti di
  `comp-footer-main` e `comp-footer-bottom` sono `xs` e `md`, e i telai 375/744/834 usano `xs`.
  Dopo la correzione 6, a **834** marchio e link sono centrati dove il kit li mette a
  sinistra. Serve un terzo breakpoint.
- **`foglia-customerexp`**: la fascia 3 (prosa lunga) è **+9/+10,4** a tutte e sei le tele, la
  fascia 7 **+5,2/+7,3**, la fascia 10 **−4,1**. Da decomporre.
- **`foglia-comunicati`**: la fascia 2 è **+3,7/+4,7** a tutte e sei le tele.
- **`comunicati`**: il kit ha **3** section, Figma **4** fasce. Da riconciliare.
- Le bande ancora accese su `index` a 375 (2232..2455, 3200..3287, 2600..2727) e a 744
  (3152..3239, 2304..2439) non sono state aperte.

### Il gap fra le fasce: misurato, e non si può fare con uno solo

Il ritmo del kit **non è costante**. A 1024 su `index` gli stacchi fra le section sono
**0 · 24 · 48 · 24 · 48 · 24 · 96**; a 375 sono **0 · 8 · 32 · 8 · 32 · 8 · 64**. Il motivo è
misurato: ogni `section` dichiara `margin-bottom: 48` (32 a xs), ma quando la section
**successiva** è un carosello con la traccia, il `margin-top: -1.5rem` della `.swiper`
collassa attraverso il bordo e ne mangia 24. Più un caso a 96 (l'ultima section prima della
fascia a tab).

Un solo `itemSpacing` su `main` dovrebbe quindi valere **0** (il minimo, intro → prima
section) e ogni altro stacco resterebbe un'eccezione: non si guadagna niente. E spostare la
compensazione dentro le fasce romperebbe la corrispondenza «fascia Figma = section del kit»,
che è l'unità su cui si collauda.

Quello che invece si può fare, e va fatto: **legare i 192 spaziatori a token**. Oggi sono
numeri liberi (solo 18 su 210 sono legati a una variabile). Due token bastano:
`page/section-gap` (32·32·48·48·48·48) e `page/section-gap-before-track`
(8·8·24·24·24·24), più i casi dichiarati a parte.

## 28 — Le altre nove pagine (18/09)

Livello 2 (fascia per fascia) su tutte e sei le tele di tutte e dieci le pagine; livello 3
(diff mascherato + occhio) a 1024 su tutte, e a tutte e sei le tele su `index`, `comunicati`
e `foglia-comunicati`.

### Il difetto grosso: la pagina `menu` non è composta

`menu.shtml` ha una `<section class="section section-drilldown-menu">` **dentro l'header**, che
apre tre colonne di navigazione sopra il corpo della pagina più una card promozionale. In Figma
i sei telai di `menu` sono **una copia di `foglia-manager`**: mostrano la biografia di Matteo
del Fante e il drilldown non c'è.

Non si vedeva perché il drilldown è in overlay e **non aggiunge altezza**: le altezze di `menu`
e `foglia-manager` nel kit sono identiche a tutte le tele tranne 1920 (1513,58 contro 1461,58,
i 52 del nome+ruolo commentato). Il collaudo tornava per costruzione.

Gli atomi ci sono già (`.atom-nav-v-element`, `.atom-nav-v-li`, `.atom-nav-v-heading`,
`.atom-nav-menu-heading`, `.atom-main-menu-item`); manca la composizione.

### Il footer: terzo breakpoint, fatto

Il kit ha **due soglie**: a **md** (834) marchio, link e badge passano da centrati ad allineati
a sinistra; a **lg** (1024) le colonne si ridispongono. Figma ne aveva una sola (a lg), quindi a
834 tutto restava centrato — su tutte e dieci le pagine.

Fatto: rinominata `breakpoint=md` in `breakpoint=lg` su `comp-footer-main` e
`comp-footer-bottom`, clonata `xs` in una `md` allineata a sinistra, e la variabile
`comp-footer/breakpoint` portata a **xs · xs · md · lg · lg · lg**
(`slim-breakpoint` a xs · xs · lg · lg · lg · lg, per non far cadere `variant=mini` su una
combinazione inesistente). Le 54 altezze non si sono mosse.

### Tre rilievi del livello 2 che si chiudono

- **`comunicati`, «3 section nel kit e 4 fasce in Figma»**: era il mio selettore. Il quarto
  figlio di `main` nel kit è la **barra filtri** (115 alta), che non è una `section`. Figma la
  modella giusta: 778 + 115 + 48 = 941, dove comincia la terza section. Nessun difetto.
- **`foglia-customerexp` fascia 3 (+9,4) e fascia 7 (+5,9)**: decomposte blocco per blocco a
  1024. Lo scarto si accumula **+0,3/0,6 per paragrafo** — Figma arrotonda a intero la scatola
  di un TEXT, e un paragrafo di 3 righe a 25,1875 fa 75,5625 → 76 — e **+2,8 per elenco**
  (un TEXT per voce, come vuole la regola). Dopo dodici paragrafi e due elenchi: +9,48 contro
  i +9,42 misurati. È il residuo nominato, non un errore di modello.
- **`foglia-comunicati` fascia 2 (+4,7)**: stessa natura. A 1024 lo scostamento è già +3 a
  y 938 e cresce a +4 entro y 1144.

### Rimasti aperti

- **`foglia-customerexp` fascia 10 (−4,1** a tutte e sei le tele): il carosello 05c. Negativo,
  quindi non è arrotondamento: da decomporre.
- La barra federata del header **sottolinea «Privati»** nel kit e in Figma no.
- `sub-investitori` resta dominata dallo scarto di `mod-infografica` (la decisione nota).

## 29 — Chiusure (18/09)

**`foglia-customerexp` fascia 10, −4,1 a tutte e sei le tele: trovati i 4.** L'intestazione è
`content-heading separator text-center` con un `h2.visually-hidden`: l'unico figlio in flusso è
la `span.caption`, che ha `margin-bottom: .25rem`, e **quel margine collassa fuori** dalla
scatola. Perciò fra intestazione e traccia il kit mette 28 invece di 24 (52 invece di 48 da xl).
Messo come `paddingBottom: 4` sulla riga d'intestazione delle sei istanze: la fascia chiude a
−0,10 … −0,19.

⚠ Il totale di pagina si **allontana** su quattro tele (da +12,3 a +16,3 a 375, da +12,6 a
+16,6 a 1024) e si avvicina sulle altre due. È giusto così: il totale beneficiava di due errori
che si annullavano. Gli addendi corretti valgono più di un totale fortunato.

**La sottolineatura della voce attiva: correzione di un mio rilievo.** Avevo scritto che
mancava. Non manca: `.atom-top-menu-item` ha `active=true` con l'`active-indicator`, e
l'istanza lo usa. Ma il kit la disegna come `::after` **della `span`**, non del link
(`bottom: -.175rem`, `width: 100%`, `height: .188rem`, `#0047BB`): larga quanto il testo
(49,22 per «Privati») e a y 34,8. In Figma è larga quanto la voce (72) e sta a y 41, in fondo
alla scatola. Resta da fare: una colonna verticale attorno al `label-wrap` perché la barretta
segua il testo.

## 30 — `foglia-manager`, e le ultime due soglie (18/09)

`foglia-manager` a tutte e sei le tele: **3,07 % … 5,35 %** di blocchi accesi, il più pulito
del giro. Le bande in cima alla lista erano tutte header e footer — e hanno dato due difetti,
entrambi sistemici (su tutte e dieci le pagine):

1. **A xxl il kit rimette copyright e link in riga.** Il footer ha **tre** soglie:
   md (allineamento), lg (colonne), **xxl** (`flex-xxl-row`, gap 24, centrato verticalmente).
   Dopo la correzione di ieri restavano impilati a 1920. Aggiunta la quarta variante
   (`breakpoint=xxl` clonata da `lg`) sui due set e la variabile portata a
   **xs · xs · md · lg · lg · xxl**. Verificato sullo scatto: a 1920 ora sono in riga.
2. **Sotto md la barra federata dice «Privati», non «I nostri siti»**, e non ha chevron: è un
   `button.fedbar-object` da 69,22 × 38 con dentro solo la parola. In Figma il frame
   `collapsed` portava «I nostri siti» con il chevron (132 di larghezza). Corretto sul
   componente **e** sulle 18 istanze che lo hanno nel sottoalbero — il testo sul componente
   non arriva alle istanze che portano un override.

⚠ E una correzione a me stesso: la sottolineatura della voce attiva **non manca**
(v. 29). Il rilievo vero è che è larga quanto la voce invece che quanto il testo, e sta 6 più
in basso.

Le 54 altezze, dopo il rastrello: invariate.

## 31 — I 22 commenti del 18/09 (utente, sul branch)

Pin per pin, con la misura che li ha chiusi. `cmp*` in `tmp/rev/`.

| # | pin | difetto | esito |
|---|---|---|---|
| 1 | mod-cardset-carousel (1073,2335) | traccia dipinta a 337 invece di 151 sulla variante `slides=2` | fatto (CODA 4.243) |
| 2-4 | sub-investitori 744/834 | stessa traccia: copriva il titolo di fascia | fatto |
| 5 | index @834, barra a pillole | misurata identica al kit (±1 su quattro pillole) | da chiarire (4.247) |
| 6 | index @1920, section-visual | i due oggetti avevano la stessa foto | fatto (4.245) |
| 7 | fcx @744 fascia 8 | segnaposto grigio al posto della foto | fatto (4.246) |
| 8 | fcx @1024, tabella CdA | celle non a tutta riga, intestazione non centrata, spunte nere | fatto (4.237, 4.238) |
| 9 | comunicati @744, ricerca | l icona e giusta: il kit usa `001b-arrow-forward-m`, non una lente | nessun difetto |
| 10-11 | comunicati 375/744, intro | foto dentro il container invece che al vivo | fatto (4.234) |
| 12 | comunicati @375, filtri | la riga sborda oltre i 363 del container | il wrapper clippa gia: resta l ultima pillola tagliata come nel kit |
| 13 | comunicati @375, ricerca | segnaposto su due righe | fatto (4.241) |
| 14 | comunicati @375, select | fondo bianco sopra la fascia grigia | fatto (4.242) |
| 15 | foglia-comunicati @744, tabella | come 8, piu prima colonna grigia e numeri in grassetto | fatto (4.237) |
| 16 | foglia-comunicati @375, intro | fascia senza il fondo `#F5F5F7`, `h1` grigio invece che blu, barretta gialla assente | fatto (4.240) |
| 17-19 | fef 375/744/1920, intro | come 10-11; a 1920 si vedevano 96 di blu per lato | fatto (4.234) |
| 20-21 | fcx 834/1280, intro boxed | la foto non si tagliava a destra; colonna di testo a 296 fissi | fatto (4.235) |
| 22 | fcx @744, fascia 2 | «appiccicato»: mancavano i 32 sotto la foto | fatto (4.236) |

Collaudo dopo il giro: **11 telai entro ±1, 41 entro ±5**, invariato. `foglia-customerexp`
passa da −15,61/−14,22 a +16,39/+17,78 e si allinea alle altre quattro tele: adesso tutte e sei
portano lo stesso scarto di arrotondamento della prosa (CODA 4.228), che e il segno che la
fascia 1 non compensa piu.

## 32 — I quattro commenti del 19/09

| pin | difetto | esito |
|---|---|---|
| index @744 (672,1256) e (665,2730) | traccia dipinta senza stondatura e 32 troppo larga: la variante `slides=1` serve xs **e** sm e portava i numeri di xs | fatto (CODA 4.249) |
| fcx @834 (191,6317) | manca il pannello giallo dietro il titolo della fascia foto | fatto (CODA 4.250) |
| index @834 (304,5791) | le badge del piede sono centrate dove il kit le allinea a sinistra (e a destra da lg) | fatto (CODA 4.251) |

Le 54 altezze non si muovono: 11 entro ±1, 41 entro ±5, come il 18/09.
