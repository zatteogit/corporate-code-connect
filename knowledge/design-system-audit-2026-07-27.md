# UI Library Corporate — audit design system

Data: 2026-07-27  
Figma: `QWgXy1MfSjIrA8SHMT6Snk`  
Nodo di partenza: `2644:3879`

## Perimetro e vincoli

- Audit esteso alla libreria Figma, alle variabili, ai componenti, ai template e al rapporto con il kit locale.
- Le cartelle e i file di backup sono esclusi.
- HTML, CSS e SCSS sono stati trattati come sorgenti in sola lettura e non sono stati modificati.
- Le correzioni che richiedono interventi sul markup o sugli stili sono annotate direttamente in Figma nella categoria `Code correction`.

## Esito

| Controllo | Prima | Dopo |
| --- | ---: | ---: |
| Variabili locali Figma | 386 | 394 |
| Variabili con descrizione | 8 | 15 |
| Variabili con code syntax | 7 | 11 |
| Binding verso variabili eliminate nelle pagine interessate | 56 | 0 |
| Coppie di contrasto problematiche osservate | 5 | 1 |
| Rifiuti DTCG della collection Theme, light | 3 | 0 |
| Rifiuti DTCG della collection Theme, dark | 2 | 0 |
| Component set con errore strutturale noto | 1 | 0 |
| Proprietà variante generiche `Property 1/2/3` | 7 | 0 |

Le verifiche post-intervento non mostrano variazioni di larghezza, altezza o padding sui nodi corretti in Moduli, Template, Menu, Componenti e RFA 2025.

## Correzioni applicate in Figma

### Variabili e alias

Sono state aggiunte otto variabili locali, con descrizione, scope e code syntax dove applicabile:

- Primitive: `colors/greyscale/20`, `colors/greyscale/97`, `colors/greyscale/98`.
- Semantic: `colors/neutral/20`, `colors/neutral/97`, `colors/neutral/98`.
- Layout: `comp-card/spacer/x`.
- Theme: `utility-browser/foreground/default`.

Sono stati ripristinati gli alias Theme per:

- `comp-card/border/default`;
- `comp-intro/text/default`;
- `comp-intro/abstract/surface`;
- `comp-intro/abstract/text`.

Sono stati poi corretti i binding eliminati o non contestuali nelle pagine Moduli, Template, Menu, Componenti e RFA 2025. Il censimento finale delle cinque pagine riporta zero binding verso variabili eliminate.

### Metadata Layout verificati

Sette variabili della collection `Layout` sono ora documentate direttamente in Figma:

- `BS/container/default-width`;
- `BS/container/max-width`;
- `BS/container/min-width`;
- `BS/grid/gutter`;
- `BS/grid/column-count`;
- `BS/breakpoint/width`;
- `BS/container/margin`.

Le descrizioni distinguono esplicitamente soglia di framework, canvas width, constraint Figma e valori Bootstrap. Sono state aggiunte code syntax WEB solo per le corrispondenze verificabili (`$container-max-widths`, `$grid-gutter-width`, `$grid-breakpoints`, `$container-padding-x * .5`).

`BS/breakpoint/width` ha ora scope vuoto: resta disponibile come contratto responsive per le mode, ma non compare più nel picker `WIDTH_HEIGHT`, evitando che una soglia media query venga applicata per errore come larghezza del canvas. Valori e alias delle sette variabili sono rimasti invariati.

### Componenti

- `.atom-selection-element`: eliminate tre varianti checkbox duplicate e identiche, dopo aver verificato che non avessero istanze collegate. Il set ora espone correttamente `type`, `selected` e `status`.
- `comp-header-barra-federata`: `Property 1` → `variant`.
- `comp-card-logo`: `Property 1` → `variant`.
- `.atom-ul`: `Property 1/2/3` → `element`, `marker`, `content`.
- `.atom-v-steps-squircle`: `Property 1` → `variant`.
- `.atom-pill`: `Property 1` → `type`.

Il controllo finale comprende 54 component set: nessun errore strutturale e nessuna proprietà variante con nome generico.

## Annotazioni Figma per interventi sul codice

Sono presenti nove annotazioni nella categoria `Code correction`:

