# Diario — UI Library Corporate ⇄ kit

## 17/09 — avvio

- Kit: v1.2.2 in `html kit/` (commit `e684693`). Figma: branch «1709»
  `O5pxcEoEBZW5F8VgBo6LiT` del main `QWgXy1MfSjIrA8SHMT6Snk`.
- Portati da Poste.it: skill `figma-code-sync`, `chromium.mjs`, `eager.mjs`, `blocchi.py`,
  `scostamento.py`, `commenti.py`. Scritti per il Corporate: `tools/ssi_inline.mjs`
  (SSI con condizionali) e `tools/gate/scatta_pagine.mjs` (sette larghezze, Swiper).
- **Base del kit**: 10 pagine × 7 larghezze = 70 scatti, 0 errori →
  `scratchpad/ciclo-schermate/kit-altezze.tsv`. Una sola anomalia: l'include mancante
  (`SEGNALAZIONI-KIT.md` §1). `menu` e `foglia-manager` hanno le stesse altezze tranne a
  1728: `menu` è `foglia-manager` col drilldown aperto sopra.

### Inventario Figma (branch, 17/09)

- Pagine: Cover · Moduli · Template · Pagine di esempio · Menu · Componenti ⚙️ · RFA 2025 ·
  WIP 🚧 · WIP - Showcase · Backup.
- Variabili locali: **5 collection, 415 variabili** — `Primitive` 114, `Semantic` 47,
  `Theme` 131 (light/dark), `Layout` 118 (xs…xxl), `Data` 5 — più 14 collection remote.
- Pubblicati sul main: 213 componenti, 43 set, 38 stili (34 testo, 2 griglie, 1 fill,
  1 effetto).
- Moduli: 20 set (`mod-header`, `mod-footer`, `mod-intro-*`, `mod-cardset-*`,
  `mod-accordion`, `mod-tabella`, `mod-gallery`, `mod-masonry-gallery`, `mod-v-steps`,
  `mod-infografica`, `mod-visual-*`, `mod-lancio`, `mod-nav-v`, `mod-widget-*`).
  Componenti: `comp-header-*`, `comp-footer-*`, `comp-card-*`, `comp-navigazione-*`,
  `comp-input-*`, `comp-select`, `comp-selection`, `comp-text-area`, `comp-*-button`,
  `comp-intestazione-fascia`, più una sezione `.atoms`.

### Le pagine d'esempio Figma non sono il kit

Abbinamento per nome e confronto di altezze (Figma − kit):

| Figma | kit | xs360 | xs414 | sm | md | lg | xl | xxl |
|---|---|--:|--:|--:|--:|--:|--:|--:|
| Home | index | −60 | −60 | −654 | −323 | +430 | +249 | +422 |
| Subhome - Investitori | sub-investitori | +1942 | +2042 | +1653 | +151 | +550 | +493 | +556 |
| Subhome - Sostenibilità | sub-sostenibilita | +1512 | +1391 | +935 | +923 | +708 | +443 | +680 |
| Foglia - Customer Experience | foglia-customerexp | −761 | −803 | −867 | +280 | −685 | −26 | +690 |
| Dettaglio - I nostri manager | foglia-manager | +1088 | +930 | +343 | +264 | +450 | +404 | +296 |

L'affiancamento a scala 1 di Home a 1368 lo spiega: **contenuti, sezioni e ordine
diversi** (Figma ha «Piano Industriale», investitori, carriere, comunicati reali; il kit ha
contenuti segnaposto e altre sezioni). Le pagine Figma sono mockup editoriali, e alcune non
hanno nessun corrispettivo nel kit. Il metodo di Poste.it (frame di pagina = replica del kit,
confronto al pixel) **non si applica così com'è**: serve una decisione su cosa confrontare.

## 17/09 — bottoni, rail, card, tema scuro

Tre decisioni dell'utente eseguite, ognuna misurata prima e verificata dopo in una
chiamata separata. Rapporti per famiglia in `scratchpad/famiglie/`.

**Bottoni** (`bottoni.md`): nomi delle varianti portati sui selettori del kit
(`primary · primary-accent · primary-basic · secondary · tertiary · link`, taglie
`default · sm`), `primary-basic` al valore pieno `#c5cee1` con un token nuovo —
`atom-button/surface/transparent` non si poteva toccare perché fa **due** mestieri, e
14 istanze sopra le foto lo usano a opacità 0,6 — e quattro stili nuovi
`label/button-*` coi valori misurati sul kit, invece di spostare uno stile condiviso
che indossano 185 nodi.

**Rail** (`pill-button.md`): `comp-pill-button` non ha ancora nel kit. Rifà il bottone
standard a 32 dove il kit ha **38**, e il 38 non è derivato: `.btn.btn-sm` dichiara
`height: 2.375rem` mentre il suo box chiederebbe 40. Le 16 chip del rail sono passate a
`comp-standard-button size=sm`, il set è uscito dalla libreria pubblicata
(`.comp-pill-button`), e il template Code Connect del rail — che inventava `nav-rail`,
`btn-outline-secondary` e un pacchetto `corporate-ui` — è riscritto sul markup vero.

**Card** (`card.md`): `comp-card/default/card-spacer` passava a 32 da lg in su; il kit
ha `$card-spacer` a 1rem senza media query e il DOM lo conferma a tutte e sette le
larghezze. Portato a 16 in tutti i modi (55 legature su sette famiglie). Il ritmo
verticale interno invece era già giusto: 16 fra il contenuto del body e quello del
footer su entrambe le sponde.

**Tema scuro** (`tema-scuro.md`): nel kit `data-bs-theme="dark"` non sta mai sulla
pagina — sta su una fascia che dipinge da sé (`.bg-primary` = `#03338f`, una foto con
overlay, l'intro `concept-photo`) e ribalta testi, icone e bottoni; la card lì resta
**bianca**. In Figma il dark era un tema di pagina su quattro blu inventati
(`#001133`, `#142850`, `#0d1d3d`): portati sui valori del kit. Restano 65 variabili da
passare con lo stesso metro, e due letterali senza ancora.

Alla sonda sono state aggiunte tre cose che servono da qui in poi: `--provini=` (rende i
frammenti della vetrina ricostruendo l'involucro del viewer), la `y` (senza non si
confronta un ritmo verticale) e `--temi=light,dark` (mette l'attributo che il kit
ascolta e misura lo stesso provino nei due temi).

⚠ **I 53 documenti Code Connect sono impalcatura inventata**: citano nodi veri e
generano markup che non è quello del kit (`btn-lg`, `btn-outline-secondary`,
`rounded-pill px-4`, import da pacchetti inesistenti). Due sono stati rifatti; gli altri
si rifanno famiglia per famiglia, come coda di ogni passata.

## 17/09 — pulizia del file e prima famiglia

**Tolte dal branch**, su decisione dell'utente: le page **«Pagine di esempio»** e
**«WIP 🚧»**, e il contenuto di **«Template»**. Inventario di ciò che c'era in
`scratchpad/figma/inventario-pagine-rimosse.md`; il contenuto resta nella cronologia
delle versioni del branch, e sul main arriva solo se il branch viene fuso.

Verificato **prima** di rimuovere, perché è la trappola che conta: «Pagine di esempio»
non aveva nessun main, «Template» nemmeno, «WIP» ne aveva due (`mod-intro-background`)
con zero istanze in tutto il file. Nessuna istanza è diventata fantasma.

⚠ **Il conteggio dei figli di una page su cui non si è ancora passati non è
attendibile**: le pagine si caricano su richiesta. La stessa page ha detto 61 figli
prima di `setCurrentPageAsync` e 77 dopo. Vale per ogni censimento per pagina.

**Catalogo dei provini della vetrina**: `scratchpad/vetrine.tsv` — 47 provini, 52 righe
(provino × file), citati da 16 delle 17 vetrine (`ui-icons` non ne ha). Uno,
`uiscrollablebutton0001`, sta nel viewer e non lo cita nessuno. La sonda
`misura_elementi.mjs` ora li rende da sola (`--provini=`), ricostruendo l'involucro che
il viewer del kit fa con un condizionale sulla QUERY_STRING.

Le dieci pagine da ricostruire sono quelle che la vetrina stessa elenca
(`docs/esempi/index.shtml`): informative (index, sub-investitori, sub-sostenibilita,
foglia-customerexp, foglia-manager, foglia-educazione-finanziaria), applicative
(comunicati, foglia-comunicati), strutturali (menu, footer).

**Prima famiglia misurata: i bottoni** → `scratchpad/famiglie/bottoni.md`. In breve:
nessun tipo manca su nessuna delle due sponde, ma **due nomi sono scambiati**
(Figma `tertiary` è `.btn-link`, `tertiary-ghost` è `.btn-tertiary` — provato da
padding e sottolineatura) e **un valore è diverso** (`primary-transparent` è il blu al
20%, il kit ha `#c5cee1` pieno). Corretti: l'etichetta della taglia piccola (18 → 16px
come il kit) e l'unica variante che legava un primitivo. Da decidere: peso e
letter-spacing dell'etichetta grande (stanno dentro uno stile condiviso), il valore di
`primary-transparent`, e i nomi.

Una correzione l'ho sbagliata e la verifica l'ha presa: `strokesIncludedInLayout` a
`true` allargava di 4px le varianti col bordo, perché lo stroke `INSIDE` escluso dal
layout **era già** il `border-box` del kit. Rimessa a `false`.

## 17/09 — fondamenta, primo giro (sessione cloud)

Eseguito il punto 1 della decisione qui sotto: **token del kit contro le 5 collection
locali**, più griglia e container contro `Layout`. Rapporto completo in
[`scratchpad/fondamenta/rapporto.md`](scratchpad/fondamenta/rapporto.md), tabella dei
colori in `scratchpad/fondamenta/colori-join.tsv`.

Strumenti nuovi (ripetibili in cloud, senza connettore): `tools/figma/variabili.mjs`
legge le variabili locali dalla REST e le riscrive in TSV + DTCG;
`tools/figma/join_colori.py` fa il join **per valore** con la palette del kit e applica
la regola dell'ancora (cerca ogni valore solo-Figma in tutto il kit, vendor compreso).

Numeri di partenza, da non ri-derivare: **415 variabili locali** (Primitive 114 ·
Semantic 47 · Theme 131 · Layout 118 · Data 5), **53 stili di testo** sul branch (34
pubblici + 19 `.utility/.doc/*` interni), 1 stile effetto, 1 fill, 2 griglie (6 colonne,
gutter 24, offset 12 e 0). Le due sponde condividono **zero nomi**: il join utile è
quello per valore.

Che cosa è risultato allineato: 36 dei 39 colori della palette; i container Bootstrap
(540·720·960·1140·1320), margine 12 e gutter 24; le soglie sm…xxl; la scala dei corpi
di testo (60…12) e i pesi; `elevation/2` = `$box-shadow` del kit; il letter-spacing
(px nel kit, % in Figma: stesso numero); `stroke/4` = il bordo 3px di
`.stretched-link:hover`.

Che cosa no, in ordine di peso:

1. **`headings/font-size/heading-2` sale a 32 da md**, ma nel kit i 32px valgono solo
   `.module-intro .module-heading h2`: in Figma ogni h2 cresce.
2. **Manca il pill**: `.rounded-pill` (800px) è in 18 file del kit, `Semantic/corner/full`
   vale 32px.
3. **`comp-card` cambia ombra a xs** (`elevation/1`): il kit ha una sola ombra, senza
   media query.
4. **`BS/grid/column-count` = 6 a xs/sm** contro le 12 colonne di Bootstrap, che la
   documentazione del kit dichiara esplicitamente.
5. **`BS/breakpoint/width` a xs = 360**: è la tela, non la soglia (che è 0).
6. **`BS/col*` a xs** portano i numeri di sm meno 1 su un container che lì è fluido.
7. `$color_overlay_light_80` non esiste in Figma; `white/100-alpha-90` è 0.900 contro
   lo 0.901961 del kit; `#f5f5f7` è in Figma due volte; 13 colori solo-Figma senza
   ancora; 5 token di `Theme` con colore letterale; due `Semantic/colors/neutral/97|98`
   omonime, una delle quali aliasa un id che il file non contiene.

**Censimento dei riferimenti fatto**: 10 pagine in parallelo, **226.772 nodi e 443.967
binding** letti (con `skipInvisibleInstanceChildren = true`, limite dichiarato nel
rapporto). Otto primitivi non hanno né alias né binding — eliminabili; cinque sono
usati solo dal proprio campione sulla tavola «WIP - Showcase»; la catena
`elevation/*/1` vive solo attraverso l'ombra della card a xs. E le due copie nascoste
di `Semantic/colors/neutral/97|98` — quelle che aliasano un id che il file non
contiene — sono **ancora legate a 44 nodi**: prima si ri-legano alle copie vive, poi si
cancellano.

**Scritto su Figma** (solo ciò che non conteneva una decisione di disegno; stato di
partenza stampato prima, riletto in una chiamata separata dopo):

- creati `utility/rem/50` = 800, `radius/pill`, `corner/pill` — il pill mancava e il kit
  lo usa in 18 file; `corner/pill` risolve 800 e la descrizione avverte di non
  confonderlo con `corner/full`, che vale 32;
- creato `colors/white/100-alpha-80` (`#ffffffcc` = `$color_overlay_light_80`);
- `colors/white/100-alpha-90` portata da 0.900 a 230/255 = **0.901961**, il valore che
  il kit compila davvero;
- `corner/streight` → `corner/straight`.

Dopo queste quattro **la palette del kit è coperta al 100%**: nel join non resta una
sola riga «solo kit».

### Il blu dell'interfaccia (la voce più pesante)

**Figma sbaglia gradino su tutta la famiglia «primary».** Il kit usa `#03338f`
(`$color_primary_25`) per bottoni, etichette, icone, bordi e testi primari — 63 usi; in
`Theme` sono **22 token in light** a valere `#00297a` (`ultramarine-blue/25`), cioè
`$color_primary_20`, che nel kit compare in **due sole righe**, per `.tag-dot`. L'unica
coppia che regge è `atom-dot/*`. Non è una palette diversa: `base-text/link` è `#0047bb`
come nel kit. Sono 21 alias da riportare a `ultramarine-blue/30` — oppure, se il blu
più scuro è una scelta più recente del kit, è il kit a dover cambiare. **Serve una
decisione: non ho toccato niente.**

### Eseguito dopo le decisioni (17/09, seconda parte)

- **Blu**: creato `Semantic/colors/primary/30` → `ultramarine-blue/30`; **27 coppie
  (token, modo)** di `Theme` ripuntate; `atom-dot/*` in light restano su `/25` perché
  `.tag-dot` è davvero `#00297a`. Verifica: nessun altro token risolve `#00297a`.
- **h2**: `headings/font-size/heading-2` = 28 in tutti i modi; il 32 dell'intro è
  diventato `mod-intro/heading-2/font-size` (28 fino a sm, 32 da md). Confermato sul DOM.
- **Ombra card**: `elevation/*` uguale in tutti i modi (0 · 3 · 24 · nero 12%).
  Confermato sul DOM anche a 360.
- **44 nodi rilegati** dalle copie rotte di `neutral/97|98` a quelle vive, a resa zero
  (le rotte rendevano già `#f5f5f7` e `#fafafa`). Le copie rotte **non** sono state
  cancellate, come deciso.
- **Griglia**: la convenzione a 6 colonne è scritta nel token; `BS/col*` a xs
  ricalcolate sulla tela dichiarata (390 di contenuto) invece dei numeri di sm.

⚠ Due cose da ricordare, scritte per esteso nel rapporto: le **descrizioni dei token**
dicevano già una parte dei rilievi su griglia e soglia xs (il censimento non le aveva
lette), e il ricalcolo delle colonne a xs **si propaga** a `card-max-width`,
`mod-intro/*`, `mod-v-steps/*`, `textblock/max-width`, perché il modo predefinito di
`Layout` è xs. Sulla card ho misurato il DOM: 336 su tela 360, **378** su tela 414 —
due larghezze nello stesso breakpoint, quindi a xs la card è **fluida** e il token ora
è un tetto (`BS/col/12`) in attesa del `FILL` sul componente.

Sonda nuova: `tools/gate/misura_elementi.mjs` — riquadri e stili calcolati di qualunque
selettore, alle sette larghezze, stesso protocollo della sonda delle pagine. È lo
strumento del passo 2.

### Tema chiaro/scuro: i due «scuri» non sono la stessa cosa

Su 131 variabili di `Theme`, 71 cambiano fra light e dark. Ma nel kit il blocco grande
`[data-bs-theme=dark]` è **il tema scuro di serie di Bootstrap**, non toccato dal DLS: le
regole scritte dal DLS usano solo `#fff`, `#03338f`, `#4270e4`, `#e2e2e6` e servono a
ribaltare i contenuti su una fascia già scura — tanto che la card in dark resta
**bianca**. In Figma invece `body/background/default` in dark è `#001133` (e `alt`
`#142850`): due blu che non stanno in `Primitive`, arrivano da una library remota e nel
kit non compaiono mai. Prima di confrontare i 71 valori va deciso che cosa rappresenta
il modo `dark` in Figma: fascia invertita o tema di pagina.

### Decisione (utente, 17/09): prima i componenti, poi le pagine

1. **Fondamenta**: token del kit (`dist/assets/core/scss`, `core.css`) contro le 5
   collection locali; griglia e container contro `Layout` (xs…xxl).
2. **Famiglie**: ogni set contro le 17 vetrine `docs/ui-*.shtml`, misurate dal DOM alle
   sette larghezze (la sonda va estesa alle vetrine).
3. **Pagine**: una page Figma nuova con le 10 pagine del kit ricomposte da istanze, alle
   sette larghezze, come cancello finale al pixel.
4. I mockup editoriali di «Pagine di esempio» **non si toccano**: non sono misura di fedeltà.

### Intro: il titolo ritrova il 32, e la fascia neutra ha un token suo (17/09)

Prima famiglia di moduli dopo bottoni/card/header/footer, e la più diffusa: l'intro sta
in 9 pagine su 10. Rapporto: `scratchpad/famiglie/intro.md`; misure:
`scratchpad/famiglie/intro-kit.tsv`.

Il kit ha **quattro** forme di intro (piana, boxed, boxed minimal, fotografica), e il
fondo lo dipingono tre regole diverse: la piana #f5f5f7 a ogni larghezza, il boxed
#f5f5f7 **solo da lg**, la fotografica niente (dipinge la foto). Il titolo è
`h1.heading.h2`: **28 fino a 744, 32 da 834** — lo scatto è a md, non a lg.

Scritto: lo stile `heading/intro-title` (legato a `mod-intro/heading-2/font-size`) sui 14
titoli; il token nuovo `Theme/body/background/neutral` = #f5f5f7 nei due modi, perché la
fascia dell'intro **non** è #f3f3f3 (quella è la fascia bassa del footer, le `th` delle
tabelle e i livelli del drilldown: ancora misurata, descrizione del token riscritta); i
dieci bianchi letterali fra atomo e moduli legati ai token; la variante mancante
`has-img=false, bg-color=alt`; la variante `mode=minimal` del modulo boxed; e le due
proprietà automatiche «Property»/«Property 1» rinominate negli assi veri del kit
(`mode`, `overlay`).

⚠ Trappola nuova, da ricordare: **appendere una variante a un COMPONENT_SET in
auto-layout orizzontale a larghezza fissa schiaccia le varianti** (1325 → 663, perché i
figli erano `FILL`). Set a HUG e varianti riportate a `FIXED`; poi l'ordine della tavola,
perché il set più largo sbordava dalla sua section (`sez-intro` a 2874, `sez-extra`
spostata, zero sovrapposizioni).

Restano aperte quattro cose, in ordine di peso: la **geometria** dei moduli (1325×542
contro i 454 misurati, e 1325 non è una tela del kit); la **forma piana**, che in Figma
non esiste affatto; l'asse della fotografica, che nel kit è `data-pi-overlay` con cinque
casi (gradiente, light, dark, primary-accent) e non il tema; le larghezze incoerenti
dell'atomo boxed (1325 con immagine, 1045 senza).

### Intro, seconda parte: il pilota sulla geometria (17/09)

Misurata la geometria vera del boxed a lg e portate su quella le quattro varianti
`breakpoint=lg` dell'atomo, più i due moduli: tela **1024** (era 1045), `.section-wrap`
32/32 (era 48/32), stacco della briciola 32 (era 48), container 960 con gap **24** (i due
gutter del kit, non i 64 inventati), colonne 296 + 640, immagine **640×390** (era 893×382,
e sbordava dalla colonna). Altezza 518 contro i 510 del kit, con il residuo di 8
**nominato**: `.atom-breadcrumbs` è alto 32 dove la briciola del kit è 24.

Da questo pilota esce la **domanda di convenzione** che vale per tutto il file: le 19
famiglie `mod-*` sono larghe da 261 a 1728 e nessuna sta su una delle sette tele; nell'atomo
intro tutte e dieci le varianti erano larghe 1045 *qualunque fosse il breakpoint*. Finché
la variante `xs` è disegnata a 1045 non è confrontabile col kit a 360, perché il testo non
va a capo dove va a capo lì. Il lg l'ho chiuso; gli altri modi aspettano la decisione.
Nello stesso censimento: 12 famiglie su 19 hanno ancora il nome di proprietà automatico
(«Property 1»), da ripulire famiglia per famiglia.

Due fatti del kit trovati per strada: l'altezza 390 dell'immagine boxed è **dichiarata**
(`height: 390px` da lg, `img` in `position: absolute`), quindi le misure valgono anche
senza le foto; e **le foto del kit vengono tutte da picsum.photos** — 118 riferimenti in 37
file, nessuna foto editoriale nel pacchetto (`SEGNALAZIONI-KIT.md` §7).

### Briciole: la famiglia più piccola chiude il residuo dell'intro (17/09)

`.breadcrumb` esiste nel kit in due soli include, entrambi dentro l'intro, e da **sm** in
su (a xs è `d-none`). Misurata sul provino `uipaths0001`: `li` alto 24 (16px, lh 1.5,
`$color_neutral_40`), la **prima** briciola maiuscola e semibold, le altre regular, il
chevron in una scatola 14×14 col glifo reso 8.17×14, il pallino 6×6 a 8 dal bordo e il
testo a 24, `.breadcrumb` con 32 di padding sotto → 56 in tutto.

In Figma l'atomo era alto 32: prima briciola su uno stile a 125% di interlinea, le altre
tutte semibold, il chevron schiacciato (6.5×11.5) e perfino fuori dalla sua scatola, gli
stacchi a 22 invece di 28.5. Sistemato con **stili già esistenti** (`body/body-small-strong`
e `body/body-small`), padding a zero, glifo riportato al rapporto 7:12 e stacchi a 12+6+10.
Una briciola su tre aveva anche un **override locale** dello stile: si vedeva solo dallo
scatto, non dai numeri.

Effetto a valle: l'intro chiude il residuo di 8px. `mod-intro-boxed/mode=default` e le due
varianti `lg, has-img=true` dell'atomo misurano ora **1024×510**, il kit al pixel.

Verificato prima di toccarlo, e **non** era un rilievo: il fondo grigio `#e2e2e6` del pill
`type=crumb` ha il paint invisibile. Quinta volta che la verifica smentisce la premessa —
il conto si tiene perché è la parte del metodo che funziona.

`SEGNALAZIONI-KIT.md` §8: gli SVG inline usano `#646568`, che non è nella palette (il
testo delle briciole è `#5d5e61`), e il chevron ha un viewBox 7×12 dentro una scatola 14×14.

### Intro fotografica: l'asse è l'overlay, non il tema (17/09)

Misurata la seconda forma dell'intro. Nel kit sono **due impaginazioni**: sotto md il testo
sta sopra e la foto è una fascia di **220** dentro il container; da md la foto è
`position: absolute` a tutta sezione e il testo ci sta sopra, con la sezione a **470**
dichiarati e il `.module-wrap` a 406.

L'asse vero è `data-pi-overlay` con cinque casi (dark 16 usi · "" 10 · light 4 ·
primary-accent 4 · gradient 2): `""`/`gradient` dipingono un velo sul `.section-wrap`, gli
altri tre un pannello dietro al testo (`::before`, a lg **424×470 a 20 dal bordo**). Il tema
**segue** l'overlay: dark e gradient portano `data-bs-theme="dark"`.

In Figma: tele 360 e 1024 (erano 1070), container liberati dal `minWidth: 960`, colonna del
testo 400 (era 320 nella chiara e 936 nella scura), proprietà `theme` → **`overlay`** coi
valori del kit, e create le varianti `gradient` e `primary-accent`.

⚠ Il pannello dell'overlay **esisteva già**: si chiama `bg`, sta dentro la colonna, 424×470
a x=-24, e portava #fafcfe all'88%. Non l'avevo visto perché l'albero letto a profondità 3
si ferma un livello sopra. Avevo aggiunto quattro rettangoli doppioni, che stavano sotto di
lui: tre scatti «bianchi» di fila che avevo preso per un problema di rendering. Rimossi.
Quando lo scatto contraddice i numeri, di solito i numeri non hanno guardato abbastanza in
profondità.

### Intro fotografica, secondo giro: sm, md e il padding contato due volte (17/09)

Aggiunte le due varianti che mancavano: **sm (744)** impilata come il kit sotto md
(container 540, foto 516×220) e **md (834)** con la foto a tutta sezione (container 720,
colonna 300, pannello 324). Le due booleane `is-carousel` e `has-card-overlay` passano a
default **false**, che è il caso normale del kit.

Trovato per strada un errore che valeva per tutta la famiglia: in Bootstrap la `.row`
annulla coi margini negativi il padding del `.container`, quindi a lg la colonna comincia a
**32** e il suo contenuto a **44**. In Figma il container teneva il suo padding 12 e la
colonna partiva da 44, col testo a 56 — dodici pixel a destra ovunque. Corretto sulle
quattro varianti lg (e il pannello `bg` riportato a `x=-12` perché resti a 20 come nel kit).
È la stessa cosa già vista sull'atomo boxed, dove si era chiusa mettendo il gap a 24: **il
padding del container non si modella due volte**.

### Intro: famiglia chiusa (17/09)

`mod-intro-background` passa a `overlay=dark` sulla tela 1024 (tre pagine su quattro usano
quel caso) e il suo set, che teneva ancora 1728 di larghezza attorno a una variante da 1024,
torna a HUG; `sez-intro` rifilata.

`.atom-intro-abstract`: cercata l'ancora in tutto il kit, «abstract» non compare da nessuna
parte. Ma la descrizione del componente dice che è *«previsto dalla RU §4.5.6.1, facoltativo,
non presente di default»*: quindi non è materiale vagante da cancellare, è un elemento della
RU che il kit non implementa. Va nelle cose da chiedere, non nelle cancellazioni — ed è la
seconda volta che **leggere la descrizione prima di accusare** cambia la conclusione.

Resta un solo residuo, e non è dell'intro: il blocco di testo è alto 176 a ogni breakpoint
dove il kit va da 110 a 167. È `.atom-main-headings`, cioè la famiglia **titoli** — il
prossimo passo naturale.

### Titoli: il blocco torna alle misure del kit, e tre breakpoint su quattro cadono al pixel (17/09)

`.module-heading` nel kit è il titolo dei moduli di testa (sei include, tutti intro e
display): titolo 28/36.4 Bold blu (32 da md, **solo dentro `.module-intro`**), stacco **16**
al sottotitolo — che è il `margin-bottom: 8` del titolo **collassato** col `mt-3` del
`.content` —, sottotitolo **20/26 peso 500**, stacco **24** al CTA, nessun padding.

In Figma `.atom-main-headings` aveva padding 24/24, stacchi 48 e 8, e il sottotitolo a 24.
Ora: padding 0, stacchi 24 e 16, sottotitolo su `heading/heading-4` (20/130% = 26, i numeri
esatti del kit). Il blocco passa da 209 a 140 di altezza.

Due scoperte che valgono oltre questa famiglia:

1. **Le varianti di breakpoint non risolvevano i token responsive**: la variante `xs` rendeva
   il titolo a 32 perché un token legato a `Layout` si risolve sul **modo della tavola**, non
   sulla larghezza del frame. Appuntato il modo su tutte e 20 le varianti dell'intro.
2. **Una booleana di istanza a `false` toglie il nodo dal sottoalbero**: sembra assente, non
   nascosto. Il sottotitolo risultava «assente» a xs/sm/md ed era solo spento — nel kit c'è a
   ogni larghezza, quindi riacceso ovunque.

Risultato, intro boxed contro il kit (Figma ha la briciola, le pagine no): **sm 550 contro
550.8 · md 575 contro 574.8 · lg 510 contro 510**. A xs restano 27 px di differenza, tutta
di contenuto: a 360 il `.content` del kit va su due righe.

### Card, seconda passata: il titolo della card-icon era il doppio (17/09)

La prima passata sulle card era stata fatta prima delle tre correzioni di strumento, quindi
ho rimisurato quello che ne dipendeva.

**`comp-card-icon`**: il kit ha due casi, distinti dall'icona — 96 con titolo 28/600, 64 con
titolo 24/600 — con `.card-body` a padding 16 e stacchi 16. In Figma c'erano padding 32,
stacchi 8, icone 48 e 64 e i titoli a **44 e 52**, per giunta sulle `.display-*` che nel kit
non usa nessuno. Ora: padding 16, stacchi 16, icone 96 e 64, titoli su `heading/visual-title`
(28/130%) e su `heading/heading-3-strong`, stile **nuovo** (Semi Bold 24/130%) perché
`heading/heading-3` è lo stesso corpo in Medium e lì il kit vuole il 600.

**`comp-card-portrait`**: il kit definisce otto rapporti e li usa tutti; Figma ne aveva sei.
Creato il **9:10**, che è quello della card-portrait dei provini; segnalato che **3:2 non
esiste nel kit**; mancano ancora 21:9 e 21:5. Tutte le varianti riportate a 336 con
l'altezza esatta del rapporto.

⚠ La trappola del set orizzontale ha colpito di nuovo (336 → 268 su undici varianti): è già
una regola scritta, e questa è la conferma che va applicata ogni volta.

Il vecchio rilievo K5 si è chiuso da sé: i titoli delle card semplici portano già
`heading/heading-4`, che è l'`h4.fw-medium` del kit.

### Cancellazioni, abstract, CTA e la proposta sul tema (17/09, fine giornata)

**Cancellato**, dopo aver ri-censito ogni voce (e la regola ha pagato due volte):

- `comp-card-portrait` `img-ratio=3:2` (due varianti): nel kit non esiste né la classe né
  l'uso. ⚠ Una istanza però c'era, dentro `mod-masonry-gallery`: **prima ripuntata a 4:3**,
  che è il rapporto orizzontale che il masonry del kit usa davvero (le sue sorgenti sono
  518×388, 518×518, 518×291 e 518×690 — cioè 4:3, 1:1, 16:9 e 3:4).
- `.atom-intro-boxed-element` `has-img=false, bg-color=default` (quattro varianti, non tre:
  anche quella a lg): testo su fondo bianco, che nel kit non esiste — la forma piana ha
  sempre la fascia. Zero istanze su Componenti e su Moduli.
- **Le «copie rotte» di `neutral/97|98` non esistono più**: il censimento trova solo la
  catena viva (`Primitive/colors/greyscale/97|98` → `Semantic/colors/neutral/97|98`). Erano
  già state chiuse nella passata delle fondamenta, e la lista era invecchiata.

**L'abstract dell'intro**: cercato in tutto il kit — la parola non compare, nessuna pagina
ha quella striscia, e i due candidati (`.content`, `content-evidence`) sono altra cosa.
Spostato in **Backup** con la descrizione aggiornata, e aperto `EVOLUTIVE.md`.

**I CTA**: il kit ne rende **zero o uno** (cinque include, nove provini). Aggiunte a
`.atom-main-headings` le booleane `has-CTA` (default sì) e `has-2nd-CTA` (default no). Il
secondo resta perché la descrizione del modulo dichiara «CTA (fino a 2)»: è una evolutiva,
non un residuo. **Non** ho aggiunto la booleana per l'occhiello: nei moduli di testa del kit
il `.caption` non c'è, e inventarlo sarebbe stato il contrario del metodo.

**`PROPOSTA-TEMA.md`**: censimento e percorso per la decisione «in Theme solo ciò che cambia
col tema». 132 variabili, **62 identiche nei due modi** (sette numeriche) e 70 che cambiano,
riducibili a **34 coppie** di cui le prime quattro coprono 33 variabili. Il criterio e i
quattro passi vengono da `posteit-code-connect/PROPOSTA-TEMA.md`, che corregge il taglio per
tipo con quello per comportamento. Niente è ancora migrato: la Plugin API non sa spostare
una variabile fra collection, quindi è ricrea → ribinda → cancella, a consumatori zero.

**`CODA.md`**: la coda prioritizzata, con le famiglie pesate sugli usi reali nel kit.

### Fase 3 aperta, e il pilota trova subito due cose (17/09)

**`kit-altezze.tsv` rigenerato**: 70 misure, **zero differenze** dal file del 16/09. Quelle
altezze erano già giuste — in quella sessione la rete c'era e le foto caricavano — e i PNG
grigi che la sonda serve oggi impaginano **esattamente** come le foto vere. Il metro è valido
e ora è riproducibile anche senza rete.

Aperta la page **«Pagine del kit»** col pilota `foglia-manager`, a 1024 e a 360, composto da
istanze (`mod-header` + `mod-intro-boxed` + un segnaposto giallo per il contenuto in linea +
`mod-footer`). Metodo e numeri in `PIANO-FASE-3.md`.

Header e intro cadono sul kit: **108 contro 108** e **204 contro 203.78** a 1024. Ma:

1. **Il footer non regge la larghezza di pagina**: a 1024 è **643.50** dove il kit dà
   **450.80** — +192.70. Era stato allineato alla propria larghezza (1199) e a 1024 non si
   ricompone; nel frame si vede che la fascia gialla non arriva ai bordi. Entra in coda come
   P0.3, perché sta nella pila di tutte e dieci le pagine.
2. **I moduli non portano il breakpoint, lo portano gli atomi**: per comporre a 360 bisogna
   scendere dentro l'istanza e scegliere la variante dell'atomo — e per il `minimal` anche
   `has-img`, perché sotto lg il kit mostra l'immagine. Decisione 4.10 in coda.

