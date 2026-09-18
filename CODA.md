# Coda di lavorazione, in ordine di priorità

Aggiornata il 17/09. Il criterio dell'ordine: prima ciò che **sblocca** il resto, poi le
famiglie **pesate su quanto il kit le usa**, poi la fase 3, poi il contorno.

Il peso delle famiglie non è un'opinione: è il numero di occorrenze della classe in
`dist/pages` + `dist/includes` del kit.

---

## P0 — Sblocca il resto (da fare prima delle altre famiglie)

| # | Cosa | Perché ora | Taglia |
|---|---|---|---|
| 0.1 | **Migrazione `Theme`** — 62 variabili identiche fuori, 70 dentro (`PROPOSTA-TEMA.md`, quattro passi) | ogni misura di colore e la tendina dei modi dipendono da qui; più si aspetta, più binding ci sono da spostare | **grande** (4 passi, più sessioni) |
| 0.2 | ~~Rigenerare `kit-altezze.tsv`~~ | **fatto il 17/09: 70 misure, zero differenze.** Il file era già giusto e i segnaposto impaginano come le foto vere | — |
| 0.3 | ~~Footer alla larghezza di pagina~~ | **chiuso a 1024 il 17/09**: footer 451.00 contro 450.80. Resta il **footer a xs** (+68 sul pilota a 360), da rimisurare voce per voce | piccola |

## P1 — Famiglie, in ordine di peso nel kit

⚠ **La tabella precedente era sbagliata, e il metro con lei.** Contava le occorrenze della
*parola* nella classe: per `visual` il 65% erano `visually-hidden`, e il resto erano le
parti interne dello stesso blocco. Per `masonry` erano dieci righe `<!--#set
var="masonry_resources" value="off" -->`, cioè la famiglia **spenta** in tutte e dieci le
pagine. E `tabs` non era nemmeno in elenco.

Il metro nuovo: **quanti blocchi veri ci sono nelle dieci pagine**, contati sulla classe
radice della famiglia, e in quante pagine compaiono.

| # | Famiglia | Blocchi | Pagine | Radice contata | Stato |
|---|---|---|---|---|---|
| 1.1 | **caroselli / swiper** | **14** | **6** | `swiper-container` | ✅ chiusa il 17/09 |
| 1.2 | **contextual** | **6** | 3 | `contextual-object` | ✅ **chiusa il 17/09.** Colonna a 360 **206 contro 206**, a 1024 **633 contro 633**. `mod-contextual` (due varianti legate a `mod-contextual/breakpoint`, tre booleane), `.atom-contextual-menu-item`, `.atom-contextual-share`, `.atom-contextual-object` |
| 1.3 | **form** | 5 | 1 | `form-control` · `form-select` · `form-check` | ✅ **chiusa il 17/09** per quello che le dieci pagine usano: etichetta 21, campi 40, ricerca 50/20, blocco **65 contro 65**. Restano checkbox/radio/textarea, che nessuna pagina usa |
| 1.4 | **timeline** | 3 | 1 | `timeline` | da fare |
| 1.5 | **tabelle** | 2 | 2 | `<table` | da fare |
| 1.6 | **tabs** | 2 | 1 | `nav-tabs` | **non era in coda**: è l'involucro del carosello 00 |
| 1.7 | **visual** | 2 | 2 | `section-visual` | ✅ chiusa il 17/09 |
| 1.8 | **gallery** | 1 | 1 | `swiper-media-gallery` | è uno Swiper con miniature |
| 1.9 | **box / rack** | 2 | — | `box-wrap` · `box-rack` | vivono **dentro** l'intro, già passata |
| 1.10 | **masonry** | **0** | 0 | `masonry_resources=off` in tutte e dieci | nessuna àncora nelle pagine |
| 1.11 | accordion · modal · nav-v · tag | **0** | 0 | — | solo vetrine |

**Dentro ogni famiglia**, e non come passata separata:
- portare le varianti sulle **tele del kit** e appuntare il modo di `Layout`;
- rinominare la proprietà automatica «Property 1» con l'asse vero del kit — **12 famiglie
  `mod-*` su 19** ce l'hanno ancora;
- chiudere i residui nominati che appartengono a quella famiglia.

## P2 — Fase 3: le dieci pagine

Una page nuova con le 10 pagine del kit ricomposte **da istanze**, alle sette larghezze,
come cancello finale al pixel. Dipende da P0.2 (il metro) e da P1.1–1.2 (le due famiglie che
compaiono in quasi tutte le pagine).

## P3 — Code Connect

I **53 documenti** sono impalcatura inventata: vanno rifatti sui componenti veri, dopo le
famiglie. `comp-standard-button` e `comp-navigazione-rail` sono già rifatti; `comp-pill-button`
è stato tolto.

## P4 — Decisioni e contorno