1. `comp-standard-button`: contrasto hover di `.btn-primary-accent`.
2. `comp-input-field`: stati warning e read-only non verificati nel kit.
3. `comp-card-simple-text`: mapping Code Connect obsoleto verso `components/Card.tsx`.
4. `comp-card-logo`: partial HTML non verificato.
5. `comp-card-link`: partial HTML non verificato.
6. `comp-navigazione-rail`: equivalente HTML/SCSS non verificato.
7. `comp-card-mini`: implementazione e documentazione da riconciliare.
8. `mod-cardset-columns`: partial/composizione HTML non verificata.
9. `comp-card-icon`: classi descrizione obsolete nei partial 02/03 e chiusure `</h3>` errate nei sample docs.

## Token pipeline locale

Sorgente in sola lettura:

`html kit/dist/assets/core/scss/dls/_variables.scss`

Artefatti:

- `scripts/design-tokens.mjs`
- `knowledge/dtcg-tokens.json`

Il generatore produce 83 token DTCG organizzati nei livelli `primitive`, `semantic` e `component`. Il guard rifiuta alias irrisolti e regressioni di contrasto.

Comandi:

```sh
node scripts/design-tokens.mjs --write
node scripts/design-tokens.mjs --check
node scripts/design-tokens.mjs --self-test
```

Verifiche eseguite:

- `--check`: superato, 83 token.
- `--self-test`: superato; due mutazioni intenzionali rilevate.
- Theme light: 130 token emessi, 0 rifiutati.
- Theme dark: 130 token emessi, 0 rifiutati.

La collection Semantic mantiene due alias remoti intenzionali verso la libreria ufficiale Poste Italiane (`giallo-poste` e `blu-poste`). Sono validi in Figma, ma un export DTCG standalone non può rappresentare riferimenti cross-file: l'export li classifica esplicitamente come `remote`, senza convertirli in valori locali.

## Eccezione aperta

L'unica coppia di contrasto ancora sotto 4.5:1 è `atom-label/accent-hover` su `atom-button/surface/accent-hover`, rapporto 3.96:1, osservata in tre usi. Corrisponde alla regola SCSS congelata `.btn-primary-accent:hover`.

La correzione raccomandata è usare `$color_primary_25` per testo e icona sullo sfondo `$color_secondary_95`, oppure scegliere una coppia approvata con rapporto almeno 4.5:1. Nessuna modifica è stata applicata al file SCSS; il problema è annotato sul componente Figma.

## Seconda fase — grafo componenti e override census

### Grafo completo

Il grafo è stato censito su 13 pagine attive; `Backup` è esclusa.

| Metrica | Valore |
| --- | ---: |
| Istanze | 25.888 |
| Componenti locali dichiarati | 99 |
| Archi distinti | 304 |
| Target remoti | 64 |
| Cicli locali | 0 |
| Orfani nel merge | 10 |
| Ghost main segnalati dal merge corrente | 13 |

I 64 target remoti troncano il grafo cross-library: profondità e fan-out sono lower bound. L'assenza di cicli è verificata per il grafo locale visibile, non per eventuali dipendenze inter-file.

La testa del fan-in è:

- `comp-standard-button`: 41 consumer distinti;
- `base/001b-arrow-forward-m`: 28;
- `comp-intestazione-fascia`: 12;
- `.atom-pill`: 8.

`comp-standard-button` è quindi il principale punto ad alta leva e deve essere incluso in ogni regression test della libreria.

Dei dieci orfani, quattro hanno ricevuto una review live:

- `.atom-4_3img-placeholder` e `.atom-4_5img-placeholder`: zero istanze e stato `UNPUBLISHED`; restano annotati come candidati alla rimozione, subordinata alla conferma che i placeholder non servano più;
- `utility-safari-navigation-bar-ipad` e `ico-quote`: zero istanze locali ma stato di pubblicazione `CURRENT`; restano annotati come componenti il cui uso esterno va verificato prima di qualsiasi deprecazione.

I sei componenti `doc/*` presenti in WIP Showcase sono più probabilmente scaffolding di documentazione incompleto e non devono essere rimossi automaticamente.

### Ghost main verificati live