Dall'inventario degli include: **due pagine su dieci si compongono oggi** (foglia-manager e
comunicati), una è quasi pronta (menu, manca il drilldown) e le altre sette aspettano la
famiglia **swiper** — che è già P1.1 per peso, quindi l'ordine della coda regge.

### Il footer alla larghezza di pagina — e il modo che mancava al frame (17/09)

Il footer del pilota **non era rotto**: il frame «foglia-manager @1024» non aveva il modo di
`Layout` appuntato, quindi tutto dentro si risolveva a **xs** — le fasce prendevano il
`maxWidth` di xs (575), i container quello fluido (9999). Appuntato `lg`, il footer è passato
da **643.50 a 378.50** senza toccare un nodo. È la regola delle varianti, che vale anche per
i frame di pagina: scritta in `CLAUDE.md`.

Poi le misure vere, dal DOM: la fascia info del kit è `.row.my-4.my-md-3.py-md-4` — 16 di
margine più 24 di padding, **40 per lato** — e la fascia bassa è `.row.my-4`, **24 per lato**;
in Figma erano 64 e 16. Il kit ha **due badge partner affiancati** a ogni larghezza (220×110 e
150×70, che a 360 si dividono la riga in proporzione): in Figma ce n'era uno, in uno slot
verticale. Slot orizzontale, secondo badge come segnaposto, e la fascia bassa cade **al
pixel**: 158.00 contro 158.

Trovato anche un capo di riga che costava 56: nella fascia bassa `left` (650) e `logos` (386)
non stavano nei 960 del container, che ha `WRAP`. Nel kit sono due `col-lg-6` da 480: messi a
`FILL`, il capo sparisce.

Resta **−63.80** sulla fascia info, e ha un nome: il testo legale nel kit è una **lista di
quattro voci** (una va a capo e ne vale 48) preceduta da un `h6`, 204.80 in colonna; in Figma
è un solo blocco di testo da 120.

Stato del pilota: header **108/108**, intro **204/203.78** a 1024 e **335.45/336.05** a 360.
Le due fasce già fatte cadono entro mezzo pixel.

⚠ `targetAspectRatio` è sola lettura su un RECTANGLE: i badge non tengono il rapporto da
soli, quindi a xs sono fissati ai valori resi dal kit.

### Il footer chiude quasi, e la pila delle fasce trova il suo ritmo (17/09)

La colonna legale del footer aveva due difetti sovrapposti. Nel kit è una **lista di cinque
voci** (24 ciascuna, la terza va a capo e ne vale 48, 8 di stacco) sotto il titolo
«Informazioni societarie»: **204.80**. In Figma era un **blocco unico da 120**, col titolo
sbagliato. Ricomposta voce per voce nelle due varianti.

Poi la colonna dava 229 invece di 204.80, perché andava a capo la riga sbagliata: lo stile
`body/body-small` porta **0.3% di letter-spacing**, che a 16px fa .048px — cioè esattamente
la `.fs-base` del kit. Ma la `ul.footer-column` non è `.fs-base`: il DOM dà `normal`.
Azzerato sui nodi, senza toccare lo stile condiviso. Da ricordare: **il tracking degli stili
Figma non è inventato** — `body/*` a 0.3% e `label/caption` a 1% sono le `.fs-*` del kit; il
punto è *quali elementi* lo indossano.

Terzo: il modulo continuava a mostrare il vecchio testo, perché l'istanza di
`comp-footer-main` dentro `mod-footer` aveva le **sovrascritture di testo**, che sopravvivono
alle modifiche del componente. `resetOverrides()` su quella sola istanza.

E il totale non tornava di 96 nemmeno con le fasce giuste: nel kit `main .section` ha un
margine che rende **48** fra una fascia e l'altra e prima del footer. I frame di pagina hanno
ora un contenitore `main` con gap 48 e 48 sotto — è una regola della fase 3.

**Pilota a 1024: 1624.31 contro 1631.89, cioè −7.58**, e tutto il residuo è nella fascia info
del footer (−7.80: il gutter della `.row.g-4`). A 360 restano +52 sul footer, da rimisurare.

### Il pilota chiude a +0.42, e comunicati a +0.20 (17/09)

Gli ultimi 7.80 del footer erano il `margin-bottom` dell'**ultimo `li`**, che esce dalla `ul`
e resta dentro la colonna: la colonna del kit è 212.80 dove titolo + stacco + lista fanno
204.80. Aggiunti come padding inferiore. A 1024: colonna 213.00/212.80, fascia info
293.00/292.80, footer 451.00/450.80, **pagina 1632.31 contro 1631.89**.

Composta la seconda pagina, **`comunicati @1024`**: header 108 · intro fotografica **470,
esatta** · tre segnaposto · footer. Totale **2342.75 contro 2342.55, +0.20** — cioè il solo
residuo noto del footer.

⚠ Da ricordare per la fase 3: fra le fasce di `comunicati` c'è un **`.collapse.show`** che
non è una `section`. Un censimento su `main > section` lo perde e il conto non torna di 163:
si guarda **`main > *`**. E i margini del kit fra le fasce qui non sono uniformi (48 · 16 ·
48 · 48), quindi vanno messi come **spaziatori espliciti**: in auto-layout non esiste un
margine per singolo elemento.

Resta aperto il footer a **xs** (+68 sul pilota a 360).

---

## 17/09 — caroselli: l'asse `slides`, e quattro difetti sotto

Chiusa la parte centrale della famiglia più pesante del kit (233 usi). Resoconto lungo in
`scratchpad/famiglie/caroselli.md`, Parte II. In breve:

**Quello che è stato costruito.** `mod-cardset-carousel` aveva **una** variante (`slides=3`).
Adesso ne ha quattro — `slides = 1 · 2 · 3 · 4` — sulle tele del kit 360 · 834 · 1024 · 1728,
ognuna col modo di `Layout` appuntato (xs · md · lg · xxl). Le slide sono in `FILL`: la
larghezza non è scritta da nessuna parte, la divide l'auto-layout con la stessa formula del
kit, e infatti escono da sole le quattro misurate sul DOM — **336 · 336 · 296 · 306**.

**Quello che era sbagliato e non si vedeva.** Il ritmo verticale. In Figma era 40 sopra e 40
sotto la traccia, uguale ovunque; nel kit cambia due volte, perché il `.swiper` ha margini
negativi che cambiano a 576 e a 1200:

| | intestazione → card | card → controlli |
|---|---|---|
| < 576 | 24 | **32** |
| 576–1199 | 24 | **28** |
| ≥ 1200 | **48** | **48** |

E la traccia grigia: non è un pannello, è un `::after` alto `100% − 5rem` a `top: 2.5rem`,
cioè **più corto delle card di 16 per parte**, non più alto. In Figma era il contrario.

**I quattro difetti chiusi strada facendo**, tutti nei controlli:

1. la variabile `atom-carousel-bar/breakpoint` valeva `xl` da lg in su, ma quella variante
   **non esiste**: l'istanza ricadeva sul default `xs` e i controlli restavano impilati
   (124 invece di 38);
2. padding laterale 24/16 dove il kit è a filo con la traccia;
3. bottoni a taglia `default` (46) dove il kit usa `btn-sm` (38), e gap 16 invece di 8;
4. a xs la riga misurava 116 invece di 100: `row-gap-4` è 24, e la colonna della CTA —
   vuota a xs — teneva l'altezza vecchia e comandava la riga.

Dopo: **38 da md in su, 100 a xs. I numeri del kit al pixel.**

**Un difetto aggirato, non curato.** Il kit ha una forma quadrata per il bottone solo-icona
(`.btn-cta` 46, `.btn-sm.btn-cta` 38); `comp-standard-button` non ce l'ha. Il `minWidth` è
stato portato a 38 sulle 18 varianti `size=sm` (sulle `default` resta 46: sono i due valori
del kit), ma la larghezza delle istanze del rail è un `FIXED 38` messo a mano. La cura è un
asse forma sul bottone — CODA 4.11, famiglia bottoni.

**Residui nominati**: l'intestazione di fascia è 4–5 px più bassa del kit a tutte e quattro
le tele (famiglia intestazioni); `slides=3` copre lg *e* xl ma il ritmo xl è 48/48;
`slides=1` copre xs *e* sm ma il ritmo sm è 24/28. È il prezzo di un asse solo, ed è il
prezzo della decisione presa: sta scritto, non nascosto.

**Prossimo passo.** Le tracce che mancano (`bg-track-over`, `swiper-cover01`), i contenuti
di slide diversi dalla card, e l'equalizzazione JS del carosello `00`. Poi la famiglia
`visual` (72 usi).

## 17/09 — caroselli: il secondo asse, `pi-position`

`mod-cardset-carousel` ha adesso **dieci varianti** su due assi. Il secondo non l'ho
inventato: il kit lo scrive, in un attributo con tre soli valori — `data-pi-position`.

Censito su tutto `dist/`: `track` 11 volte, `track-over` 2, `default` 1 (più 2 nella
gallery, che è un'altra famiglia). E servono tutti e tre, perché tutti e tre stanno nelle
dieci pagine: `default` è quello di comunicati, `track-over` quello di index,
`swiper-cover01` quello di investitori.

**L'attributo non decide solo la pittura, decide il ritmo.** `track` ha
`margin-top: -1.5rem` fino a 1199 e se lo mangia il gutter della riga; `track-over` non ce
l'ha mai; `default` non ha nemmeno il margine basso ridotto. Da cui:

| `pi-position` | intestazione → card | card → controlli |
|---|---|---|
| `track` | 24 · 24 · 48 | 32 · 28 · 48 |
| `track-over` | 48 · 48 · 48 | 32 · 28 · 48 |
| `default` | 48 · 48 · 48 | 48 · 48 · 48 |

Per questo il tipo di traccia **non poteva essere un booleano**: un booleano non muove i gap.

**La banda cambia solo in verticale.** `bg-track-over` sovrascrive `top` e `height` dello
`::after` e basta: con `track` la banda comincia 16 *sotto* il bordo alto delle card, con
`track-over` 24 *sopra*. In Figma è lo stesso `bg-wrap`, cambia il padding — `40/0/40/0`
contro `0/0/40/0`.

**`swiper-cover01` non è diventato una variante.** È il riempimento della banda, e
`.atom-cardset-bg` aveva già `color = grey | white | photo`: la banda è ora una nested
instance **esposta**, quindi `photo` si sceglie dal pannello del modulo. Dieci varianti
invece di dodici.

Un fatto che esce dal conto: **da xl in su `track` e `default` hanno lo stesso ritmo**
(48/48), e differiscono solo per la banda.

**Ordine della tavola.** Il set è passato da 861 a 7440 di altezza e sbordava su tre moduli
vicini: spostato in una colonna sua a destra di tutto, con lo stesso gutter 157 degli altri,
e `sez-principale` allargata a 9846.5 × 7640. Zero sovrapposizioni, dentro la section e fra
le section.

**Prossimo passo.** Il contenuto di slide diverso dalla card (righe a due colonne del `04`,
gallerie del `05`), l'equalizzazione JS del carosello `00`, e poi la famiglia `visual`.

## 17/09 — caroselli: la slide che non è una card

Censito il contenuto di ogni `.swiper-slide` di tutti e quattordici i caroselli del kit, e
il risultato ridimensiona la voce in coda: **il contenuto non-card è uno solo**, la griglia
del `04`. Dodici caroselli su quattordici mettono una card per slide (quale card è contenuto
dello slot, non una variante del modulo), e il quattordicesimo è `swiper-gallery-01`, che
appartiene a `mod-gallery`.

**La griglia.** `.swiper-slide > .row.g-4` con tre card evento: `col-12` fino a xl,
`col-xxl-6 · col-xxl-6 · col-12` da 1400. Gutter 24 in tutte e due le direzioni. Cambia una
volta sola, ed è l'unico `col-xxl-*` della famiglia.

**Costruito** `.atom-swiper-slide-grid`, due varianti:

| `breakpoint` | tela | misura | kit | Δ |
|---|---|---|---|---|
| `xs` | 456 | 588 | 582 | +6 |
| `xxl` | 636 | 410 | 406 | +4 |

Legato alla variabile `Layout` `atom-swiper-slide-grid/breakpoint` — stesso meccanismo di
`.atom-card-carousel-controls`, quindi l'istanza segue il modo appuntato sulla tavola che la
contiene. Le card sono `comp-card-simple-text` con `has-abstract=false` e lo slot `tag`
svuotato: è esattamente la `card-simple-evento-01` del kit.

Messo nelle due varianti `track-over`, il modulo **è** il carosello `04`: track 666 contro i
660 del kit, a 360 e a 834.

**Tutto lo scarto è +2 per card, e l'ho misurato voce per voce**: nella card del kit la riga
della data è alta 22.4 (il `line-height` del `.card-date`) e il distacco dal titolo è 16
(`mb-3`); in `comp-card-simple-text` la riga data è 34 (frame con padding 4/4 su una riga da
26) e il distacco 8. Netto +3.6, che il margine residuo dell'`h3` riporta a +2. È un rilievo
della **famiglia card**, non di questa: qui è stato solo misurato e nominato.

**Ordine della tavola.** Il nuovo atomo sta in `.atoms` a [3510,1800], sotto il gruppo
`carousel`, senza sovrapposizioni. Il set del modulo è cresciuto a 8034 e `sez-principale`
è passata a 9846.5 × 8234. Controllate le sovrapposizioni dentro la section e fra le
section: zero.

**Della famiglia resta** l'equalizzazione JS del carosello `00` — unico posto del kit che la
usa, e a xs è spenta.

## 17/09 — caroselli: l'equalizzazione era una classe senza comportamento

Ultima voce della famiglia, e si è chiusa al contrario di come me l'aspettavo.

**Il `00` non equalizza niente.** La voce in coda — e quella in `CLAUDE.md` — diceva che il
carosello `00` è l'unico posto dove il kit usa l'equalizzazione JS. Era un censimento di
classi, non di effetti: `equalizeCycle` incrocia `.equalize-group-N` solo con
`.panel-cards`, `.keybtn` e `.panel-cards.mode-ctaset .cards-wrap.panel-wrap`, e dentro quei
quattro gruppi ci sono solo `.card.card-icon`. Il selettore composto non trova nulla e la
guardia fa uscire la funzione. Verificato sul DOM: `min-height: auto` su ogni card a 360,
1024 e 1728. Corretta la voce in `CLAUDE.md`, aperta la §12 di `SEGNALAZIONI-KIT.md`.

**Ma la misura ne ha scoperto un altro, e vero: la barra bloccata.** Quando le slide ci
stanno tutte, Swiper aggiunge `swiper-button-lock` e `swiper-pagination-lock` e il CSS li
manda a `display: none`: resta la sola CTA. Succede a quattro caroselli su quattordici, in
tre pagine su dieci — il `04` da md, i tre `05` da lg, il `00` a xxl.

Due correzioni: **l'istanza dei controlli è ora esposta** su tutte e dieci le varianti (dal
pannello si arriva a `has-CTA`, `has-carousel-controls`, `show-dots`), e la variante
`has-carousel-controls=false, breakpoint=md` **aveva la CTA centrata** dove il kit la tiene a
sinistra — si centra solo a xs. Messa `pi-position=track-over, slides=2` nello stato
bloccato, perché è il carosello `04` a 834.

**Residuo nominato**: il `00` ha `justify-content-xxl-center`, unica occorrenza del kit, che
da 1400 centra la CTA. L'atomo segue gli altri quattro; il caso resta da decidere.

**La famiglia caroselli è chiusa.** Quello che resta appartiene ad altre famiglie: il +2 per
card di `comp-card-simple-text`, i 4–5 di `comp-intestazione-fascia`, la forma solo-icona del
bottone. Prossima: **visual** (72 usi).

## 17/09 — visual: il peso era sbagliato di dieci volte, e i nomi sono invertiti

**Il censimento prima del lavoro.** `CODA.md` dava alla famiglia visual «72 usi», seconda
solo ai caroselli. Ma 47 di quelle 72 occorrenze sono `visually-hidden`, un'utility di
accessibilità; delle 25 rimaste, quasi tutte sono le parti interne dello stesso blocco.
I blocchi veri nelle dieci pagine sono **due**. Vale la regola che sta in `CLAUDE.md`: un
censimento che accusa mezza popolazione descrive il proprio predicato.

