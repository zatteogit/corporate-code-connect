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

## Trovati, da chiudere

- **Barra federata del header** — da md il kit mostra `Privati (attivo) · Business · Premium ·
  Chi siamo · [logo TG Poste]`; sotto md un solo bottone «Privati». In Figma il frame
  `extended` di `comp-header-barra-federata` **esiste ma e' nascosto** (4 `.atom-top-menu-item`
  nascosti + `menu-item-wrap` visibile) e si vede sempre `collapsed`, che dice «I nostri siti ⌄».
  Vale per tutti e 54 i frame. Serve un modo per scegliere fra le due forme alla soglia md:
  la ricetta del progetto e' una variabile di `Layout` legata a un asse di variante, oppure
  due booleane.
- **PST della barra federata** — il kit scrive `PST 9,12€` + pillola `+1,46`; Figma
  `PST 17,89€` + `+0,12%`. E' testo fisso nel markup, non dato dinamico.
- **Icona del bottone di ricerca** (`comunicati`) — il kit usa `001b-arrow-forward-m`, Figma
  una lente.
- **Pillola «Filtri»** (`comunicati`) — nel kit l'`input.btn-check` e' `checked`, quindi la
  label rende **piena** (blu, testo bianco) con icona `042a-panorama-m`; in Figma e' vuota con
  una freccia.
- **Barre a pillole e barra a tab di `index`** — due `.nav-tabs`: quella della fascia 2
  (`list-toggle list-toggle-evidence`, 936x63,36 a 1024, e' la CODA 4.29, segnaposto in Figma)
  e quella sopra la fascia 8 (942x61 a 1024, «Calendario finanziario | Bilancio e relazioni
  | Bilancio e relazioni»), che in Figma **non c'e' affatto** benche' lo spazio sia contato
  nel totale. Stessa famiglia: manca il componente.
- **Peso dei titoli di fascia** — il kit ha `h2.heading.fw-medium` (500) con `<strong>` (700)
  solo su una parte («La nostra **innovativa piattaforma** integrata e omnicanale», «Il
  **valore** che generiamo»); in Figma il titolo e' tutto in grassetto. Va per intervalli di
  testo (`setRangeFontName`), da censire su tutte le pagine.
- **CTA della fascia 4 di `index`** (`content-evidence-dark`) — il kit rende un link con la
  freccia **prima** del testo; Figma una pastiglia bianca con la freccia dopo.
- **Carosello della fascia 7 di `index`** — nello scatto Figma la fila di slide e' spostata a
  sinistra e mostra una card tagliata al bordo, dove il kit ne mostra tre intere allineate al
  container. Da misurare.
- **Icona di «Salva in agenda»** (`index`, fascia 8) — il kit usa un'icona calendario, Figma
  una freccia.
- **«© Poste Italiane 2026»** — nel kit e' un solo `span.text-nowrap`; in Figma sono due TEXT
  in fila con un vuoto piu' largo di uno spazio. Cosmetico, ~4px.
- **Fill del `.card-body` di `card-portrait`** — il kit dichiara `rgba(255,255,255,0.8)`,
  Figma un neutro chiarissimo legato a variabile con opacita' 0,88. Da decidere se toccare un
  colore legato della library.
- **Padding interno del rack dell'intro** — la colonna del logo in Figma e' 96 con il logo a
  8 dentro (quindi il logo parte a 16 dal bordo del box), dove il kit lo mette a 8. 8px.