Lo spot-check live ha distinto un falso positivo e cinque ghost reali iniziali:

- `atom-text-block-element` è una variante valida di un component set locale off-canvas: non è un ghost standalone.
- `.atom-PST-graph` (`2886:13479`): inizialmente parentless; main originale ripristinato sulla pagina `Componenti ⚙️`.
- `comp-card-simple-text/none/none` (`7868:70926`): parentless, 24 istanze.
- `comp-card-icon/large/64` (`2572:2445`): parentless, 56 istanze live.
- `comp-card-icon/medium/64` (`4409:19052`): parentless, 24 istanze live.
- `comp-navigazione-rail/Default` (`2837:7537`): parentless, 9 istanze.

#### Ripristino `.atom-PST-graph`

Il main originale `.atom-PST-graph` è stato riagganciato come componente top-level alla pagina `Componenti ⚙️`, posizione `19092, 0`, conservando:

- node id `2886:13479`;
- component key `eef2c56736faab2a2845aa1bc422a26b32840a80`;
- dimensioni del main `716 × 305,6002`;
- tutte le 8 istanze live restituite da `getInstancesAsync`: 2 dentro `.atom-PST-card` e 6 page-level in `WIP 🚧`;
- distribuzione dimensionale e override delle istanze.

Il grafo ricostruito passa da 98 a 99 componenti locali dichiarati e non classifica più `.atom-PST-graph` come ghost. Sul main è presente un'annotazione `Spec` che ne documenta il ruolo di compatibilità e impedisce la rimozione prima della migrazione verificata dei consumer.

Il merge precedente contava 32 usi aggregati, mentre l'API live espone 8 istanze uniche: il merge somma osservazioni ripetute tra snapshot di pagina e va interpretato come evidenza di reachability, non come conteggio live univoco.

#### Canary `comp-card-simple-text/none/none`

È stato eseguito un canary reversibile sull'istanza legacy `9136:106843`, clonata fuori canvas e scambiata separatamente verso tutte le varianti del set corrente:

- `4158:37041` — `elevation=default, margin=default`;
- `10186:72784` — `elevation=none, margin=default`;
- `10186:72894` — `elevation=none, margin=none`.

Tutti e tre gli swap hanno ridotto la root da `1296 × 174` a `1296 × 154` e sostituito il contratto legacy di 10 proprietà con quello corrente di 6 proprietà. I flag `has-top`, `has-top-caption`, `has-top-caption-icon`, `has-top-icon`, `has-top-logo`, `top-icon-type`, `top-caption-icon-type` e il valore legacy di `has-details` non hanno una corrispondenza sicura nel target. Gli override `characters` sono passati da 3 a 1 e quelli `fills` da 5 a 11; il rendering di `elevation=none, margin=default` è risultato vuoto.

Il main parentless non espone i discendenti via Plugin API e il suo screenshot isolato viene restituito come PNG trasparente `1 × 1`, pur dichiarando una bounding box `1296 × 174`: la parità visiva originale↔target non è quindi certificabile automaticamente. Questo limite rafforza il blocco, non lo attenua.

Il canary temporaneo e i tre cloni sono stati rimossi. Nessuna delle 24 istanze reali è stata modificata. Sul component set corrente `4428:56110` l'annotazione `Spec` è stata aggiornata con esito `SWAP DIRETTO BLOCCATO`; resta inoltre il commento Code Connect che segnala il mapping obsoleto verso `components/Card.tsx`, senza modificare HTML/CSS.

La remediation corretta è introdurre prima una variante o un adapter che conservi esplicitamente il contratto legacy, quindi ripetere un canary con verifica separata di contenuto, visibility, paint, reaction, proprietà e geometria.

#### Canary `comp-navigazione-rail/Default`

È stato eseguito lo stesso protocollo sull'istanza legacy `4930:95920`, larga `1296 px`, verso entrambe le varianti correnti:

- `8172:123264` — `overflow=false`;
- `8172:123263` — `overflow=true`.

Il solo clone del ghost parentless ha già modificato l'altezza da `194` a `178 px`, spostando tutti i testi di `−16 px` sull'asse y. Dopo lo swap:

- `overflow=false` misura `1296 × 80`, perde `114 px`, elimina tutte le 3 stringhe reali e riduce le reaction da 2 a 0;
- `overflow=true` misura `1296 × 94`, perde `100 px`, elimina tutte le 3 stringhe reali e riduce le reaction da 2 a 1;
- `Media gallery`, `Foto` e `Video` vengono sostituiti da `Button label` e `pill label`;
- gli override `componentProperties`, `visible`, `fills` e `fontSize` vengono persi: restano soltanto `width` e `height`;
- `has-search` e `has-arrows` non hanno un equivalente nel contratto corrente basato su slot `row`, `has-headings` e variante `overflow`.

Il canary temporaneo e i due cloni sono stati rimossi. Nessuna delle 9 istanze reali è stata modificata. Sul component set corrente `8172:123265` l'annotazione `Spec` è stata aggiornata con esito `SWAP DIRETTO BLOCCATO`, preservando il commento HTML che segnala l'assenza di un partial/SCSS verificato.

#### Canary card icon legacy

I due ghost sono stati provati contro le varianti `img type=icon` semanticamente corrispondenti del set corrente `2572:2459`.

Per `large/64` è stato prima provato un caso singolo, poi è stato eseguito un canary esaustivo sui 13 profili unici di geometria e override osservati nelle 56 istanze live. I 13 cloni rappresentativi sono stati distribuiti in due holder temporanei e confrontati prima e dopo lo swap verso `4510:218434`.

Il canary esteso ha verificato che:

- i testi accessibili e le classi di override osservate sopravvivono;
- `has-CTA=false` resta invariato in tutti i profili;
- nessuna reaction osservabile viene persa;
- soltanto 4 istanze live hanno un override esplicito di `fontSize`;
- per la maggior parte delle istanze il titolo ereditato passa da `28` a `32 px`, aumenta di `6 px` in altezza e sposta il paragrafo di circa `−2 px`;
- l'altezza root del clone si riduce in genere di `2 px`.

Il target Large non è quindi semanticamente equivalente al legacy per la maggior parte delle 56 istanze e la migrazione è bloccata.

Per `medium/64`, sull'istanza `13194:463289`:

- originale `416 × 178`;
- clone pre-swap `416 × 145`;
- target `size=medium` `416 × 198`;
- i testi sopravvivono, ma si spostano di `53–56 px` rispetto al clone;
- lo screenshot dell'originale non è esportabile via API, quindi la parità visiva non è certificabile.

Tutti gli holder, i cloni e i 93 nodi temporanei del canary esteso sono stati rimossi e la loro assenza è stata verificata con una lettura separata. Nessuna delle 80 istanze live complessive è stata modificata. Sul set corrente l'annotazione `Spec` è stata semplificata e aggiornata con il contratto codice: padding e gap `16`, icone `64/96`, titoli `24/28`, descrizione italic `16/24`, larghezza massima `378`. I precedenti `59/36` erano conteggi di una fotografia diversa e non vanno usati come inventario live.

I quattro ghost reali residui non vanno eliminati o scollegati. I canary hanno escluso la migrazione diretta lossless per tutti: simple-text e navigation rail falliscono strutturalmente; card-icon `medium` fallisce geometricamente; card-icon `large` cambia la tipografia del titolo per quasi tutte le istanze. Servono varianti o adapter compatibili prima di ripetere i canary.

### Contratto dei tier

La libreria non marca formalmente i tier tramite pagine `0 Elements` → `4 Templates`. I prefissi `.atom-`, `comp-` e `mod-` non sono sufficienti come contratto: per esempio numerosi componenti `.atom-*` consumano `comp-standard-button`, quindi la semantica dei prefissi non coincide sempre con il livello determinato dalle dipendenze.

Fino a quando non viene approvata una matrice esplicita dei tier non è possibile certificare upward nesting o tier skip senza indovinare.

### Override census

Il censimento override è completo su 8 delle 9 pagine attive con contenuto. `WIP 🚧` resta non verificata: tre letture read-only, inclusa una richiesta minima di id/nome/tipo top-level, hanno restituito HTTP 504. Il blocco server è stato quindi esaurito senza ulteriori retry. Il grafo della pagina è comunque coperto: 8.116 istanze, 129 target page-use, un componente dichiarato e quattro archi.