Ho quindi **rifatto il metro per tutta la P1**, contando i blocchi veri sulla classe radice:
caroselli 14 in 6 pagine · contextual 6 in 3 · form 5 · timeline 3 · tabelle 2 · **tabs 2**
(non era nemmeno in coda) · visual 2 · gallery 1 · box/rack 2 (dentro l'intro, già fatta) ·
**masonry 0** — le dieci pagine aprono tutte con `masonry_resources=off`.

**I nomi in Figma sono invertiti.** `mod-visual-minimal type=single` è il `.visual.mode-minimal`
del kit; `double` e `triple` sono il `.visual` nudo. Il set si chiama «minimal» ma due
varianti su tre non lo sono. E `mod-visual-accent` **non corrisponde a niente nel kit**:
nessun badge sopra un visual esiste in `dist/` né in `docs/`.

**Cosa era sbagliato**: overlay a 0.8 (il kit lo vuole nero al **40%**), `.visual-body` con
padding 16/64 e 64/12 dove il kit ha **24/48**, gap titolo→CTA 32 invece di **16**, niente
`mb-3` sotto la CTA, `minWidth 360` sulle colonne dove `col-md-6` impila a **768** (cioè
384), nel `single` mancavano sia il livello `.visual-body` sia la colonna
`col-md-9 col-lg-7 col-xl-6`, e — la più grossa — **`type=triple` era FIXED a 400 e il terzo
pannello sbordava fuori dal frame**.

**Dopo**, contro il kit a 1024: `single` 272 contro 272, corpo 190 contro 190.81; `double`
pannelli 512×400 contro 512×400; `triple` 800 con 2+1, come il kit. **Zero.**

Creata `mod-visual/minimal/text-width`, che alias-a `BS/col-inner/12·12·9·7·6·6` — le
variabili Bootstrap di colonna che la libreria aveva già e che nessuno stava usando qui.

**Residui nominati**: `mod-visual-accent` senza àncora ma con 5 istanze vive (RFA 2025 e
Backup) — decisione da prendere, non da eseguire; `.visual.mode-multi` della vetrina **non
ha CSS** (terza classe inerte dopo `.swiper-wrap-controls` e `.equalize-group`); la colonna
di testo a lg misura 536 contro 517.33, perché a 1024 il padding del body stringe il
container a 928 e Figma non ha percentuali.

**Prossima**: contextual (6 blocchi in 3 pagine).

## 17/09 — contextual: il ritmo del menu, e un atomo conteso da 785 istanze

**Che cos'è**: la colonna di spalla delle pagine foglia (`col-lg-4` in una `.row.gx-lg-6`),
con dentro un `.contextual-wrap` che impila gli oggetti, **inverte l'ordine da lg**
(`flex-lg-column-reverse`) e cambia il gap da 8 a 24. Tre tipi di oggetto: testo, menu di
sezione, condivisione.

**In Figma c'è solo il menu** (`mod-nav-v`, «Navigazione verticale §4.5.7.1»). Il blocco di
testo, la condivisione e la colonna che li impila **non esistono**: sono da costruire.

**Corretto sul menu**, tutto misurato a 1024: intestazione 26 invece di 42 (nel kit è l'`h2`
senza padding, in Figma `item-wrap` aveva 8/8), 24 fra intestazione e lista (il `.mb-4` che
mancava), passo fra le voci 24 invece di 8, e la lista senza padding sopra con 24 sotto —
che è il margin dell'ultimo `li`, non un padding. Il gap 8 era un **override sull'istanza**
dentro il modulo: l'atomo diceva 16, l'istanza 8, il kit vuole 24.

**Il nodo che resta.** `.atom-nav-v-li` è alto 34 per via di un `minHeight` su `item-wrap`.
Ma nel kit la voce del menu contestuale è alta **24** e quella del drilldown **32**: 34 non
va bene per nessuna delle due. E l'atomo ha **785 istanze sulla page «Menu»**, cioè tutto il
drilldown.

Dopo le correzioni, tutto il residuo è concentrato lì: `mod-nav-v` con 11 voci misura 848
dove il kit ne farebbe 738 — **+110, cioè 10 per voce**. Non l'ho toccato: con 785 istanze
dall'altra parte è una decisione, non un'esecuzione. Le tre strade stanno in
`scratchpad/famiglie/contextual.md`, §6.

**Altri due rilievi**: `.atom-widget-allegati` (il blocco «Allegati» dentro `mod-nav-v`) non
ha àncora nel kit — cercati `allegat`, `download`, `attach` in tutto `dist/`, zero — ed è
acceso di default; e c'è un `atom-nav-v-li` **senza il punto davanti** con 39 istanze,
doppione di nome accanto alle 785 del `.atom-nav-v-li`.

## 17/09 — contextual: la condivisione era lì, con un altro nome

Eseguito quello che la descrizione del componente suggeriva: `.atom-widget-allegati` è
diventato **`.atom-contextual-share`**, ripopolato sui numeri del kit invece che parcheggiato
in Backup.

Misura a 1024 su una colonna da 280: **127 contro 127**. Il conto: blocco caption 40 (`py-2`
= 8 + una riga da 24 + 8) + 24 (`my-4`) + riga dei bottoni 39 (38 + 1 di bordo sotto,
border-box) + 24 (`my-4`).

Tre cose imparate per strada:

- la caption **va in maiuscolo**: il kit ha `text-transform: uppercase` su `.caption`, con
  peso 600 e `letter-spacing: 0.16px`. Lo stile `label/caption` della libreria lo fa già —
  quando l'ho visto renderizzato in maiuscolo stavo per «correggerlo»;
- il testo della caption occupa una riga da **24** e non da 20, perché 24 è il `line-height`
  del `div` che lo contiene. È il valore reso, ed è quello che si modella;
- la riga dei bottoni è 39 e non 38 perché il bordo sotto è nel border-box: in Figma serve
  `strokesIncludedInLayout: true`, la ricetta ereditata da Poste.it.

I bottoni erano già `type=link, size=sm` in libreria: sono bastate le etichette (Condividi,
Leggi), le icone `077a-share-m` e `056a-play-arrow-m` — entrambe già nel file — e
l'allineamento a sinistra.

Residuo nominato: nel kit i due bottoni distano **20.5**, in Figma 16. I 4.5 di differenza
sono lo spazio bianco fra due `inline-block` nel markup, non una scelta di disegno.

Della famiglia restano il blocco di testo e la colonna `.contextual-wrap` (gap 8/24, ordine
invertito da lg).

## 17/09 — contextual chiusa: 206 contro 206, 633 contro 633

Costruiti gli ultimi due pezzi.

**`.atom-contextual-object`**, il blocco di testo. La struttura è tutta in due numeri: fra un
`.content` e l'altro ci sono **24**, che non è un gap solo — è il `gap-3` (16) del wrapper
più il `margin-bottom: .5rem` che il kit mette su ogni `.content` tranne l'ultimo; e dentro
un `.content` ogni `p` ha **20 sopra**, quindi padding-top 20 e gap 20.

**`mod-contextual`**, la colonna. `.contextual-wrap` è
`d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4`: due utility sullo stesso `div`
che a lg cambiano **due cose insieme**, il gap (8 → 24) e **l'ordine**. Due varianti legate a
`mod-contextual/breakpoint`, e tre booleane perché nel kit la colonna porta uno, due o tre
oggetti.

A xs il menu è il collapse chiuso: **71**, cioè il bottone da 46 col bordo sotto e il `mb-4`.
L'elemento è ora esposto su `mod-nav-v`, quindi lo stato si sceglie dal pannello.

**Il conto**, sulle due combinazioni che il kit usa davvero: colonna a 360 con menu chiuso e
condivisione **206 contro 206**; colonna a 1024 con condivisione e menu aperto a 9 voci
**633 contro 633**. Più il menu (578 contro 578) e la condivisione (127 contro 127).

**Due trappole nuove**, finite in `CLAUDE.md`: un `lineHeight` scritto su un TEXT che ha uno
stile **non attacca** — lo stile vince in silenzio, e il toggle restava a 26 invece di 30
finché non gli ho dato lo stile giusto invece di forzare il numero; e `isExposedInstance`
vale **solo sulle istanze primarie**, quindi una nested si espone sul componente che la
contiene, non da dove la si vede.

**Prossima famiglia**: form (5 blocchi in 1 pagina).

## 17/09 — form: l'altezza dei campi è scritta, non calcolata

La famiglia compare in **una sola** delle dieci pagine (`comunicati`), con due blocchi: il
campo di ricerca e la riga di tre filtri.

**In Figma era già la famiglia meglio costruita** di quelle viste: nove componenti, 113
varianti, assi seri (`status` con sette valori, `content`, `prefix/suffix`) e tutte le
proprietà di testo. Non mancava niente: erano sbagliate tre misure.

**La scoperta.** Il conto dal padding non tornava mai — 6 + 24 + 6 + 1 fa 37, il kit rende 40
— perché l'altezza è **dichiarata**: `.form-control:not(textarea) { height: 2.5rem }`, e per
la ricerca `min-height: calc(1.5em + 1rem + border*2 + .125rem)` = 50 a font 20. Finita in
`CLAUDE.md` fra i fatti misurati, così non la si ri-deriva.

**Corretto**: il campo del `comp-select` da 36 a **40**; la riga dell'etichetta da 24 a **21**
(il kit è 14 × 1.5, Figma aveva un `lineHeight` in pixel); il testo della ricerca da 16 a
**20** (`form-control-lg`); il bottone della ricerca da 56 a **46 quadrato** (`.btn-cta`).

Verificato in chiamata separata: etichetta **21 contro 21**, gap **4 contro 4**, campi **40
contro 40**, blocco etichetta + campo **65 contro 65**, ricerca **50 con testo 20**.

**Residuo di codifica**: il campo data. Il kit mette l'icona in un `.input-group-addon`
**fuori** dall'input (289 + 48 in un gruppo da 336), Figma la mette **dentro** il campo. Le
altezze coincidono, il centro dell'icona sta 4 più dentro nel kit.

**Una regola ammorbidita.** Avevo scritto che un `lineHeight` su un TEXT con stile non
attacca. Qui, con lo stile addosso, ha attaccato. Non è una legge: la mossa sicura resta
cambiare lo stile, e rileggere in una chiamata separata.

---

## 17/09 — timeline: quattro famiglie in fila, cominciando da quella che non stava in un auto-layout

**Sonda, prima di tutto.** Il pallino della timeline è un `::before`, e uno pseudo-elemento
non ha un riquadro da chiedere al DOM. Ho aggiunto alla sonda la lettura degli pseudo
(`--selettori='.tl-element::before'`): interroga l'host, ricompone la scatola dal calcolato
e riporta `left`/`top`. Serviva qui e servirà ancora — nel kit pallini, tracce e separatori
sono quasi tutti `::before`/`::after`. Primo risultato: il pallino è **12×12**, non 13
(`border: 6.5px` su `content: " "` che collassa a 0, con `box-sizing: border-box`).

**Due colori sbagliati e una colonna di troppo.** La traccia di Figma era
`atom-icon/active` = **#4270e4**; quella del kit è **#03338f**. E l'indicatore stava **in
flusso**, larga 28 con un gap di 16 per lato: la card veniva `(riga − 60)/2` invece di
`riga/2 − 14`. Rifatto: traccia assoluta da 2px, pallino a `(-5, -6)` che le sta addosso,
colonne a metà riga esatta. Verificato ai sei modi: **334@2** a xs, **334@362** a md,
**454@482** a lg, con traccia e pallino dove li mette il kit.

**La data non c'era, e il titolo era una caption.** Figma aveva un solo testo, «Titolo», a
`label/caption` (16/125% = 20). Il kit ha una **data** a 16 e un **titolo** a 20/26 Medium,
cioè `heading/heading-4` esatto. E la data non è alta 22.4 come dichiara `.card-date`
(`line-height: 1.4`): il `div` che la porta ha lo strut della card (150% = 24) e **vince**.
Si modella il valore usato — 24 — e si scrive perché.

**Il muro.** Il kit alza il contenuto di 28 (`.card-body { margin-top: -1.75rem }`), e
**Figma non può farlo**: `paddingTop` negativo è rifiutato, e l'`itemSpacing` negativo
viene troncato alla dimensione del figlio adiacente più piccolo (provato: `0.01 + 204` con
gap `-28` resta 228; `100 + 100` con `-28` dà 172). Il gap `-4` sulla pila invece passa, ed
è il passo del kit: blocco 204, passo **200**. Restano due scarti nominati — l'albero è 4px
più alto e il contenuto sta 28 più in basso rispetto alla scatola — con la geometria interna
esatta.

**Due trappole nuove, pagate a caro prezzo.** `clone()` **perde i
`componentPropertyReferences`**: le cinque varianti clonate non rispondevano più a
`has-image`/`has-p`, e sembravano rotte. E **appuntare il modo di `Layout` su una variante
lo appunta su ogni sua istanza**, quindi la proprietà `breakpoint` legata a una variabile
STRING di `Layout` non seguiva più il frame: a xs restava `md`. Il modo si appunta **solo**
se la variante consuma davvero token responsive. Terza, minore: cambiare variante tramite
variabile azzera gli altri override, quindi la composizione del kit va nei **default del
componente**, non negli override.

## 17/09 — tabelle: il conto della cella torna solo contando un bordo

Figma aveva una lista senza bordi: celle senza padding, distanziate da un `gap: 24`, testo a
14 e 16. Il kit ha una griglia: padding **12**, bordo **1px #c6c6c9**, sfondo **#f3f3f3**
sulle intestazioni, testo **18/150%** a tre pesi diversi (700 nel `thead`, 500 sul `th` di
riga, 400 nelle celle).

**Il conto.** 12 + 27 + 12 + 1 = **52**, e la tabella è alta `1 + n×52`. Il bordo è **uno**
perché `border-collapse: collapse` lo fa condividere fra celle adiacenti, e vale su
entrambi gli assi: la larghezza è `contenuto + 24 + 1`. In Figma si riproduce affiancando
celle da **53** con `itemSpacing: -1`. La griglia di `mod-tabella` a 936 fa **313**, come la
tabella di `foglia-comunicati` a 1024.

Nessuno stile di testo copriva 18/150%, quindi quattro nuovi `asset-specific/table/*` (la
libreria usa già `asset-specific` per i casi così) e cinque variabili
`Theme/atom-table/*`. Il modo `dark` non ha àncora — **zero** regole
`[data-bs-theme=dark]` per le tabelle su 39 — e lo dice la descrizione delle variabili.

Restano due scarti veri: le colonne del kit sono dimensionate dal contenuto
(`table-layout: auto`), in Figma sono uguali; e le righe alternate non si fanno con una
booleana.

## 17/09 — tabs: la barra attiva non aggiunge altezza, e la barra non c'era

In Figma esisteva solo `.atom-intestazione-tab-item`, con 4 istanze tutte sulla page
Componenti: **nessun modulo lo usava**. La `.nav-tabs` — 2 blocchi in `index` e 2 provini —
non c'era affatto. Creata: gap **48** fino a md e **60** da lg, padding inferiore 16,
altezza **52** a xs e **58** da md, gli stessi numeri che il kit rende su
`.scroll-content-x`.

Il dettaglio che non si legge dal CSS: il `::after` della tab attiva è
`position: absolute; bottom: 0` **dentro** il link, quindi copre i suoi ultimi 3px invece di
sommarsi. Figma lo aveva in flusso con un gap 4 e l'elemento veniva 38 invece di 36. E il
`padding: .188rem` con `margin: -.188rem` della barra **si annullano**: sono lo spazio
dell'anello di focus, non layout.

Aggiunto lo stato **disabled** (#909194), che il kit ha e la vetrina mostra, e portata
l'etichetta da `heading/heading-3` (24/130%) ai valori veri: 24/150% sotto md, 28/150% da
md, peso 500.

## 17/09 — gallery: il CSS non era dove lo cercavo

`grep swiper-media-gallery core.css` → **zero**. Le regole della gallery stanno in
`dist/assets/vendor/swiper/css/swiper-corporate.css`, che non avevo mai aperto. Vale per
tutta la famiglia caroselli: se una regola non si trova in `core.css`, il foglio di Swiper
è il secondo posto dove guardare.

E lì il valore dichiarato non è quello che si vede: la regola mette `#f3f3f3` sullo sfondo
del `.ratio`, ma sul DOM è **#f5f5f7**, perché `bg-neutral` vince. Segnalato.

**La miniatura.** Il riquadro esterno è **immagine + 8 in tutti gli stati**: inattiva
`padding: 4px`, attiva `padding: 2px` con `border: 2px #0047bb` e raggio 20. È il modo del
kit per non far saltare la fila quando cambia la selezione. Figma aveva raggio 8 dentro e
fuori, padding 2 anche da inattiva, e il bordo **fuori** dal layout: riquadro = immagine + 4.
Corretto; i tre stati ora fanno 195.5 × 113.47 con l'immagine 187.5 × 105.47.

La didascalia della slide era un `atom-text-block-element` alto **17** con padding 32 ai
lati; il kit ha uno `span` 16/150% centrato, alto **24**. Sostituita: la slide torna alla
formula del kit, `ratio + 24 + 24`.

## 17/09 — le sei tele, scelte sui dati

L'utente ha chiesto una tela per breakpoint che fosse insieme la più rappresentativa degli
utilizzatori italiani e presente fra i device di prototipazione di Figma. Ho preso le quote
di Statcounter per l'Italia ad agosto 2026 (mobile, desktop, tablet) e ho incrociato:
**375 · 744 · 834 · 1024 · 1280 · 1920**. 375 e 1920 sono le prime risoluzioni delle due
famiglie (15,12 % e 22,07 %, ciascuna il doppio o il triplo della seconda); 1280 tiene xl
perché 1536, 1366 e 1280 cadono tutte lì; 744 e 834 restano perché sono le uniche larghezze
di tablet dentro sm e md.

**Quello che non ho potuto verificare**: che siano esattamente sei preset del pannello di
Figma. L'API dei plugin non espone `prototypeDevice` in questo ambiente e la pagina di aiuto
di Figma non elenca le misure. I nomi che ho in testa (iPhone, iPad mini/Pro, MacBook Air,
Desktop) sono una mia ricostruzione: **va confermata nell'app**. Se un preset non c'è, si
sposta la tela e con essa i valori delle variabili, non la struttura.

Adeguate `BS/container/inset-x`, `mod-cardset/carousel/slide-width` e `mod-v-steps/max-width`
ai nuovi modi. E `foglia-manager` è passato dalla tela 360 a 375: da +67,82 a **−0,19**.

## 17/09 — il testo segnaposto falsava le misure

L'intro di `sub-investitori` a 375 dava 405,51 contro 432,30. Non era la struttura: il
sottotitolo era ancora «Altro eventuale titolo» del componente. Corto, non andava a capo.
Messo il testo del kit («Tutto sulle nostre attività e i nostri risultati.»): va a capo in
due righe e la fascia chiude a −0,79 a xs, −0,59 a sm, +0,22 a md, **0 esatto** a lg/xl/xxl.

Stessa cosa sulle card del 05a: «Lorem ipsum dolor» invece di «Unità di corrispondenza
recapitate». A xl la card restava 183 dove il kit fa 207,20.

**È una legge di metodo, non un episodio**: sotto lg quasi ogni altezza è una funzione di
quante righe fa una frase. Prima di misurare una fascia si porta dentro il testo del kit.

## 17/09 — due caroselli, due larghezze di slide

Scoperto misurando il 05a a 1280: la slide è 292,66, non 356 come il 03a sulla stessa
pagina. Il `.swiper` del 03a **esce** dal box di contenuto (12 a xs, 24 da sm); quello del
05a **rientra** di 71 a xl e 86 a xxl per lasciare fuori le frecce, e a xxl mostra tre slide
invece di quattro. Una sola variabile di larghezza per tutti i caroselli era un errore mio:
ora ce ne sono due profili, e lo slot delle card è centrato, così i 95 di margine a xl e i
110 a xxl vengono da sé.

Un inciampo utile: dopo il binding la card a xxl restava 306. Non era il binding —
`comp-card/default/card-max-width` la tagliava. La larghezza resa è
`min(slide-width, card-max-width)`: vanno lette entrambe.

## 17/09 — l'intestazione di fascia era in Bold

La fascia 03a a 375 dava 556 contro 524,81, e tutto stava nell'intestazione: 156 contro
120,81, cioè il titolo in tre righe invece di due. Due cause, entrambe vere:

1. il titolo usava `heading/heading-2` (**Bold**). Nel kit `h2` di base è 700, ma **28 su 32**
   portano `.fw-medium` → 500, e tutte le intestazioni di fascia sono fra quelle. Nuovo stile
   `heading/heading-2-medium`;
2. la variante centrata aveva 16 di padding destro e sinistro sulla riga del testo, che il kit
   non ha. Rimossi.

La stessa intestazione sta in ogni fascia: la correzione ha chiuso anche la timeline a 744
(da 1232 a 1196) e vale su 124 istanze.

## 17/09 — il footer, chiuso senza aggiungere varianti

Era lo scarto più grosso che restava (+48,70 a md) e sta in tutte e dieci le pagine.
CODA 4.41 diceva «servono uno stato per md e uno per xl». **Non era vero**: i due stati
servivano solo perché quattro cose erano modellate come costanti.

- Il padding verticale era 40 fisso; il kit ha 24 e 40 da md → variabile.
- Lo stacco fra la fascia del marchio e la griglia era 16; il kit 24 e 40 da md → variabile.
- Le due colonne dei link avevano `minWidth: 960`, quindi impilavano **sempre**. A 336 (il box
  di `col-md-6` a 834) impilano sotto md e vanno a fianco a md: è il comportamento del kit,
  con una variante sola.
- Le tre colonne della variante da lg erano `FILL`, cioè sempre 4/4/4; il kit è 3/5/4 da xl →
  `FIXED` legate a tre variabili per modo.

Più due difetti di contenuto: la prima colonna era alta 84 contro 72 (il logo senza la sua
area da 24, la social bar a 36 con tondi da 24 o 36 invece di 32, gap 32 invece di 16), e lo
slot `logos` aveva **una badge su due** — con quella presente che portava l'immagine dell'altra
stirata a 220×110. Caricata la badge vera del kit e messa su tutti i frame.

Da **+22,31 / +11,91 / +48,70 / +0,20 / +24,20 / +0,20** a **+0,41 al massimo**.

Lezione da tenere: *un padding o un gap che cambia a un breakpoint è una variabile, non una
variante*; e *impilare in una `WRAP` si governa col `minWidth`*.

`sub-investitori` sta a **−7,42 / +1,59 / +2,60 / +2,38 / −5,62 / −5,62** alle sei tele, con
le fasce 3 e 4 ancora segnaposto (alte quanto il kit) e gli scarti rimasti tutti nominati.
Prossimo passo: le altre nove pagine, cominciando dal portare dentro il testo del kit (4.46).

## 17/09 — le altre nove pagine: 60 frame

Le dieci pagine del kit stanno ora sulla page «Pagine del kit» a tutte e sei le tele.
Otto pagine su dieci chiudono **entro ±1** a ogni tela; `foglia-comunicati` e
`foglia-educazione-finanziaria` hanno tele a **zero esatto**.

**Cosa è vero e cosa no.** Header, intro e footer sono istanze dei moduli e misurano. Le
fasce centrali di nove pagine su dieci sono segnaposto grigi alti esattamente quanto il kit,
col nome della `section` che ci va: lo scheletro è fedele, il contenuto è da comporre.
`sub-investitori` è l'unica con moduli veri in ogni fascia, ed è per questo l'unica con
scarti sopra l'unità.

**La lezione che è costata di più**: si clona un frame **della stessa tela**. Clonando
`foglia-manager @1024` verso 744 e 834 il modo di `Layout` cambia, quindi cambia variante, e
allora si perdono il contenuto degli slot (le due badge del footer tornano a una) e gli
override booleani (il CTA dell'intro minimale tornava acceso). Tre giri di correzioni prima
di capirlo, e poi tutte le pagine nuove sono nate da un frame della tela giusta.

**Due trappole nuove.** La sonda si ferma a **6 elementi per selettore**: `index` sembrava
avere sei fasce e ne ha nove, e il divario finiva in un finto gap di 2328 prima del footer.
E il header è già responsive in `HUG` (`comp-header-main` 52 sotto md, 64 da md): bloccarlo a
`FIXED` lo teneva a 108 anche a sm.

**Tre correzioni di modulo hanno sbloccato le pagine:**

1. `mod-footer/has-info` e `comp-footer-bottom/has-partner-badges` — chiudono CODA 4.37. La
   seconda è la «Slim structure» che l'include del kit documenta a commento. Insieme danno il
   footer solo-extra di `foglia-educazione-finanziaria` e il «Footer slim» di `footer.shtml`,
   al centesimo.
2. `comp-footer/slim-breakpoint` — il footer extra slim va in riga a md, quello pieno a lg.
   Due soglie, due variabili.
3. `page/section-gap` (32/32/48/48/48/48) — lo stacco fra due `section`. Avevo provato a
   riusare `section/section-spacer`, che vale 48/64: allungava due pagine di 16 per tela.
   **Leggere il valore di un token prima di riusarlo per il nome.**

**CODA 4.42 si chiude senza lavoro, perché la diagnosi era sbagliata.** Dicevo che
`.atom-intro-photo-element` avesse 7 combinazioni su 20 e che ne mancassero due. Non
mancano: fino a sm il kit impila testo e poi foto, da md la foto passa a fondo con
l'overlay sopra. Sotto md `overlay` non ha senso. Mancavano invece due 32 nelle varianti xs
e sm (i 32 della section e il `pb-5` sotto il testo): aggiunti.

**Quello che resta, nominato**: `foglia-customerexp` a sm e md è −32 perché usa
`module-intro-boxed-02`, la cui foto è 32 più alta, e il rapporto è bloccato dentro l'atomo
(`targetAspectRatio` è in sola lettura e su un nodo dentro un'istanza torna quello del
componente). E l'intro «solo titolo» di `foglia-comunicati` prende un fondo che il kit non
ha, perché `has-img=false` esiste solo con `bg-color=alt`.

Prossimo passo: comporre le fasce centrali **per famiglia**, non per pagina — i caroselli
sono 14 fasce su nove pagine, `section-context` e `section-visual` tornano in tre pagine
ciascuna.

## 17/09 — i caroselli per famiglia: il modello ha tre assi, non due

Composte le fasce di carosello **per famiglia** invece che per pagina, e la prima cosa fatta
è stata smettere di chiamare «asse `slides`» tre cose diverse:

1. **`slidesPerView`** — quante slide si vedono. Tre profili, coi breakpoint Swiper
   **768 · 992 · 1400**: `1·2·3·4` (00 · 02 · 03), `1·2·3·3` (01 · 05 · 06), `1·2·2·2` (04).
   A sm se ne vede **una**, non due. E il breakpoint alto è 1400, quindi a xl si è ancora al
   valore di lg.
2. **La geometria della traccia** — `full` (375 · 564 · 744 · 984 · 1164 · 1344) e `inset`
   (uguale fino a lg, poi 974 e 1124, perché da xl la `.swiper` rientra di 71 e 86 per
   lasciare fuori le frecce).
3. **`data-pi-position`** — `default` (niente margine negativo in cima, 24 sotto), `track`
   (−24 in cima, 4 sotto, e da xl come `default`), `track-over` (0 in cima, 4 sotto). Nel kit
   solo **03b** è `default`.

La slide **si ricava**: `(traccia − 48 − 24·(n−1)) / n`, col padding della `.swiper` a 12
invece di 24 a xs. Cinque combinazioni in uso, cinque token.

**L'errore che mi ha insegnato di più in tutta la fase 3**: `gap-heading` valeva 48 da xl (il
kit ha 24) e `gap-controls` 48 (il kit ha 72). La **somma** tornava, quindi ogni fascia di
carosello misurava giusta e passava il collaudo. Si è visto solo componendo la fascia 2 di
`index`, dove l'intestazione sta **fuori** dal modulo e l'errore non si annulla più. Quando
una fascia torna, verificare gli **addendi**, non il totale.

## 17/09 — la famiglia card: quasi tutto era già lì

Le dieci fasce di carosello che restavano erano bloccate dalle **card**, non dai caroselli.
Mappato ogni include del kit sul suo componente Figma, e il bilancio è stato quasi tutto in
verifica invece che in costruzione:

- `card-icon-02` mancava davvero: aggiunto come `size=small` (icona 24, titolo 24, corpo
  `.card-text`), 145,64 a 216 di larghezza.
- `card-simple-reactive-01/02` **non serviva costruirlo**: `comp-card-simple-reactive`
  combaciava già col kit al pixel. Mancava una booleana (`has-abstract`) e c'era un pavimento
  di `minWidth` di troppo.
- `card-portrait-01` era una variabile: `max-width: 22.25rem` = **356 costante**, rapporto
  2:3, quindi `min(slide, 356)` in larghezza e × 1,5 in altezza. Più `lockAspectRatio()` sulle
  undici varianti, perché sono disegnate su 360.
- `card-simple-evento-01` era quattro booleane su `comp-card-simple-text`, e
  `.atom-swiper-slide-grid` era **già esatta** (456×582 a xs, 636×406 a xxl).

**Tre `max-width` sbagliati** venivano dalla stessa abitudine: legare la larghezza di una card
al token responsive della slide. Ma la resa è il **minimo** fra la slide e la `max-width`
dichiarata, e per `card-icon` (378) e `card-portrait` (356) quella è costante. Legata a
`comp-card/default/card-max-width`, che a xxl vale 306, la card-icon restava 306 invece di
342,66 e il corpo andava a tre righe: +24 sulla fascia.

Composte così sette fasce nuove: 01 (index 3, fef 4), 05b (sub-sostenibilita 2), 06
(sub-sostenibilita 4), 05c (customerexp 10), 02 (index 5), 04b (sub-investitori 4), 04a
(index 8) — quest'ultima a **zero esatto** su tutte e sei le tele.

## 17/09 — l'ordine delle fasce di `index`, rotto e riparato

Inserendo il carosello 02 ho scritto `m.children[5]` con la sola guardia «il nome comincia per
DA COMPORRE». Il figlio 5 **era** un segnaposto, ma quello della fascia **4**
(`section-bg.section-spit.bg-primary`): la fascia 4 è finita cancellata e la 5 duplicata.
`index` è andata fuori di +165,92 / +161,27 / −29,47 / +170,17 / +365,94 / +276,13 — e il
collaudo l'ha visto **solo sul totale**, alla fine del giro.

Riparata rimettendo il segnaposto della fascia 4 al suo posto (692,84 / 665,75 / 765,16 /
469,94 / 408,34 / 423,13) e scambiando i figli. Nel farlo è venuta fuori un'altra cosa:
**l'indice di `insertChild(i, nodo)` si riferisce alla lista prima della rimozione**, quindi
spostare un nodo di una posizione in avanti è un non-fare. Per mettere un nodo dopo il
fratello che lo segue si sposta **il fratello indietro**: quella mossa dà lo stesso risultato
con entrambi i modelli di indice.

Dopo la riparazione `index` chiude a −4,95 / −3,80 / −3,12 / −2,29 / −2,13 / −2,16, che è il
residuo sub-pixel delle sei fasce composte sommato per pagina.

**Le 60 tele, adesso**: otto pagine su dieci entro ±5 a ogni tela. I tre scarti che restano
sono nominati — `+24,22` su `sub-sostenibilita` a xxl (metrica del font, CODA 4.75),
`−36,37`/`−35,70` su `foglia-customerexp` a sm/md (foto del boxed-02, 4.57, più il −4,1
costante del 05c, 4.74), `−6,03` su `sub-investitori` da xl (timeline, 4.24).

Prossimo passo: le fasce che restano a segnaposto sono i corpi di pagina (`section` semplici),
le `section-visual` / `section-context` / `section-spit`, la modalità griglia del carosello 06
da lg (4.64) e la barra a pillole (4.29/4.63).

## 17/09 — section-visual e section-context: una famiglia sola, e non quella che sembrava

Il censimento prima del lavoro ha ribaltato la richiesta. `section-visual` sono **due** fasce
(`index` 6 e `foglia-educazione-finanziaria` 3) e sono una famiglia vera. `section-context`
sono **due** fasce nella stessa pagina, e **non è una famiglia**: nel CSS del kit la classe
compare in una sola regola, come selettore del ritmo
(`main .section:has(+ …, + .section-context)`), con zero dichiarazioni proprie. È una marca
semantica. E «contextual» in Figma è un'altra cosa ancora — `.atom-contextual-object` e
`mod-contextual` sono il rail laterale di `foglia-manager` e `menu`.

**Regola che mi porto avanti**: prima di cercare il componente di una classe, guardare se
quella classe *dichiara* qualcosa.

### Il visual: le due fasce chiudono a zero

`mod-visual-minimal` c'era già, con le tre varianti giuste (`single` 272, `double`/`triple`
400 per oggetto). Ha richiesto quattro correzioni, tutte dello stesso tipo — pavimenti e modi
appuntati:

1. Le tre varianti **appuntavano `Layout` a lg**: un'istanza a 375 restava sulla geometria di
   lg. Slegate.
2. Il pavimento delle colonne: **384** (metà del breakpoint md) da sm, **360** a xs. Due
   valori, un token, e regge anche il `triple` (`col-md-6 col-xl-4`) a tutte e sei le tele.
   A xs un pavimento di 384 sborda di 9 su una tela di 375 — ed era lì anche sull'istanza
   dell'atomo dentro la colonna, dove faceva la scatola del testo 288 invece di 279.
3. Il `.container` dentro il `.visual-body` **non è il container di pagina**: i 48+48 del body
   lo strozzano, quindi a xs e a lg la colonna di testo è 255 e 517,33 e non i 366 e 536 dei
   token Bootstrap. E il `min-width` di 360 legato su quel container lo faceva sbordare di 81.
4. Il velo era un fill ad hoc per istanza, con **tre bianchi diversi** (40 · 75 · 80 %). Il
   kit ha due sole opzioni e le accoppia al tema: `dark` = `#000` a 0,4, `light` = `#fff` a
   0,6. Nuova variabile nella collection `Theme`. Più la freccia del bottone, che era spenta
   (187 invece di 214).

Risultato: **272 costante** e **800 · 800 · 400 · 400 · 400 · 400**, zero esatto alle sei
tele su entrambe le fasce.

### La prosa, e i 0,2 per riga

La fascia 5 di `foglia-customerexp` è prosa su fondo a pattern, in tema scuro. Anatomia:
`section-bg/padding-y`, intestazione 55,20 (24 di separator + 31,20 di h3), **32** di stacco
costante, poi i paragrafi con 24 di gap.

Due scoperte che valgono per **tutto il corpo di pagina che resta**:

- **L'interlinea in percentuale costa 0,2 per riga.** `body/body-default` era 140 % su 18px e
  Figma arrotonda la riga a 25 invece di 25,2: −3,2 su 16 righe, −5,6 su 28. Portato a
  **PIXELS 25,1875**, che è il valore *usato* dal browser (1,4 × 18 agganciato alla griglia
  di 1/64 px). Resta solo l'arrotondamento a intero della scatola del TEXT, che è **per
  paragrafo** invece che per riga. Dato che i corpi di pagina che restano arrivano a 2800 di
  altezza, questa da sola valeva il giro.
- **I token di colonna a xs sono tarati su una tela di 390**: `BS/col/12` vale 390 e
  `BS/col-inner/12` vale 366, mentre la tela xs di progetto è 375 (351 di contenuto di riga).
  Sono 24 variabili e ogni consumatore a xs è +15. Non l'ho toccato: è una decisione da
  prendere (CODA 4.86).

Più due cose minori: `comp-intestazione-fascia type=full` non ha il livello di titolo (è
inchiodato a 28 e qui serve un h3 a 24; risolto con un override di stile, l'asse è un cambio
di API), e il fondo `bg-section-pattern-01.jpg` non c'era nella library — caricato dal kit
con `upload_assets` come fill immagine.

La fascia chiude a **+1,55 / +26,23 / +2,36 / +1,80 / +2,36 / +1,55**. Il +26,23 a sm è una
riga in più sul terzo paragrafo: stesso font, stessa colonna, ma il motore di testo di Figma
ci mette 5 righe dove il browser ne fa 4. È la 4.75.

`foglia-customerexp` passa a −2,96 / −10,14 / −33,34 / −2,11 / −1,53 / −2,38 (a sm e md
restano dentro la foto del boxed-02, 4.57).

### Quello che ho lasciato, e perché

La fascia 4 di `foglia-customerexp` è l'altra `section-context`, ma dentro c'è una
`figure-table` con 5 colonne, 6 righe e **due** `figure-extra`. Le altezze di riga cambiano
per tela (52 · 79 · 106) perché dipendono da quante righe fa la cella più lunga, e sotto md la
tabella scorre in orizzontale. Non è lavoro di questa famiglia: è la famiglia **tabelle**, con
la 4.25 ancora aperta sulle larghezze di colonna. Va fatta come tale, non infilata qui.

Prossimo passo, in ordine di resa: la famiglia **tabelle** (sblocca la fascia 4), i corpi di
pagina in prosa (ora che l'interlinea è giusta), e le tre fasce `section-spit`.

## 18/09 — section-spit, e la tela sbagliata dentro i token

Avevo proposto «prima le tabelle». Ho censito prima di eseguire, come dice la regola, e
l'ordine era sbagliato: restano **19 segnaposto**, la tabella è **una** fascia e
`section-spit` sono **tre**. Partito dallo spit.

### La cosa più utile del giro non era la fascia

Cercando la larghezza della colonna sono arrivato a `BS/viewport/default-width`, che valeva
**414 · 744 · 834 · 1024 · 1368 · 1728** — il set di tele *precedente*. A xs quel valore fa
anche da container, e da lì scendevano i 24 `BS/col/*` e `BS/col-inner/*`: `col/12` = 390,
`col-inner/12` = 366, contro i 375 e 351 misurati sul DOM.

Ritarato, e i 24 token ricalcolati. **Sui 60 frame non si è mosso niente**, e il perché vale
più della correzione: quei token li consumano quasi tutti come `maxWidth`, e **un cap più
largo del contenitore è inerte**. Un errore di +15 a xs può stare lì per settimane senza che
nessuna fascia lo mostri — si vede solo dove quel massimo morde davvero. Il corollario è che
dopo aver corretto un cap si ri-censisce tutto, e un censimento che non si muove non è un
fallimento: è la prova che era inerte.

(Il +1 per tela comparso su `index` e `foglia-educazione-finanziaria` non viene da qui ma
dall'interlinea in pixel del giro precedente: il `carosello 01` passa da −1,08 a −0,08 a lg.)

### Due fasce senza modulo, una card scambiata

`content-evidence-dark-01` (heading + testo + CTA a sinistra, foto a destra da lg) **non ha un
modulo in Figma**: `mod-lancio` è l'altro include e `mod-widget-foto` è la card persona. Le
ho composte da atomi nel frame di pagina e ho aperto la voce per l'asse
`right-content = cards | image` su `mod-lancio`.

Le due fasce (index 4 e foglia-customerexp 2 — stesso include, stesse altezze al centesimo)
chiudono a **−0,30 / −0,34 / −0,16 / +0,06 / −0,34 / +0,01**.

Sulla terza (`sub-sostenibilita` 5, con due card download a destra) avevo dato la card per
`comp-card-simple-text`: sarebbe venuta **158** invece di 112, perché il suo `bottom` impila i
dettagli sotto il CTA mentre il kit li mette in fila. Provando a girarlo in orizzontale è
uscita una trappola nuova: **`layoutMode` non si può sovrascrivere su un figlio di istanza, e
non solleva errori** — la scrittura passa e il valore riletto è ancora quello del componente.
`padding*`, gli allineamenti, `itemSpacing` e `visible` invece attaccano.

Il componente giusto era **`comp-card-link`**, che ha già il `bottom` in
`HORIZONTAL SPACE_BETWEEN` con due colonne-slot — cioè esattamente il `.card-footer` del kit.
Con due booleane spente e le due colonne accese la card fa **112** esatti, e **138** a md dove
il titolo va a due righe. La fascia chiude a **+0,47 / −0,16 / +0,28 / −0,34 / −0,16 / −0,16**.

Morale, la seconda del giro: **prima di costruire una card, cercare il componente che ha già
la geometria del footer**, non quello che ha il nome più simile.

### Dove siamo

Otto pagine su dieci entro ±4,5 a ogni tela. I tre scarti nominati restano gli stessi:
`+24,06` su `sub-sostenibilita` a xxl (metrica del font, 4.75), `−33,50` su
`foglia-customerexp` a md (foto del boxed-02, 4.57, più il −4,1 del 05c, 4.74), `−6,03` su
`sub-investitori` da xl (timeline, 4.24).

**Restano 16 segnaposto**: 11 corpi di pagina in prosa, la tabella di `foglia-customerexp`, il
carosello 06 in modo griglia da lg (4.64), il module-display, l'immagine segnaposto del kit e
la barra a pillole (4.29/4.63). I corpi di pagina sono il grosso, e ora che l'interlinea è in
pixel sono anche la cosa più conveniente da fare.

## 18/09 — l'interlinea torna in percentuale, e un TEXT che non ricalcola

Quattro decisioni prese dall'utente (18/09):

1. **Prossimo passo: i corpi di pagina** (11 dei 16 segnaposto).
2. **Gli assi di library si aggiungono**: `title-level` su `comp-intestazione-fascia` e su
   `comp-card-link`, `right-content = cards | image` su `mod-lancio`.
3. **`body/body-default` torna in percentuale**: lo stile pubblicato resta come lo conoscono i
   colleghi, e l'interlinea in pixel si scrive come override sui blocchi di prosa composti a
   mano.
4. **Le segnalazioni al team del kit restano in coda.**

Il punto 3 l'ho eseguito subito, e ha scoperto la trappola del giro: **un TEXT dentro
un'istanza non ricalcola quando cambia lo stile condiviso.** Dopo aver rimesso lo stile in
percentuale la tavola non si era mossa di un pixel — sospetto, perché in percentuale Figma
arrotonda la riga a 25 invece dei 25,1875 del browser. Prova pulita su TEXT nuovi: 3 righe
danno **75** in percentuale e **76** in pixel (il kit fa 75,5625); 8 righe danno **200**
contro **202** (il kit 201,5). Quindi lo stile era tornato giusto e le **istanze erano
rimaste indietro**: la tavola mostrava i numeri della versione in pixel.

L'invalidatore che funziona è **riassegnare `textAutoResize` al proprio valore**: nessun
override, nessun font da caricare. Non funzionano né ri-applicare lo stile né ridimensionare
il frame di pagina. Rastrello su **2673 TEXT** nei 60 frame, poi ri-censimento.

**Il prezzo**, misurato: −1 per tela su `index` e su `foglia-educazione-finanziaria`, dove il
corpo delle card sta dentro i componenti e l'override non ci può andare senza toccarli.

**E una sorpresa che mi corregge**: il **+24,06** di `sub-sostenibilita` a xxl era un layout
vecchio, non la metrica del font. Dopo il rastrello la card del 05b torna a due righe come il
browser e la pagina chiude a **−0,94**. La CODA 4.75 l'avevo chiusa come «scarto di metrica»
su un'altezza non ricalcolata: va ri-verificata. Regola nuova: **prima di chiamare “metrica
del font” uno scarto di una riga, forzare il ricalcolo.**

Prossimo passo: i tre assi di library del punto 2, poi i corpi di pagina.

## 18/09 — i tre assi, e un modulo che non era fedele

Tutti e tre chiusi, e sui 60 frame **non si è mosso niente** — che è il risultato giusto per
un'aggiunta di asse il cui default è il comportamento storico.

**La ricetta**, provata tre volte: l'asse nasce dal **nome** delle varianti, non da
`addComponentProperty` (che serve solo per BOOLEAN, TEXT e INSTANCE_SWAP). Si rinominano
tutte le varianti, si clonano quelle che servono nel valore nuovo — spostando il clone
**fuori dal set** prima di rinominarlo, altrimenti il nome collide — e si ricablano i
riferimenti. Il ricablaggio si fa camminando i due alberi **in parallelo per indice**,
fermandosi sulle `INSTANCE` e abortendo se nomi o numero di figli non combaciano: su **34
riferimenti** in tre set, zero salti. Cercare per nome è più fragile, perché i nomi si
ripetono (`cta-wrap`, `row`, `text`).

**`comp-card-link`** → `title-level = h3 | h4`. Le dodici card download di
`sub-sostenibilita` sono passate su `h4`, e qui è uscita una trappola nuova: **scrivere
`fontSize` o `lineHeight` dopo `setTextStyleIdAsync` stacca lo stile.** Il `textStyleId` era
tornato vuoto e la geometria era giusta solo per i due valori crudi scritti dopo. È il
rovescio della trappola che già conoscevo, dove un override di `lineHeight` *sopravvive* al
cambio di stile.

**`comp-intestazione-fascia`** → `title-level = h2 | h3`, da 6 a 9 varianti. Le sei
intestazioni della fascia 5 di `foglia-customerexp` ora prendono il livello dal componente
invece che da un override di stile.

**`mod-lancio`** è quello che ha insegnato di più, e non per l'asse. Misurandolo per
aggiungere `right-content = cards | image` sono venuti fuori **quattro scarti che c'erano
già**: gap fra le colonne 32 dove il gutter `g-4` è 24, gap interno 32 invece di 24, padding
verticale del blocco `.content-evidence` 16+16 invece di 8+8, CTA a 46 invece di 38. Più un
bottone dentro il blocco citazione che nessun include del kit ha. **Aggiungere un asse a un
modulo obbliga a misurarlo, e misurarlo trova quello che nessuno aveva guardato.**

E una cosa che rimette in discussione una mia scelta: **le colonne a `FILL` con un pavimento
danno il kit esatto senza token per modo** (336+24+336 a md, 456 a lg, 546 a xl, 636 a xxl, e
impilate sotto md). Il token è `BS/two-columns/stack-floor`, rinominato da
`mod-visual/minimal/col-min-width` perché ora serve due moduli. Nelle fasce che ho composto a
mano ho usato `page/body-column/*`, che **fissa** la larghezza: funziona ma è più rigido —
là la larghezza è dichiarata, qui è derivata. Da tenere presente per i corpi di pagina.

**Una verifica che ha corretto una diagnosi**: ho riprovato il rastrello di ricalcolo sul
+26,23 della fascia 5 di `foglia-customerexp` a sm, e quello **è reale** (una riga in più
nella misura del testo di Figma a 516 di colonna). Il +24 di `sub-sostenibilita` era stale,
questo no: due casi che sembravano identici e non lo erano.

Prossimo passo: gli **11 corpi di pagina**. Le tre fasce `section-spit` restano composte da
atomi; ora che `mod-lancio` esiste e misura giusto si potrebbero scambiare con istanze, ma è
lavoro a parte e le fasce già chiudono fra −0,34 e +0,47.

## 18/09 — i tre buchi del corpo manager/menu, e le dodici fasce

**I tre buchi, chiusi.**

1. La `contextual-share` da 39 non era una forma mancante. `.atom-contextual-share` (280×127)
   conteneva **già** la riga da 39 col bordo sotto: i 127 di `foglia-educazione-finanziaria`
   sono caption (40) + 24 + riga (39) + 24. Mancava solo una booleana, `has-caption`, puntata
   sul frame `caption-wrap` e non sul TEXT. Il margine sotto resta un override di istanza,
   perché nel kit sono due classi diverse (`my-4` in fef, `mb-md-4` in manager e menu) e non
   un token responsive. Lezione: prima di dichiarare una forma assente, guardare se quella
   presente la contiene.
2. `mod-contextual` faceva 578 sul blocco `menu` contro i 482 del kit perché la sua lista
   aveva **11** voci segnaposto invece di 9 (578 = 26 + 24 + 11×24 + 10×24 + 24). Portata a 9:
   il blocco fa 482 e la variante lg con `has-text=false` fa **633** esatti come il kit.
   Slegati anche i due modi `Layout` appuntati — e le altezze non si sono mosse di un pixel,
   quindi l'appuntamento era trappola pura: niente, dentro, consumava `Layout`. Resta aperto
   il `FIXED` a 280 della variante, che servirà alla fascia di `fef` (CODA 4.104).
3. Tre stili di testo nuovi per la citazione, tutti in percentuale al 150 %:
   `body/lead-quote` (20 / Light Italic → riga **30** esatta), `body/lead-quote-footer`
   (17,5) e `body/lead-quote-cite` (14 / **Bold** → riga **21** esatta). Il `cite` non è
   `body/body-extrasmall-strong`, che è 600 e 155 %. L'icona di apertura non è nel set di
   icone: è `dist/assets/core/images/generic/icon-blockquote.svg`, ricreata come vettore con
   `createNodeFromSvg` e legata a `colors/primary/30`.

**Le dodici fasce** (`foglia-manager` e `menu`, sei tele ciascuna) sono composte e collaudate.
Struttura, variabili nuove e collaudo in `scratchpad/fase3/corpo-manager-menu.md`. In sintesi:

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| fascia, manager | +0,44 | +0,56 | +0,31 | +0,94 | +0,31 | **0** |
| fascia, menu | +0,44 | +0,56 | +0,31 | +0,94 | +0,31 | **0** |
| pagina, manager | +0,24 | +0,38 | +0,73 | +1,36 | +0,73 | +0,42 |
| pagina, menu | +0,24 | +0,38 | +0,73 | +1,36 | +0,73 | +0,42 |

Lo scarto è **tutto e solo** l'arrotondamento per eccesso della scatola del TEXT a 18 con
interlinea in pixel (19 righe: 479 contro 478,5625). In percentuale sarebbe stato −3,56 a xs.
A xxl entrambe chiudono a zero, perché lì l'altezza la detta il rail — fatto di misure
intere — e non la prosa.

**Trappola nuova, e costosa.** Cambiare `layoutMode` **non** scambia
`primaryAxisSizingMode` e `counterAxisSizingMode`. Clonando la fascia da lg a xs e mettendo
la riga in `VERTICAL`, il `FIXED` dell'asse orizzontale è diventato il `FIXED` di quello
verticale: la riga leggeva `HUG/FIXED` e l'altezza era congelata all'istante del cambio —
1207,25 invece di 1254,25 a xs, 997 invece di 780,25 a md. Nessun errore, solo numeri
sbagliati, e le ri-letture in chiamate separate confermavano il numero sbagliato (non era
staleness). Dopo ogni cambio di `layoutMode` vanno riscritti **entrambi** i `layoutSizing*`.

**Due variabili nuove di `Layout`**, perché il gutter di questa riga è 48 (`gx-lg-6`) e non 24:
`page/body-column/lg-4-gutter-48` (351 · 516 · 696 · 280 · 340 · 400) e
`page/body-column/lg-8-gutter-48` (351 · 516 · 696 · 608 · 728 · 848).

**Segnaposto rimasti: 6 pagine, 14 fasce** (censiti sui 60 frame, non stimati).
`comunicati` 3 (indici 2, 4, 6) · `sub-investitori` 1 (indice 4, il grafico) ·
`sub-sostenibilita` 2 (4 a tutte le tele, 6 **solo da lg**) · `fef` 1 (2) ·
`foglia-comunicati` 1 (2) · `foglia-customerexp` 6 (3, 5, 9, 11, 13, 15).
`index`, `footer`, `foglia-manager` e `menu` non ne hanno più.
Il prossimo blocco naturale è la fascia di `fef`, che riusa tutto quello che si è appena
fatto (rail + prosa + blockquote) e chiede solo di legare la larghezza del rail di
`mod-contextual`.

## 18/09 — la fascia 2 di `foglia-educazione-finanziaria`: quattro section su cinque

È la fascia più grossa del kit: un rail più **cinque** `section` dentro la colonna a 8
(5362,84 a sm, 3711,83 a lg). Anatomia completa, con tutti i numeri alle sei tele, in
`scratchpad/fase3/corpo-fef.md`.

**Il rail era già fatto e non lo sapevo.** `mod-contextual` con `has-text=false` dà **206**
(variante xs) e **633** (variante lg), esatti come il kit. Basta mettere l'istanza a `FILL`
perché il `FIXED` a 280 della variante non morda: così si chiude anche la coda della CODA 4.104.

**Composte quattro section su cinque, a lg:**

| section | Figma | kit | scarto |
|---|---|---|---|
| 1 — prosa con elenco + CTA | 748 | 746,1563 | +1,84 |
| 2 — quattro card comunicato | 472 | 472 | **0** |
| 3 — intestazione + quattro card reattive + CTA | 1004,50 | 1006,25 | −1,75 |
| 4 — content-evidence-02 (`mod-lancio`) | 410 | 411,9063 | −1,91 |
| 5 — gallery | segnaposto | 715,5156 | — |
| **fascia** | **3710,0159** | **3711,8281** | **−1,81** |

**Tre difetti di componente trovati strada facendo, e corretti.**

1. `comp-card-simple-text` aveva il pavimento `minWidth` legato a
   `BS/container/min-content-width` — lo stesso errore della CODA 4.72 sulla card reattiva.
   Teneva le card a 296 invece di 292 e nella griglia a due colonne ne faceva stare una per
   riga. Rimosso: sugli altri 59 frame **non si è mosso niente**, era inerte.
2. Mancava una booleana per la card **senza** la riga data + tag (`card-simple-01`, le due
   card a destra di `content-evidence-02`): il frame `top` non era cablato. Aggiunta
   `has-meta`, e la card fa 138 a 292 come il kit.
3. Il pavimento delle colonne di `mod-lancio` era quello di pagina (384): dentro una colonna
   a 8 (608 a lg) le due metà si impilavano. Nuovo `mod-lancio/col-min-width` = **280**,
   dall'intersezione delle finestre valide dei due contesti in cui il modulo vive. Il token
   condiviso non si abbassa, o il `triple` di `mod-visual-minimal` a lg va da 2 a 3 per riga.

**Il blocco che resta è di componente, non di pagina: `mod-gallery` non combacia col kit**
(CODA 4.115). Manca la striscia dei provini (che compare da md), manca la scatola della
`.swiper` e i controlli non hanno la forma a due righe sotto md. Per questo la section 5 è
rimasta un segnaposto con l'altezza del kit e il difetto scritto nel nome. Prima di propagare
la fascia alle altre cinque tele conviene chiudere il modulo: propagare adesso vuol dire
ricucire sei copie invece di una.

**Trappola nuova:** dentro un elenco Figma **non** applica `paragraphSpacing`. Un TEXT con tre
capoversi e `setRangeListOptions` rende 5 righe su 5 e ignora gli 8 di stacco, che però rilegge
come 8. L'elenco si fa con un TEXT per voce e `itemSpacing`.

**Prossimo passo:** `mod-gallery` (provini + scatola della swiper + controlli a due righe),
poi la section 5 e la propagazione della fascia alle sei tele di `fef`.

## 18/09 — `mod-gallery` corretta, e `foglia-educazione-finanziaria` chiusa

**Il modulo.** `mod-gallery` dava intestazione + slide + controlli e basta. Ora ha:

- la **scatola `.swiper.swiper-preview`**, modellata come solo padding verticale — nel kit è
  larga `riga + 48` e sborda di 24 per lato, ma non ha sfondo, quindi l'overflow non si vede.
  Sopra è **24 · 24 · 8 · 8 · 24 · 24** (`mod-gallery/preview-padding-top`): il kit dichiara
  1.5rem, passa a .5rem da 768 e torna a 1.5rem da 1200 (`swiper-corporate.css:158` e `:182`).
  Sotto 24, il `margin-bottom` della swiper;
- la **striscia dei provini**, con la booleana `has-thumbs` perché nel kit compare solo da md:
  sei provini a `FILL` con `spaceBetween` 20 e padding 24 sopra e sotto. Il provino è
  `(contenuto − 100)/6`, il `.ratio` è provino − 8, l'altezza `ratio × 9/16`. A lg fa 99,125
  contro i 99,1094 del kit;
- le **frecce nei controlli**: bastava accendere `has-carousel-controls` sull'atomo, che ha già
  la variante `breakpoint=xs` da **100** legata a variabile. Quindi 38 da md e 100 sotto, da sé.

I gap del modulo sono passati da 32 a 24. La section 5 chiude a **−0,39** a ogni tela.

**La pagina.** `foglia-educazione-finanziaria` è composta alle sei tele, zero segnaposto:

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| fascia 2 | −1,22 | +0,41 | −1,30 | −2,20 | −0,73 | **−0,05** |
| pagina | −3,53 | −1,16 | −2,39 | −3,28 | −1,64 | −0,98 |

**Due trappole nuove.**

1. In una `WRAP` un figlio a `layoutSizingVertical = 'FILL'` prende **una riga tutta sua, a
   larghezza piena**. Quindi l'equalizzazione `same-height` del kit non si fa dentro un wrap:
   servono righe orizzontali esplicite, con una card a `HUG` che detta l'altezza e le altre a
   `FILL`. E dopo aver spostato una card fra contenitori il legame di larghezza resta scritto
   ma inerte: va riapplicato nell'ordine verticale → `FIXED` orizzontale → `setBoundVariable`.
2. Lo stacco fra l'intestazione di una section e la griglia di card sotto **non è costante**:
   24 · 32 · 32 · 48 · 48 · 48 (`page/card-set/heading-gap-extra`). Quello griglia → CTA sì.

**Restano cinque pagine e dodici fasce**: `comunicati` 3 · `sub-investitori` 1 (il grafico) ·
`sub-sostenibilita` 2 (una solo da lg) · `foglia-comunicati` 1 · `foglia-customerexp` 6.

## 18/09 — `comunicati` chiusa, e la page riordinata in sezioni

**Due cose chieste dall'utente, fatte per prime.** La page «Pagine del kit» è ora divisa in
tre sezioni — «Home e sub-home», «Foglie», «Liste e strutturali» — con 100 fra le tele, 400
fra le pagine, 800 fra le sezioni e 200 di margine interno. E i sei frame di **`footer` sono
usciti dalle pagine**: non è un esempio di pagina, quindi sono su «WIP - Showcase» in una
sezione «Collaudo del footer alle sei tele». Non li ho cancellati: il collaudo del footer
serve, ma sta con i componenti, non con le pagine.

**`comunicati`**, tre fasce per sei tele. Anatomia completa in
`scratchpad/fase3/corpo-comunicati.md`.

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| fascia 1 — ricerca e filtri | **0** | **0** | **0** | **0** | **0** | **0** |
| fascia 2 — pannello dei filtri | **0** | **0** | **0** | **0** | **0** | **0** |
| fascia 3 — elenco per mese | −2,88 | −2,13 | −1,94 | −1,75 | −1,56 | −1,38 |
| **pagina** | −3,47 | −2,31 | −1,73 | −1,55 | −1,36 | −1,17 |

**Quattro difetti di `comp-card-simple-text`, trovati misurando e corretti.**

1. Le **pillole dentro lo slot del tag erano `ABSOLUTE`** sulle quattro varianti
   `elevation=none`: lo slot restava 44×33 anche a `HUG` con padding 0, e la `meta` faceva 33
   invece di 24. Sulle `elevation=default` erano già in flusso — per questo le card di
   `foglia-educazione-finanziaria` tornavano e queste no.
2. Lo **stesso slot aveva padding 16** su due varianti su tre.
3. L'**abstract aveva `maxLines: 5` con troncamento**, e nel kit non c'è un solo `line-clamp`
   in tutto il CSS: a 351 l'abstract della prima card fa **8** righe. Erano −76,5 su una card
   sola. Tolto; sugli altri 59 frame non si è mosso niente.
4. Il **footer della card aveva una sola direzione**. Il kit ne ha due — colonna (fef,
   caroselli) e riga (qui) — e `layoutMode` non si sovrascrive su un figlio di istanza.
   Nuovo asse **`cta-direction = vertical | horizontal`**, sei varianti, con lo stacco in riga
   legato a `comp-card/cta-row-gap` (8 a xs, 24 da sm).

**Lezione sui pavimenti.** Per i tre filtri `col-md-4` avevo messo un pavimento a 192: a sm ne
stavano **due** per riga invece di una. Il pavimento dovrebbe stare sopra 246 e sotto 216
insieme — finestra vuota. **Un pavimento serve solo per il salto da una a due colonne**; per il
salto da una a tre serve una variabile per modo che sotto la soglia valga tutta la riga
(`page/body-column/md-4`).

**Tre variabili nuove**: `page/body-column/lg-10-offset-1` (il campo di ricerca),
`page/body-column/md-4` (i tre filtri) e `comp-card/cta-row-gap`. Rimossa
`BS/three-columns/stack-floor`, che era rimasta senza consumatori.

**Restano quattro pagine e nove fasce**: `sub-investitori` 1 (il grafico) ·
`sub-sostenibilita` 2 (una solo da lg) · `foglia-comunicati` 1 · `foglia-customerexp` 6.
La prossima naturale è `foglia-comunicati`, che è una fascia sola e riusa le card appena
sistemate.

---

## 18/09 — `foglia-comunicati` chiusa (la fascia della tabella)

Una fascia sola, ma la più lunga del kit: **quattro colonne impilate** senza stacco, ognuna una
`section` interna col proprio margine sotto (32 a xs/sm, 48 da md — è `page/section-gap`, non
serviva un token nuovo). Anatomia completa in
`scratchpad/fase3/corpo-foglia-comunicati.md`.

**La tabella.** Le colonne del kit non sono uguali (`table-layout: auto`) e in Figma quattro
figli a `FILL` si dividono lo spazio in parti uguali. Ho provato a forzarle:
`setBoundVariable('width')` e `resize()` su una cella **dentro l'istanza** passano senza errore
e non cambiano niente. Su indicazione dell'utente sono andato a leggere Poste.it
(`DIARIO.md:16162`), dove la stessa cosa era già stata chiusa: *l'unico carrier è una variabile
per modo legata alla `width` della cella su una main dedicata*. Due main nuove su
«Componenti ⚙️» — `.atom-table-heading` e `.atom-table-row — foglia-comunicati (colonne non
uguali)` — con le quattro celle `FIXED` legate a `page/figure-table/col-1..4`. Le sei righe da
53 con `itemSpacing: -1` chiudono a **529 · 502 · 394 · 313 · 313 · 313**: esatte a tutte e sei
le tele, thead compreso. A 375 la tabella è 445,19 dentro una colonna di 351 e sborda, come il
kit (`table-responsive`).

Un giro perso: la prima main della riga l'avevo clonata da `has-separator=false`, che è alta
**51** e non 53 — la differenza non è un padding, è il bordo condiviso. Si clona dalla variante
col separatore e si rilegge l'altezza della *main*.

**Tre trappole nuove.**

- **Il pallino dell'elenco di Figma sta dentro il TEXT.** Con `paddingLeft: 24` sulla `ul` (il
  `padding-left` del kit) al testo ne mancano altri 24 e una voce del calendario va a capo in
  più: 320 invece di 296. Si lascia `paddingLeft: 0`.
- **`.content + .content h3` porta `padding-top: 1rem`.** È per questo che il primo titolo della
  pila di note è 20,7969 e tutti gli altri 36,7969.
- **`order-md-*` è un cambio d'ordine, e Figma non lo fa per modo.** L'intestazione del
  comunicato è caption · h1 · share sotto md e caption · share · h1 da md, con margini diversi
  (`mt-3` contro `mt-md-n5`, che fa valere la share 54 invece di 6). Il clone da lg portava
  l'ordine di lg: −41,63 a 375. Si riordinano i figli nei due frame xs e sm.

**Cinque variabili nuove**: `page/figure-table/width` e `page/figure-table/col-1..4`.

**Collaudo**: fascia da **+6,69** a **+7,70**, pagina da **+5,88** a **+7,91**. Tutto lo scarto è
l'arrotondamento per eccesso della scatola dei TEXT (dieci capoversi di prosa, cinque titoli h5,
una figcaption); nessun addendo sbagliato.

**Restano tre pagine e nove fasce**: `sub-investitori` 1 (il grafico) · `sub-sostenibilita` 2
(la 4 solo da lg) · `foglia-customerexp` 6 (fasce 3, 4, 6, 7, 8, 9). Più la barra a pillole di
`index`, che resta segnaposto su tutte e sei le tele finché non c'è una decisione (CODA 4.29).

---

## 18/09 — `sub-sostenibilita` chiusa

Due fasce: la terza (citazione centrata) su sei tele, la quarta (carosello 06 in modo griglia)
da lg in su.

**Fascia 3** — `col-12 col-lg-8 offset-lg-2`: intestazione centrata con separatore, `.content.lead`
a 20/140 % e la `figure` col blockquote, già fatta per `foglia-manager` e clonata da lì. La
colonna usa `page/body-column/lg-8-offset-2`, che esisteva già (351 · 516 · 696 · 616 · 736 · 856).
Lead e citazione chiudono **esatti** a tutte e sei le tele; lo scarto è solo l'intestazione
(84 contro 84,4063): **−0,41**, e −0,81 a 375 dove il titolo va su due righe.

**Fascia 4** — da 992 il carosello 06 diventa una **griglia 3 × 3** (`slidesPerView: 3`,
`grid.rows: 3`, otto card: 3 + 3 + 2, l'ultima riga centrata). Non serviva un modulo nuovo: la
griglia sta **dentro lo slot `cards`** di `mod-cardset-carousel`, un frame verticale con tre righe
orizzontali e le card `FIXED` legate a `mod-cardset/carousel/slide-width/track-inset/1-2-3-3`
(296 · 292,66 · 342,66 da lg). Il modulo tiene la sua geometria di traccia e il suo +44 da xl.
Il clone fra tele non ha perso il contenuto dello slot, perché la variante `slides` qui non è
guidata da una variabile — la trappola vale per il cambio di variante *guidato*, non per il clone.
Tutte e tre le tele a **−1,62** (intestazione −0,41 più tre righe di card a −0,41).

**Un difetto di contenuto trovato rileggendo, non misurando.** Il titolo della fascia 4 era
«1,1 mld» — il numero della card — invece di «I numeri di Poste Italiane», su tutte e tre le tele
già composte. Due frasi da una riga: stessa altezza, collaudo invariato. Corretto su tutte e
quattro. Prima di chiudere una fascia vanno rilette le `componentProperties`, non solo i numeri.

**Collaudo**: pagina da **−1,69** a **−3,34** sulle sei tele, zero segnaposto.

**Restano due pagine e sette fasce**: `foglia-customerexp` 6 (fasce 3, 4, 6, 7, 8, 9) e la barra
a pillole di `index`, ferma sulla decisione della CODA 4.29.

---

## 18/09 — `foglia-customerexp` chiusa: le dieci pagine del kit sono composte

Sei fasce in una volta, e sono le più varie del kit.

- **Fascia 3** — prosa lunga con h2/h3/h4, paragrafi e due elenchi. La regola che la governa è
  `.content h3:not(:first-child) { padding-top: 3rem }`, che diventa `1rem` quando il titolo apre
  un `.content` che ne segue un altro: 48 dentro il blocco, 16 all'inizio del successivo.
  +8,30 … +10,42, tutto arrotondamento per TEXT.
- **Fascia 4** — la tabella del Consiglio di Amministrazione, **cinque** colonne non uguali.
  Seconda tabella, seconda coppia di main dedicate, sei variabili nuove `page/figure-table-cda/*`.
  Le due colonne con le icone check/close sono **INSTANCE_SWAP**: dentro un'istanza non si
  aggiungono né si tolgono figli, quindi l'icona deve stare sulla main e l'istanza sceglie quale.
  **+0,22 … +0,63** a tutte e sei le tele, con le righe della tabella esatte a ogni larghezza.
- **Fascia 6** — due `card-icon` in `col-md-6` dentro `col-lg-8 offset-lg-2`. Il pavimento
  `mod-lancio/col-min-width` è stato rinominato **`page/two-columns/stack-floor-in-column`**:
  ora serve due contesti e il valore (280) sta nell'intersezione delle due finestre.
- **Fascia 7** — prosa, un `ul.list-file` e due blocchi di note. Nel kit l'icona del file sta
  **fuori** dalla scatola della voce: la `ul` rientra di 28, la `li` sta a +28 e il `::before` da 24
  è a −32 dalla voce.
- **Fascia 8** — `module-display.concept-photo`: **non esiste in library**, né fra i `mod-*` né fra
  gli atomi. Composta a mano (foto a tutta larghezza, titolo in colonna, cerchio da 168 con
  l'icona ricreata da SVG): **zero esatto** a tutte e sei le tele.
- **Fascia 9** — due `.content.fs-base`: **zero esatto** a tutte e sei.

**Una trappola nuova che vale la pena ricordare.** La cella di tabella in Figma si addebita
**due** bordi dove il `border-collapse` del browser ne condivide uno. Su una colonna stretta
(75,16) il testo aveva 49,16 invece di 51,16 e «Indip.» — che in Figma misura 50 — andava a capo:
l'intestazione faceva 80 invece di 53 e la fascia era **+27** a xs e sm. Si compensa sulla cella
(padding orizzontale a 10 sulle due colonne strette), non sul token: `strokesIncludedInLayout`
non si tocca, perché è quello a dare i 53 di altezza.

**Stato della fase 3**: dieci pagine su dieci, sessanta frame, un solo segnaposto rimasto — la
barra a pillole di `index`, ferma sulla decisione della CODA 4.29.

| pagina | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| index | −5,25 | −4,13 | −3,28 | −2,23 | −2,47 | −2,14 |
| sub-investitori | v. 4.139 | | | | | |
| sub-sostenibilita | −2,52 | −2,54 | −1,69 | −3,34 | −3,16 | −2,97 |
| foglia-customerexp | +12,32 | +5,39 | −18,22 | +12,55 | +13,53 | +13,98 |
| foglia-manager | −0,19 | −0,18 | +0,42 | +0,42 | +0,42 | +0,42 |
| foglia-educazione-finanziaria | −3,53 | −1,16 | −2,39 | −3,28 | −1,64 | −0,98 |
| foglia-comunicati | +6,48 | +5,88 | +7,23 | +7,91 | +7,91 | +7,78 |
| comunicati | −3,47 | −2,31 | −1,73 | −1,55 | −1,36 | −1,17 |
| menu | −0,19 | −0,18 | +0,42 | +0,42 | +0,42 | +0,42 |

**Restano aperti due scarti pre-esistenti su `foglia-customerexp`**: la fascia 1 a sm e md
(−32,59 e −31,78, il rapporto della foto della CODA 4.57) e la fascia 5 a sm (+26,23). Nessuno
dei due nasce dalle fasce composte adesso.

---

## 18/09 — le due fasce aperte di `foglia-customerexp`

**Fascia 5 (+26,23 a sm) era interlettera, e la lezione vale per tutto il progetto.**
Il kit ha **quattro** regimi di `letter-spacing`, non uno:

| dove | kit | library |
|---|---|---|
| prosa di `.content` (nessuna classe di dimensione) | `normal` → **0** | `body/*` = 0,3 % ✗ |
| `.fs-base` · `.fs-default` · `.fs-small` · `.fs-extrasmall` | 0,048 · 0,054 · 0,042 · 0,036 px = **0,3 %** | 0,3 % ✓ |
| `.figure-description` · `.figure-extra` | **0,14px** (0,78 % a 18) | — |
| `.caption` | 0,16px a 16 = **1 %** | `label/caption` = 1 % ✓ |

Gli stili `body/*` della library non sono sbagliati: sono la codifica fedele delle utility
`.fs-*`. Sono applicati al posto sbagliato quando il blocco è prosa semplice. E l'interlettera
**sopravvive allo stacco dello stile**: i TEXT composti nelle sessioni precedenti avevano
ricevuto `body/body-default` e poi un `fontSize`/`lineHeight` crudo, che stacca lo stile ma
lascia lo 0,3 %.

Portati a zero i **42** TEXT di prosa a 18 composti a mano e a 0,14px i **12** delle didascalie
di figura. Un paragrafo al limite tornava: 126 invece di 100,75. **Fascia 5 da +26,23 a +1,23**,
e nessun'altra fascia si è mossa in peggio.

**Fascia 1 (−32,59 a sm, −31,78 a md): la diagnosi della CODA 4.57 era sbagliata.**
Non è il rapporto della foto. La foto di Figma combacia al centesimo con quella del kit su
**entrambe** le pagine che usano `module-intro-boxed-02` (540 × 290,1875 a 744 · 720 × 309 a
834). I 32 stanno nel `.picture-wrap`, che su `foglia-customerexp` è alto 322,1875 e 341 mentre
su `sub-sostenibilita` è **esattamente l'immagine** — con la stessa riga di include, lo stesso
CSS, lo stesso `<head>` e gli stessi valori calcolati su `.picture-wrap`, `<picture>` e `img`.
È la line box di un `<picture>` inline con `vertical-align: middle`, e dipende dalla **pagina**,
non dal blocco.

Non c'è niente da riprodurre in library: un componente non può essere 32 più alto perché sotto
c'è altro contenuto. Segnalato al kit (`SEGNALAZIONI-KIT.md` §20) e CODA 4.57 chiusa con la
diagnosi corretta. Lo scarto resta, e ora è **attribuito**.

**Censimento dopo il giro** (contro i valori veri del kit, riletti alle sei tele):

| pagina | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| index | −5,25 | −4,13 | −3,28 | −2,23 | −2,47 | −2,14 |
| sub-sostenibilita | −2,52 | −2,54 | −1,69 | −3,34 | −3,16 | −2,97 |
| foglia-customerexp | +12,32 | −19,61 | −18,22 | +12,55 | +13,53 | +13,98 |
| foglia-manager | +0,24 | +0,38 | +0,73 | +1,36 | +0,73 | +0,42 |
| foglia-educazione-finanziaria | −3,53 | −1,16 | −2,39 | −3,28 | −1,64 | −0,98 |
| foglia-comunicati | +6,48 | +5,88 | +7,23 | +7,91 | +7,91 | +7,78 |
| comunicati | −3,47 | −2,31 | −1,73 | −1,55 | −1,36 | −1,17 |
| menu | +0,24 | +0,38 | +0,73 | +1,36 | +0,73 | +0,42 |

A sm e md `foglia-customerexp` porta i −32 della §20; togliendoli chiuderebbe a +12,98 e +13,56,
in linea con le altre tele.

## 18/09 — Verifica visiva contro il kit (primo giro completo)

Il collaudo delle altezze era in ordine, la verifica **visiva** no. Metodo: scatti del kit a
scala 1 (`scatta_pagine.mjs --larghezze=375,744,834,1024,1280,1920`, in
`scratchpad/kit-render/`) contro export dei frame Figma alla stessa scala (`get_screenshot`
con `maxDimension` = altezza del frame, in `scratchpad/figma-render/`), affiancati per fascia.
Diario completo in **`scratchpad/fase3/verifica-visiva.md`**; le lezioni in CODA 4.148–4.163.

**Chiuso (17 voci).** In sintesi:

- **`comp-card-portrait`**: il link col nome del kit («Elisabetta Rossi →») era nascosto e in
  cima alla card c'era un bottone-icona che il kit non ha lì. Padding 32 → 16, `minHeight: 113`
  rimosso (la banda rendeva 113 invece di 102 **senza che l'altezza di pagina lo mostrasse**,
  perché la card è a rapporto bloccato), `has-top-cta` per tenere il bottone come opzione.
- **`.atom-intro-photo-element`**: i controlli del carosello erano sempre visibili con
  `is-carousel` dichiarata e non puntata; il secondo CTA era acceso dove il kit ne ha uno; il
  rack (logo Top Employers + testo + freccia) era spento, e la booleana non era puntata su 4
  varianti su 7. Rack ora legato a `comp-intro/card-overlay/width` e ancorato a 24 dal bordo
  destro del container: 20,5 · 207 · 433 · 648 · 866 · 1276, come il kit.
- **Il modo `Layout` appuntato a lg** su sei istanze dell'intro teneva il `container` a 960
  invece di 1140 e 1320 a xl e xxl. Trovate con un censimento di *tutti* i nodi che appuntano
  un modo diverso da quello della pagina: gli altri 48 frame sono puliti.
- **60 titoli di fascia** portati da `heading/heading-2` (Bold 700) a `heading/heading-2-medium`
  (500), che è quello che il kit rende. **69 `p` di card** portati a interlettera zero
  (`.card-text` rende `letter-spacing: normal`). Insieme valevano una riga in più su quattro
  fasce.
- **29 slot di carosello** riportati al numero di slide che il kit mostra: a `index` fascia 7
  la fila era centrata e la prima card partiva a −436 dal bordo dello slot.
- **156 icone di CTA** corrette dopo un censimento etichetta → icona estratto dal kit, e le
  frecce dei caroselli riportate da chevron a frecce.
- **63 scatole immagine** vuote riempite col segnaposto 16:9 della library; **fondo dei 54
  frame** legato a `colors/neutral/99` (#FDFDFD, come il `body`); **footer**: badge webranking
  caricato dal kit, YouTube rimesso prima di Instagram, pastiglia YouTube della variante md
  sostituita.

**Altezze: nessuna regressione.** Tutti e 54 i frame tornano allo scarto di prima del giro, e
`comunicati @375` migliora da −3,47 a −1,47. I nomi dei frame sono riallineati ai numeri letti
dal vivo. ⚠ Due volte durante il giro i numeri sono sembrati peggiorare di 50–325: erano
**altezze latch**. La lezione operativa (CODA 4.163) è che dopo ogni lotto di mutazioni su
istanze va passato il rastrello forte — riscrivere `characters` sui TEXT a segmento unico, non
riassegnare `textAutoResize` — e poi ri-censire.

**Resta aperto** (elenco in `verifica-visiva.md`):
1. **Barra federata del header**: da md il kit mostra cinque voci (Privati · Business · Premium ·
   Chi siamo · TG Poste); in Figma il frame `extended` esiste ma è nascosto e si vede sempre
   «I nostri siti ⌄». Vale su tutti e 54 i frame, e chiede di scegliere fra le due forme alla
   soglia md.
2. **PST** della barra federata: il kit scrive `PST 9,12€ +1,46`, Figma `17,89€ +0,12%`.
3. **Barra a pillole e barra a tab di `index`**: manca il componente (la prima è la CODA 4.29).
4. Minori: il CTA della fascia 4 di `index` (link con freccia davanti, non pastiglia), il
   doppio spazio di «© Poste Italiane 2026», il fill del `.card-body` di `card-portrait`
   (0,8 bianco nel kit contro 0,88 di un neutro legato in Figma), e il refuso del kit
   «COMUMNICATI STAMPA» nella caption della fascia 3 di `foglia-comunicati`.

### 18/09, seguito — barra federata del header chiusa

Restava il difetto più visibile: la barra federata mostrava sempre «I nostri siti ⌄» invece
delle cinque voci che il kit dà da md (`Privati` attivo · Business · Premium · Chi siamo ·
logo TG Poste), e il PST diceva `17,89€ +0,12%` invece di `9,12€ +1,46`.

Il frame `extended` c'era, con le voci giuste dentro, ma era spento da **due** cose: il
`visible = false` sul componente e — quella che ha richiesto mezza giornata di diagnosi — un
**override su `visible` dentro `mod-header`**, che vince su qualunque binding o proprietà messa
sul componente sotto. Si legge con `instance.overrides`; nessuna ispezione del componente lo
mostra. È la CODA 4.164.

Chiusa con due booleane sul set (`has-fedbar-extended`, `has-fedbar-collapsed`) puntate ai due
frame, `resetOverrides()` sulle due istanze dentro `mod-header`, e sulle 54 istanze di pagina le
booleane legate come **alias di variabile** a `BS/is-md-up` / `BS/is-below-md` — tre booleane
nuove nella collection `Responsive`, con `BS/is-lg-up` per il PST. Una sola variante serve tutte
e sei le tele; l'altezza del header non si muove (96 · 96 · 108 · 108 · 108 · 108) e nessuna
pagina cambia altezza.

Due trappole pagate qui e messe in CLAUDE.md: **scrivere `visible` cancella il binding di
variabile** (prima il valore statico, poi il legame), e il binding conta solo se il valore
statico è `true`.

**Aperto adesso** (in `verifica-visiva.md`): la barra a pillole e la barra a tab di `index`
(manca il componente; la prima è la CODA 4.29), il CTA della fascia 4 di `index`, il doppio
spazio di «© Poste Italiane 2026», il fill del `.card-body` di `card-portrait`, e due divergenze
dichiarate verso il kit — il refuso «COMUMNICATI STAMPA» (§21) e l'icona del cambio lingua (§22).

## 18/09, seguito — interlettera alla radice e icona del cambio lingua

Due decisioni dell'utente eseguite.

**Interlettera → `utility/fs-*`.** Il kit dichiara `letter-spacing: 0.3 %` solo sulle quattro
utility `.fs-default` · `.fs-base` · `.fs-small` · `.fs-extrasmall`; tutto il resto rende
`normal`. Gli stili pubblicati `body/*` invece la portavano addosso, e da lì venivano le quattro
correzioni puntuali della CODA 4.147 e 4.158 — quattro sintomi di una causa sola. Chiusa alla
radice: quattro stili nuovi **`utility/fs-default` · `utility/fs-base` · `utility/fs-small` ·
`utility/fs-extrasmall`** (geometria clonata da `body/body-default` · `body-small` ·
`body-extrasmall` · `body-note`, interlettera 0,3 %, con descrizione); interlettera **azzerata**
sui 12 stili `body/*`, con una nota in coda a ciascuna descrizione; `utility/fs-*` applicato ai
**200** TEXT che il markup del kit mette davvero dentro un elemento `.fs-*`.

Un errore mio nello stesso giro, pagato e corretto: i 36 titoli dentro i blocchi
`.content.fs-base` li avevo puntati a `utility/fs-base`, ma **una classe `.fs-*` dichiara solo
dimensione e interlettera** — peso e interlinea restano dell'elemento. Il titolo passava da
Semi Bold 130 % a Regular 150 % e `foglia-comunicati` peggiorava da ~+6 a ~+23 per tela. Rimesso
`heading/heading-5` e scritto `letterSpacing` sul nodo. Dopo il rastrello la pagina chiude
**meglio** di prima: +3,48 · +2,88 · +4,23 · +4,91 · +4,91 · +4,78 (era +6,48 … +7,91); le altre
48 tavole invariate al centesimo.

**Icona del link «English».** Il kit usa `042a-panorama-m`, non il globo `083-language` che
c'era in Figma. Decisione: si rispecchia il kit — il criterio è la fedeltà di resa, e la
stranezza del glifo resta una segnalazione (§22), non una licenza. L'icona sul componente è
`dettaglio/000a-placeholder-c` e il globo era uno **scambio per istanza**: corretti il percorso
sul componente e i 54 nodi di pagina con `swapComponent`. 54 su 54, zero variazione di altezza.

**Altre due decisioni prese con l'utente**: le due barre di `index` si costruiscono **adesso**
entrambe (tab della fascia 8 e pillole della fascia 2); il branch «1709» **non** si aggiorna dal
main e non si prepara nessun merge.

**Aperto adesso** (in `verifica-visiva.md`): le due barre di `index` (in corso), il CTA della
fascia 4 di `index`, il doppio spazio di «© Poste Italiane 2026», il fill del `.card-body` di
`card-portrait`, il `textCase` dei titoli `.content.fs-base` (il kit li rende maiuscoli), e due
divergenze dichiarate verso il kit — il refuso «COMUMNICATI STAMPA» (§21) e il glifo del cambio
lingua (§22, ora rispecchiato).

## 18/09, seguito — le due barre di `index`

Decisione dell'utente: **entrambe adesso**. Fatte, e con loro sulla page «Pagine del kit» non
resta **nessun** frame «DA COMPORRE»: le dieci pagine sono composte per intero da istanze.

**Barra a tab (sopra la fascia 8).** Il componente c'era già — `.atom-nav-tabs`, gap 48 fino a
md e 60 da lg, altezza etichetta + 16 (52 · 52 · 58 · 58 · 58 · 58). Messa in un involucro coi
rientri legati a `BS/container/inset-x` e `clipsContent` (nel kit la barra sborda e scorre: 773
di contenuto in 351 a xs), tre voci col testo del kit e la quarta spenta. In Figma la fascia 8
portava **34 di `paddingTop`** come segnaposto e un carosello **24 più alto** del `.tab-content`:
due errori che si compensavano, quindi la fascia misurava esatta e il collaudo non vedeva niente.
Ora il totale non si muove di un centesimo e lo spacchettamento è quello del kit: barra 52/58 e
`.tab-content` **816 · 734 · 750 · 672 · 692 · 516**.

Difetto trovato per strada su `.atom-intestazione-tab-item`: `has-dropdown` era puntata al nodo
`dropdown` su **3 varianti su 8** — sulle altre cinque il chevron era `visible: true` senza
riferimento, quindi si vedeva sempre e la voce era 179 invece di 151. Cablata su tutte.

**Barra a pillole (fascia 2).** Nuovo `.atom-list-toggle`: quattro `comp-standard-button` a
`size=sm` (la prima `primary` con l'icona, le altre tre `secondary` senza), alto **56,4531** fino
a sm e **60,3594** da md (`atom-list-toggle/padding-bottom`). Il CSS dichiara due cose che non
rende: il `gap: 8` è inerte perché la `ul` è `display: block` (lo stacco vero è il glifo spazio,
6,7656 a 24px e 7,8906 a 28px → `atom-list-toggle/item-gap`) e il centraggio viene da
`text-align: center`, non da `justify-content` (che vale `normal`). La prima pillola cade a
13 · 115 · 119,66 · 214,66 · 342,66 · 662,66 contro 13 · 115 · 120,27 · 215,27 · 343,27 · 663,27:
esatta sotto md, −0,61 da md (la larghezza in più dei bottoni della library). Sotto md la fila
sborda e il browser la incolla a sinistra: istanze xs e sm a `primaryAxisAlignItems: MIN`.
L'icona attiva è un SVG scritto dentro l'HTML — nello `sprite.svg` (100 simboli) non c'è un
grafico: ricreata come componente locale `icon-inline/000-bar-chart-m` dal path del kit e usata
come valore dell'`INSTANCE_SWAP`. Segnalata al kit (§23).

**Stato del collaudo dopo il giro** (rastrello su 3955 TEXT, zero frame mossi): `index`
−5,25 · −4,13 · −3,28 · −2,23 · −2,47 · −2,14 · `sub-sostenibilita` −1,69 … −3,34 ·
`foglia-comunicati` +2,88 … +4,91 (i nomi dei sei frame erano rimasti indietro di 3 dal giro
dell'interlettera: riallineati) · `comunicati` −1,17 … −3,47 · `fef` −0,98 … −3,53 ·
`foglia-manager` e `menu` ±0,42 … +1,36 · `foglia-customerexp` +12,32 … +13,98 ·
`sub-investitori` fuori scala per la decisione su `mod-infografica` (CODA 4.139).

**Aperto adesso** (in `verifica-visiva.md`): il CTA della fascia 4 di `index` (nel kit la freccia
sta **prima** del testo, in Figma è una pastiglia bianca con la freccia dopo), il doppio spazio di
«© Poste Italiane 2026», il fill del `.card-body` di `card-portrait`, il `textCase` dei titoli
`.content.fs-base` (il kit li rende maiuscoli), e le due divergenze dichiarate verso il kit
(§21 il refuso «COMUMNICATI STAMPA», §22 il glifo del cambio lingua, ora rispecchiato).

## 18/09, seguito — lato delle icone dei CTA e copyright del footer

Le due voci che restavano dal giro visivo, chiuse senza muovere un'altezza.

**Lato dell'icona.** Il difetto notato sulla fascia 4 di `index` non era isolato — e non è una
regola per etichetta: nel kit «Approfondisci» è 19 volte *trailing* e 5 *leading*, «Scopri di
più» 41 *leading* e 3 *trailing*. Un censimento per etichetta decide **solo dove il kit è
unanime**, e lì decide: confrontate le 20 etichette delle dieci pagine risolte con gli **855**
bottoni dei 54 frame, 9 concordi e **36 sbagliate** (18 `Contratti trasparenti`, 18
`Lorem ipsum`) — corrette su `index`, `sub-sostenibilita`, `foglia-customerexp` e
`foglia-educazione-finanziaria`, larghezza invariata. Correzione a un mio appunto: la fascia 4
non era «una pastiglia bianca», il tipo era già `primary-accent` (il giallo `#EEDC00`); sbagliato
era solo il lato. E i 182 bottoni che leggono «Button label» hanno `show-label = false`: sono le
frecce dei caroselli e del rail, non un difetto di contenuto.

**Copyright.** Nel kit è un solo `span.text-nowrap` largo 164,875; in Figma erano due TEXT con
`itemSpacing 8` invece di uno spazio (169). Uniti sulle due varianti di `comp-footer-bottom` →
165. Sul componente non bastava: tutte e 54 le istanze portavano un **override di testo** su quel
nodo, riscritte una per una.

**Resta aperto**: il fill del `.card-body` di `card-portrait` (il kit dichiara
`rgba(255,255,255,0.8)`, Figma un neutro legato con opacità 0,88 — da decidere se toccare un
colore legato della library) e il `textCase` dei titoli `.content.fs-base` (il kit li rende
maiuscoli). Più le due divergenze dichiarate verso il kit (§21, §22) e la nuova §23.

## 18/09, seguito — i titoli maiuscoli di `foglia-comunicati`

Ultima voce del giro visivo che si poteva chiudere senza una decisione. Il kit marca cinque
intestazioni `h5.text-uppercase` dentro blocchi `.content.fs-base` (le uniche maiuscole di tutto
il kit) e le rende 16 · Semi Bold · 20,7969 per riga (130 %) · interlettera 0,048 px · MAIUSCOLO.
In Figma i 30 nodi (cinque per sei tele) erano `textCase: ORIGINAL`.

Provato prima con `heading/heading-5` più `textCase` come override, e la prova ha allargato una
trappola nota: **qualunque** scrittura di livello range dopo `setTextStyleIdAsync` stacca lo
stile — non solo `fontSize` e `lineHeight` (CODA 4.155) ma anche `letterSpacing` e `textCase`.
Quando la combinazione che il kit rende non sta nella scala pubblicata, il portatore deve essere
uno **stile**: creato `heading/heading-5-uppercase` con i quattro valori insieme e applicato da
solo. Legame verificato in una chiamata separata, altezza invariata alle sei tele.
Gli stili di testo della library passano a 58 (39 pubblici).

**Resta aperto, e chiede una decisione**: il fill del `.card-body` di `card-portrait` — il kit
dichiara `rgba(255,255,255,0.8)`, Figma un neutro chiarissimo legato a variabile con opacità
0,88. Toccarlo vuol dire cambiare un colore **legato** della library, che serve anche altrove.

## 18/09, seguito — la fascia chiara di `card-portrait`, e il giro visivo è chiuso

Era l'ultima voce aperta, e l'avevo lasciata aperta per il motivo sbagliato: temevo di toccare un
colore condiviso della library. Il censimento dei consumatori dice il contrario.

Il kit dichiara `.card.card-portrait .card-overlay .card-body { background-color:
rgba(255,255,255,0.8) }` (core.css:17772), letterale e **senza override `[data-bs-theme=dark]`**,
perché la fascia sta sopra una fotografia. In Figma il frame era legato a
`comp-card/surface/background-transparent` (collection `Theme`), che valeva **#FAFCFE a 0,88** in
light e **#0D1D3D a 0,88** in dark: nessuno dei due ha un'ancora nel kit. I consumatori di quel
token sono **sei**, tutti il frame `row` di `comp-card-portrait`, malgrado nome e descrizione
generici («Transparent card background for ghost cards»). Con un consumatore solo il valore
sbagliato sta nel token: portato a bianco 0,8 in entrambi i modi, con la descrizione che spiega
perché i due modi coincidono e dove andrebbe una regola di dark se il kit la aggiungesse. Il nome
storico resta: rinominare un token pubblicato è un rischio che non compra niente.

Verificato in una chiamata separata: sei varianti e tutte le istanze di pagina rendono
`255,255,255 / 0,8` col legame intatto, fascia a **102** come il kit, nessun override di fill per
istanza. Lo stato hover del kit (`rgba(255,255,255,0.9019607843)` = `colors/white/100-alpha-90`,
che la library ha già) non è modellato perché `comp-card-portrait` non ha un asse di stato:
nominato, non chiuso. Rastrello su 3901 TEXT, zero frame mossi.

**Il giro di verifica visiva è chiuso**: nessuna voce resta in `verifica-visiva.md`. Le 54 tavole
stanno 11 entro ±1 e 41 entro ±5; il massimo scarto (230,57) è la fascia 3 di `sub-investitori`,
fuori scala per la decisione dell'utente su `mod-infografica` (CODA 4.139). Restano dichiarate e
volute le tre divergenze verso il kit di `SEGNALAZIONI-KIT.md` (§21, §22, §23).

## 18/09, seguito — quattro decisioni e il documento per il team del kit

Chiuso il giro visivo, l'utente ha deciso il seguito.

1. **Prossimo blocco: le vetrine.** Le 17 `docs/ui-*.shtml` e i 47 provini: ogni famiglia di
   componenti misurata contro il suo provino invece che di riflesso attraverso le pagine. È il
   passo che l'ordine di lavoro del 17/09 prevedeva («fondamenta → famiglie contro le vetrine →
   pagine») e che abbiamo scavalcato andando dritti alle pagine.
2. **Code Connect: il markup del kit.** Quando ci arriveremo, l'esempio dei 53 file
   `code-connect/*.figma.ts` deve essere l'HTML con le classi Bootstrap vere, non il JSX di un
   `corporate-ui` inventato. ⚠ Quei file sono fermi al 16/09: puntano ai node-id del **main**,
   non del branch, e da allora componenti, assi e proprietà sono cambiati. Vanno rifatti, non
   ritoccati.
3. **Segnalazioni: un documento solo.** Fatto: `SEGNALAZIONI-KIT-CONSEGNA.md`, 24 rilievi
   riordinati per gravità in sei gruppi, ognuno col file e la riga, cosa rende e cosa dovrebbe
   rendere. `SEGNALAZIONI-KIT.md` resta il diario di bordo; il nuovo file è quello che si manda.
4. **Debito minuto: chiudo in autonomia.** Correggo tutto ciò che ha una risposta univoca nel
   kit e riporto l'elenco; mi fermo a chiedere solo dove il kit non decide.

**Il debito che resta da chiudere in autonomia** (CODA): il bordo delle voci del menu
contestuale, 2 invece di 3 (4.110) · i due scarti diagnosticati come «metrica del font» prima
che scoprissi il rastrello, da rimisurare (4.75, 4.98) · il rapporto bloccato a 375 su
`.atom-intro-photo-element`, `.atom-PST-card`, `.atom-visual-accent-element` (4.44) · le
pulizie di nome e di slot (4.19, 4.20, 4.35, 4.45) · e la 4.64, che chiede di modellare la
griglia del carosello 06 quando la griglia c'è già: è solo da chiudere.

**Le ~12 voci che restano tue** sono elencate in CODA: `.comp-pill-button` ritirato ma non
cancellato (4.7), le righe alternate della tabella (4.26), gli assi senza àncora di
`.atom-v-steps-indicator` (4.23), il ritmo della gallery (4.30), `mod-visual-accent` (4.14), il
campo data (4.21), `figure:has(.blockquote)` (4.109), i rapporti 21:9 e 21:5 (4.5), la forma
solo-icona del bottone (4.11).

---

## 19/09 — la page «Template»

**Cosa c'era.** Sul branch la page `4490:7288` era **vuota**. Sul main la stessa page ha cinque
sezioni — `Template - Layout default`, `…con spalla sx`, `…con spalla dx`, `Modale`,
`Focus intro` — ognuna con sei telai chiamati `area-top` / `area-contenuti` / `area-footer`,
sulla **vecchia** serie di tele (414 · 744 · 834 · 1024 · 1368 · 1728) e piene di istanze.

**Cosa ho costruito.** Tre sezioni, sei telai ciascuna, alle tele di progetto
(375 · 744 · 834 · 1024 · 1280 · 1920). Telai **vuoti**: nessuna istanza, solo la struttura
che il CMS compone, col vocabolario dei RU preso dal main.

```
tela            FIXED su BS/viewport/default-width, modo Responsive appuntato,
│               fondo body/background/default
├── area-top
│   ├── sez-header        vuoto — mod-header
│   └── sez-intro         vuoto — mod-intro-*
├── area-contenuti        gap = page/section-gap
│   ├── sez-principale
│   │   └── container     FIXED su BS/container/default-width, padding x 12
│   │       └── col-12    vuoto — qui vanno i moduli
│   └── sez-prefooter     stessa griglia
└── area-footer
    └── sez-footer        vuoto — mod-footer
```

**La spalla, senza varianti.** Nel kit è `.row.gx-lg-6` con `.col.col-12.col-lg-4` e
`.col.col-lg-8`: si impilano sotto lg, vanno a fianco da lg con gutter **48**. In Figma è una
**sola WRAP** con `itemSpacing` 48 (morde solo da lg) e `counterAxisSpacing` 24 (solo sotto), e
le due larghezze legate a `page/body-column/lg-4-gutter-48` e `…/lg-8-gutter-48` — token che
**esistevano già** e che sotto lg valgono tutta la colonna. Le misure rese combaciano col DOM
alle sei tele: 351 · 516 · 696 poi 280+48+608 · 340+48+728 · 400+48+848, cioè esattamente
`container − 24`.

**L'inversione è scritta nei telai.** `foglia-manager` e `menu` portano
`flex-lg-row-reverse`: la spalla sta **in cima** sotto lg e **a destra** da lg. Figma non
riordina i figli per modo, quindi nei telai xs/sm/md `sez-nav` è il primo figlio della riga e
da lg è il secondo — lo stesso trattamento dato a `order-md-*` sulle pagine.

**Le annotazioni.** 240 annotazioni native (categoria *Spec*) su ogni area, sezione, riga,
container e colonna: cosa ci va, con che classi del kit, con che token e con che misure.
Si vedono in Dev Mode; a vista ogni casella porta un'etichetta assoluta
(`.documentation/.wireframe-label`) col nome dello slot. Più tre legende di sezione e una
quarta sezione, *Quale template per quale pagina*, che mappa le dieci pagine del kit sui tre
telai (sette default, una spalla sx, due spalla dx).

**Le altezze dei riquadri sono segnaposto**, non misure del kit: il `minHeight` serve solo a
non far collassare un auto-layout vuoto, e l'annotazione lo dice. L'unica misura vera nei
telai è **orizzontale**, ed è quella che conta: è la griglia.

**Restano fuori**, e vanno decise: `Modale` e `Focus intro`, che sul main sono due sezioni di
questa page. La prima è un overlay, la seconda una vetrina delle intro — nessuna delle due è
un layout di pagina, e finché non si sa se servono qui o altrove non le ricostruisco.

---

## 19/09 — foundations: «WIP - Showcase» verificata e sistemata

L'utente ha chiesto di fare le foundations sistemando la vetrina che c'era già, «verificandolo
per bene». Verificata riga per riga contro il file e contro il kit. Il risultato in una frase:
**quasi ogni numero dichiarato era vecchio, e ogni nome di token citato era giusto.**

### Cosa non tornava

| capitolo | difetto | vero |
|---|---|---|
| 01 Colori | 13 catene di alias su 14 | `colors/primary/25` dichiarava 15 consumatori, ne ha **2**; `neutral/100` ne dichiarava 5, ne ha **45** |
| 01 Colori | 7 etichette hex | nessuno dei 7 valori dichiarati compare nel kit; tutti e 7 i valori **resi** sì |
| 01 Colori | 6 famiglie su 14, con intrusi | `ultramarine-blue/30` (#03338F, il blu dei bottoni) **non c'era**: al suo posto `midnight-blue/18` |
| 02 Tipografia | misure di **tutti** i titoli | `display-5` 32 px Bold → **52 Semi Bold**; `heading-1` 32 Semi Bold → **36 Bold** |
| 02 Tipografia | 30 interlinee `lh 130px` | sono **130 %** — l'unità persa in trascrizione |
| 02 Tipografia | conteggi di gruppo 7 · 13 · 8 | **13 · 16 · 12** |
| 03 Spaziatura | «Collezione Layout, 76 variabili» | si chiama **`Responsive`** e ne ha **186** |
| 03 Spaziatura | scala stroke a 4 step, ombra offset (2,2) | **5** step, offset **(0, 3)** |
| 05 / 07 Bottone | tipi `primary-transparent` e `tertiary-ghost` | nel kit **non esistono**: sono `primary-basic` e `link` |
| 05 / 07 Bottone | tabella specifiche | 48/40 → **46/38**, raggio 4 → **32**, font 15 → **20/16**, bordo 1,5 → **2** |
| 06 Card | 7 famiglie, «5 ratio», «6 varianti» | **8** famiglie, portrait ha **6** rapporti e 11 varianti, reactive **7** |

### Cosa reggeva

I **122 nomi di token citati a testo esistono tutti**. E i 45 swatch della palette erano legati
tutti e 45: il «45 su 495» che avevo in testa contava ogni riempimento della page, piastre e
sfondi compresi — predicato sbagliato, non difetto.

### Come l'ho chiusa

Il materiale **derivabile** non si ritocca, si rigenera: catene di alias, palette e specifiche
di tipografia sono ora scritte da uno script che legge le variabili e gli stili. Quel che è
rimasto a mano è solo il giudizio — quando usare un tipo, perché una scelta. Lo stesso script
si rilancia come collaudo.

### L'ordine della tavola

Ventisette telai sciolti che si sovrapponevano erano **cinque schede di componente** impilate in
cascata a passo 24 (la firma dell'incolla ripetuto). Impacchettate in `07 · Bottone`,
`08 · Bottone pill (ritirato)`, `09 · Campo input`, `10 · Text area`, `11 · Radio e checkbox`;
la tavola rifilata su due file, i `doc/*` e il banco del footer in coda. Zero materiale sciolto,
zero sovrapposizioni.

### Due cose che restano

1. **`atom-button/border/width` risolve a 1** (`border/default → stroke/2`) mentre le quattro
   varianti che hanno un bordo lo scrivono a **2** a mano: il token non lo usa nessuno. O si
   porta a `stroke/3` e si lega, o si toglie.
2. **25 primitivi senza consumatori, 11 senza nemmeno un'ancora nel kit** — e `cool-gray/95` è
   un doppione di `greyscale/97`. Il censimento completo resta CODA 4.257, che chiede uno
   strumento nel repo.

---

## 19/09 — le due decisioni di chiusura delle foundations

**1. Lo spessore del bordo del bottone, dichiarato.** `atom-button/border/width` aliasava
`border/default` (→ `stroke/2` = **1**) mentre le quattro varianti che hanno un bordo lo
scrivevano a **2** a mano: il token non lo usava nessuno. Portato a `border/medium`
(→ `stroke/3` = **2**, che è quel che il kit rende su `.btn`) e legato alle quattro varianti,
quattro lati su quattro. I due modi di `Theme` coincidono per costruzione — è geometria, non
un asse di tema — e la descrizione del token adesso lo dice. Nessuna istanza portava un
override di spessore, quindi il binding non ne ha cancellato nessuno (la trappola del 4.255).

⚠ **Trappola nuova.** Figma tiene lo spessore **per lato**: un `setBoundVariable('strokeWeight', v)`
finisce su `strokeTopWeight`/`Right`/`Bottom`/`Left`, e rileggere `boundVariables.strokeWeight`
risponde `undefined`. La mia prima verifica leggeva quella chiave e mi aveva fatto dire che il
legame non aveva attaccato: aveva attaccato, era sbagliato il predicato. Vale anche per il raggio.

**2. Dodici primitivi di colore rimossi.** Erano senza consumatori **e** senza un valore che
comparisse nel kit: `cool-gray/28 · 58 · 95`, `midnight-blue/18`, `orange/80`, `powder-blue/95`,
`purple/30 · 70`, `red/60 · 70`, `vivid-green/20 · 80`. `cool-gray/95` era per giunta un doppione
esatto di `greyscale/97` (#F5F5F7), col consumatore sul secondo.

Il giro prima di togliere, perché un censimento sugli alias non basta:

- alias entranti da qualunque collection → **zero**;
- `boundVariables` di **ogni nodo** su tutte e nove le page (`skipInvisibleInstanceChildren`
  spento): ~145.000 nodi letti → **zero usi**, salvo gli swatch della vetrina;
- stili di colore e di effetto → zero.

Gli swatch della vetrina non sono consumatori: sono la didascalia del token. Tolti **prima**,
altrimenti restavano con un colore crudo che sembra vero.

**Collaudo dopo:** le 54 altezze di pagina **identiche** — 11 entro ±1, 41 entro ±5, massimo
230,57 (il caso noto di `mod-infografica`). La rimozione era inerte, come doveva essere.

Variabili **495 → 483**, `.Primitive` 119 → **107**. `vivid-green/90` resta (ha un'àncora nel
kit) e gli è stata rimessa la riga in palette. I **17 primitivi senza consumatori che restano
hanno tutti un'àncora**: sono colori che il kit usa e che Figma non ha ancora legato a un
token semantico — quello è materiale per il passo successivo, non da cancellare.

---

## 19/09 — i primitivi orfani legati: 17 → 3

**Il nome gliel'ha dato il kit.** Prima di inventare ruoli semantici ho estratto le utility
`.bg-<ruolo>-<gradino>` da `core.css`: sono **33 classi**, e *sono* la scala semantica, già
battezzata dal kit. Undici orfani su diciassette avevano lì il proprio nome, pronto.

| primitivo orfano | classe del kit | token creato |
|---|---|---|
| `ultramarine-blue/90` | `.bg-primary-90` | `colors/primary/90` |
| `ultramarine-blue/95` | `.bg-primary-95` | `colors/primary/95` |
| `luminous-yellow/90` | `.bg-secondary-90` | `colors/accent/90` |
| `forest-green/60` | `.bg-success-60` | `colors/feedback/success-60` |
| `vivid-green/90` | `.bg-success-90` | `colors/feedback/success-90` |
| `forest-green/95` | `.bg-success-95` | `colors/feedback/success-95` |
| `red/90` · `red/95` | `.bg-error-90` · `-95` | `colors/feedback/alert-90` · `-95` |
| `orange/20` · `90` · `95` | `.bg-evidence-20` · `-90` · `-95` | `colors/feedback/evidence-20` · `-90` · `-95` |
| `orange/outline-onlight` | `.focus-visible { outline-color }` | `colors/focus/outline` |
| `black/0` | — (base di veli e maschere) | `colors/neutral/0` |

Il dodicesimo, **`white/100-alpha-80`**, non chiedeva un token nuovo: bastava ripuntare
`comp-card/surface/background-transparent`, che portava `#FFFFFF @80%` **a mano**, sul primitivo
che già lo dice. È esattamente il `rgba(255, 255, 255, 0.8)` della fascia chiara di
`.card.card-portrait`, e i sei consumatori rendono identico prima e dopo.

### Due scoperte che cambiano come si confronta

1. **Kit e library non usano gli stessi gradini né gli stessi nomi di famiglia.**
   `.bg-primary-20` del kit è `colors/primary/25` della library; il kit dice `secondary` ed
   `error` dove la library dice `accent` e `feedback/alert`. Il confronto resta **per valore** —
   che è la regola di sempre, ma adesso si sa anche *dove* i due vocabolari divergono.
2. **La rampa `success` del kit mescola due famiglie primitive**: 40, 60 e 95 vengono da
   `forest-green`, il **90 da `vivid-green`**. È per questo che `vivid-green/90` esiste e gli
   altri due gradini di quella famiglia no — ed è la ragione per cui ieri sarebbe stato un
   errore cancellarla tutta.

### Le tre che restano orfane, e perché

- **`white/100-alpha-90`** è l'hover della stessa fascia (il kit lo dichiara a `0.9019607843`),
  ma `comp-card-portrait` **non ha un asse di stato**: il valore è giusto e non ha dove
  attaccarsi. Quando il componente avrà l'hover, quello è il suo colore.
- **`black/0-alpha-5`** e **`black/0-alpha-80`** compaiono solo dentro il `mask-image` di
  `.placeholder-wave`, lo scheletro di caricamento di Bootstrap: non sono né un velo né un fondo.

Nessuna delle tre ha ricevuto un ruolo inventato: la ragione sta nella descrizione della
variabile, dove la trova chi la apre.

**Conti.** Variabili 483 → **496**, `Semantic` 47 → **60**. Primitivi di colore senza
consumatori: **17 → 3**. Gli scopes dei nuovi token copiano quelli dei fratelli (`ALL_SCOPES`):
è la convenzione del file, non una scelta mia — se un giorno si stringono, si stringono tutti
insieme.

---

## 19/09 — allineamento al kit e la scala di opacità

### L'alfa si lega davvero, e avevo cercato nel posto sbagliato

Avevo concluso che l'opacità di un colore non fosse legabile. Era sbagliato, e la prova lo
mostrava solo perché guardava il posto sbagliato: `setBoundVariableForPaint(paint, 'opacity', …)`
**non esiste** — l'unico campo legabile di un *paint* è `color`. Ma il valore che
`setValueForMode` accetta su una variabile COLOR non è solo RGBA o un alias: è anche

```js
{ color: { type: 'VARIABLE_ALIAS', id }, opacity: { type: 'VARIABLE_ALIAS', id } }
```

cioè esattamente il campo «100 %» che si vede accanto all'esadecimale nel pannello delle
variabili. L'ho trovato facendo **stampare a Figma l'elenco delle forme che accetta**: gli si
passa un oggetto sbagliato (`{pippo: 1}`) e l'errore di validazione enumera tutta l'unione.

⚠ **L'opacità è in percentuale**: scrivere `0.8` rende `0,008`.

### Cosa ne è venuto

Creata la scala `opacity/0 · 5 · 8 · 12 · 20 · 40 · 60 · 80 · 88 · 90` in `.Primitive`, ognuna
con l'àncora del kit nella descrizione — 12 è l'ombra della card
(`--bs-box-shadow: 0px 3px 24px 0px rgba(0, 0, 0, 0.12)`), 40 e 60 i veli del `.visual-object`,
80 la fascia chiara della card ritratto.

Poi **ricomposti tutti e 17 i colori traslucidi del file**: i cinque primitivi `-alpha-*`, le
due `shadow/color/*` e otto modi di token di Theme. Questi ultimi puntano al **semantico**, non
al primitivo, come vuole il tier. Un colore traslucido non è più un primitivo a sé: è un colore
più un'opacità.

Verificata la catena a mano su 19 token — rendono tutti identico al centesimo. (La verifica
applicando il token a un nodo di prova **non funziona** dentro lo stesso script: il modo
appuntato non ricalcola, e i quattro modi `dark` tornavano il paint non legato.)

### L'allineamento dei nomi, deciso da una misura

Le utility `.bg-<ruolo>-<gradino>` del kit nominano il gradino con la **chiarezza CIE L\***:
su 35 primitivi, **30 hanno il numero uguale alla L\* entro ±2**. Non è una convenzione da
indovinare, è una da misurare — e misurandola si vede chi ha ragione dove kit e Figma
divergevano: `#00297A` misura **20,0**, il kit lo chiama `primary-20`, Figma lo chiamava
`primary/25`. Aveva ragione il kit.

Rinominati 2 primitivi e 9 semantici:

| prima | ora | perché |
|---|---|---|
| `ultramarine-blue/25 · /30` | `/20 · /25` | L\* 20,0 e 24,9 |
| `colors/primary/25 · /30` | `/20 · /25` | `.bg-primary-20` e `-25` |
| `colors/subtle/97` | `colors/primary/97` | `.bg-primary-97`: è un gradino, non una famiglia |
| `colors/accent/87 · 90 · 95` | `colors/secondary/*` | il kit chiama «secondary» la rampa gialla |
| `colors/feedback/alert-*` | `colors/feedback/error-*` | il kit chiama «error» la rampa rossa |

⚠ **`accent` resta sul bottone** (`atom-button/surface/accent`): lì è il kit stesso a dire
`btn-primary-accent`. È il nome del *tipo*, non della rampa.

### La trappola del giro

Dopo il lotto, **21 telai su 54** leggevano un'altezza diversa, con scarti da −26 a +153 —
numeri che sembravano veri, non rumore. Non lo erano: un cambio di nome o di colore non può
muovere un layout, e il rastrello li ha riportati tutti e 21 **al centesimo** di prima. Il
censimento fatto prima del rastrello dice di sì anche quando la risposta è no.

(Il rastrello su tutti i 54 telai in una chiamata sola va in timeout: si fa a lotti di ~10.)

### Quattro cose tornate al kit

In `SEGNALAZIONI-KIT.md`: `.bg-primary-60` è `#C5CEE1`, che misura L\* **82,6** e su bianco dà
**1,3:1** invece del ~4:1 che un gradino 60 promette — chi sceglie dal nome, e con una scala
L\* è quel che si fa, prende un contrasto che non si aspetta. Più `.bg-evidence-40` (60,0) e
`.bg-evidence-20` (30,6), e l'hover della fascia ritratto dichiarato `0.9019607843`, cioè
230/255. La library li eredita e li nomina nelle descrizioni: non li corregge in silenzio.

## 19/09 — «Template» rifatta leggibile

Rilievo dell'utente, con lo scatto: *«sulla pagina template non ci si capisce nulla… Bastavano
i commenti necessari e colorare le aree»*. Aveva ragione, e l'errore era di **dose**: avevo
messo un'annotazione Spec su ogni frame di ogni telaio — **240** — e a canvas restavano solo i
pallini.

**Tolte tutte, rimesse sette**, tutte sul telaio `lg` di ogni sezione, che fa da riferimento:
l'HUG del header (52/64, l'istanza fa da sé i 96 e i 108 di `padding-top`), l'assenza di
`sez-intro` su `foglia-comunicati`, la larghezza del container legata a
`BS/container/default-width`, il ritmo `page/section-gap` contro `section/section-spacer`, la
composizione del piede, la WRAP con `gx-lg-6` (itemSpacing 48 orizzontale, counterAxisSpacing 24
verticale) e il `flex-lg-row-reverse` scritto nell'ordine dei figli.

**Al posto delle altre, il colore.** I 102 riquadri segnaposto sono tinti per area:

| area | token | hex |
|---|---|---|
| `area-top` | `colors/primary/95` | `#EEF0FF` |
| `area-contenuti` | `colors/neutral/95` | `#F3F3F3` |
| `area-footer` | `colors/feedback/evidence-95` | `#FFF0E5` |

con la legenda (swatch + nome + sezioni) in coda al blocco titolo di ognuna delle tre sezioni.

⚠ La tinta sta sui **segnaposto**, non sui frame `area-*`. Quelli sono la struttura che si
duplica per fare una pagina nuova: un fondo o un padding messi lì se li porterebbe dietro ogni
telaio riempito. Sui segnaposto invece si cancellano insieme al segnaposto.

## 19/09 — Tre commenti chiusi con la verifica visiva

**L'indicatore di scorrimento della tabella: avevo sbagliato, e il kit lo disegna.**
*«no, non ci siamo! fai verifica visiva su kit»*. Avevo cercato la regola sotto
`.table-responsive`, che dichiara `overflow-x: auto` e basta, e concluso che l'affordance non
esistesse. Ma la classe che porta la regola la mette il **JavaScript**: `tableIndicators()` in
`poste-it.js:120` aggiunge `table-overflow-start` / `-end`, e `core.css:17826` gli dà
`border-left` / `border-right: 2px solid #E47701`. A riposo c'è **solo il bordo destro**.
Misurato sul DOM: a 375 e 744 il wrap porta `table-overflow-end` con `border-right-width: 2px`
e `rgb(228,119,1)`, da md nessuna classe. Il colore era già giusto e le due tele accese pure —
sbagliata la **forma**: tratteggio su quattro lati invece di un bordo pieno a destra. Corretto,
e lo scatto del kit a 375 contro l'export del frame ora combacia.

**Il pannello giallo della fascia foto** (`fix posizione`, `foglia-customerexp @744`) partiva a
90 invece che a −24: la sonda ricompone la scatola di uno pseudo dal genitore *letterale*,
mentre `position: absolute` guarda l'antenato **posizionato**. Sotto md è `.concept-photo`, non
`.module-wrap`. Dopo la correzione il giallo rende `x 0→743`, come il kit.

**Il bordo sotto «Educazione finanziaria»** (`check aspetto su kit`, `@834`) era largo quanto il
bottone (246) invece che quanto la colonna (696): nel kit il `border-bottom` sta sul `div` che
avvolge il toggle. `.atom-nav-v-element` era `FIXED` dentro `mod-nav-v`: messo a `FILL`, le sei
tele rendono 351 · 516 · 696 e 280 · 340 · 400. Resta un residuo di 4 px sulla posizione del
chevron, che è larghezza di glifi, non geometria.

Le 54 altezze di pagina restano dove erano: 11 entro ±1, 41 entro ±5, massimo 230,57.

## 19/09 — Le foto del kit dentro Figma

*«prendi le immagini dal kit (vale anche per gli altri)»*. Il pacchetto del kit **non contiene
foto**: ci sono 28 immagini in tutto e sono loghi, il pattern di fondo e il segnaposto del
grafico. Le foto stanno negli **URL del markup** — `picsum.photos/id/NNN/w/h`, 118 riferimenti
in 37 file — e picsum risponde, quindi «prendere dal kit» vuol dire scaricare quello che il kit
dichiara.

Le dieci pagine usano **19 foto distinte**. Scaricate in 20 file (`669` serve in due rapporti:
orizzontale per l'intro boxed, verticale per la card ritratto e la foto del rail), caricate con
`upload_assets` e messe come fill su **233 nodi**. La mappa la detta il markup:

| foto | dove |
|---|---|
| `476` | intro fotografica (index, comunicati, educazione finanziaria) e concept-photo (customerexp) |
| `190` · `737` · `669` | intro boxed (customerexp/sostenibilità · investitori · manager/menu) |
| `109` · `504` | card reattive |
| `212` | content-evidence |
| `669` verticale | card ritratto e foto del rail |
| `1` · `12`…`19` | gallery, slide e miniature nell'ordine |
| `883` · `919` | i due visual-object |

Restano com'erano i due badge del piede, il logo Top Employers dell'overlay, il pattern di fondo
e il segnaposto del grafico: quelli nel kit sono file veri.

⚠ I paint sono stati **rimappati**, non riscritti: `fills = [...]` avrebbe cancellato il velo
scuro dei `visual-object` e il suo binding (è la trappola del 4.245). Verificato dopo: i due
oggetti portano `883` e `919` con il velo a 0,4 legato alla variabile. Le 54 altezze di pagina:
**zero** movimento — un fill non fa geometria.

Le venti foto stanno sulla page **«Image assets»**, ognuna col proprio id, la misura dichiarata
dalla sorgente più grande e l'uso. Non sono asset di libreria: sono contenuto d'esempio.

### Le page hanno nomi nuovi

L'utente le ha rinominate: «WIP - Showcase» → **Foundations**, «Pagine del kit» → **Pagine**,
«Template» → **Layout**, più le nuove **Image assets** ed **Extra**. Gli id sono in `CLAUDE.md`:
si cercano per id, non per nome.

## 19/09 — La griglia di `mod-tabella`

Quattro commenti, uno per variante. Le **main** di `.atom-table-heading` e `.atom-table-row`
sono giuste (`itemSpacing: -1`, `SPACE_BETWEEN`): erano le 24 istanze dentro il modulo a portare
override, e ce n'erano tre sovrapposti — `itemSpacing: 24` su tutte, `primaryAxisAlignItems` a
`MIN` sulle righe del corpo di col=3 e col=5, e un `padding` orizzontale di 16 su otto righe e
un'intestazione.

La parte che vale come regola è la seconda. **Con `SPACE_BETWEEN` e figli `FILL` Figma ignora
`itemSpacing`**: l'intestazione con gap 24 rendeva contigua (323 · 323 · 323 a 0/323/646) e le
righe con lo *stesso* 24, ma `MIN`, rendevano staccate (307 a 0/331/662). Stesso numero scritto,
due geometrie: il gap non si legge da solo, si legge insieme all'allineamento, e la prova è
dove cadono i figli.

Rimesse tutte e 24 al modello delle main. Le colonne ora coincidono fra intestazione e corpo in
tutte e quattro le varianti, l'altezza resta 514, e il censimento su tutte e nove le page dice
che fuori norma c'era solo questo modulo.

## 19/09 — I componenti divisi per funzione

Richiesta dell'utente, col metodo di Poste.it. Là gli assi sono tre e non vanno confusi: la
**funzione** sta nella *page*, il **tier** nel *prefisso del nome*, la **visibilità** nel punto
iniziale. Su Corporate il tier è già nel nome (`.atom-` ⊂ `comp-` ⊂ `mod-`), quindi restava da
dare una casa alla funzione.

Di Poste.it si prendono **cinque** delle otto page — quelle che qui hanno dentro qualcosa
(decisione dell'utente): **Action · Containment · Display · Input · Navigation**. `Feedback` e
`Overlays` nascerebbero vuote: si creano al primo componente.

«Components ⚙️» teneva **78** fra set e componenti in otto sezioni mescolate. Ora:

| page | famiglie | cosa c'è |
|---|---|---|
| Action | 2 | `.atom-button` (36 varianti), `.atom-pill` |
| Containment | 13 | le otto `comp-card-*`, `.atom-cardset-bg`, `.atom-card-overlay`, `.atom-accordion-element`, `mod-swiper-slide-grid`, `.atom-contextual-object` |
| Display | 25 | tabelle (7), dati e grafici (4), visual (3), timeline (3), `.atom-ul`, i 7 segnaposto |
| Input | 9 | i cinque `comp-*` del form più i quattro atomi |
| Navigation | 25 | header, footer, pager, rail, spalla, menu, tab, briciole, controlli di carosello |

Altre **4** sono andate su «Content sections», che è la page delle fasce, perché la loro
funzione *è* essere una sezione di pagina: `.atom-intro-boxed-element`,
`.atom-intro-photo-element`, `.atom-main-headings` in `sez-intro` e `comp-intestazione-fascia`
in `sez-principale`. Le sei sezioni di quella page sono rimesse nell'ordine dei RU.

Le tre sezioni di mockup del menu (`Desktop`, `Mobile`, «su pagine non a perimetro») restano
sulla page Navigation, rifilate a destra dopo i componenti: sono lavoro di altri, e sono
navigazione anche loro.

Tavola rifilata su tutte e cinque: gutter 400 fra le sezioni, 160 dentro, zero sovrapposizioni.
«Components ⚙️» rimossa a zero componenti residui. Le 54 altezze di pagina: **zero** movimento.

### I dieci fantasmi, tolti

Decisione dell'utente su CODA 4.256. Stavano tutti dentro `Desktop / 00 - Home page` e
`Mobile / 00 - Home`, due mockup a **misura fissa**: i telai misurano 912 e 900 prima e dopo,
quindi togliere le istanze non ha spostato niente di quel lavoro. Il censimento su tutte le page
dice ora **zero** fantasmi sulle page vive; ne restano 14 su `.Backup`, che è l'archivio.

### Deciso, non ancora fatto

`Modale` va su **Containment** (finché non c'è una page `Overlays`), «Focus intro» su
**Content sections**, in `sez-intro`, dove sono già andati i suoi atomi. CODA 4.260.

## 19/09 — Il ritmo di pagina, da frame a padding

Rilievo dell'utente: *«nelle page la distanza fra le fasce è fatta con un frame… andrebbe
fatta con gap e padding»*. Misurato il kit sulle dieci pagine alle sei tele, e il risultato è
più pulito di quanto sembrasse: gli stacchi fra i `main > section` sono **identici a 375 e
744** e **identici da 834 in su** — due regimi soli — e la cascata del CSS li spiega tutti.

| regola del kit | sotto md | da md | token |
|---|---|---|---|
| `main .section { margin-bottom }` | 32 | 48 | `page/section-gap` |
| `main .section:has(+ .section)` | 64 | 96 | `page/section-gap-double` |
| base, meno il carosello che segue | 8 | 24 | `page/section-gap-before-track` |
| doppio, meno il carosello che segue | 40 | 72 | `page/section-gap-double-before-track` |
| prima di una `.section-context` | 64 | **48** | `page/section-gap-before-context` |
| `section-bg`/`visual`/`module` seguite da una loro pari | 0 | 0 | — |

Il **−24** è il `margin-top: -1.5rem` della `.swiper` che collassa attraverso il bordo della
section. E `…-before-context` è l'unico token di ritmo che **scende** passando a md: da lì il
selettore `:has(+ …)` include anche `.section-context` e riporta il margine alla base.

Tolti tutti e **43** i frame distanziatori dai 54 telai. Il gap va sul `paddingBottom` della
fascia **sopra**, come dice il CSS; dove quella fascia ha un **fondo** (le `section-bg`, la
fascia col pattern) il padding dipingerebbe, e allora va come `paddingTop` su quella sotto.
**76 padding legati su 76**, e le 54 altezze sono rimaste al centesimo.

⚠ Due trappole. **Su un frame senza auto-layout il padding non fa niente e non lo dice**:
`08 module-display.concept-photo` è `layoutMode: NONE`, ha accettato il `paddingBottom` e l'ha
ignorato, e sei telai sono calati di 32/48 prima che il collaudo lo mostrasse. E
**`main.itemSpacing` non può portare il ritmo**: dentro la stessa pagina non è costante — su
`index` a 1024 gli stacchi sono 0 · 24 · 48 · 24 · 48 · 24 · 96 — e Figma non sa sottrarre.

## 19/09 — Quattro correzioni alla divisione in page

Dai commenti: `Containment` non regge da sola su Corporate ed è stata **unita a Display**;
`.atom-pill` è un'etichetta e non un comando, quindi è passata a Display con `.atom-badge` e
`.atom-stock-pill`; i sette segnaposto di immagine sono andati su **Image assets**, accanto
alle foto del kit. E `comp-intestazione-fascia` era davvero un intruso in `sez-principale` —
ma gli intrusi erano **quattro**, perché avevo messo anche i tre atomi dell'intro in
`sez-intro`. Ora stanno in una corsia a parte, `pezzi di fascia`, e le sei corsie `sez-*`
tengono solo `mod-*`.

Page vive: **Action · Display · Input · Navigation**, più Content sections per le fasce.

## 20/09 — Le pagine di produzione, e un collaudo che non valeva

**Censite e ritrovate.** «Pagine di esempio» del main tiene 17 sezioni; 16 sono pagine vere e
una è la pagina di esempio del kit già fatta. Tutte mappate su `posteitaliane.it` e verificate.
Il sito **è** il kit, ma più avanti della v1.2.2 che abbiamo — quattro classi che nel pacchetto
non ci sono. Metà delle pagine monta il corpo col JavaScript. Dettaglio in
`PIANO-PAGINE-PRODUZIONE.md`.

**La sonda.** `tools/gate/prod.mjs`, stesso protocollo di `scatta_pagine.mjs` su URL veri. Tre
trappole, tutte nel codice: Chromium non vede la CA del proxy (si appunta la chiave pubblica,
non si spegne la verifica), `networkidle` non scatta mai sul sito vero, e il banner dei cookie
è `fixed` — non entra nelle altezze ma copre gli scatti, e si toglie dal DOM invece di
cliccarlo, perché una sonda non deve avere effetti fuori dal proprio container.

**La Home, scheletro a 1024.** Undici fasce; dieci vengono da componenti che la library ha già,
e l'unica che manca è il widget del titolo PST, che è di terzi. Il ritmo misurato in produzione
è **esattamente** la serie di token del giro precedente: nessun numero nuovo. Lo scheletro
chiude a 6287,75 contro i 6318,31 della produzione, prima del lavoro sul contenuto.

### ⚠ E una correzione che conta

Il collaudo delle altezze che ho dichiarato il 19/09 — quattro volte «zero movimento» — **non
era valido**. Confrontavo Figma con una tabella di riferimento che avevo riempito io coi valori
letti nello stesso giro, e per due righe ci avevo perfino messo i valori nuovi. Contro il kit,
che è il termine di paragone giusto, i 54 telai sono più alti di **8…112** (e `sub-investitori`
di 311 a xs e sm).

Il numero è vero, non è latch: riletto due volte a 1,2 s di distanza è identico, e il rastrello
non lo muove. Va rifatto il giro, pagina per pagina, contro `kit-altezze.tsv`. CODA 4.288.

## 20/09 — Il giro rifatto contro il kit

Rifatto il collaudo col termine di paragone giusto, e **scomposto** in header · main · gap ·
footer. È la mossa che ha sbloccato tutto: `Δhead` e `Δgap` sono **zero su tutti e 54** — il
lavoro sul ritmo del giro precedente regge — e il divario stava in `main` e, sotto md, nel
footer.

Da lì la caccia è diventata a componenti, non a pagine. Tre difetti, tutti condivisi:

| difetto | dove | costava |
|---|---|---|
| gutter verticale della WRAP legato a `BS/spacer/5` (32) invece dei 24 del `.row g-4` | `comp-footer-main` | +8,41 su 12 telai |
| `paddingTop: 8` sopra il titolo, legato a `BS/spacer/2` | `comp-intestazione-fascia` | +8 per intestazione |
| `itemSpacing: 8` fra barretta e testo, legato a `BS/spacer/2` | `comp-intestazione-fascia` | +8 per intestazione, su 155 istanze di 215 |

⚠ **Nessuno dei tre si vedeva sulla main**, che li legge a 0 risolvendo sul proprio modo: si
vedono solo sull'istanza dentro il telaio. Il censimento giusto conta il valore **sulle
istanze**.

Esito: telai entro 20 dal kit da **13** a **26** su 54, entro 10 da 5 a **17**, massimo da
**302** a **238,88** — e quel massimo è ora il caso noto di `mod-infografica`.

### Cosa resta, nominato

`sub-investitori` mod-infografica (±238, noto) · l'intro `concept-boxed` a 744 e 834 (+31/+32,
il rapporto bloccato di CODA 4.57) · `menu` e `foglia-manager` a 744/834 (+40) ·
`foglia-educazione-finanziaria` (+30) · `comunicati`, che in Figma ha **quattro** fasce dove il
kit ne ha tre. Il resto è sotto i 20.

## 23/09 — l'intro boxed, la briciola e il tag: due difetti di padding, metà del divario

Terzo giro sui 54 telai, sempre scomponendo la fascia invece di guardare il totale. I due
difetti trovati sono **tutti e due un padding verticale che il kit non dichiara**, e tutti e
due invisibili sulla main.

**1. Il `.section-wrap` dell'intro boxed.** Il kit dichiara, senza condizioni,
`main .section.section-module .section-wrap { padding-top: 2rem; padding-bottom: 0 }`, e solo
**da lg** `.concept-boxed` aggiunge `padding-bottom: 2rem` (più `min-height: 25rem`). In Figma
il `wrap` di `.atom-intro-boxed-element` portava 32 sotto anche a sm e md, legato a
`global/default-spacer`. Slegato e azzerato sulle sei varianti `breakpoint=xs|sm|md`; le tre
`lg` restano a 32.

**2. Il padding verticale di `.atom-pill`.** Tre varianti su quattro legavano
`paddingTop`/`paddingBottom` a `BS/spacer/1` (4), e su due il kit dichiara zero:

| variante | cos'è nel kit | altezza kit | era |
|---|---|---|---|
| `type=crumb` | `.breadcrumb li a` | 24 | 32 |
| `type=tag` | `.tag.tag-dot` | 24 | 32 |
| `type=default` | `.tag` / `.tag-pill` | 32 | 32 ✓ |
| `type=badge` | badge | 34 | 34 ✓ |

⚠ La prima ipotesi sul tag era sbagliata: *«manca una variante `tag-dot`»*. Non mancava. La
variante `type=tag` ha già il pallino (un `ELLIPSE` 8×8 `#00297A` dentro un wrap da 8, con gap
6 → i 14 di `padding-left` del kit), il fondo invisibile e il testo `#00297A`: è `tag-dot` col
nome sbagliato, e `type=default` è il tag pieno. **Prima di aggiungere una variante si guarda
cosa contiene quella che c'è.** Il censimento sul kit dice che nelle dieci pagine i `.tag`
sono 21 e **tutti** `tag-dot`: nessun tag pieno, quindi nessuna controindicazione.

### Esito

| soglia | prima | dopo |
|---|---|---|
| entro 5 | 8 | **37** |
| entro 10 | 17 | **38** |
| entro 20 | 26 | **44** |
| somma degli scarti | 1346,8 | **1101,1** |

`foglia-manager` e `menu` chiudono a +0,24…+1,36 su tutte e sei le tele; `comunicati` a
−1,2…−2,3; `foglia-educazione-finanziaria` a −3,5…+2,9.

### Cosa resta, nominato

`sub-investitori` (+230 · +199 · −134 · −127 · −58 · +19: il caso `mod-infografica`, l'unico
con una struttura diversa per tela) · `foglia-customerexp` (+16…+18 costante, +53 a 1280) ·
`foglia-comunicati` (−28 sotto lg, +4,9 da lg) · `sub-sostenibilita @375` (+33,5).

### Secondo lotto del 23/09 — altri tre difetti, e un residuo nominato

| difetto | dove | costava |
|---|---|---|
| `minWidth` su `BS/container/min-content-width` (356 a xl) ancora su 6+2 varianti | `comp-card-simple-reactive`, `comp-card-simple-text` | +35,6 su `foglia-customerexp @1280` |
| i 32 sotto tolti anche alle varianti `has-img=false`, che sono l'**intro piana** (32/32 sempre) | `.atom-intro-boxed-element` | −32 su `foglia-comunicati` sotto lg |
| `paddingLeft`/`Right` 16+16 su una sola variante di intestazione centrata | `comp-intestazione-fascia` | +35,2 su `sub-sostenibilita @375` |

Il **+17 costante di `foglia-customerexp`** invece non è un difetto: scomposto a 375 e a 1024,
gli stessi tre blocchi di prosa portano lo stesso scarto benché a 375 facciano molte più righe.
È l'arrotondamento della scatola di ogni TEXT (~0,45 a paragrafo, **+2,06 a elenco**), che
dipende dal numero di nodi e non dalla larghezza. Nominato.

| soglia | inizio giornata | ora |
|---|---|---|
| entro 1 | — | 11 |
| entro 5 | 8 | **41** |
| entro 10 | 17 | **42** |
| entro 20 | 26 | **49** |
| somma degli scarti | 1346,8 | **960,6** |

Resta fuori solo `sub-investitori` (sei tele, il caso `mod-infografica`).

### Terzo lotto del 23/09 — `sub-investitori`: il collaudo si chiude

Lo scarto di `sub-investitori` cambiava **segno** fra le tele (+230 a 375, −128 a 1024): non è
un difetto di padding — è una composizione diversa. Scomponendo, cinque fasce su sei stanno
entro 3,6 e tutto sta nella terza.

In Figma quella fascia era `mod-infografica` con `.atom-PST-card`, alta ~500 a ogni tela. Nel
kit il markup è **un `<img>` e basta**: `bg-placeholder-chart.png`, `img-fluid`,
`style="opacity: 0.1"`, centrato fra due `<br />` dentro un `.content.content-pills`. Nessuna
intestazione, nessun CTA, nessun modulo — e quindi, per la regola dell'ancora, nessun PST.

Rifatta come il kit la rende: `paddingTop` 24 (il gutter della `.row g-4`), `.content` con
`padding: 16px 24px`, due `br` da **25,1875**, immagine `min(colonna − 48, 800)` a rapporto 1,6
→ 303 · 468 · 648 · 800 · 800 · 800. Il PNG è un file vero del kit, caricato con `upload_assets`
sui sei nodi e catalogato su «Image assets» con la sua didascalia.

⚠ `mod-infografica` e `.atom-PST-card` restano dove stavano, sulla loro page: sono componenti
di library, e servono per il widget di borsa della Home di produzione. Se la fascia del kit
dovesse tornare a mostrare il widget invece del segnaposto, è una sostituzione di istanza.

### Collaudo chiuso

| soglia | inizio giornata | ora |
|---|---|---|
| entro 1 | — | 12 |
| entro 5 | 8 | **45** |
| entro 10 | 17 | **48** |
| entro 20 | 26 | **54 / 54** |
| somma degli scarti | 1346,8 | **211,3** |

Il massimo residuo è `foglia-customerexp` (+16…+18 a ogni tela), che è l'arrotondamento della
scatola dei TEXT e non un difetto (CODA 4.295). Il secondo è `index @375` a −5,25.

### 23/09, fine giornata — la sonda di produzione misura anche i selettori, e la fascia PST

`prod.mjs` ora accetta `--selettori=`, `--stili=` e `--max=`: è la sonda di
`misura_elementi.mjs` puntata sul sito vero, e serviva perché metà delle fasce della Home le
monta il JavaScript, quindi il sorgente non le contiene. Esce in
`scratchpad/prod-render/selettori.tsv`.

Prima misura: la fascia 3 della Home (quella del titolo PST).

| pezzo | produzione @1024 |
|---|---|
| `.content.content-pills` | 936 × 746,16, `padding: 16px 24px`, `margin-bottom: 24` |
| `h2.heading.fw-medium.text-center` | «Poste Italiane - PST», 36,41 |
| `iframe.resizableIFrame` | 888 × **663,56** |
| `.content.text-center` (CTA «Approfondisci») | 38 |
| **fascia** | **808,16** |

Composta con `mod-infografica`, che è esattamente quei tre pezzi (intestazione, `.atom-PST-card`,
`.atom-button`), con l'intestazione senza caption e senza barretta per rendere l'`h2` nudo.

⚠ Resta **−204,9**: il widget di produzione è un iframe di terzi alto 663,56, mentre la
`.atom-PST-card` della library — che ne è il modello — misura 433,26. Non si stira una card per
far tornare l'altezza di un iframe. Residuo nominato.

**Prossimo passo sulla Home**: le altre dieci fasce di `home @1024`, misurandole con la sonda
nuova una per una; poi le altre cinque tele, che sono ancora cloni di `index`.

## 23/09 — la Home di produzione a 1024

Tolte le cinque copie di `index` dalla sezione «Produzione» (rilievo dell'utente: «continuo a
vedere le stesse cose»). Resta `home @1024`, ora composta davvero: 11 fasce, testi e foto di
posteitaliane.it, componenti della library.

| fascia (più lo stacco dopo) | produzione | Figma | Δ |
|---|---|---|---|
| 00 intro fotografica | 494,00 | 494,00 | 0 |
| 01 chi siamo | 425,53 | 426,00 | +0,47 |
| 02 PST | 832,16 | 627,26 | **−204,90** |
| 03 highlights | 451,61 | 451,00 | −0,61 |
| 04 calendario finanziario | 816,41 | 820,00 | +3,59 |
| 05 bilanci e relazioni | 402,00 | 402,00 | 0 |
| 06 comunicati stampa | 673,41 | 668,00 | −5,41 |
| 07 assemblea | 400,00 | 400,00 | 0 |
| 08 swiper-fascia | 489,00 | 488,50 | −0,50 |
| 09 section-visual | 296,00 | 296,00 | 0 |
| 10 in evidenza | 495,41 | 497,50 | +2,09 |
| piede | 386,80 | 387,00 | +0,20 |

Il −204,90 è il widget di borsa (un iframe di terzi da 663,56 contro la `.atom-PST-card` da
433,26). Gli altri residui sono tutti della produzione più avanti del kit, nominati in CODA 4.298.

Tre difetti di componente trovati componendo, tutti invisibili sulle pagine del kit:

- **43 troncamenti `maxLines`** in dieci set (CODA 4.299): nessun `line-clamp` nel kit, titoli
  fino a 9 righe in produzione. I 54 telai del kit non si sono mossi.
- **la variante `light` dell'intro fotografica** (CODA 4.300): colonna 264 invece di 376,
  testo e pannello spostati di 12. Nessuna pagina del kit la usa.
- le **icone dei bottoni** scambiate con `icon-type` ereditavano il nero dell'illustrazione:
  16 vettori ricolorati sulla Home col colore della variante.

Verifica visiva fatta: scatto del frame contro gli scatti della produzione. Ha trovato quel che
le altezze non vedevano (la fascia «Bilanci» in tema scuro, l'intro spostata di 12, il piede
con due righe in più, la data della timeline regular).

**Prossimo passo**: le altre cinque tele della Home (375 · 744 · 834 · 1280 · 1920).

## 23/09 — la Home a 1280 e a 1920

Clonate da 1024 col modo `Responsive` appuntato a xl e xxl, rastrello, confronto con la
produzione fascia per fascia e poi sugli scatti affiancati.

| fascia (più lo stacco dopo) | Δ 1280 | Δ 1920 |
|---|---|---|
| 00 intro fotografica | 0 | 0 |
| 01 chi siamo | −0,16 | −0,16 |
| 02 PST | **−34,93** | **−34,93** |
| 03 highlights | −0,61 | −0,61 |
| 04 calendario finanziario | −4,41 | −4,41 |
| 05 bilanci e relazioni | 0 | 0 |
| 06 comunicati stampa | −8,41 | −8,41 |
| 07 assemblea | 0 | 0 |
| 08 swiper-fascia | −0,37 | −0,25 |
| 09 section-visual | 0 | 0 |
| 10 in evidenza | +1,22 | +1,34 |
| piede | +0,20 | +0,20 |

Tre token nuovi, quattro difetti che le altezze non vedevano (highlights spostati di 180 a
destra, card centrale dei comunicati più stretta in produzione, footer a 1920 tornato al
contenuto del componente, slot dei badge `FIXED` sul componente): tutto in CODA 4.302.

**Prossimo passo**: le tre tele sotto lg (834 · 744 · 375), dove cambia la struttura —
impilamenti, una slide per vista a sm, `swiper` a 12 di padding a xs, highlights in WRAP.

## 23/09 — la Home a 834, e il controllo di header e comunicati

`home @834` composta: tutte le fasce entro pochi pixel tranne i residui noti (PST, controlli 46/38,
logo del piede). Trovati tre difetti di componente passando sotto lg (colonna dell'intro fissa a
400, PST e highlights fissi a 936) — CODA 4.304.

Su richiesta dell'utente, controllo visivo di **header** e **card dei comunicati** (CODA 4.303): la
barra federata era tutta a 18 dove il kit è 16 (binding di font per modo sui range dei TEXT), gli
spaziamenti erano quelli di un altro modo, l'icona del «Menu» un cerchio che nel DOM non esiste
(segnalato al kit), e `.atom-pill type=tag` rendeva 8 di stacco invece di 6. Sulla Home la barra
alta ora è quella della produzione («I nostri siti», PST, globo). Collaudo dei 54 telai invariato.

**Prossimo passo**: rifare la fascia «Assemblea» in auto-layout legata ai token dell'intro (è
sbagliata a 834, 1280 e 1920), poi `home @744` (già clonata, in lavorazione: intro impilata fatta)
e `home @375`.

## 23/09 — l'assemblea e le foto art-directed

La fascia «Assemblea» è rifatta in auto-layout (container + `col-md-5 col-xxl-4` sui token
dell'intro, pannello `ABSOLUTE` largo colonna + 24) e torna al pixel con la produzione a 834, 1280
e 1920; a 744 è impilata (giallo al vivo, poi foto alta 300). Scoperto che la produzione usa
l'art direction (`-s`/`-m`/`-l` per breakpoint): caricate le varianti di intro e assemblea e
messe su 744 e 834. CODA 4.305, appunti in `DIFFERENZE-PRODUZIONE.md`.

**Prossimo passo**: il resto di `home @744` (swiper-fascia a una slide con i controlli, «In
evidenza», footer impilato, verificare le altre foto art-directed), poi `home @375`.

## 23/09 — la Home a 744

Tutte le fasce entro i residui già nominati (CODA 4.306). I caroselli sotto md si modellano come
il browser: `.swiper` a larghezza fissa che taglia, card alla loro altezza naturale, traccia alta
quanto la più alta della fila. Footer riportato al contenuto di produzione.

**Prossimo passo**: `home @375`, poi riordinare le tele nella sezione (375 · 744 · 834 · 1024 ·
1280 · 1920).

## 23/09 — la Home a 375: Home chiusa

La Home di produzione è composta alle sei tele, tutte entro i residui nominati (widget PST, frecce
38/46, arrotondamenti). Trovato e corretto un difetto di `.atom-card-carousel-controls` (24 frecce
col nero della library di illustrazioni). CODA 4.307.

**Prossimo passo**: «Investitori» (`/it/investitori`), con lo stesso metodo — misura della
produzione alle sei tele, composizione a 1024, poi le altre tele.


## 23/09 — «Investitori» alle sei tele

Composta con lo stesso metodo della Home: misura della produzione, 1024 per primo, poi le altre tele
clonate dalla più vicina, con intro e footer presi dalla Home della stessa tela. Tre fasce nuove
(bilanci a slide verticali, highlight a griglia 3×3 da lg e carosello sotto, «Per saperne di più» a
traccia piena), due token nuovi. Tutte le fasce entro i residui già nominati (widget PST, frecce
38/46, calendario ±4), CODA 4.308; le differenze dalla Home e dal kit in `DIFFERENZE-PRODUZIONE.md`.

**Prossimo passo**: la pagina successiva di `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Carriere» alle sei tele

Il metodo più rapido finora: ogni tela è un clone della Home della stessa tela, ridotto alle fasce
che servono (tutte forme che la Home ha già: intro, caroselli a fascia, fascia foto), e poi riempito
con lo stesso script. Scarti entro 1 px da md in su, −8 sotto md (frecce 38/46). CODA 4.309.

**Prossimo passo**: «Sostenibilità» (`/it/sostenibilita`) — fatta, v. sotto.

## 23/09 — «Sostenibilità» alle sei tele

Assemblata dalle fasce già composte della stessa tela (Investitori e Home), poi riempita per tela con
gli stessi script. Tutte le fasce entro 1,2 px, −8 sotto lg per le frecce. CODA 4.310.

**Prossimo passo**: «Governance» (`/it/governance`) — fatta, v. sotto.

## 23/09 — «Governance» alle sei tele

Assemblata dalle fasce già composte (Sostenibilità, Home, Carriere) più una card «Documenti» nuova.
Tutte le fasce entro 1,2 px, −8 sotto md per le frecce. CODA 4.311.

**Prossimo passo**: «Media» (`/it/media`) — fatta, v. sotto.

## 23/09 — «Media» alle sei tele

Quattro fasce, tutte da telai già composti; un difetto di componente trovato e corretto
(`.atom-visual-multiple-element`, 24 in meno sotto il testo). CODA 4.312.

**Prossimo passo**: le pagine applicative e le foglie di `PIANO-PAGINE-PRODUZIONE.md` (manager, codice
etico, database finanziario, …): metà montano il corpo col JavaScript, quindi si misura solo il DOM.


## 23/09 — «I nostri manager» alle sei tele

Prima pagina applicativa: intro minimale e due griglie di card reattive col titolo-CTA (3 + 24).
Tutte le fasce entro mezzo pixel. La pagina ha fatto emergere tre difetti di componente, corretti:
il `paddingTop` delle varianti `CTA-position=title` della card reattiva (16 invece di 10), il fondo
spento dell'intro `mode-minimal` da lg e la radice della briciola non maiuscola (stile nuovo
`body/body-small-strong-uppercase`). CODA 4.313.

**Prossimo passo**: la scheda di un manager (`laura-furlan`), poi codice etico, database finanziario, …
secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — scheda di un manager alle sei tele

La `foglia-manager` del kit dentro i telai di produzione, col rail della `menu` (nome e ruolo sotto la
foto) e la prosa vera. Fasce entro 1 px. Trovato di passaggio che la produzione nasconde il logo TG
Poste sotto sm: spento sui telai a 375 di tutte le pagine di produzione. CODA 4.314.

**Prossimo passo**: codice etico (`/it/governance/sistema-di-governance/codice-etico`), poi database
finanziario, glossario, … secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Codice etico» alle sei tele

Intro boxed con briciola dentro la colonna di testo (come la produzione, non come il kit), una fascia di
testo e una fisarmonica. La fisarmonica ha fatto emergere che `.atom-accordion-element` non era mai stato
allineato al kit (nessuna pagina del kit la usa): rifatto su `core.css`. Trovato anche un binding
sbagliato sull'intestazione di tutte le intro boxed da lg (32 invece di 24). Fasce entro 1 px, tranne una
riga di prosa a 834. CODA 4.315.

**Prossimo passo**: database finanziario (`/it/investitori/database-finanziario`), poi glossario, cerca,
… secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Database finanziario» alle sei tele

Intro boxed e fisarmonica per anno, dai telai del codice etico. Fasce entro 1,62. Corrette di passaggio le
icone della `list-file` (nere invece di `#0047BB`, anche sul kit). CODA 4.316.

**Prossimo passo**: glossario (`/it/education/educazione-finanziaria/glossario`), poi cerca, comunicati, …
secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Glossario» alle sei tele

La pagina più lunga finora (52 voci della lettera A, fino a 27 mila px a 375). Le voci non sono trascritte
a mano: `glo_parse.py` le estrae dall'HTML di produzione e uno script le compone. Ogni voce ha lo stesso
numero di righe della produzione a ogni tela tranne due. CODA 4.317.

**Prossimo passo**: «Cerca» (`/it/cerca-nel-sito`), poi comunicati (indice e foglia), calendario
finanziario, … secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Cerca nel sito» alle sei tele

Ricerca e filtri (cinque campi, due token di colonna nuovi), con la barra «Filtri» a xs. `main` entro 0,41
a tutte le tele. CODA 4.318.

**Prossimo passo**: comunicati (indice `/it/media/comunicati` e foglia), poi calendario finanziario, eventi,
presentazioni, bilanci e relazioni, trend di mercato, la nostra storia, Polis, Casina Poste — secondo
`PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Comunicati stampa» (indice) alle sei tele

Intro boxed dal database finanziario, fascia blu con la notizia in evidenza, ricerca, pillole, dieci card
vere e paginazione composta. Le card tornano al pixel a 1024 (la data a 22,4 dove manca il tag: in
produzione il `card-wrap` è flex). Fasce entro 1,8 a ogni tela salvo l'elenco a −5,12 (arrotondamento di
dieci card e due titoli). CODA 4.319.

**Prossimo passo**: la foglia di un comunicato (`/it/comunicati-stampa/benetton-group-17-04-2026`), poi
calendario finanziario, eventi, presentazioni, bilanci e relazioni, trend di mercato, la nostra storia,
Polis, Casina Poste — secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — Foglia di un comunicato alle sei tele

`foglia-comunicati` del kit col titolo nell'intro e il corpo del comunicato Benetton (grassetti, link e
`&nbsp;` presi dall'HTML). Entro 1,6 a ogni tela. Trovato e corretto un difetto dei telai del kit: da md i
bottoni di condivisione stavano 24 sotto il punto giusto. CODA 4.320.

**Prossimo passo**: calendario finanziario (`/it/investitori/calendario-finanziario`), poi eventi,
presentazioni, bilanci e relazioni, trend di mercato, la nostra storia, Polis, Casina Poste — secondo
`PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Calendario finanziario» alle sei tele

Variante dei comunicati: due gruppi di card senza testo, icona del calendario su «Scarica», intro senza
briciola. Elenco +5,28 a ogni tela, tutto arrotondamento delle date. CODA 4.321.

**Prossimo passo**: eventi (`/it/media/eventi`), poi presentazioni, bilanci e relazioni, trend di mercato,
la nostra storia, Polis, Casina Poste — secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Iniziative ed eventi» alle sei tele

Terza pagina del widget dei comunicati: gruppi per anno, card col testo. Entro 3 a ogni tela salvo 744
(−26,69: un titolo che il browser manda a capo e Figma no). CODA 4.322.

**Prossimo passo**: presentazioni (`/it/investitori/presentazioni`), poi bilanci e relazioni, trend di
mercato, la nostra storia, Polis, Casina Poste — secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Presentazioni» alle sei tele

Quarta pagina del widget: gruppi per anno, «Scarica» e «Ascolta». +4,88 a ogni tela, tutto arrotondamento.
CODA 4.323.

**Prossimo passo**: bilanci e relazioni (`/it/investitori/bilanci-e-relazioni`), poi trend di mercato, la
nostra storia, Polis, Casina Poste — secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Risultati e Bilanci» alle sei tele

Quinta pagina del widget: card senza data con una CTA di file. Entro 2,2 a ogni tela. CODA 4.324.

**Prossimo passo**: trend di mercato (`/it/investitori/bilanci-e-relazioni/trend-di-mercato`), poi la
nostra storia, Polis, Casina Poste — secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Trend di mercato» alle sei tele

Pagina di prosa (fino a 16 mila px a 375): quattro sezioni estratte dall'HTML e il carosello di «Investitori»
con due card. Ogni capoverso torna con le righe del browser; scarto massimo di pagina −10 a 375 (le frecce del
carosello). CODA 4.325.

**Prossimo passo**: la nostra storia (`/it/azienda/la-nostra-storia`), poi Polis, Casina Poste — secondo
`PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «La nostra storia» alle sei tele

Tre prose con elenchi, un carosello di articoli e la timeline del kit con 13 tappe illustrate, composta a mano
perché l'atomo della library non regge l'immagine tonda da 140. Ogni capoverso, voce e tappa torna con le righe
del browser; gli scarti sono arrotondamento e le frecce del carosello. CODA 4.326.

**Prossimo passo**: Polis (`/it/progetto-polis`), poi Casina Poste — secondo `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Progetto Polis» alle sei tele

Cinque prose, tre caroselli a griglia e quindici card-icon. Tre cose che l'altezza di pagina nascondeva: le
swiper della produzione non hanno la traccia grigia, le didascalie hanno righe vuote e note a 14 scritte
nell'HTML, e il pareggio JS delle card da md prende la più alta del gruppo. Nella fascia delle due card i 24
dell'intestazione spenta compensavano un `FILL` messo sulla card sbagliata: due errori che si annullavano a 834
e 1024. Scarti di `main` entro ±2 da lg, −24 sotto (le frecce). CODA 4.327.

**Prossimo passo**: Casina Poste (`/it/azienda/casina-poste`), l'ultima pagina di `PIANO-PAGINE-PRODUZIONE.md`.

## 23/09 — «Casina Poste» alle sei tele

Ultima pagina del piano. Sei fasce composte da telai già collaudati (Polis, Home, Media) e riempite coi
contenuti di produzione. Tre scarti da capire, tutti chiusi: il carosello «In evidenza» ha tre slide da md
(token nuovo `track-full/1-3-3-3`), l'immagine dei contatti è 1392:716 e non 16:9, e la foto dell'intro sotto
md è un `img` a misura naturale, non un `cover`. Scarti di `main` entro ±1 da md, −17 sotto (le frecce di due
caroselli). CODA 4.328.

**Prossimo passo**: il piano delle pagine di produzione è chiuso (`PIANO-PAGINE-PRODUZIONE.md`). Restano i
residui nominati — frecce del carosello 38/46, pittogrammi di `media.poste.it`, ordine delle icone social del
footer — e la decisione dell'utente su cosa portare in library (timeline con immagine, card-icon con nota).

## 23/09 — Fra produzione e kit vince il kit

Decisione dell'utente. Le differenze della produzione sono ora in `SEGNALAZIONI-PRODUZIONE.md`, divise in
scostamenti da una regola del kit (15), forme che il kit non ha (12), difetti di resa e di markup, errori di
contenuto. Rileggendo il registro sono uscite tre affermazioni false: `bg-primary-light`, `section-split` e
`mode-minimal` c'erano già nel kit (in `core.css`, nel changelog e nelle vetrine; le avevo cercate solo nelle
pagine). Corrette in `DIFFERENZE-PRODUZIONE.md` e `CLAUDE.md`. Al kit vanno due segnalazioni nuove
(`section-spit`/`section-split`, «Slide precendente»).

**Cosa comporta per Figma**
- **Componenti**: niente da rifare. Ho ripassato le correzioni di componente fatte durante le pagine (CODA
  4.286–4.328): erano tutte ancorate al CSS del kit, nessuna segue la produzione.
- **Token nati da forme che il kit non ha**, nella collection `Responsive`:
  `mod-cardset/carousel/slide-width/track-lg-10/*` (tre profili) e `…/track-full/1-3-3-3`,
  `page/manager-grid/*`, `page/list-arrow/*`, `page/search-filters/*`, `page/glossary/search-width`,
  `page/body-column/lg-8-offset-2-nested-text`. Servono solo ai telai di produzione: da tenere finché ci sono i
  telai, da togliere se si allineano al kit.
- **Telai «… - Produzione»**: dove la produzione si scosta da una regola del kit, oggi riproducono la
  produzione (testo delle card a 16/24, 16 sotto il titolo, card pareggiate, data a 22,4, «PDF» acceso, card con
  ombra nei comunicati, briciola nella colonna, header e footer di produzione…). Le frecce sono già a 38 come nel
  kit. Da decidere con l'utente se restano una riproduzione della produzione o si portano al kit.

## 24/09 — I telai di produzione portati al kit

Decisione dell'utente: «portiamoli al kit e segnaliamo tutto». Lavoro per categorie su tutti i 132 telai insieme,
partendo da un inventario degli override (`instance.overrides` raggruppati per componente, nodo e proprietà):

1. **Header e footer**: sostituiti con quelli di `index @W` del kit, stessa tela.
2. **Card** (1.014 istanze): `tools/figma/card-reset.js` confronta ogni istanza con la sua main e riporta padding,
   gap, dimensionamento verticale, stili di testo e righe massime. Prima a vuoto (conteggio), poi per gruppi di
   pagine, poi di nuovo a vuoto dopo il rastrello: zero differenze.
3. **Liste applicative**: card senza ombra a 24, mesi a 48, come la pagina `comunicati` del kit.
4. **Moduli**: timeline, briciole (sette pagine con intro boxed, visibili da 744), comunicato foglia, titoli
   delle fasce foto.
5. **Contenuto vuoto**: `&nbsp;`, `.caption` e `p.note` vuoti, stacco del modale.

Verifica visiva su comunicato, Polis, Trend e Codice etico. Le altezze non si collaudano più contro la produzione
(i telai ora ne differiscono apposta) e non c'è un kit della stessa pagina: il collaudo è il confronto
istanza/main a zero e lo sguardo.

Rileggendo il CSS sono cadute altre due voci del registro (data maiuscola, nome a capo nel bottone): erano il kit.
`SEGNALAZIONI-PRODUZIONE.md` ha ora in fondo lo stato dei telai, voce per voce, e cosa non è stato riportato e
perché. CODA 4.329.

**Prossimo passo**: passare `SEGNALAZIONI-PRODUZIONE.md` a chi mantiene la produzione e
`SEGNALAZIONI-KIT.md` al team HTML. Poi, se l'utente vuole, decidere cosa della sezione 2 (forme che il kit non ha)
entra nel kit e nella library.

## 24/09 — Contenuti di produzione, tutto il resto kit

Precisazione dell'utente: «contenuti di produzione, tutto il resto kit». Domande e risposte: caroselli del kit
per tipo di card; i moduli restano quelli scelti dalla produzione (per es. l'intro boxed negli indici); widget
PST e timeline fotografica restano come sono, segnalati.

Prima di convertire ho misurato il kit sul DOM, con pagine di prova temporanee (`__lock*`, `__g6x*`, tolte
dopo): il carosello 01 con 2 e 3 slide e con e senza CTA, il 06 con 3, 6 e 9 slide. Due fatti che hanno cambiato
il piano:
- **Swiper blocca** quando le slide sono ≤ `slidesPerView` (`watchOverflow`): il kit nasconde frecce e pallini e,
  senza CTA, anche la riga dei controlli, e il margine sotto la `.swiper` va a 0. Quindi i caroselli di
  produzione «senza controlli da lg» erano già il kit: la voce del registro era sbagliata.
- Il 06 con `grid.fill: "row"` fa 2 righe da 3 con 6 slide e 3×3 con 9; da xxl la slide è 342,66 (inset).

Poi, per fascia e per tela: clono la fascia del kit della stessa tela (`index` «03 carosello 01»,
`sub-sostenibilita` «04 carosello 06 (griglia)» e «02 carosello 05b», `index` «07 carosello 03a»), copio
l'intestazione, sposto le card di produzione nello slot `cards` (larghezza legata al token della card del kit),
applico il blocco e il ritmo (il `paddingTop` della fascia perde i 24 che nel modulo del kit sono il
`paddingTop` del modulo; il `paddingBottom` resta quello della produzione), e tolgo la fascia vecchia.
Script in `tools/figma/carosello-kit.js`: fase A clona, B1 intestazione e controlli, B2 card
e ritmo, B3 toglie. Ogni fase in una chiamata a sé (le istanze mutate rigenerano gli id).

Le forme residue: `list-arrow` → `ul.list-file` del kit; paginazione → quella della vetrina `ui-paths`
(`.atom-button sm`, niente «primo»/«ultimo»); «Filtri» di Cerca → `.atom-accordion-element`. Ricerca e alfabeto
del glossario erano già fatti di pezzi del kit.

Errori miei, presi guardando gli scatti e non dai numeri: titolo di fascia copiato dalla proprietà (vale il TEXT
se il nodo ha un override), intestazioni nascoste riaccese, una card residua di un clone resa visibile. Dopo
quegli scatti ho rifatto l'inventario dei titoli contro la sonda della produzione (`prod-render/car-audit*`).

Verifica: `card-reset` a vuoto su 726 card con zero differenze, rastrello su 2.700 TEXT, scatti. CODA 4.330;
`SEGNALAZIONI-PRODUZIONE.md` sezione 2 ha ora la colonna «forma del kit» e lo stato dei telai è aggiornato.

**Prossimo passo**: invariato — passare i due registri a chi mantiene la produzione e al team HTML.

## 24/09 — Sull'header vince la produzione

Decisione dell'utente. Applicata ai **telai di produzione**, non al componente: `mod-header` della library resta
quello del kit. Sonda della produzione a 375 · 744 · 1024 (`prod-render/hdr/`), poi override sulle 132 istanze in
due passi (booleane della barra federata, poi etichetta, voci spente, PST grigio, globo, padding del bottone
`p-md-0`). Testo di «I nostri siti» al pixel su tutte le tele; il logo TG resta 3,39 a sinistra per la larghezza
del testo. CODA 4.331.

Poi l'utente ha deciso che anche la library segue la produzione («in particolare per il menu "I nostri siti"») e
che il PST deve avere entrambi gli stati. `comp-header-barra-federata` è passata alla forma del sito (via le voci
del kit e «Sei in», padding del bottone su due variabili per modo, TG legato alla nuova `BS/is-sm-up`, globo di
default, booleane rinominate `has-sites-menu` e `has-tgposte`); `.atom-stock-pill` aveva avuto `status=gray`, tolto subito dopo (v. sotto). Poi reset degli
override e booleane su `mod-header`, 54 telai del kit, 132 di produzione e 78 barre dei mockup del menu. Le
altezze non cambiano. CODA 4.332; la differenza del kit è in `SEGNALAZIONI-KIT.md`.

Poi l'utente: un solo grigio per il PST, quello del kit, purché il contrasto sia giusto, e le differenze col sito
segnate. Il kit non ha un grigio per il PST (solo `text-bg-success`): il grigio della library è `negative`,
`#46474A` = `.bg-neutral-30` del kit, testo bianco a 9,29:1. Tolti `status=gray` e le sue due variabili; i telai di
produzione sono su `negative`. Il `#C6C6C9` del sito è ora una differenza della produzione (SEGNALAZIONI-PRODUZIONE
1.8, DIFFERENZE). CODA 4.333.

## 24/09 — Foundations

Richiesta: «sistemiamo le foundations». Ogni scheda è stata collaudata contro il file (nomi citati, stili, legami dei
campioni, catene di alias e consumatori, istanze fantasma), non contro i suoi stessi numeri. Correzioni in 01 (ruoli
delle famiglie, gradino 20 del blu, consumatori unici), 02 (conteggi degli stili), 03 (collection `Responsive`, stroke,
ombra), 04 (quattro nomi di moduli che non esistono), 06 (fantasma portrait tolto, celle 9:10 e reactive 16:9 title
aggiunte), 07 (46/38, bordo 2 legato, hover senza velo), 09-11 (refuso e Do / Don't). Su scelta dell'utente la Select
è passata dalla 05 alla 09 e le schede 05 e 08 sono state tolte. La tavola è su due file senza sovrapposizioni e
senza testi che sbordano. Restano da decidere: i tre primitivi alfa senza alias, la frase del 62 % senza fonte nella
03, e se mettere nel repo uno script di collaudo della page. CODA 4.334.

Poi l'utente: via i tre alfa, la frase del 62 % resta, sì allo script, «Sistema Select». La Select in errore era già
rossa (il grigio era uno scatto ridotto); mancavano la chevron colorata per stato e il disabilitato completo, presi dal
DOM di `uiform0003`. Dallo stesso DOM è uscito che la tipografia del form era sbagliata sugli stili condivisi (valore ed
etichetta Medium invece di 400, supporto a 24 invece di 18, colore del supporto): corretti gli stili, non le istanze;
le altezze dei telai non si muovono. Dei tre alfa ne ho tolti due: `white/100-alpha-90` è l'hover della card
ritratto dichiarato dal kit e resta. Lo script `tools/figma/foundations-collaudo.js` ha trovato un fantasma vero nella
card reattiva 9:10, sistemato. CODA 4.335.

Poi l'utente su `warning` e `read-only`: «lasciali e segnala». Restano; voce nuova in `SEGNALAZIONI-KIT.md` con tre
punti da decidere nel kit (spessore del bordo di `warning`, etichetta e messaggio dello stato, `read-only` su una
select che in HTML non lo prevede); una riga nella descrizione di `comp-input-field`, `comp-select` e `comp-text-area`.
CODA 4.189 e 4.193 chiuse come decise.

## 24/09 — I commenti dell'utente sul branch

Trenta commenti, tutti di oggi. Corretti: le righe di card della 06, la testata della 07, il margine delle Do / Don't
(09-11), le colonne del footer a 375 e 744 (pavimento nuovo `comp-footer-main/col-stack-floor`), lo stacco prima del
footer su 24 telai, il campo di ricerca (pillola chiusa, una riga, anello di focus), le section di Pages. Su richiesta
dell'utente `mod-infografica` sostituisce il segnaposto del grafico in `sub-investitori` (scostamento dal kit). Sui
caroselli nessuna correzione: una prova in memoria sul DOM del kit mostra che le card non si pareggiano, quindi le
altezze diverse sono giuste. Risposte scritte in ogni thread; la risoluzione resta all'utente. CODA 4.336.

Secondo giro di commenti: l'utente contesta il «niente pareggio» sui caroselli. Aveva ragione a dubitare del metodo: la mia
prova modificava il DOM dopo il caricamento. Rifatta modificando l'HTML generato prima del caricamento, il risultato non
cambia (il kit non pareggia, il sito sì), e una tavola affiancata sito / Figma / kit lo mostra. Decisione dell'utente in
sospeso (CODA 4.337). Le 25 section di Pages stanno su quattro righe (kit; produzione 8 · 8 · 6): la fila unica non entrava.

### Pareggio delle card e niente buchi (decisione dell'utente, 24/09)

«Devono pareggiare! niente buchi a destra e altezze equalizzate», poi «equalizza anche i telai kit» e «vale anche
sulle griglie di card». Censiti i caroselli di Pages (78 nei telai del kit, 138 in produzione; 138 in tutto hanno almeno due card) e misurate sul sito
le fasce con posti vuoti (`prod.mjs`-like, `equalizeHeightCard-*`, `slidesPerView`, posizione delle card).

- **Buchi**: Carriere «Perché scegliere», Polis «Sportello Unico», Casina Poste «Attività sportive» a 1024/1280/1920
  sono fasce a due card in `col-lg-10 offset-lg-1` (card 376 · 451 · 526, traccia 824 · 974 · 1124): card allargate,
  modulo stretto col padding (+80 · +95 · +110), traccia e foto 16:9 seguono da sole. Trend e le card-icon a 744
  (Investitori 06, Sostenibilità 05b, Polis 06) centrate. «Highlight 2025» e le griglie 06 a 1280/1920 con la slide
  a traccia piena del sito (356; 378 con 62 di stacco da xxl) invece di 292,66/342,66. I comunicati a 834 partono da
  sinistra (erano centrati con una card fuori a sinistra).
- **Altezze**: caroselli con la card più alta `HUG` e le altre `FILL` fino a `row`/`body`; card-icon `FIXED` al
  massimo, contenuto in cima. Griglie fuori carosello, da md: Polis «Principali obiettivi» (304 · 328 · 304 · 304),
  manager (vertici e 24 manager, 292/367 · 312/362 · 324,5/374,5 · 362/412), Home «Bilanci e relazioni» (138).
  Sotto md le colonne sono una card per riga: non c'è niente da pareggiare.
- **Verifica** in lettura separata: 138 gruppi su 138 con scarto 0 e margini simmetrici; larghezze rilette (sei card
  erano tornate a 296/356 senza errori: riscritte). Scatti di Carriere, Trend, Polis e manager; Carriere a 1024
  confrontata col sito: traccia e card coincidono, la card è 489,5 contro 460 per il testo 18/140 % del kit (1.2).
  Telai del kit: altezze invariate contro `kit-altezze.tsv` (restano i residui noti, `sub-investitori` è
  `mod-infografica`). Section di Pages rilette: margini a 160/200, passo 800, niente sovrapposizioni.
- Scarti che restano, noti: manager e Polis più alti del sito (testo 18/140 % del kit contro 16/24). CODA 4.337 chiusa.

### Commenti del 24/09 pomeriggio (CODA 4.338)

Sette commenti, tutti chiusi con risposta nel thread.

- **Intro fotografica a 834** («fix larghezza visual», Sostenibilità): `Responsive=lg` appuntato sull'istanza dell'atomo.
  Censimento dei pin su tutti i telai: 15 casi, stesse cinque pagine a 834 · 1280 · 1920. Tolti, riletti: i container
  sono 375 · 540 · 720 · 960 · 1140 · 1320 su tutti i 66 telai con l'intro fotografica.
- **`mod-tabella`**: binding di spaziatura sulle main di riga e intestazione (v. CLAUDE). Sciolti, istanze riportate,
  514 per variante, colonne allineate fra intestazione e corpo, fondo tolto dalla didascalia.
- **Titoli in inglese**: 19 section rinominate sulle page di libreria. Non toccate le section di Pages (sono nomi di
  pagine del sito) né quelle di `.Backup`.
- **Image assets**: `kit — photos` (le 20 foto e il grafico, prima sciolte), `image placeholders`,
  `production — pages` (153 asset in 19 righe, una per pagina, nomi `prod/<pagina>/<asset>`). In fila a y=0, passo 400.
- **Foundations**: 07 · 09 · 10 · 11 nel formato della 01; 06 senza data; barra in testa uguale ovunque; righe
  riallineate a 200. Collaudo: nessun rilievo di tavola (restano gli avvisi «celle» noti). ⚠ Nella 11 il quadro delle
  varianti di radio e checkbox è scalato (testi a 7-8 px): c'era già, da rifare con istanze a misura.

### Scheda 11 e scheda manager (24/09, CODA 4.339)

- **Foundations 11**: istanze di `comp-selection` rifatte a misura piena (le vecchie erano scalate), due per riga.
- **Scheda manager**: ora è Paolo Iammatteo (`/it/azienda/chi-siamo/i-nostri-manager/paolo-iammatteo`, anche in
  `scratchpad/pagine-produzione.tsv`). Testi sostituiti per contenuto (nome, ruolo, biografia a quattro paragrafi; la
  nota sulle partecipazioni è la stessa), foto caricate sui nodi `prod/manager-scheda/*` di Image assets e rimappate per
  `imageHash` nei sei telai. Altezze contro il sito: lo stesso scarto che aveva Furlan, tranne 834 (−25: una riga di
  biografia in meno in Figma).

### Commento «manca link» e giro dei residui (24/09)

- Scheda manager: i due link della nota («qui», «effettuato operazioni») sottolineati e legati a `base-text/link`
  (#0047BB, il colore misurato sul sito) nei sei telai.
- CODA: corrette la 4.110 (bordo 3 e testo a 19 nel menu contestuale, telai del kit invariati) e la 4.20 (`has-share`);
  chiuse come superate o verificate la 4.19, 4.248, 4.288, 4.98. Restano aperte soprattutto decisioni di team e famiglie
  ancora da costruire (v. risposta all'utente del 24/09).


### Testi, stili e catena dei token (24/09, CODA 4.340)

- **Catena**: primitivi → Semantic/Responsive → Theme e token di componente. Nuovo livello Semantic per la tipografia
  (`typography/font-family/default`, `typography/font-style/*`): gli stili non puntano più ai primitivi
  `text/font-weight/*` e `text/font-family/*`. Dimensioni su `headings/font-size/*` e `text/font-size/*` (Responsive).
  Gli undici alias «stesso livello» rimasti sono token di componente che puntano a token condivisi: ammessi.
- **Stili**: 129 (70 pubblici, 59 `.documentation/*`). Nuovi quelli della prosa composta (`body/body-default-prose*`,
  interlinea 25,1875 px) e quelli che mancavano ai tratti in grassetto e alle note (`heading/heading-2-strong`,
  `asset-specific/content/fs-base-strong`, `asset-specific/card/caption-note`, …).
- **Testi**: zero senza stile sulle page di libreria e su Pages. Esenti e dichiarati: Cover, barre di stato «9:41»,
  il grafico scalato della 01. `.Backup` non toccato.
- **Primitivi sui nodi**: zero, tranne i 54 swatch della palette primitiva. 48 testi portavano un **legame fantasma**
  (nessun carattere lo usava, ma `boundVariables` lo elencava): ricreati da zero con gli stessi segmenti, altezze uguali.
- Verifiche: altezze dei 186 telai di Pages contro l'istantanea di prima (solo i −1 già noti), collaudo Foundations
  (solo avvisi «celle»), calendario di `foglia-comunicati` contro il DOM a 375.

### Residui del 24/09 sera (CODA 4.341)

- `.atom-button` ha l'asse `icon-only` (il `.btn-cta` del kit): 66 varianti, 589 istanze migrate. Dopo la migrazione
  le frecce dei caroselli erano tornate chevron su 93 coppie: la main di `.atom-rail-controls` portava ancora `008a`/`008b`
  (prima le correggevano override sulle istanze, che il cambio di variante ha fatto cadere). Corretta la main.
- `comp-text-area` (etichetta al primo livello, campo 86), `comp-card-icon size=small` (icona 24), slot con valori
  preferiti. 4.29 · 4.63 · 4.4 · 4.35 erano già superate; la 4.58 resta sull'istanza per come il kit collassa i margini.
- Resta aperta la **4.225** (drilldown del menu).
- **Drilldown del menu (4.225 → 4.342)**: `mod-drilldown-menu` (Navigation, section «menu», le section a destra spostate
  di 474), `layout=columns` da lg e `layout=single` sotto; nei sei telai `menu` come overlay `ABSOLUTE` sotto il header,
  altezze invariate. Voci e titoli al pixel col DOM; la card mini resta più alta (residuo nominato in CODA).
- **Card mini (4.343)**: `comp-card-mini` rifatta sulla `.card-mini` del kit (padding, foto 136 fissa, bordo `#E2E2E6`
  dentro, testi del kit); nel drilldown le card sono al DOM a tutte le tele. `variant=pic` senza ancora: domanda all'utente.

### Decisioni dell'utente del 24/09 sera

- Vince la library su hover in scuro, testo card in scuro e colori di stato del form (4.183 · 4.203 · 4.185; regola
  in CLAUDE). Stili 4.32 · 4.47 · 4.67 approvati. Card da vetrina (4.214) tenute; `comp-card-mini variant=pic` tolta.
- Fatti: righe alternate della tabella (`.atom-table-row` `striped`, 4.344) e `comp-blockquote` al posto delle 24
  citazioni composte (4.345), altezze dei telai invariate. 4.2 era già superata.

### Foundations, i campioni (24/09 sera, CODA 4.346)

- 02 rigenerata dagli stili (73 righe, sezione nuova asset-specific/utility); 07 con la griglia degli stati corretta
  (etichette tertiary/link erano invertite) e i Do/Don't veri; 09 · 10 · 11 con tutti gli stati e campioni nei Do/Don't;
  06 con card-icon small e card picture; 01 con pillole rigenerate e 25 righe di catena.
- Correzioni emerse dai campioni: interlinea 24 su `input/placeholder` e `input/value`; `comp-text-area` a 88 con bordo
  2 px negli stati e disabilitata a tre righe tratteggiata.
- Collaudo pulito (sei avvisi «celle»). Seconda fila della tavola spostata a y 9298.

## 25/09 — Il main dopo il merge del branch «1709» (CODA 4.347)

L'utente ha fuso il branch nel main e pubblicato. Collaudo e riordino sul **main** `QWgXy1MfSjIrA8SHMT6Snk`
(il branch non è più leggibile dal connettore; via REST sì, ma la sua geometria salvata è in parte **scaduta**:
non fa da riferimento per le altezze, lo fanno il kit e la produzione).

- **Struttura**: identica al branch (page, id di nodo, 485 componenti, 78 set, 549 variabili per valore, stili).
  Le modifiche fatte dall'utente dopo il merge (section «band parts» e «Menu - Legacy» tolte, `.misc-atoms`,
  section spostate, pin di modo su alcune section) sono rimaste come sono.
- **Regressione vera**: legami di variabile che sulle main del branch erano inerti e sul main si sono attivati
  nelle istanze. Tolti 134 + 257 legami, tenendo il valore che la main mostrava (per i 134 il valore crudo del
  branch, verificato sulla geometria). Telai del kit entro 20: da 8 a **45/54**; `index @375` −5,25 come prima del
  merge; manager di produzione tornati a 4.557 · 4.417 · 4.505,5.
- **Pulizia**: 76 legami a variabili cancellate, un'istanza fantasma nascosta, 15 raggi su primitivo, 42 nodi orfani
  sulla Foundations, clip e `maxWidth` del footer, velo del drilldown (25 % → 50 %).
- **Tavole**: gutter 400 e partenza da (0,0) su Display, Navigation, Layout, Extra; section di Pages riallungate.
- Collaudo Foundations: i soliti sei avvisi «celle».
- Strumenti: il censimento dei legami inerti (valore del nodo ≠ `variable.resolveForConsumer(nodo)`) è in
  `CLAUDE.md`; il confronto branch ⇄ main per REST si rifà con `/v1/files/:key/nodes?ids=<page>` sui due file.

## 25/09 — Code Connect rifatto (CODA P3)

I 53 file erano impalcatura: 52 non leggevano nessuna proprietà del componente, l'ultimo ne leggeva due che non
esistono più. Rifatti sui componenti del main con l'HTML del kit come esempio, più i sei pubblicati che mancavano
(`comp-blockquote`, `comp-card-picture`, `comp-figure-table`, `mod-contextual`, `mod-drilldown-menu`,
`mod-swiper-slide-grid`). Strumenti nuovi: `tools/figma/cc_schede.py` (schede dei componenti dal file, in
`scratchpad/code-connect-schede/`) e `tools/figma/cc_collaudo.py` (proprietà lette ⇄ dichiarate, opzioni di variante
tutte mappate, `id` = nome del file). **Non pubblicato**: `npx figma connect publish` va lanciato su decisione
dell'utente.

## 25/09 — Code Connect pubblicato, Figma più vicino al kit (CODA 4.348-4.350)

Code Connect pubblicato su decisione dell'utente. Poi tre audit in sola lettura (card, form e navigazione, moduli)
hanno confrontato gli snippet renderizzati (`get_code_connect_map`) col markup del kit, e le differenze sono state
divise in tre gruppi: difetti di Figma, difetti dei template, divergenze già decise.

- **Figma**: circa 40 correzioni su card, form, footer, tabelle, moduli e navigazione. L'elenco è in CODA 4.348.
  Le proprietà tolte o aggiunte cambiano i template: le schede vanno rigenerate (`cc_schede.py`) prima del collaudo.
- **Collaudo dei telai**: una mutazione di massa (la `label` sulle 2.168 pillole) ha congelato 40 telai.
  Scioglimento dei `HUG` in altezza **e in larghezza**, poi il rastrello sui testi: tutti tornati al valore di prima,
  48/54 entro 20 dal kit. Lo script di scioglimento con la larghezza è quello da usare d'ora in poi.
- **Aperti** (4.349, 4.350): `mod-visual-accent` ha un'àncora (`module-display` `primary-accent`), il bottone video
  della gallery è spento ma non tolto, i segnaposto di `mod-infografica`, il paginatore (serve un tondo con testo),
  l'àncora del rail, `mini` e `full h3`, i testi segnaposto delle main, masonry e widget-foto, i default dell'intro boxed.
- **Code Connect ripubblicato** con i template corretti dall'audit: 63 file, 5 nuovi (`atom-accordion-element` e le
  quattro main dedicate delle tabelle, `atom-table-{heading,row}-{comunicati,cda}`), `comp-card-logo` tolto. Schede
  rigenerate, collaudo 0 errori e 0 avvisi. Sul render vero le icone uscivano tutte `001b`: ora si leggono dallo
  snippet dell'icona connessa (lezione in CLAUDE); verificati `mod-widget-utility` (077a, 056a) e il campo «Dal» di
  comunicati (012a). Da verificare a occhio in Dev Mode: la card-icon con l'illustrazione `pilastri-sostenibilita`.

### Le nove decisioni dell'utente sui punti aperti (CODA 4.351, eseguite)

Video della gallery spento e tenuto; `mod-visual-accent` rifatto dalle fasce 08 e usato in `foglia-customerexp`;
infografica di `sub-investitori` come la produzione; tondo con testo in `.atom-button` e paginatore del kit; rail
con due forme (`filters`, `swiper`); intestazione senza `mini`; solo i refusi nei testi delle main; masonry e widget
foto a immagini nude, via tre rapporti della ritratto; intro boxed coi default del kit e le 55 istanze fissate.
Telai del kit entro 20: 49/54. Code Connect ripubblicato (collaudo 0 errori, 0 avvisi; render verificato).

### Residui chiusi (CODA 4.353)

`<a>`/`<button>` per regola nel template; ritratto con citazione; masonry con intestazione e bottone spenti; lista,
briciole, text area, main-menu-item, badge, selezione e footer allineati; tre componenti staccati dal file rimessi a
posto; Code Connect verificato sul render (illustrazione, citazione, link). Resta solo: social del footer vettori
(nessuna icona nella library esterna) e quattro avvisi «celle» della Foundations.

### Theme ridotto ai colori con un corrispondente scuro nel kit (CODA 4.355)

Theme 147 → 38. Il criterio è il DOM: `node tools/gate/tema_diff.mjs` (pagine + provini, chiaro contro
`data-bs-theme=dark`) → `scratchpad/tema/diff.tsv`. Le altre 93 variabili sono in `Component` (nuova, un modo) o in
`Semantic`; 16 orfane senza ancora eliminate. Rimappatura con `tools/figma/rimappa_variabili.js`, verifica REST a zero
legami, poi cancellazione. Collaudo telai invariato (49/54 entro 20), Foundations 01 rigenerata.
⚠ Se la library è già stata pubblicata una volta con le vecchie variabili, i file che la usano vedranno le 109
variabili tolte come mancanti finché non accettano l'aggiornamento: la pubblicazione resta una decisione dell'utente.

### Commenti del 25/09 sera (CODA 4.356)

`.atom-page-item` al posto del tondo con testo del bottone; `.misc-atoms` smembrato; `.atom-visual-accent-element`
eliminato e titolo di `mod-visual-accent` corretto; tabelle a celle generiche con slot (via le main per pagina).
Code Connect ripubblicato, collaudo 0 errori e 0 avvisi. Risposte `FATTO-2509` sui cinque commenti.

---

## 26/09 — Le domande aperte, decise e chiuse (CODA 4.357)

PR #2 unita (merge del 26/09); il lavoro di oggi riparte dal main sullo stesso branch.

**Decisioni dell'utente** (dodici domande, risposte in blocco): separatore e pallino scuri al kit, fondo pagina
resta; via tutte le variabili orfane dopo il censimento; via gli assi del pallino della timeline; campo data con
l'addon come il kit; gallery «sull'atomo condiviso» (poi non è servito: era già 24 · 24); overlay chiaro del visual;
CTA xxl del carosello 00 come override sui telai; modale e «Focus intro» da costruire; 21:9/21:5 e trim da verificare
(poi decido io); `.comp-pill-button` via se senza istanze; grigio «1.2 MB - PDF» resta DLS; barra a pillole chiusa.

**Eseguito**:
- Theme: `colors/bs-gray/700` (#495057) nuovo primitivo + semantico; separatore scuro lì. Il pallino era un anello:
  ora cerchio pieno in cella 16 (8 · 5,28 · 2,64), nero al 20 % / bianco al 60 %, passo 16 e larghezza 80 come i
  `dynamic bullets` di Swiper; le 20 varianti di `.atom-dots` mostrano solo i pallini che esistono (attivo ± 2).
- Otto variabili orfane cancellate (censimento REST su nodi, alias e stili). Due consumatori nascosti: un titolo
  (rilegato) e 14 istanze con la main **cancellata** nei mockup «Storia» di `.Backup`, staccate.
- `.atom-v-steps-indicator` a una forma; `comp-input-field` con `input-group-addon`; `.atom-visual-multiple-element`
  con l'asse `overlay`; `index @1920` con la CTA centrata e i controlli bloccati come nel kit.
- Page nuova **«Overlays»** (`18459:201`) con `mod-modal` (content · image), token `mod-modal/*`, anteprime alle
  quattro tele entro 1 px. **«Focus intro»** in `sez-intro` (Content sections): sei provini a 1024, istanze.
  Strada facendo: lo stacco titoli → CTA delle due varianti di `mod-intro-boxed` era 32 (override a
  `global/default-spacer`), ora 24 come il kit.
- `.atom-pill type=crumb-trim` per il trim delle briciole; `.atom-pill-button` e il vecchio `atom-navigazione-rail`
  senza più riferimenti vivi (le 12 barre di `.Backup` ora sono `comp-navigazione-rail`).
- Tre telai di produzione avevano `HUG` congelati (Carriere @1024, Database finanziario @1920, Storia @1920):
  sciolti con `scioglimento.js` + rastrello, tornano ai valori di prima.
- Foundations 01 rigenerata dal file con `tools/figma/foundations-01-consumatori.js`. Sonda: `--prima=<js>` per
  misurare stati che esistono solo dopo un'interazione (la modale aperta).
- Code Connect: `mod-modal` nuovo; `mod-visual-minimal`, `.atom-pill`, `.atom-breadcrumbs` aggiornati. Collaudo
  0/0, pubblicato (61), render della modale verificato (footer compreso).
- Registro: 20 voci vecchie chiuse o marcate superate.

**Collaudi**: telai del kit 49/54 entro 20 (invariato, residui nominati di `sub-investitori` e
`foglia-customerexp`); Foundations 4 avvisi «celle» noti; variabili 532 (Primitive 116 · Responsive 219 · Semantic 75
· Theme 32 · Component 90).

**Resta aperto**: pubblicazione della library (decisione dell'utente; ⚠ con Theme ridotto e le orfane tolte, i file
consumatori vedranno mancanti le variabili cancellate finché non accettano l'aggiornamento); commenti `FATTO-2509` e
`CHIUDI-2509` da risolvere a mano in Figma; social del footer come vettori; 4 avvisi «celle»; segnalazioni al team
del kit (`SEGNALAZIONI-KIT.md`).

### Versioni aperte delle parti nascoste dal layout (CODA 4.358)

Regola dell'utente: dove una tela raccoglie una parte della pagina dietro un comando, si disegna anche aperta.
Fatti `cerca @375 — filtri aperti` (Cerca - Produzione) e `foglia-educazione-finanziaria @375 · @744 · @834 — menu
aperto` (Foglie - Esempi), collaudati contro il DOM aperto (`--prima=` anche in `prod.mjs`). Il campo del form ora
tiene il testo su una riga e lo ritaglia, come un `input`. Telai del kit invariati (49/54 entro 20).

### Nove commenti del 26/09 (CODA 4.359)

Risposti `FATTO-2609`: icone della tabella (84, verdi/rosse come il kit), drilldown bianco fino al bordo, telai
`menu` tagliati alla finestra, fasce `content-evidence-dark` di nuovo blu (effetto collaterale della riduzione di
Theme, censito: unico caso), modale già a 16, textarea con testi lunghi e ritaglio, page Display riordinata.
Telai del kit 49/54 entro 20.

### Textarea e disabilitato del form (CODA 4.360)

Default della textarea accorciati: stanno in tre righe anche nell'istanza da 262 del Do/Don't, niente più
ritaglio. Il disabilitato di textarea, input e select era fatto con l'opacità a 0,5 (il modello di checkbox e
radio): il kit lo rende a opacità piena, label e testo #909194, bordo tratteggiato. Corretto sulle nove varianti,
nuovo token `comp-input/label/disabled`, chevron della select disabilitata di nuovo visibile.
Poi la scheda 10 · Text area ha avuto le tre celle col segnaposto che mancavano (valido, avviso, disabilitato):
13 varianti su 13, griglia in ordine di stato.

### Residui del registro (CODA 4.361)

- **Sonde**: `--max` predefinito a 50 in `misura_elementi.mjs` e `prod.mjs`, con un avviso quando il tetto taglia.
- **Varianti xs**: le tre intro rimaste a 360 ora sono a 375; nessun telaio si è mosso (49/54 entro 20).
- **Barra federata**: la barra della voce attiva era già giusta (0,2 di scarto, misurata con un elemento reale al
  posto del `::after`). Era sbagliato l'**hover**: `#4270E4`, mentre kit e produzione restano `#1A1C1E` perché la regola
  ha lo spazio prima di `:hover`. Token di hover riportati al riposo, segnalato al kit. Nuova sonda
  `tools/gate/hover.mjs`, che usa il puntatore vero.
- **Consumatori di tutte le variabili**: `tools/figma/consumatori.py` (REST) più `consumatori-proprieta.js` (plugin, per
  i legami sulle proprietà di componente, che la REST non vede). Su 534 variabili le orfane sono **74**:
  `.Primitive` 5, `Component` 4, `Responsive` 47, `Semantic` 18. Le ho verificate anche lato plugin, page per page.
  **Non le ho cancellate**: è da decidere con l'utente.
- **Registro**: 38 righe senza esito marcate. Le 28 lezioni rimandano a CLAUDE.md, le altre 10 hanno il loro esito.
  Restano aperte solo le voci da portare al team (4.6, 4.8, 4.49).

### 57 variabili orfane tolte (CODA 4.362)

Su conferma dell'utente sono state tolte 57 variabili: i 5 primitivi, 47 di `Responsive`, 2 di `Component` e 4
primitivi `utility/rem/*` rimasti orfani a cascata. Restano i 18 semantici (la scala del kit) e
`comp-card/surface/primary`/`accent`, da decidere a parte. Totale: **476** variabili.

⚠ Per la pubblicazione: la REST segna tre variabili (`atom-v-steps/breakpoint`, `mod-cardset/default/breakpoint`,
`mod-v-steps/img-max-width`) come cancellate ma ancora citate. Nel file non le usa nessuno, quindi le usano file
collegati alla library, che le perderanno alla prossima pubblicazione. Prima di pubblicare conviene guardare gli usi
nella scheda Libraries di Figma.

Poi, su richiesta dell'utente, via anche le orfane rimaste (CODA 4.363): i due `comp-card/surface/*`, i 18 semantici e,
a cascata in due giri, 19 primitivi. Restano 437 variabili, **zero orfane**. `white/100-alpha-90` resta per la scelta
del 24/09. La palette della Foundations è allineata: via i gradini tolti, aggiunto `bs-gray/700`, e l'intestazione ha i
conti veri.

### Il menu: prototipo coi componenti, page «Menu», banner dei cookie (CODA 4.364–4.369)

- **Prototipo** (desktop 1280, mobile 375): tutte le schermate usano `mod-drilldown-menu` (slot per livello) e il nuovo
  `mod-side-offcanvas` («I nostri siti»). Voci di posteitaliane.it (`tools/gate/menu-prod.mjs` → `menu-prototipo.js`).
  Niente card mini: la produzione non ne ha. Sotto il menu, la Home di produzione tagliata alla piega
  (`.proto-home-fold @1280/@375`, componenti di servizio non pubblicati). Transizioni dalle misure
  (`menu-transizioni.js`): menu 0,4 s ease-in, siti 0,4 s ease-out, `.btn` 0,15 s, voci e hover dell'header istantanei.
- **`.atom-nav-v-li`**: testo largo `W − 60` come il `padding: 4px 44px 4px 16px` del kit, chevron a 18 dal bordo e
  centrato, hover sottolineata e senza chevron sui link. Le voci lunghe vanno a capo come in produzione.
- **Header aperto**: «✕ Chiudi» da md, legato a `comp-header/main/show-label-menu`, anche nei sei telai del kit.
- **Page «Menu»** (`18522:38`): i sei telai `menu @…` del kit e i due prototipi insieme; il collaudo delle altezze la legge
  (49/54 entro 20, invariato).
- **Banner dei cookie**: TrustArc, non del kit. `utility-cookie-banner` in «Extra» → `utility`, fedele alla produzione;
  nel prototipo c'è in ogni schermata, spento (`cookie-consent`).
- **Da decidere con l'utente**: le schermate che la produzione non ha più (02.03, 04.03, 07.02, desktop e mobile) e i 6
  pannelli di produzione senza schermata.
- **Code Connect**: `mod-drilldown-menu` legge ora slot, titoli dei livelli e `has-layer-2/3`; nuovo
  `mod-side-offcanvas` sul markup di produzione (nel kit il pannello non c'è). Collaudo 0 errori 0 avvisi, dry-run
  valido. **Non pubblicato**: va lanciato su decisione dell'utente, poi si verifica il render vero
  (`get_code_connect_map`), perché non è provato che `findLayers` entri nel contenuto degli slot.
- **Utility del browser**: il file «Safari (Community)» duplicato dall'utente (`5tlGmjRtutrwrLpGYRPTM7`, © 2026) ha la
  schermata Safari iPhone 402×874 e la barra degli indirizzi **in basso** (`Toolbar - Bottom - Safari`, 86 / 50 ridotta);
  niente iPad né Mac, che stanno negli UI kit iOS e iPadOS 27 e macOS 27. La nostra
  `utility-safari-navigation-bar-iphone` è solo la status bar (402×62). La ricerca nelle library dal file non trova
  ancora i componenti Apple: da rifare quando la quota del connettore lo permette.
- **Quota del connettore Figma**: Enterprise, 20 chiamate al minuto e 600 al giorno, condivise con le altre sessioni
  dell'utente. Le letture si fanno in REST col token (non contano), le scritture in poche chiamate accorpate.

## 26/09 sera — Tele nuove, stress test ai bordi di banda, larghezze dal layout (CODA 4.370–4.373)

### Le tele (decisione dell'utente)

| banda | limiti | container | board | preset Figma | perché |
|---|---|---|---|---|---|
| xs | 0 (360 di progetto) – 575 | fluido | **414×896** | iPhone 11 Pro Max / XR | scelta dell'utente; 414×896 è la seconda risoluzione mobile in Italia (12,37 %) |
| sm | 576 – 767 | 540 | **744×1133** | iPad mini 8.3 | nessuna risoluzione della top 6 cade in sm; unico preset attuale nella banda |
| md | 768 – 991 | 720 | **834×1194** | iPad Pro 11" | il più vicino al gruppo 800–820 dei tablet (800×1280 10,46 %) |
| lg | 992 – 1199 | 960 | **1024×1366** | iPad Pro 12.9" | nessuna risoluzione desktop della top 4 cade in lg |
| xl | 1200 – 1399 | 1140 | **1368×912** | Surface Pro 4 | 1366×768 (7,57 % dei desktop) vale quasi il doppio di 1280×720 (3,78 %), a 2 px dal preset |
| xxl | ≥ 1400 | 1320 | **1512×982** | MacBook Pro 14" | nessun preset è largo 1920; 1536×864 (11,54 %) è a 24 px; da 1400 il container è fisso |

Fonti: StatCounter Global Stats, *Screen Resolution Stats Italy*, agosto 2026 (mobile, tablet, desktop:
https://gs.statcounter.com/screen-resolution-stats/mobile/italy · …/tablet/italy · …/desktop/italy); preset di
prototipazione di Figma (pannello *Frame* dell'app; i nomi dei preset d'archivio vanno confermati lì, l'API non li
espone). Le soglie delle bande sono quelle di Bootstrap 5, verificate sul DOM di `index` ai due lati di ogni soglia
(`scratchpad/bp-dom.tsv`). Larghezze di verifica, non board: 360 e 375 sotto xs, 1920 sopra xxl.

### La regola

«Se sono tarati su una misura in particolare, è SBAGLIATO» (l'utente). Le larghezze le dà il layout; una variabile
responsive su una larghezza è solo un **tetto** del kit, su `maxWidth` di un nodo `FILL`, con **xs senza tetto**
(9999). Il censimento (`tools/figma/larghezze_legate.py`) ne aveva trovati circa 2.600 tarati sulla tela.

### Difetti per causa, prima → dopo

Stress test: board portate ai due bordi di ogni banda, confronto del Δ di altezza con quello del kit fra le stesse due
larghezze (`tools/figma/stress-larghezza.js`, `tools/gate/stress_rest.py`, `scratchpad/stress/`).

1. **Padding tarato sulla tela (`BS/container/inset-x`)**: il contenuto cedeva con la board nelle bande fisse, e alla
   base xl/xxl le row erano 1204 e 888 invece di 1116 e 1296 (tarate su 1280 e 1920). Δ ai bordi bassi prima: index
   +72 (576) e +36 (1400), sub-investitori +228 (576) e +156 (1400), foglia-educazione-finanziaria +36 (576). **Dopo: 0.**
2. **Colonne, row e slide tarate a 375** (351 a xs): a xs le board non si adattavano. Resto (Δ Figma − Δ kit):

   | pagina | 414→360 prima | dopo | 414→575 prima | dopo |
   |---|---|---|---|---|
   | comunicati | −9,5 | −9,5 | +178,8 | +0,8 |
   | foglia-comunicati | −394,7 | −15,7 | +1.015,6 | +48,6 |
   | foglia-customerexp | −711,9 | +16,9 | +1.205,5 | +36,9 |
   | foglia-educazione-finanziaria | −210,7 | +69,8 | −176,6 | +56,5 |
   | foglia-manager | −171,9 | −15,9 | +299,9 | −30,1 |
   | index | −51,7 | +14,1 | −34,7 | +0,7 |
   | sub-investitori | −185,8 | +41,8 | −38,0 | −14,7 |
   | sub-sostenibilita | −169,5 | −15,5 | +205,0 | −30,0 |

   (`menu` è un telaio tagliato alla finestra: non ha un'altezza del kit da seguire.)
3. **Rientro dei caroselli con le frecce fuori**: portate le card a `FILL`, a xl/xxl la zona delle slide era la riga
   intera (foglia-customerexp +35,6 e +41,2). Rientro 95/110 per lato da xl: tornata a +17,5/+18.
4. **Latch dopo il resize** (larghezze nei `FILL`, posizioni nei genitori centrati, `FILL` nelle `WRAP`): alla base
   xs sub-sostenibilita, foglia-manager e foglia-comunicati −30, foglia-educazione-finanziaria +57,7, tutti verso il kit.
5. **Pin di modo su una variante che serve più bande**: `.atom-intro-photo-element` `breakpoint=lg` appuntava lg, e a
   xl/xxl la colonna di testo restava 320. Pin tolto.
6. **Drilldown tarato su 1280/1920** (`inset-left` 70/300): a 1368/1512 il pannello era fuori dal container. Striscia =
   container centrata; a md la `col-md-8` resta a sinistra con 240 a destra.
7. **Tetti e pavimenti inventati**: `comp-card/default/card-max-width` (426 a sm, il kit dice 378 per la card-icon) e
   `BS/col-inner/2` come `min-width` dei campi del form (il kit non ne ha). Tolti.

**Collaudo delle altezze contro il kit alla base: 44 → 49 su 54 entro 20** (entro 50: 46 → 49). Peggiori prima:
foglia-customerexp @414 +549,7, sub-investitori @414 +493,6, foglia-comunicati @414 +247,4, foglia-manager @414 +98,2.
Dopo: restano solo i residui noti di sub-investitori (moduli veri in ogni fascia, 4.57) e sotto +18 tutto il resto.
Ritorno alla base: un secondo scioglimento non muove nessuna altezza. Lo scatto di `index @1368` ha però mostrato il
visual a due oggetti largo 1200 (latch del passaggio a 1200 dentro una `WRAP`, che il controllo sullo sbordo non
vedeva): ora lo scioglimento fa il giro su tutti i FILL delle `WRAP`; corretti 12 nodi, zero altezze mosse.

**La produzione come riferimento**: rimisurata alle tele nuove (`scratchpad/prod-render/tele-2609/`), ma gli scarti
erano già di centinaia di px prima della conversione (contenuti del sito diversi dai telai) e non si sono mossi:
non fa da gate. Unica eccezione, glossario @414: +1.854 → +139.

### Aperti (4.373)

Manager-grid di produzione da rimisurare; slide con meno o più card delle visibili; testo del visual a lg (banda
fluida per i 96 di padding, dichiarato); pin da censire su `.atom-intro-boxed-element` e `comp-footer-bottom`;
quattro gradini orfani della scala Bootstrap (decide l'utente); varianti di Content sections alle tele vecchie;
Safari sui telai mobile (dopo questo lavoro, come deciso). Nessuna pubblicazione della library.

### Residui xs scomposti fascia per fascia (CODA 4.374)

Metodo: lo stress test salva le altezze delle fasce (`tools/gate/stress_rest.py`, campo `fasce`), e
`scratchpad/stress/fasce_cmp.py 360` (o `575`) mette il Δ di ogni fascia fra 414 e il bordo accanto al Δ della
`section` del kit. ⚠ **Procedura della prova**: resize (`stress-larghezza.js`, scioglimento in larghezza compreso) →
scioglimento in altezza (`scioglimento.js`) → rastrello (`rastrello.js`) → REST. Senza gli ultimi due la prova
misura dei latch: la prima corsa a 360 dava +78 sul carosello 04b di sub-investitori perché le card erano rimaste a
178 coi titoli su tre righe.

| causa | dove | prima → dopo (resto a 360) |
|---|---|---|
| badge del footer `FIXED` alla misura di 375 → gruppo in scala (`FILL`, max 386, rapporto bloccato, figli `SCALE`) | 205 footer (lo slot `logos` è sovrascritto per istanza) | il footer segue il kit (Δ −14,2 contro −14,9) |
| slot `logos` in `HUG` con dentro un `FILL` → `FILL` | 6 footer (xs, menu, foglia-manager) | foglia-manager −14,9 → −0,1 |
| pillole `ABSOLUTE` negli slot `tag` → in flusso | 30 card su 956 | la `meta` torna a capo come nel kit |
| gap verticale della `meta` → 0 | main delle card | comunicati +8,3 → +0,2 |
| tabella `comp-figure-table` a `FILL` col minimo di contenuto | foglia-comunicati | residuo dichiarato a 575 (colonne uguali in Figma, `table-layout: auto` nel kit) |
| `mod-visual-accent` xs da scatola fissa ad auto-layout | foglia-customerexp | −1,2 (interlinea) |
| «i due btn-link, a destra» `FIXED` 351/516 → `FILL` | foglia-comunicati xs, sm | sbordo di 3 a 360 chiuso; a 414 lasciava 39 vuoti |

Il −10 del footer a 414 non era un difetto: la base era stata fotografata prima della correzione dei badge.

**A 360 ora**: resto entro ±2,7 su sette pagine su otto; sub-investitori +10,9, tutto nell'infografica (modulo vero contro
il segnaposto `img-fluid` del kit, 4.57). **Gate alla base** invariato: 43/48 entro 20, 36/48 entro 5 (48 = otto pagine
per sei tele; il menu è tagliato alla finestra). Fuori: sub-investitori (4.57) e foglia-customerexp +14…+18 (4.295,
arrotondamento di scatola, non scala con le righe).

**Censimento dei `FIXED` senza variabile che non seguono la board** («bloccati» di `stress_rest.py`): badge del footer,
`img` 912×390 dell'intro boxed (il kit la rende a misura naturale a 1024, 1368 e 1512), `.box-rack`, `cta-wrap` del
menu, `.module-heading` del visual accent (costanti nelle bande a container fisso). Tutti legittimi; l'unico tarato era
il frame dei btn-link.

Le board di produzione a 414 si sono mosse con i badge e le pillole (comunicati −341,6, codice-etico −171,6,
calendario −145,6, eventi −142,6, glossario −61,6, trend e storia −25,6, home e investitori +27, le altre +10,4): la
produzione non fa da gate (v. sopra), il dato serve solo a sapere che i telai sono cambiati.

## 26/09 pomeriggio — Decisioni dell'utente e barre di Safari (CODA 4.375–4.376)

**Decisioni** (4.375): i quattro gradini orfani `BS/col*` si tengono (descrizione aggiornata; il valore xs tarato su 375 di
tutta la scala è inerte, verificato sui consumatori); `page/manager-grid/*` si rimisura sul sito e si converte; Code Connect
del menu si pubblica dopo la library; ordine: Safari → Content sections → aperti 4.373 → stress sm…xxl. Safari solo a xs,
disposto come sul telefono, coi componenti Apple (rischio di licenza dichiarato e accettato).

**Barre di Safari** (4.376):
- `utility-safari-toolbar-bottom-iphone` (`18571:72`, Extra › browser): default 86 / minimized 50, indicatore Home, proprietà
  `url`. Icone Apple in SVG (REST `images?format=svg&svg_outline_text=true` sul file `5tlGmjRtutrwrLpGYRPTM7`), testo in SF Pro.
  Il vetro è imitato: l'effetto `GLASS` non passa dal plugin.
- `utility-safari-navigation-bar-iphone` alla geometria di Apple 27 (padding 24, `SPACE_BETWEEN`).
- 32 board xs di pagina: `paddingTop` 62 + status bar in cima + barra degli indirizzi a 810, fisse. `menu @414` a 896 con
  l'overlay spostato sotto l'header. 32 schermate del prototipo mobile: 414×896, status bar a tutta larghezza, `area-top` a 62.
- Collaudo: `stress_rest.py` sottrae il `paddingTop` della board ed esclude i figli assoluti dalle fasce; base xs identica a
  prima (altezze e fasce). Scatti della piega: `scratchpad/safari/piega.png`, `proto3.png`.
- Script: `tools/figma/safari-board.js`.

## 26/09 pomeriggio (2) — Varianti alle tele nuove, aperti 4.373, stress sm…xxl (CODA 4.377–4.379)

- **Varianti** (4.377): 14 varianti a tele vecchie portate a 414 / 1368 / 1512 (visual accent, intro, carosello,
  drilldown single, cookie banner); solo le anteprime cambiano, nessuna istanza eredita la larghezza.
- **Aperti 4.373** (4.378): griglia dei manager dal layout (tetti xs 9999, pavimento nuovo, margine della `col-10
  offset-1` a xs dichiarato); caroselli dei comunicati di Home, Investitori, Media con le sole slide visibili; riga
  `col-12 col-md-6 col-lg-4` della Home col tetto e il pavimento esistenti; pin lg tolto dall'intro boxed.
- **Stress sm…xxl col giro completo** (`tools/figma/stress-giro.js`: resize + scioglimento in larghezza e altezza +
  rastrello, una o due bande per chiamata; `scratchpad/stress/confronta_giro.py` confronta le altezze col base). Basi
  rifotografate il 26/09 pomeriggio (`<banda>-base.json`, le vecchie in `-pre-2609`).
  Esito (4.379): Δ 0 ai due bordi di sm, md, lg, xl e xxl su tutte le board; board di nuovo alle tele.
- **Resta aperto**: la pubblicazione della library (decisione dell'utente) e poi Code Connect del menu; il residuo del
  margine proporzionale della griglia dei manager a xs; l'anteprima del carosello `slides=4`.

## 26/09 sera (2) — Library pubblicata, Safari dalla library iOS 27, card sovrapposta a xs (CODA 4.382–4.383)

- L'utente ha pubblicato la library e appoggiato su «Extra» status bar e accessory bar della library iOS 27.
- Le main di Safari erano fantasmi (cancellate prima della pubblicazione, vive nelle istanze): rimesse nella section
  browser e rinominate col punto, così restano fuori dalla library. Status bar iOS 27 dentro la nostra a `FILL`; le
  quattro capsule della barra degli indirizzi con il vetro vero (`BG — Liquid Glass`). Altezze xs invariate.
- `.atom-card-overlay` dell'intro fotografica a xs: 20 per lato come il `.rack-wrap` (320 · 374 · 535 a 360 · 414 · 575).
- Code Connect del menu pubblicato (4.384): `mod-drilldown-menu` e `mod-side-offcanvas`, collaudo 0/0, render vero verificato
  sul prototipo (le voci arrivano dagli slot).
- **Resta**: i commenti `FATTO-2509`/`CHIUDI-2509` da risolvere a mano in Figma; lo stato ridotto della barra di Safari e
  l'accessory bar non sono usati nei telai (a scelta dell'utente).
- Barra degli indirizzi rifatta sull'esempio dell'utente (4.385): toolbar Apple intera + `Scroll Edge Effect`, indicatore
  Home spento, ridotta con la capsula allargata a «posteitaliane.it». L'URL si cambia dalla toolbar esposta.
- Tolti da «Extra» i pezzi iOS 27 appoggiati dall'utente (4.386): le utility usano le main Apple remote e reggono. Section
  `utility` riordinata (sbordo di 521 di `browser` chiuso).

## 26/09 notte — Residui chiusi (CODA 4.388–4.389)

- Censimento delle voci aperte della CODA: quasi tutte chiuse con altre parole; restavano 4.373 (c), 4.6, 4.8, 4.49.
- **Visual minimal** (4.388): colonna di testo dalla griglia di Bootstrap con asse `text-cols` legato alla banda;
  esatta a ogni tela e a ogni bordo di banda. `text-width` tolta. Code Connect ripubblicato.
- **Intro fotografica** (4.389): foto predefinita del kit sulle sette varianti; chiude la 4.6.
- 4.8 registrata in EVOLUTIVE §1, 4.49 in SEGNALAZIONI-LIBRARY §2, 4.373 chiusa.
- Restano nominati, non inseguibili: `sub-investitori` (modulo vero contro il segnaposto del kit, 4.57),
  `foglia-customerexp` +14…+18 (arrotondamento delle scatole di testo, 4.295), tabella di foglia-comunicati a 575
  (`table-layout: auto` del browser, 4.374). Da fare a mano in Figma: i commenti `FATTO-2509`/`CHIUDI-2509`.- Commenti del 26/09 (4.390-4.391): linea arancione della tabella di foglia-comunicati a 414 (il margine destro c'è
  anche nel kit); `.doc/*` rifatti sulle schede Foundations. Risposte `FATTO-2609` sui due thread. Commenti aperti: 0
  (da risolvere a mano i due con la risposta).

## 26/09 notte (2) — Pulizia: Foundations, variabili, stili (CODA 4.392–4.397)

- Foundations: tre numeri superati corretti (03, 02, 07); collaudo e nomi citati puliti; pillole della 01 rigenerate.
- Variabili: ambiti ristretti su 46, 13 descrizioni, orfana della status bar tolta, doppia codifica degli apostrofi
  normalizzata. L'API non riordina le variabili: i gruppi spezzati si ricompattano a mano.
- Stili: 14 `.documentation/*` morti tolti, 23 descrizioni, ordine dentro le cartelle; cartelle `utility` e
  `.documentation` da portare in fondo a mano. Su decisione dell'utente tolti i 7 stili pubblici senza componenti, con
  le loro righe nella 02 e, a cascata, due token di dimensione e due primitivi (4.397).
- Tavola: page da (0,0), `.Backup` in ordine, fantasma `x/atom-CTA` sostituito.
- Resta da decidere: la posizione della page «Layout» (ora subito dopo Foundations).

## 26/09 notte (3) — Barra di Safari come su Poste.it (CODA 4.398–4.399)

- Tolta dalle schermate, poi rimessa come su Poste.it su indicazione dell'utente: ultima figlia, in fondo, vincolata in
  basso, fissa allo scroll e spenta; `toolbar-safe-area` 86 spenta nel flusso. Per mostrarla in una schermata si accendono
  tutte e due. Figli fissi: 2 (3 su `menu @414`).
- «Layout» resta dopo Foundations (confermato dall'utente).

## 27/09 — Stili di componente privati, 02 a colonne per breakpoint (CODA 4.401)

- `heading/intro-title` e `heading/heading-2` non sono la stessa cosa: coincidono fino a sm (28), da md l'intro va a 32 (regola
  del kit solo dentro `.module-intro`). Rinominato `heading-2-intro` e messo fra i privati.
- Decisione dell'utente: gli stili di componente non stanno nella 02 e non si pubblicano. `.component/*` (23): i vecchi
  `asset-specific/*`, `visual/title`, `intro/heading-2-intro`. Pubblici 43.
- 02 · Tipografia a colonne XS…XXL come la Typography di Poste.it (campione per banda, modo `Responsive` appuntato sulla
  cella). Nel kit nessuna misura della scala pubblica cambia col breakpoint: ogni riga è a tutta larghezza, ed è un'informazione.
- Da fare a mano: ripubblicare la library (i 23 stili escono dal pannello di chi la usa).
- Poi, su richiesta, anche `label/button-*` e le quattro citazioni fra i privati (`.component/button/*`, `.component/blockquote/*`): pubblici 35, privati 31 (CODA 4.402).
- Rilievo dell'utente: le colonne nella 02 erano tutte uguali. Tolte (un campione per riga); il confronto per banda è ora accanto ai due componenti che cambiano davvero, intro e tab, in una `.doc/example-plate` (CODA 4.403, `tools/figma/tipografia-bande.js`).
- Anatomia come nella 07 anche su 06 · Card, 10 · Text area e 11 · Radio e checkbox (CODA 4.404, `tools/figma/foundations-anatomia.js`): istanze vere, richiami numerati, legenda letta dai nodi. Residuo aperto: il gap orizzontale di `comp-selection` (24 in Figma, circa 20,5 nel kit, che però non lo usa in nessuna pagina).
- Gap orizzontale di `comp-selection` a 20,5 come il kit; Anatomie di 07 e 09 rifatte con lo stesso script delle nuove (richiami che puntavano al vuoto, istanze che sbordavano, legenda senza icona finale): ora tutte e cinque le Anatomie (06, 07, 09, 10, 11) escono da `tools/figma/foundations-anatomia.js` (CODA 4.405).
- Library pubblicata dall'utente. Code Connect ricontrollato (schede, collaudo severo, dry-run, render vero): unico difetto il gruppo orizzontale di `comp-selection` senza `form-check-inline`, corretto e ripubblicato (CODA 4.406).

## 28/09 — Guide di famiglia nelle page dei componenti (CODA 4.407–4.408)

- Le schede 06, 07, 09, 10, 11 non sono più Foundations: sono guide nelle section dei loro componenti (Action › button, Display › cards, Input › fields e selection controls). La Foundations tiene 01–04.
- Testi riscritti col criterio dell'utente: niente che l'inspect già dice (misure, raggi, esadecimali, nomi di stile), niente consigli senza ancora. Ogni indicazione dice la fonte: «Dal kit HTML», «Raccomandazione», «Decisione del gg/mm».
- 17 guide nuove sul modello di Poste.it (In breve · Uso e breakpoint con «Dove si usa» · Da fare, da evitare · Buone pratiche). Varianti e proprietà dell'«In breve» si leggono dai componenti, non si scrivono.
- Impaginazione come su Poste.it: guide a sinistra, componenti a destra (`placeLeft` in `tools/figma/guide/costruisci.js`).
- Commenti dell'utente applicati: titoli in inglese, capitoli asciutti, niente ♿. Decisione: in primary e secondary l'icona solo se serve. Aperto: il default con icona della main `.atom-button`.
- Per rifare o aggiungere una guida: si scrive in `tools/figma/guide/contenuti.mjs`, `node tools/figma/guide/componi.mjs <chiavi>` stampa lo script, poi `FIGMA_TOKEN=… python3 tools/figma/guide/collaudo.py`.


## 28/09 — Anatomie per componente (CODA 4.409–4.412)

- `comp-footer-bottom` sistemato sulla main (commento dell'utente); lezione: un `minWidth` più grande del `maxWidth` legato stacca il legame su main e istanze (4.410).
- Copertura Code Connect (`tools/figma/cc_copertura.py`): zero orfani, **7 componenti pubblici scoperti** che aspettano una decisione (template o punto davanti al nome) (4.411).
- Tutti i 92 componenti hanno la coppia anatomia + set, a destra della guida (4.412). Chip di proprietà e mode letti dal file, misure a vista (padding rosa «/», gap blu «\\»), scala 1 salvo gli atomi da icona.
- Per rifare: si scrive in `tools/figma/anatomie/contenuti.mjs`, `node tools/figma/anatomie/componi.mjs <section> [nomi]` stampa lo script (< 49 kB); in una chiamata a parte lo stesso comando con `--misure` (misure e richiami sulla geometria assestata), poi `riallinea.js`, poi `FIGMA_TOKEN=… python3 tools/figma/guide/collaudo.py`.
- Commenti del pomeriggio: misure della tabella spostate di 54 (lette prima dell'assestamento, ora secondo passaggio su tutte e 92) e ✕ delle tabelle verdi invece che rosse (96 rilegate a `error-40`, 4.413).
- Aperti: le cinque «Anatomia» dentro le guide ora sono doppioni (toglierle?); i 7 scoperti di Code Connect; il default con icona di `.atom-button` (4.408); i thread risolti da chiudere a mano.
- Risposte dell'utente (28/09 sera): «Anatomia» tolte dalle guide; numeri delle misure fuori dalle bande sottili; Code Connect misto (4 asset privati, 2 template, scoperto solo `text-block-element`); censimento dell'icona del bottone fatto (4.415), la decisione è sua.
- Sera: default dell'icona di `.atom-button` spento con le istanze fermate; la riparazione dei 406 bottoni annidati che l'avevano persa è verificata in REST sul file intero (0 persi su 5.312). `x/atom-more` tertiary. `text-block-element` reso privato invece che tolto (~150 istanze nelle intro): Code Connect a zero scoperti pubblici (4.415-4.417).
- Code Connect ripubblicato (4.419): schede rigenerate, collaudo pulito, render vero verificato su bottone con e senza icona e su `x/atom-more`.

## 04/11 — Guide di famiglia nelle Spec native di Figma

- Richiesta dell'utente: portare le guide (`guide · <famiglia>`) nelle Spec di Figma (`SPEC_BLOCK`, Markdown GFM). Eseguito **sul main** per decisione esplicita dell'utente («vai su main»), con le Spec accanto alle guide (le guide vecchie restano, si tolgono dopo il confronto).
- Strumento: `tools/figma/spec/` — `componi.mjs anteprima|scrivi <chiavi>` stampa lo script use_figma (`guide-in-spec.js`). Il Markdown si legge dal frame della guida: pezzi `.doc/*` riconosciuti per main; nelle ex schede della Foundations la struttura la danno gli stili `.documentation/*` (frame-title → H1, section-heading → H2, subheading → H3, icon-glyph → citazione, do-label → ✅/⛔); i riquadri con istanze (tipologie, taglie, stati, esempi) diventano PNG incorporati.
- **22 Spec create**, `spec · <famiglia>`, 200 sopra la propria section, nessuna sovrapposizione: Display 10 (headings `19482:2922`, text, labels, tables, data and charts, carousel, accordion, timeline, visual, cards), Navigation 6, Input 3 (fields `19483:7137`, textarea `19483:7192`, selection `19483:7216`), Action 1 (button `19483:7560`), Overlays 1 (modal `19483:8012`), Content sections 1 (intro `19483:12460`, in `sez-intro` `4347:180709`). Tutte rilette con `figma.spec.getContent`: l'inizio coincide.
- Trappole: (1) `\u2028` scritto in una regex arriva a `use_figma` come un a capo vero e rompe lo script: si costruisce con `String.fromCharCode(8232)`; (2) lo screenshot di un `SPEC_BLOCK` dal plugin mostra solo l'icona, il contenuto si verifica con `getContent`; (3) `getContent().title` vale «Document» per tutte: si indicizza per id; (4) `Object.keys(figma.spec)` è vuoto ma i metodi ci sono.
- Residui: (a) `guide · intro` non è più nella section `18442:86876` di Display ma in `sez-intro` di Content sections — `contenuti.mjs` è da aggiornare; (b) in fields, textarea e selection il blocco «Da fare, da evitare» è un'immagine sola (didascalie non ricercabili); (c) in button la tabellina «Tipo / Nel kit» esce come coppie grassetto + testo e le «Buone pratiche» come righe semplici; (d) `spec · cards` porta 4,3 MB di immagini incorporate (la più pesante: le altre ex schede 110-185 kB); (e) gli esempi sono fotografie: se cambia un componente, la Spec va rigenerata; (f) da decidere: togliere le guide vecchie, e adeguare `guide/collaudo.py` e l'impaginazione delle section.

## 04/11 (seguito) — Spec di solo testo + esempi sulla tela

- Decisione dell'utente: nella Spec ciò che si scrive in Markdown, il resto resta grafico; «fai tutto in un giro».
- `tools/figma/spec/ibrido.js` (`ibrido.mjs <page> [parte] [--riflusso]`), eseguito sul main su sei page: le **22 Spec** sono riscritte senza immagini (rilette: 0 immagini, inizio identico); dove un capitolo aveva istanze vere la sua prosa è nella Spec, seguita da «Esempi sulla tela: <capitolo> →» col link al nodo.
- Le cinque ex schede sono diventate `examples · button` (`17897:4122`), `examples · cards` (`16315:119374`), `examples · fields` (`17897:4124`), `examples · textarea` (`17897:4125`), `examples · selection controls` (`17897:4126`): restano il titolo e i capitoli d'esempio (stessi id, quindi i link reggono), via i capitoli di testo.
- Le altre **17 guide sono tolte**; le loro section hanno i componenti riportati a x 160 e la larghezza rifilata; su Display, Navigation, Input, Action e Overlays le section sono di nuovo in fila a 400 e le Spec si sono spostate con loro; su Content sections solo `sez-intro` è stata stretta (la page non è una fila). Zero sovrapposizioni sulle sei page, zero `guide · …` rimaste. Rifilate in altezza le section button (4087 → 2859) e cards.
- `tools/figma/guide/collaudo.py` adeguato (Spec sopra ogni section, nessuna guida vecchia, esempi in colonna): **non eseguito**, in sessione manca `FIGMA_TOKEN`.
- Superati per la prosa: `tools/figma/guide/contenuti.mjs` + `componi.mjs` (costruivano i frame delle guide) e le immagini di `guide-in-spec.js`. D'ora in poi la prosa si corregge **nella Spec** (`figma.spec.editContent`), non rigenerando; `contenuti.mjs` resta come archivio (e punta ancora alla vecchia section dell'intro).
- Residui: in button la tabellina «Tipo / Nel kit» esce come righe grassetto + testo; le «Buone pratiche» delle ex schede sono righe senza elenco; nella Spec di cards una riga di props ripete `size` due volte (è il testo della scheda); `sez-intro` lascia uno spazio fra sé e la section successiva.