| # | Cosa | Stato |
|---|---|---|
| 4.1 | Nome della collection senza modi per le 62 (`Component`?) | da decidere, serve a P0.1 |
| 4.2 | I due blu inventati che restano (`comp-card/surface/background-transparent` dark, `comp-intro/abstract/surface`) | da decidere col team |
| 4.3 | `.atom-breadcrumbs`: stato **trim** e numero variabile di livelli | da valutare |
| 4.4 | `.atom-intro-photo-element`: il `rack-module` del kit (striscia di loghi) non c'è in Figma | costruire in P1.3 (box/rack) |
| 4.5 | `comp-card-portrait`: mancano i rapporti **21:9** e **21:5** (16 usi nel kit in due) | da capire se sono della card o del visual |
| 4.6 | La foto dell'intro fotografica ha una **sfumatura bianca incorporata** nell'asset | passata asset |
| 4.7 | `.comp-pill-button` ritirato col punto davanti: cancellare o tenere | da decidere |
| 4.8 | Evolutive (`EVOLUTIVE.md`): l'abstract dell'intro | da portare al team |
| 4.9 | `SEGNALAZIONI-KIT.md`: otto voci da mandare al team HTML | da mandare |
| 4.10 | **I moduli non portano il breakpoint, lo portano gli atomi** | **decisa il 17/09**: `slides` sui caroselli, `breakpoint` altrove. Resta il prezzo, nominato: un asse solo non distingue lg da xl (ritmo 28 contro 48) né xs da sm |
| 4.11 | **Forma solo-icona del bottone** (`btn-cta`: quadrato 46 / 38): `comp-standard-button` non ce l'ha, oggi si aggira con un `FIXED 38` sulle istanze | famiglia bottoni, da fare prima di P3 |
| 4.12 | ~~**`comp-card-simple-text`**~~ | **fatta il 17/09**: il conto vero era **−38 per card**, non +2, e le cause erano quattro — riga data 34 contro 24 (padding 4/4 più un `text-wrap` da 2/2, e stile semibold dove il kit è peso 400), stacchi 8 contro 16, paragrafo acceso dove l'include del kit lo ha commentato, e i link in riga dove il kit li mette in colonna (38 + 8 + 38). Più la booleana `has-2nd-CTA`, che mancava: un nodo nascosto nel componente non è esposto sull'istanza. Card **296×224 = il kit** |
| 4.13 | **`justify-content-xxl-center` del carosello 00**: unica occorrenza del kit, centra la CTA da 1400. Booleano sull'atomo o scarto nominato? | da decidere quando si compone `index` |
| 4.14 | **`mod-visual-accent` non ha àncora nel kit** (nessun badge su un visual esiste in `dist/` né in `docs/`), ma ha 5 istanze vive: 1 su «RFA 2025», 4 su «Backup» | da decidere: è roba di progetto, non del kit |
| 4.15 | **`overlay = light`** (bianco 60%) esiste nel kit, usato una volta in vetrina: farne un asse o no | famiglia visual |
| 4.17 | ~~`.atom-nav-v-li` conteso~~ | **deciso il 17/09**: atomo nuovo `.atom-contextual-menu-item` a 24 per il contestuale, `.atom-nav-v-li` a 32 per il drilldown. Fatto |
| 4.18 | ~~`.atom-widget-allegati`~~ | **fatto il 17/09**: rinominato `.atom-contextual-share` e ripopolato. 127 contro 127 |
| 4.21 | **Campo data codificato in due modi**: il kit ha l'icona in un `.input-group-addon` fuori dall'input, Figma dentro il campo. Altezze identiche, centro dell'icona 4 più dentro nel kit | da decidere |
| 4.22 | **`comp-text-area` non ha un figlio `label`** allo stesso livello degli altri: la riga dell'etichetta è rimasta a 24 | famiglia form, quando servirà |
| 4.20 | La booleana che inserisce la condivisione dentro `.atom-nav-v-element` si chiama ancora `has-attachments` (spenta, ma il nome mente), e `.atom-contextual-share` sta nel frame `nav` invece che con gli atomi della sua famiglia | pulizia |
| 4.19 | **`atom-nav-v-li` senza il punto**: 39 istanze accanto alle 785 di `.atom-nav-v-li`. Doppione di nome | pulizia |
| 4.23 | **`.atom-v-steps-indicator`: `v-position` (top/mid/last) e `status` (default/active) non hanno àncora.** Nel kit la traccia è continua (background di `.timeline`, `2px 100%`) e il pallino ha un colore solo: nessuna delle cinque àncore (CSS, markup, JS, stati dinamici, commenti) le regge, e la descrizione del componente non le documenta. Toglierle vuol dire ripuntare 13 istanze con `swapComponent` e cancellare il set | da decidere |
| 4.24 | **La timeline in Figma è alta 4px in più e il contenuto sta 28px più in basso rispetto alla scatola.** Figma non può far sbordare il contenuto sopra il bordo di un auto-layout (v. `CLAUDE.md`): la geometria interna è esatta, cambia dove cade il bordo. Da recuperare con un offset sul frame di pagina in fase 3 | scarto nominato |
| 4.25 | **Le colonne di `mod-tabella` sono uguali, quelle del kit no**: il kit usa `table-layout: auto` (375.41 / 161.45 / 165.36 a 1024) e le utility `w-25`. In Figma sono `FILL` a 312. Non riproducibile con l'auto-layout: si fissa a mano quando si compone | scarto nominato |
| 4.26 | **Righe alternate della tabella (`table-striped-even`)**: una booleana non può cambiare il fill delle celle, servirebbe raddoppiare le varianti di `.atom-table-row` (8 → 16). Lo sfondo è già pronto (`Theme/atom-table/surface/striped`) | da decidere |
| 4.27 | **Indicatore di scorrimento della tabella**: `.table-wrap.table-overflow-end` prende `border-right: 2px #E47701` a 360, dove la tabella è più larga del contenitore (445.19 in 336). Non modellato; la primitiva `colors/orange/outline-onlight` esiste già | serve quando si compone una pagina a 360 |
| 4.28 | **Tema scuro delle tabelle senza àncora**: 0 regole `[data-bs-theme=dark]` per le tabelle su 39. Il modo `dark` delle nuove `Theme/atom-table/*` è una scelta di libreria, dichiarata nella descrizione delle variabili | da portare al team |
| 4.29 | **La barra a pillole `list-toggle`** (`uitabs0002` e 1 blocco in `index`): stessa `.nav-tabs` con `gap-2 p-1 pb-3`, gap 8 e padding 4/4/16/4, ma le voci sono pillole alte 38.45/42.36, non link con la barra sotto. Non modellata: l'atomo pillola è di un'altra famiglia | da fare con i bottoni/pillole |
| 4.30 | **Ritmo verticale della gallery**: 32 in Figma (gap del `col`), 24+24+24 nel kit. Le miniature in fila stanno in `.atom-card-carousel-controls`, già chiuso sui numeri del carosello: allinearlo alla gallery tocca un atomo condiviso | da decidere |
| 4.31 | **Bottone sovrapposto alla slide della gallery** (`comp-standard-button` con `video-library`, 56×46, assoluto): l'include del kit ha solo `.ratio`, immagine e didascalia. Plausibile per gli elementi video («foto o video» nella descrizione), ma il kit non lo mostra. Come `state=hover` della miniatura, dove il kit cambia solo il cursore | da decidere |
| 4.32 | **Stili di testo nuovi da approvare**: `asset-specific/table/{heading,row-header,cell,figcaption}` e `asset-specific/tabs/label-{xs,md}`. Nessuno stile esistente copriva 18/150% ai tre pesi della tabella né 24-28/150% peso 500 delle tab; la libreria usa già `asset-specific/*` per i casi di questo tipo | da portare al team |
| 4.33 | ~~**Padding verticale dei moduli**~~ (era 4.16) | **risolta da una misura il 17/09**: `main .section` del kit non ha padding, e il 48 delle fasce con fondo è di `.section-bg`. I moduli-fascia sono andati a 0 (24 sopra per i caroselli, che è il gutter della `.row.g-4`) |
| 4.34 | **`.atom-pill type=tag` era alto 34** per un padding 4/4 che il kit non ha: `.tag.tag-dot` è 24, raggio 4, senza padding verticale. Corretto. Resta da vedere se `type=badge` (34) e `type=default` (32) hanno un'ancora | fatto in parte |
| 4.35 | **Lo slot `tag` di `comp-card-simple-text` resta a 33 nelle varianti `elevation=none`**: il contenuto è alto 24 ma lo slot non scende. Le fasce del kit usano `elevation=default`, quindi non blocca | pulizia |
| 4.36 | ~~**`comp-intestazione-fascia` alta 80 contro 84.41**~~ | **fatta il 17/09**: la `.separator` del kit è un `::after` assoluto 48×8 in cima a 24 di padding, non un blocco in flusso da 8 con 8 di gap; e la caption ha 4 di stacco, non 8 di padding sul titolo. Ora 84 con caption e 96 senza (kit 84.41 / 96.81). Vale per 124 istanze |
| 4.37 | ~~**Il footer «solo extra» a 158** non esiste~~ | **fatta il 17/09**: due booleane nuove, `has-info` su `mod-footer` (spegne la fascia informativa) e `has-partner-badges` su `comp-footer-bottom` (la struttura «slim» che l'include del kit documenta: «with no partner: hide this block and apply Slim structure»). Servono a `foglia-educazione-finanziaria` (footer solo extra) e al «Footer slim» di `footer.shtml`. Misurato: 275.59 · 246 · 246 · 158 · 158 · 158 e 152 · 112 · 72 · 72 · 72 · 72 |
| 4.38 | ~~**`comp-card-icon`: didascalia a `label/caption` (20) col fill `default`**~~ | **fatta il 17/09**: il kit la rende 16/150% corsiva (24) e #5d5e61. Nuovo stile `asset-specific/card/italic-caption`, fill `comp-card/text/lighter`. Card 183 contro 183.20 |
| 4.39 | ~~**`.atom-intro-boxed-element` senza `has-breadcrumbs`**~~ | **fatta il 17/09**: due include del kit su cinque hanno la briciola, tre no. Aggiunta; e nelle varianti `xs` la riga resta spenta e non la segue, perché nel kit è `d-none d-sm-block` |
| 4.40 | **L'asse `slides` di `mod-cardset-carousel` confonde «quante se ne vedono» con «a che larghezza»**: la fascia 4 di `sub-investitori` a 1024 mostra **due** slide (la slide-griglia del 04 con tre card), e servirebbe la geometria di `slides=2` sulla tela di 1024. Unica fascia di carosello ancora a segnaposto | riapre la 4.10 |
| 4.41 | ~~**Il footer ha cinque altezze e due varianti**~~ | **fatta il 17/09**: chiusa senza aggiungere varianti. `comp-footer-bottom` aveva una badge su due (e quella stirata dall'immagine dell'altra) e 24 di gap dove il kit ha 16; `comp-footer-main` aveva la prima colonna a 84 invece di 72, padding e stacchi fissi dove il kit cambia a md, `minWidth: 960` che impilava sempre le colonne, e tre colonne `FILL` dove il kit è 3/5/4 da xl. Da +48,70 a **+0,41 al massimo** su tutte e sei le tele. V. `PIANO-FASE-3.md` |
| 4.42 | ~~**`.atom-intro-photo-element`: 7 combinazioni su 20**~~ | **chiusa il 17/09: non era un buco.** Fino a sm il kit impila testo e poi foto, da md la foto passa a fondo con l'overlay sopra: sotto md `overlay` non ha senso, e le sette combinazioni sono esattamente quelle che il kit usa. Mancavano invece due 32 nelle varianti xs e sm (i 32 della section e il `pb-5` sotto il testo): aggiunti, e le tre pagine col fotografico chiudono a ±1 |
| 4.43 | **`BS/container/min-content-width` a sm vale 246**, cioè due slide in 516, mentre il kit a sm ne mostra **una** (516). È lo stesso errore corretto su `show-2nd-col`, ma è un token `BS/*` con consumatori sconosciuti: non toccato | da decidere |
| 4.44 | **Le varianti `breakpoint=xs` sono disegnate su 360**, ma la tela xs ora è **375**. Conta solo dove l'altezza di un figlio dipende dalla larghezza: lì va bloccato il rapporto. Fatto sull'immagine del boxed; da ricontrollare su `.atom-intro-photo-element`, `.atom-PST-card`, `.atom-visual-accent-element` | verifica |
| 4.45 | **Gli altri slot non dichiarano niente**: `mod-cardset-rows/rows`, `mod-cardset-columns` (2ª, 3ª, 4ª colonna), `mod-lancio/cards`, `mod-masonry-gallery/imgs 1-3` hanno `preferredValues` vuoto e nessun `slotSettings`. Da dichiarare quando si compongono quelle famiglie | pulizia |
| 4.46 | **I frame di pagina nascevano col testo segnaposto del componente.** L'intro di `sub-investitori` dava −26,79 perché il sottotitolo era «Altro eventuale titolo» e non andava a capo; le card del 05a −25,02 a xl per lo stesso motivo. Portato dentro il testo del kit su tutti e sei i frame. **Va fatto per ogni fascia di ogni pagina**: sotto lg quasi ogni altezza è una funzione di quante righe fa una frase | metodo, vale per le altre nove pagine |
| 4.47 | **Nuovo stile `heading/heading-2-medium`** (28 / Medium / 130 %): il kit porta `.fw-medium` su 28 `h2.heading` su 32, e tutte le intestazioni di fascia sono fra quelle. `heading/heading-2` (Bold) resta, perché è il peso di base di `h2` nel kit | da portare al team |
| 4.48 | **Il padding laterale di 16 sulla variante `alignment=center` di `comp-intestazione-fascia`** non ha àncora: il kit misura `.content-heading` a 351 su tela 375, con l'h2 a 351. Rimosso — vale su tutte le fasce centrate della library | fatta il 17/09 |
| 4.49 | **La badge `webranking` è stata caricata nel file** come raster (`webranking-badge@2x.webp` del kit, 220×110), al posto del segnaposto che riusava l'immagine di `top-employer` stirata. La gemella `top-employer` era già un raster locale, quindi è coerente col file; ma è un asset in più nella library, non un'istanza remota: se il team preferisce passare dalla library esterna va sostituita | da portare al team |
| 4.50 | **Le colonne del footer sono `FIXED` legate a una variabile per modo**, non `FILL`: il kit è 4/4/4 a lg e 3/5/4 da xl, e l'auto-layout non sa esprimere quote diverse. Il prezzo è che fra due tele canoniche il componente non interpola — alle sei tele è esatto | scarto nominato |
| 4.51 | **`mod-cardset/carousel/slide-width-outer-nav`**: seconda variabile di larghezza di slide, perché il `.swiper` di 05a rientra di 71 (xl) e 86 (xxl) per lasciare fuori le frecce e a xxl mostra 3 slide invece di 4. Gli altri caroselli del kit vanno censiti su quale dei due profili stanno | da fare quando si compongono le altre pagine |
| 4.52 | **Un `maxWidth` della card vince sulla larghezza di slide**: a xxl la card del 05a resta 306 per `comp-card/default/card-max-width`, non per il binding. La larghezza resa è `min(slide-width, card-max-width)`. Sulle sei tele non cambia l'altezza, ma la card non è larga quanto la slide | scarto nominato |
| 4.53 | **La sonda si ferma a 6 elementi per selettore** (`--max`): `index` sembrava avere 6 fasce e ne ha 9, e il divario finiva in un finto gap di 2328 prima del footer. Da alzare di default, o almeno da ricordare quando una pila non torna | strumento |
| 4.54 | **`comp-footer/slim-breakpoint`** = xs · xs · md · md · md · md: il footer extra «slim» passa in riga a md (`.flex-md-row`), quello pieno a lg (`col-lg-6`, `comp-footer/breakpoint`). Due soglie diverse sullo stesso componente | fatta il 17/09 |
| 4.55 | **`page/section-gap`** = 32 · 32 · 48 · 48 · 48 · 48: lo stacco fra due `section` del kit. Non confondere con `section/section-spacer`, che vale 48/64 — legarlo aveva allungato due pagine di 16 per tela. Le fasce di carosello aggiungono il proprio `my-6` (40 a xs, 72 da md) e restano a margini espliciti | fatta il 17/09 |
| 4.56 | **Nove pagine su dieci sono scheletri**: header, intro e footer sono istanze vere e misurano; le fasce centrali sono segnaposto grigi alti esattamente quanto il kit, col nome della section che ci va. Solo `sub-investitori` ha moduli veri in ogni fascia | da comporre, una famiglia per volta |
| 4.57 | **La foto dell'intro boxed non si riproporziona per pagina**: `foglia-customerexp` usa `module-intro-boxed-02`, la cui foto è 32 più alta a sm e md (322.19 e 341 contro 290.19 e 309). `targetAspectRatio` è in sola lettura e su un nodo dentro un'istanza il rapporto torna quello del componente. Servirebbe un asse `img-ratio` sull'atomo, oppure due varianti | scarto nominato: −32.18 a sm, −31.58 a md |
| 4.58 | **Gli 8 di `margin-bottom` dell'h1 spariscono quando si spegne il sottotitolo**: nell'intro «solo titolo» di `foglia-comunicati` il blocco dei titoli veniva 8 più corto. Rimessi come `paddingBottom` sull'istanza, ma la regola sta nel kit (`h1 { margin-bottom: .5rem }`) e andrebbe nel componente | pulizia |
| 4.59 | **Il fondo `bg-color=alt`**: l'intro «solo titolo» del kit non ha sfondo, ma in Figma `has-img=false` esiste solo con `bg-color=alt`, che lo dipinge. Le altezze tornano, il colore no | scarto nominato |
| 4.60 | ~~**L'asse `slides` confonde «quante se ne vedono» con «a che larghezza»**~~ (era 4.40 in parte) | **chiarita il 17/09**: gli assi veri sono tre — `slidesPerView` (tre profili), la geometria della traccia (`full`/`inset`, che divergono da xl) e `data-pi-position` (`default`/`track`/`track-over`). La slide si **ricava** da `(traccia − 48 − 24·(n−1))/n`. Cinque combinazioni in uso, cinque token. **Chiusa il 17/09**: la slide-griglia di 04a/04b era già costruita giusta (`.atom-swiper-slide-grid`) |
| 4.61 | **`.atom-card-carousel-controls` aveva 7 combinazioni su 16**: mancava «frecce senza CTA» (`has-CTA=false, has-carousel-controls=true, has-thumbs=false`) a xs e a md, che è quello che serve a 03b. Aggiunte due varianti, con il riferimento di `show-dots` riattaccato a mano dopo il `clone()` | fatta il 17/09 |
| 4.62 | **I due gap del carosello si compensavano**: `gap-heading` valeva 48 da xl (kit 24) e `gap-controls` 48 (kit 72). La somma tornava, quindi ogni fascia passava il collaudo. Corretti entrambi: 03a a xs passa da −4,81 a −0,81, 05a da −5,42 a −1,42 | fatta il 17/09 |
| 4.63 | **La barra a pillole `.list-toggle` sta dentro la fascia 2 di `index`** (56,45 a xs/sm, 60,36 da md), fra l'intestazione e il carosello. È la 4.29: l'atomo pillola è di un'altra famiglia. Lasciata a segnaposto dentro la fascia | vedi 4.29 |
| 4.64 | **Il carosello 06 di `sub-sostenibilita` da lg non scorre: diventa una griglia** — la `.swiper` è alta 829,22, cioè tre righe di 244,41 con 48 di gap. Non è un `slidesPerView`, è un'altra modalità | da modellare |
| 4.65 | **Errore di battitura nel kit**: «Comumnicati stampa» nella caption del carosello 03a di `index` e 03b di `foglia-comunicati`; in `sub-investitori` è scritto giusto. In Figma ho usato la forma corretta | segnalato |
| 4.66 | **`comp-card-icon`: `size=medium` è `card-icon-01`, `size=large` è `card-icon-03`.** Verificato sui numeri: medium ha icona 64, titolo 24 e corpo corsivo; large icona 96, titolo 28 semibold e corpo `.caption` maiuscolo. Manca il terzo, **`card-icon-02`**: icona **24**, titolo 24, corpo `.card-text` non corsivo su più righe. Serve a 05b | da aggiungere |
| 4.67 | **Nuovo stile `asset-specific/card/caption`** (16 / Semi Bold / 150% / maiuscolo / ls 0,16): la stessa classe `.caption` del kit rende 20 fuori dalla card e **24** dentro un `.card-wrap`, perché la line-box la detta il contenitore. `label/caption` resta per il caso fuori | da portare al team |
| 4.68 | **`size=large` aveva due errori**: lo stacco titolo → corpo era 8 dove il kit ha 16, e il corpo era `label/caption` senza maiuscolo. Corretti: il carosello 06 chiude a −0,81 | fatta il 17/09 |
| 4.69 | ~~**Le dieci fasce di carosello che restano sono bloccate dalle card**~~ | **avanzata il 17/09**: `card-icon-02` fatto (`size=small`), `card-simple-reactive-01/02` **non serviva costruirlo**, `comp-card-simple-reactive` combaciava già col kit al pixel — mancava solo la booleana del testo. **Chiusa il 17/09**: `card-portrait-01` e `card-simple-evento-01` sono le ultime due, ed erano una variabile e una booleana |
| 4.70 | **`comp-card-icon/max-width` = 378 costante**: `.card.card-icon { max-width: 23.625rem }` non è responsive. Prima era legata a `comp-card/default/card-max-width`, che a xxl vale 306: la card restava 306 invece di 342,66 e il corpo andava a tre righe (+24 sulla fascia 05b). Ora la larghezza resa è `min(slide, 378)`, come il kit | fatta il 17/09 |
| 4.71 | **`has-title` di `comp-intestazione-fascia` era puntato sul TEXT, non sul frame**: a `false` il frame restava e teneva l'ultima altezza, quindi l'intestazione del 05c faceva 156 invece di 44. Spostato il `visible` sul frame. Vale per le tre varianti `type=full` | fatta il 17/09 |
| 4.72 | **Il pavimento di `minWidth` su `comp-card-simple-reactive`** era legato a `BS/container/min-content-width` (356 a xl): vinceva sulla larghezza di slide. Il kit non ha min-width sulla `.card`, quindi l'ho togliuto. Questo chiarisce un consumatore della 4.43 — il token resta sospetto per gli altri | fatta il 17/09; la 4.43 resta aperta |
| 4.73 | **Nuova booleana `has-abstract` su `comp-card-simple-reactive`**: il kit ha due include gemelli, `card-simple-reactive-01` col paragrafo e `-02` senza. Cablata sul blocco `abstract` delle due varianti `CTA-position=bottom` | fatta il 17/09 |
| 4.74 | **Il 05c rende 4 in più di controlli rispetto al 03a**, costante a tutte e sei le tele: la fascia chiude a −4,1 esatti. Da capire cosa aggiunge quei 4 nel blocco dopo la `.swiper` | scarto nominato, costante |
| 4.75 | **Il corpo della card 05b a xxl va a tre righe in Figma e a due nel browser**: a 310,66 di contenuto la riga più lunga del kit misura 304,95, cioè al limite. È lo scarto di metrica del font, non un errore di modello: +24,02 sulla fascia a 1920 | scarto nominato |
| 4.76 | **Altri due errori di battitura del kit**: «Agomenti correlati» nella caption del carosello 05c di `foglia-customerexp` (due volte, caption e h2 nascosto). Con la 4.65 fanno quattro | segnalato |
| 4.77 | **`comp-card-portrait/max-width` = 356 costante** (`.card.card-portrait { max-width: 22.25rem }`) e rapporto **2:3**: la larghezza resa è `min(slide, 356)` e l'altezza è larghezza × 1,5. Le undici varianti sono disegnate su 360, quindi senza `lockAspectRatio()` a 375 restavano alte come a 360 | fatta il 17/09 |
| 4.78 | **`card-simple-evento-01` non era da costruire**: è `comp-card-simple-text` con `has-abstract=false`, `has-CTAs=true`, `has-2nd-CTA=false`, `has-details=false` e lo slot `tag` vuoto. E `.atom-swiper-slide-grid` era già esatta al pixel (xs 456×582, tre card impilate a gap 24; xxl 636×406, una `row` di due card da 306 più una da 636) | fatta il 17/09 |
| 4.79 | **`mod-cardset/carousel/track-over/padding-top` = 48·48·48·48·24·24**: il `padding-top` della section esterna che avvolge 04a e 04b. Misurato sul DOM, non ricavato: 28 a xs/sm e 34 da md quello *reso*, perché il margine negativo della `.swiper` se ne mangia una parte | fatta il 17/09 |
| 4.80 | **Un segnaposto non è l'identità di una fascia**: ho inserito il carosello 02 al figlio 5 di `index` con la sola guardia «il nome comincia per DA COMPORRE», e il figlio 5 era il segnaposto della fascia **4** (`section-bg.section-spit.bg-primary`). Risultato: fascia 4 cancellata, fascia 5 duplicata, e sei tele fuori di +166 … +366. Riparata scambiando i figli. La guardia deve leggere **il numero di fascia**, non la famiglia | riparata il 17/09 |
| 4.81 | **`section-context` non e una famiglia**: nel CSS compare **solo** come selettore nelle regole di ritmo (`main .section:has(+ .section-context)`), zero dichiarazioni proprie. Le sue due fasce stanno tutte in `foglia-customerexp`: la 4 e una `figure-table` (famiglia tabelle), la 5 e prosa su `bg-pattern`. Non c'e un componente «contextual» da usare: `.atom-contextual-*` e `mod-contextual` sono il **rail laterale**, un'altra cosa | chiarita il 17/09 |
| 4.82 | **Le tre varianti di `mod-visual-minimal` appuntavano `Layout` a lg**: un'istanza in un frame a 375 restava sulla geometria di lg. Slegate; la larghezza del testo e il pavimento delle colonne fanno il lavoro per modo | fatta il 17/09 |
| 4.83 | **Un `.container` dentro un `.visual-body` non e il container di pagina**: i 48+48 del body lo strozzano, quindi vale `min(tela - 96, container max-width)` — 279 a 375 e 928 a 1024 invece di 9999 e 960. Di conseguenza la colonna di testo e 255 e 517,33, non i 366 e 536 di `BS/col-inner`. E il `min-width` di 360 legato su quel container sbordava dal body di **81** a xs. Pavimento rimosso, `mod-visual/minimal/text-width` corretto a xs e lg | fatta il 17/09 |
| 4.84 | **Il velo del `.visual-object` era un fill ad hoc per istanza**, con tre bianchi diversi (40 %, 75 %, 80 %) e un nero 40 %. Il kit ha **due** sole opzioni e le accoppia al tema: `data-pi-overlay=dark` = `#000` a 0,4 (e porta `data-bs-theme=dark`), `light` = `#fff` a 0,6. Nuova variabile `mod-visual/overlay` nella collection `Theme`, legata sull'atomo: il velo segue il modo appuntato sulla colonna | fatta il 17/09 |
| 4.85 | **Il bottone di `.atom-visual-multiple-element` non aveva la freccia** (`has-trailing-icon=false`), mentre il kit usa `btn btn-sm btn-icon`: 187 invece di 214. Acceso sul componente e sulle cinque istanze annidate di double e triple | fatta il 17/09 |
| 4.86 | ~~**`BS/col/*` e `BS/col-inner/*` a xs sono tarati su una tela di 390**~~: `BS/col/12` vale 390 e `BS/col-inner/12` vale 366, mentre la tela xs di progetto e **375** (decisione del 17/09), cioe 351 di contenuto di riga. Ogni consumatore di questi token a xs e **+15**. Sono 24 variabili. Servirebbe ritararle, oppure dichiarare esplicitamente che restano su 390 | **fatta il 18/09**: la radice era `BS/viewport/default-width` (v. 4.91) |
| 4.87 | **`comp-intestazione-fascia type=full` non ha il livello di titolo**: il titolo e inchiodato a `heading/heading-2-medium` (28), ma due delle 25 intestazioni di fascia del kit sono `h3 fw-medium` (24), entrambe in `foglia-customerexp`. Per ora risolto con un override di stile sull'istanza; un asse `title-level = h2 \| h3` e un cambio di API della library | **da decidere (utente)** |
| 4.88 | **Un'interlinea in percentuale costa 0,2 per riga.** `body/body-default` era 140 % su 18: Figma arrotonda la riga a **25** invece di 25,2 e un blocco di prosa perde 0,2 per riga (−3,2 su 16 righe, −5,6 su 28). Portato a **PIXELS 25,1875**, che e il valore *usato* dal browser (1,4 × 18 agganciato alla griglia di 1/64). Resta solo l'arrotondamento a intero della scatola del TEXT, che e **per paragrafo** e non per riga | fatta il 17/09 |
| 4.89 | **`bg-section-pattern-01.jpg` non era nella library**: caricato dal kit come fill immagine sulle sei fasce (`upload_assets`, scaleMode FILL = il `background-size: cover` del kit). Non e un'icona ne un'illustrazione, quindi non viola la regola della library esterna, ma resta un asset di pagina e non un token | fatta il 17/09 |
| 4.90 | **La fascia 5 di `foglia-customerexp` a sm chiude a +26,23**: il terzo paragrafo va a 5 righe in Figma e a 4 nel browser su una colonna di 516. Stesso font (Inter 18, letter-spacing normale), stessa larghezza: e la metrica del motore di testo. Alle altre cinque tele il conto delle righe combacia e lo scarto sta fra +1,55 e +2,36 | scarto nominato (come 4.75) |
| 4.91 | **La radice dei token a xs era la tela dichiarata.** `BS/viewport/default-width` valeva **414 · 744 · 834 · 1024 · 1368 · 1728**, cioe il set di tele *precedente*; a xs quel valore fa anche da container, e da li scendevano i 24 `BS/col/*` e `BS/col-inner/*`. Ritarato sulle sei tele di progetto (**375 · 744 · 834 · 1024 · 1280 · 1920**) e ricalcolati i 24 token a xs (`col/12` 390 → 375, `col-inner/12` 366 → 351). **Sui 60 frame non si e mosso niente**, perche quei token li consumano quasi tutti come `maxWidth`: un cap piu larzo del contenitore e inerte, ed e per questo che uno scarto di +15 poteva starci dentro senza farsi vedere | fatta il 18/09 |
| 4.92 | **`content-evidence-dark-01` non ha un modulo in Figma.** `mod-lancio` e l'altro include (`content-evidence-01`, con le card a destra) e `mod-widget-foto` e la card persona. Le due fasce (index 4 e foglia-customerexp 2) sono composte da atomi nel frame di pagina. Il ritocco di library sarebbe un asse `right-content = cards \| image` su `mod-lancio`, che ha gia la colonna di sinistra giusta | **da decidere (utente)** |
| 4.93 | **`layoutMode` non si puo sovrascrivere su un figlio di istanza, e non lo dice.** La scrittura non solleva errori e il valore letto in una chiamata separata e ancora quello del componente. Scoperto provando a mettere in orizzontale il `bottom` di `comp-card-simple-text`. `paddingTop/Right/Bottom/Left`, `primaryAxisAlignItems`, `counterAxisAlignItems`, `itemSpacing` e `visible` invece attaccano | trappola nuova |
| 4.94 | **`card-download-01` e `comp-card-link`, non `comp-card-simple-text`.** Il suo `bottom` e gia `HORIZONTAL SPACE_BETWEEN` con due colonne-slot, che e esattamente il `.card-footer` del kit (link a sinistra, peso a destra). Con `has-top=false`, `has-abstract=false` e le due colonne accese la card fa **112** esatti (138 a md, dove il titolo va a due righe). Su `comp-card-simple-text` sarebbe venuta 158, perche il suo `bottom` impila i dettagli sotto il CTA | fatta il 18/09 |
| 4.95 | **Il titolo di `comp-card-link` e inchiodato a `heading/heading-3` (24)**, ma il `card-title h4 fw-medium` del kit e 20/130 % = `heading/heading-4`. Risolto con un override di stile sulle dodici istanze. E la stessa 4.87: manca il livello di titolo, qui su un secondo componente | vedi 4.87 |
| 4.96 | **`bg-neutral`**: il kit rende **#F5F5F7**, il token `body/background/alt` a light vale **#F3F3F3**. E la stessa differenza gia notata sullo sfondo del `.ratio` della gallery | scarto nominato |
| 4.16 | ~~**Padding verticale dei moduli**~~ | vedi 4.33 |

---

## Fatto finora (per contesto)

Fondamenta · pulizia del file · bottoni · pill-button · rail · card (due passate) · tema
scuro (modello) · header e footer · **intro** (boxed, fotografica, moduli, forma piana) ·
briciole · titoli · **caroselli** (assi `slides` e `pi-position`) · **visual** · **contextual** · **form** · **timeline** · **tabelle** · **tabs** · **gallery** · **footer** (chiuso al centesimo alle sei tele) · **famiglia carosello** (tre assi, cinque token di slide) · **famiglia card** (icon, reactive, portrait, simple-text) · **section-visual** (le due fasce a zero esatto) · **section-spit** (tre fasce, tutte sotto mezzo pixel). E **le dieci pagine del kit alle sei tele**: 60 frame, tutti entro ±1 tranne `sub-investitori` (moduli veri in ogni fascia) e `foglia-customerexp` a sm/md (4.57). Più quattro correzioni di strumento: i segnaposto per `picsum`, il rifiuto
sulle immagini a 0×0, l'appuntamento del modo `Layout` sulle varianti di breakpoint, e la lettura degli pseudo-elementi nella sonda (`.sel::before`).