Su `Pagine di esempio`:

- 18 board più una annotazione top-level;
- 8.501 istanze;
- 6.238 main locali e 2.263 remoti;
- zero `noMain`;
- 171 coppie componente/campo con share almeno 0,5 e almeno 10 istanze.

Candidate grezze del census:

- `comp-header-main.gridStyleId`: 99/99 istanze;
- `mod-header.gridStyleId`: 97/97 istanze;
- `comp-header-barra-federata.gridStyleId`: 97/97 istanze;
- `mod-cardset-carousel` width/height: 133/133;
- `mod-cardset-rows` width/height: 104/104;
- `mod-cardset-columns.visible`: 29/29, 12,79 nodi medi toccati;
- `mod-cardset-rows.visible`: 99/104, 6,66 nodi medi;
- `comp-card-simple-text.visible`: 321/394;
- `comp-card-simple-text.minWidth/minHeight`: 273/394;
- `.atom-v-steps`: letter spacing 20/33, line height 19/33 e font size 17/33.

#### Verifica del grid carrier header

Le tre candidate `gridStyleId` dell'header sono state riclassificate come falsi positivi same-value, non come divergenze:

- i carrier sorgente `4292:39841`, `3725:4261` e `3741:39060` usano tutti lo style locale `grid-container`;
- lo style lega `count`, `gutterSize` e `offset` rispettivamente a `BS/grid/column-count`, `BS/grid/gutter` e `BS/container/margin`;
- le mode Layout `xs`–`xxl` corrispondono ai breakpoint Bootstrap 576 / 768 / 992 / 1200 / 1400 px;
- container max-width 540 / 720 / 960 / 1140 / 1320 px, 12 colonne e gutter 24 px coincidono con `_variables.scss`;
- su `Pagine di esempio` tutte le entry osservate hanno lo stesso style ID del master: 194 per `mod-header`, 99 per `comp-header-main` e 97 per `comp-header-barra-federata`;
- sull'intero perimetro attivo non-Backup sono state trovate zero entry con style ID differente dal master; 13 proxy Figma non erano risolvibili live e sono mantenuti esplicitamente come non verificati.

Una prova reversibile su cloni ha mostrato che `resetOverrides`/`removeOverrides` elimina anche override reali di testo, visibilità, reaction, fill, binding e component property. Non è stato quindi applicato alcun reset massivo. Sei header rappresentativi in `Pagine di esempio`, `Template` e `Menu` mantengono larghezza, altezza, contenuti e geometria del testo; l'unica modifica Figma è l'annotazione `Spec` su `mod-header`, aggiornata a «override same-value, nessuna divergenza visiva».

La regola di audit corretta è: un `gridStyleId` va segnalato come drift solo quando lo style risolto differisce dal master; la sola presenza nel metadata `overrides` non è sufficiente.

I peggiori rapporti `istanze di composizione / raw frame` sono:

- `Applicazioni`: 32 / 4.884 = 0,007;
- `Polis`: 107 / 1.089 = 0,098;
- `Glossario`: 305 / 936 = 0,326;
- `Foglia - Codice Etico`: 44 / 126 = 0,349;
- `Comunicati Stampa`: 45 / 128 = 0,352;
- `Casina Poste`: 62 / 173 = 0,358.

I 2.003 detached suspect di `Pagine di esempio` sono esclusivamente name-matched: costituiscono una coda di ispezione, non una prova automatica di distacco. `Applicazioni` concentra 1.452 sospetti, `Glossario` 264 e `Polis` 216.

#### Verifica dei detached name-matched prioritari

La verifica live dei gruppi prioritari ha separato il debito reale dai falsi positivi:

- `Template`: i tre `007a-expand-more-m` sono figli interni di istanze; i nove frame `lg` sono tavole radice delle sezioni di template e focus;
- `Componenti ⚙️`: i match sono sorgenti interne a componenti, figli di istanze o istanze vere; non risultano copie distaccate da riparare;
- `WIP - Showcase`: `callout`, `do-card` e `dont-card` sono layout dello scaffold documentale;
- `Menu`: 50 frame omonimi non sono istanze, ma appartengono interamente alla sezione dichiarata `su pagine non a perimetro`; sono stati classificati come snapshot e annotati su `13586:19333`, da non usare come template attivi;
- `RFA 2025`: nella sezione `Header/Menu` sono presenti 12 frame omonimi realmente non istanziati dentro tavole PoC, insieme a istanze corrette; il debito è annotato su `15427:114107` e va risolto sostituendo le copie con istanze aggiornate prima del riuso.

### Annotazioni Spec aggiunte

Sono state aggiunte e verificate sedici annotazioni Figma nella categoria `Spec`: dieci sui master già censiti, quattro sugli orfani verificati e due sui contenitori rappresentativi di Menu e RFA.

Le dieci annotazioni sui master riguardano:

- `mod-header`;
- `mod-cardset-carousel`;
- `mod-cardset-rows`;
- `mod-cardset-columns`;
- `mod-infografica`;
- `comp-card-simple-text`;
- `comp-card-icon`;
- `comp-navigazione-rail`;
- `.atom-v-steps`;
- `.atom-PST-graph`.

Le indicazioni sui ghost e sulle correzioni codice sono state ridotte a messaggi brevi e operativi. In particolare:

- simple-text: creare un adapter compatibile prima della migrazione e correggere/rimuovere il Code Connect verso `components/Card.tsx`;
- navigation rail: creare un adapter e definire il partial responsive, oppure dichiarare il componente solo Figma;
- card-icon: riallineare le varianti al contratto codice; correggere nei partial 02/03 le classi descrizione obsolete e nei sample docs le chiusure `</h3>`;
- Menu e RFA: distinguere gli snapshot fuori perimetro dalle copie PoC da sostituire.

L'annotazione di `mod-header` è stata successivamente corretta dopo la verifica same-value del grid carrier. Nessun master, layout o file HTML/CSS/SCSS è stato modificato in questa fase.

Artefatti:

- `knowledge/component-graph-snapshot.json`;
- `knowledge/component-graph-analysis.json`;
- `knowledge/component-override-analysis.json`.

## Debito residuo non bloccante

- 15 variabili su 394 hanno ora una descrizione e 11 espongono code syntax. L'estensione ai token restanti richiede una convenzione pubblica condivisa, perché cambia il contratto Dev Mode dell'intera libreria.
- I 52 text style e l'effect style sono compositi Figma e non vengono esportati come variabili DTCG.
- Il confronto indipendente DTCG ↔ SCSS rileva valori primitivi coerenti ma vocabolari diversi: DTCG usa i livelli `primitive/semantic/component`, mentre SCSS usa nomi piatti. La relazione è intenzionale e viene conservata dal generatore.
- I mapping Code Connect mancanti o obsoleti restano annotati finché non viene definita una sorgente HTML/SSI verificata per ciascun componente.
- L'override census di `WIP 🚧` resta bloccato dal server Figma dopo tre HTTP 504; va ripreso solo quando la pagina torna interrogabile.
- La compilazione delle 379 descrizioni e 383 code syntax mancanti richiede una convenzione Dev Mode approvata; non sono stati inventati mapping.
- Il contratto dei tier richiede una matrice approvata; i prefissi attuali non bastano per dedurlo in modo affidabile.

## Stato di chiusura

Tutte le attività sicure e deterministiche nel perimetro sono esaurite. La validazione finale conferma:

- JSON validi per token, grafo, snapshot e override analysis;
- token check superato con 83 token e unica eccezione nota di contrasto `3.96:1`;
- self-test superato con due mutazioni intenzionali intercettate;
- grafo coerente: 13 pagine, 25.888 istanze, 99 componenti dichiarati, 304 archi, 64 target remoti, zero cicli;
- nessuna modifica a file HTML, SHTML, CSS o SCSS.

Le sole attività residue non sono eseguibili in sicurezza senza cambiare il contratto o il perimetro: adapter per i quattro ghost legacy, correzioni nel kit HTML/SCSS, convenzione Dev Mode per metadata token, matrice dei tier e riapertura del census `WIP 🚧` quando il server Figma smette di rispondere con HTTP 504.
