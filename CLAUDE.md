# Memoria operativa — UI Library Corporate ⇄ kit

Progetto: allineare la library Figma **UI Library - Corporate** al kit HTML Corporate
(`html kit/`, **v1.2.2 del 27/04/2026**), con lo stesso metodo usato per Poste.it
(repo GitHub privato `zatteogit/posteit-code-connect`, in locale `/Users/matteo/dev/posteit`:
il suo `CLAUDE.md` è l'archivio delle lezioni, da leggere quando una trappola sembra nuova).

- **File Figma**: main `QWgXy1MfSjIrA8SHMT6Snk`. Il branch «1709» `O5pxcEoEBZW5F8VgBo6LiT` è stato **fuso nel
  main il 25/09** (dal connettore non si apre più; via REST sì, in sola lettura). Il prossimo lavoro va su un branch
  nuovo aperto dall'utente (altre persone lavorano sul main). Branch brevi, aggiornati spesso dal main;
  pubblicazione solo dal main e solo per decisione umana.
- **Skill**: `.claude/skills/figma-code-sync/` (caricarla sempre, più `figma-use` prima di
  ogni `use_figma`).
- **Token Figma**: mai su file tracciato. Si passa in ambiente (`FIGMA_TOKEN`) alla
  singola chiamata; un `.env` locale è già escluso dal `.gitignore`.
- **Diario del lavoro**: `HANDOFF.md`. Difetti del kit da segnalare: `SEGNALAZIONI-KIT.md`.
  Differenze della produzione (posteitaliane.it) rispetto al kit: `DIFFERENZE-PRODUZIONE.md`
  (si aggiorna a ogni pagina di produzione composta).

## Avvio in una sessione nuova (anche cloud)

```bash
npm install                                  # playwright-core, @figma/code-connect
npx playwright install chromium              # se tools/gate/chromium.mjs non trova il browser
node tools/gate/scatta_pagine.mjs --solo-misure --pagine=index   # prova rapida della catena
```

- `FIGMA_TOKEN` va impostato come **segreto dell'ambiente**, mai scritto nel repo.
- Per scrivere su Figma serve il connettore Figma (MCP) autenticato; la REST col token basta
  per leggere (file, nodi, variabili, immagini, commenti).
- Non sono nel repo, e restano solo sul Mac: `knowledge/raw_data/` (documenti di progetto) e gli
  scatti `scratchpad/kit-render/` (si rigenerano con `scatta_pagine.mjs`).
- Prossimo passo: `HANDOFF.md`, ultima voce (28/09: anatomie per componente, CODA 4.412). Restano i residui nominati (4.57, 4.295, tabella a 575) e i thread da risolvere a mano.
- **I commenti dell'utente arrivano mentre si lavora** (28/09: «ogni tanto ti metto commenti, quindi ogni tanto fai check»):
  `python3 tools/gate/commenti.py --aperti` a ogni passaggio di un lavoro lungo, non solo all'inizio.

## Regole non negoziabili (ereditate da Poste.it)

- **Niente sorveglianza delle PR** (decisione dell'utente, 27/09): non si programmano controlli orari (`send_later`) e non ci si iscrive agli eventi di una PR (`subscribe_pr_activity`), nemmeno su una PR appena aperta. Si guarda la PR solo quando l'utente lo chiede.
- **Fra produzione e kit vince il kit** (decisione dell'utente, 23/09), **tranne sull'header, dove vince la
  produzione** (24/09): il componente `comp-header-barra-federata` della library e quindi ogni telaio, del kit e di
  produzione, hanno la barra federata di posteitaliane.it; il badge PST invece ha il verde (`positive`) e il grigio
  **del kit** (`negative`, `#46474A` testo bianco, 9,29:1): il `#C6C6C9` del sito resta una differenza segnalata. Una differenza della produzione non
  entra nella library: si registra in `DIFFERENZE-PRODUZIONE.md` e si segnala in
  `SEGNALAZIONI-PRODUZIONE.md`. Dal 24/09 anche i telai «… - Produzione» seguono il kit: restano della produzione
  solo i contenuti e le forme che il kit non ha. Le lezioni più sotto che dicono come *riprodurre* un comportamento
  della produzione (il `margin-bottom` del `.card-title`, il pareggio JS, la data a 22,4, la briciola nella colonna,
  il taglio a 4 righe) restano come fatti misurati, non come ricette. **Eccezione, decisione dell'utente del 24/09:
  le card si pareggiano e non lasciano buchi a destra, in tutti i telai (kit e produzione), nei caroselli e nelle
  griglie** — anche se il kit da solo non pareggia (v. la prova prima del caricamento, più sotto).
- **Ciò che il layout nasconde dietro un comando va disegnato anche aperto** (decisione dell'utente, 26/09). Quando a
  una tela una parte della pagina è raccolta in un accordion o in una tendina per ragioni di spazio (i filtri di
  «Cerca» a 375, il menu contestuale sotto lg), accanto al telaio chiuso si mette il gemello `… — filtri aperti` /
  `… — menu aperto`, stessa tela, collaudato contro il DOM aperto (`--prima=<js>` delle sonde). Non valgono come
  «nascosto dal layout» le immagini `d-none d-lg-flex` (spariscono e basta) né gli accordion di contenuto chiusi a
  ogni larghezza.
- **Tre eccezioni alla fedeltà di colore, decise dall'utente il 24/09: vince la library** dove il kit eredita Bootstrap
  di serie o non ridefinisce il tema scuro — l'hover dei bottoni in scuro (`#C5CEE1`, 4.183), il testo della card in
  scuro (`#FDFDFD`, 4.203), i colori di stato del form tutti DLS (4.185). Sono divergenze dichiarate, non residui.
- **Il criterio è la fedeltà di resa al kit.** Tolleranza sulle conversioni rem→px, ma un
  residuo si chiude quando è *nominato*, non quando è piccolo.
- **Bidirezionale**: ciò che è nel kit e non in Figma si crea; ciò che è in Figma e non nel
  kit si elimina — dopo la regola dell'ancora (CSS, markup, JS, stati dinamici, commenti HTML).
- **Il kit è in sola lettura.** Non si modifica HTML/CSS/SCSS; le correzioni lato codice si
  scrivono in `SEGNALAZIONI-KIT.md`.
- **Icone e illustrazioni solo dalla library esterna**, come istanze remote.
- **Auto-layout finché è possibile**; ogni scrittura che cambia una dimensione chiede di
  ricontrollare l'ordine della tavola.
- **Verità = DOM renderizzato**, non la lettura del CSS. Due passaggi (misura → scrittura),
  verifica in una chiamata separata, stato di partenza stampato prima di scrivere.
- **Ri-censire una voce prima di eseguirla**; un censimento che accusa mezza popolazione
  descrive il proprio predicato.
- **Leggere la descrizione del token prima di chiamarlo indocumentato**: su questa
  library le descrizioni contengono già le scelte deliberate (la griglia a 6 colonne, la
  soglia xs come «design floor»). Un rilievo resta un rilievo, ma cambia di tono.
- **Il modo predefinito di `Layout` è `xs`**: cambiare un valore a xs si propaga a ogni
  istanza non appuntata a un altro modo. Prima di scrivere, seguire gli alias entranti.
- **Anche un frame di pagina che compone istanze responsive deve appuntare il modo di
  `Layout`**: senza, tutto dentro si risolve al modo predefinito. Misurato il 17/09 sul
  pilota della fase 3: il footer a 1024 dava **643.50** invece di 378.50, perché le sue
  fasce prendevano il `maxWidth` di xs (575) e i container quello fluido (9999).
- **Una variante di breakpoint deve appuntare il modo di `Layout`**
  (`setExplicitVariableModeForCollection`): senza, i token responsive si risolvono sul modo
  della tavola e non sulla larghezza della variante — misurato il 17/09, la variante `xs`
  dell'intro rendeva il titolo a 32 invece di 28. Vale per ogni set con `breakpoint`.
- **Una booleana di istanza a `false` toglie il nodo dal sottoalbero**: `findAll` non lo
  trova e sembra *assente*, non nascosto. Per sapere se c'è, si guardano le
  `componentProperties` dell'istanza, non i figli.
- **Ridurre la tela di una variante non riduce le colonne**: un `minWidth` su una colonna
  la tiene larga e spinge il contenuto fuori dal frame, *mentre l'altezza torna giusta*
  (misurato il 17/09 sull'intro a xs: colonna `minWidth: 960` su tela 360). Quando si
  cambia una tela si azzerano `minWidth`/`maxWidth` delle colonne e **si guarda lo
  scatto**: l'altezza da sola non lo rivela.
- **Le varianti di un COMPONENT_SET in auto-layout orizzontale a larghezza fissa si
  schiacciano** quando se ne aggiunge una, se i figli sono `FILL` (1325 → 663, il 17/09).
  Set a HUG e varianti `FIXED`, poi si rilegge la larghezza di ognuna.
- **Un nodo i cui figli sono tutti `ABSOLUTE` non può fare HUG**: l'altezza precipita a 1.
  Misurato il 17/09 su `comp-card-portrait`. In una fila di slide, una card tiene l'altezza
  in `FIXED` e le altre la seguono in `FILL`.
- **`minWidth` non si può sovrascrivere su un'istanza** (`This property cannot be overridden
  in an instance: min-size`): si cambia sul componente, oppure si mette la larghezza a
  `FIXED` — ma solo se il `minWidth` non la blocca prima. Il `minWidth` è un pavimento, non
  una misura: `HUG` può comunque uscirne più largo.
- **Una colonna di auto-layout rimasta senza figli tiene l'ultima altezza avuta** e detta
  quella della riga (46 invece di 38, misurato sui controlli a xs). Si mette a `FILL`: così
  segue la riga invece di comandarla.
- **Una proprietà di variante legata a una variabile STRING che vale un'opzione inesistente
  ricade in silenzio sulla variante di default.** `atom-carousel-bar/breakpoint` valeva `xl`
  su lg/xl/xxl, ma l'insieme ha solo `xs` e `md`: da lg in su i controlli tornavano impilati.
  Dopo ogni binding, leggere il valore *risolto* sull'istanza, non quello scritto.
- **Un `::after` non è la scatola che lo porta**: nel kit la traccia dipinta dei caroselli è
  uno pseudo-elemento posizionato sulla `.swiper` (`top: 2.5rem; height: calc(100% - 5rem)`),
  quindi *più corta* delle card, non più alta. Si modella con un frame assoluto a `(-24,-24)`
  grande `contenuto + 48` e padding `40/0/40/0`, con `constraints` `STRETCH/STRETCH`.
- **Un `lineHeight` scritto su un TEXT che ha uno stile a volte non attacca**: sul toggle del
  menu contestuale lo stile ha vinto in silenzio (restava 26 invece di 30) e si è risolto solo
  cambiando lo stile; sulle etichette del form, con lo stile addosso, ha attaccato (24 → 21).
  Non è una legge: la mossa sicura è cambiare lo stile, e **rileggere in una chiamata
  separata** invece di fidarsi del valore appena scritto.
- **`isExposedInstance` vale solo sulle istanze primarie** (`Can only expose primary
  instances`): per arrivare a una nested la si espone **sul componente che la contiene**,
  non dall'istanza in cui la si vede. E dopo aver corretto un atomo l'istanza può restare
  indietro per un override vecchio: `resetOverrides()`, poi si rimettono le proprietà.
- **Figma non può far sbordare il contenuto sopra il bordo di un auto-layout.**
  `paddingTop` negativo è rifiutato (`Number must be greater than or equal to 0`) e
  l'`itemSpacing` negativo viene **troncato alla dimensione del figlio adiacente più
  piccolo**: `0.01 + 204` con gap `-28` resta 228, mentre `100 + 100` con gap `-28` dà
  172. Dove il kit alza un blocco con un margine negativo (`.card-body { margin-top:
  -1.75rem }` della timeline) la geometria interna si riproduce spostando **tutto
  insieme**, e resta da nominare solo dove cade il bordo della scatola.
- **`clone()` perde i `componentPropertyReferences`.** Clonare il sottoalbero di una
  variante nelle sorelle dello stesso set porta la forma ma non i legami: le booleane e
  i testi vanno riattaccati a mano, e finché non lo sono la variante non risponde alle
  proprietà. Si verifica leggendo `componentPropertyReferences` sui figli, non provando
  `setProperties` su un'istanza.
- **Appuntare il modo di `Layout` su una variante lo appunta anche su ogni sua
  istanza**, e allora una proprietà di variante legata a una variabile STRING di
  `Layout` **non segue più il frame**: si risolve sempre sul modo appuntato. Misurato il
  17/09 su `.atom-v-steps`, che a xs restava `md`. Si appunta il modo **solo** se la
  variante consuma davvero token responsive; altrimenti si lascia libero e si
  `clearExplicitVariableModeForCollection` sulle istanze già create (e `resetOverrides()`
  lo rimette: va rifatto dopo).
- **Cambiare variante tramite variabile azzera gli altri override dell'istanza.**
  `has-image`/`has-p` messi a `false` sull'istanza tornavano `true` appena la variabile
  la portava su un'altra variante. La composizione del kit va messa nei **default del
  componente** (`editComponentProperty`), non negli override.
- **Una proprietà di variante legata a una variabile si passa come alias**:
  `setProperties({ breakpoint: { type: 'VARIABLE_ALIAS', id } })`. La stringa nuda dà
  `Expected .breakpoint to be one of…`.
- **Gli scostamenti di `STRETCH` Figma li tiene in proporzione, non in assoluto**: una
  traccia posta a `y=28` con altezza `H-4` su H=487.34 rende 173.625 invece di 174 a
  H=178. È rumore, ma non sparisce riscrivendolo.
- **Uno script `use_figma` che solleva un errore si annulla tutto.** Verificato il 17/09:
  dopo un errore a metà ciclo, `itemSpacing` e le rimozioni già eseguite erano tornate
  come prima. Lo stato si rilegge comunque prima di riscrivere, ma non si ricostruisce
  «la parte che era passata».
- **Un `<br />` del kit non è un `\n` di Figma.** `\n` apre un **capoverso** e vi si somma
  `paragraphSpacing` (24 sugli stili di questa library): un titolo su due righe veniva 96
  invece di 72. Il capo di riga dentro lo stesso capoverso è **`\u2028`** (line separator).
- **Un frame col `targetAspectRatio` bloccato non regge `FILL`**: a larghezza piena
  l'altezza cresce col rapporto. L'immagine del boxed aveva 640:390 bloccato e a xl veniva
  499.69 invece di 390. Si toglie con `unlockAspectRatio()` — ma solo dove il kit dichiara
  l'altezza; dove è davvero proporzionale il blocco va tenuto.
- **Appuntare il modo `Layout` su una variante la lega a una sola tela.** Le varianti di
  `mod-cardset-carousel` appuntavano il proprio modo, quindi un'istanza dentro un frame a xs
  restava sulla geometria di lg. Slegate, col rientro orizzontale legato a una variabile per
  modo: **una variante serve tutte le larghezze**. Vale anche per i **frame di fascia**
  dentro un frame di pagina: se appuntano, non seguono la pagina.
- **Mutare un'istanza rigenera il suo sottoalbero.** Iterare una lista di istanze annidate
  (`findAllWithCriteria`) e modificarle **dentro** il ciclo fa cadere lo script con
  `The node with id … does not exist`: gli id dei figli cambiano. Si cerca un nodo per volta
  (`findOne`), si modifica, si rilegge.
- **La ricetta per legare un asse di variante alla larghezza**: una variabile **STRING** nella
  collection `Layout`, con **il nome della variante** come valore per ogni modo, legata alla
  proprietà di variante con `setProperties({ asse: { type: 'VARIABLE_ALIAS', id } })`. Due
  condizioni: la variante deve **esistere** per ogni valore (se no ricade in silenzio sul
  default) e il componente **non deve appuntare** il modo `Layout`, altrimenti la variabile
  non segue il frame.
- **Un frame diventa uno SLOT puntando il riferimento**: `figma.createSlot` non esiste, ma
  `frame.componentPropertyReferences = { slotContentId: '<prop>#<id>' }` fa sì che
  sull'istanza quel nodo sia di tipo `SLOT`, con `remove()` e `appendChild()` funzionanti.
  Serve quando una proprietà SLOT è dichiarata sul set ma qualche variante non la implementa:
  lì `remove()` risponde `Removing this node is not allowed`.
- **Il contenuto di uno slot non sopravvive al cambio di variante**: cambiando l'asse via
  variabile lo slot torna al contenuto d'esempio del componente. In fase 3 si riempie **per
  frame**, dopo che il modo è deciso.
- **Un frame di pagina con il testo segnaposto del componente non misura niente.**
  L'intro di `sub-investitori` dava 405,51 contro 432,30 perché il sottotitolo era ancora
  «Altro eventuale titolo»: corto, non andava a capo. Stessa cosa sulle card del 05a
  («Lorem ipsum dolor» contro «Unità di corrispondenza recapitate»): a xl la card restava
  183 invece di 207,20. **Prima di misurare una fascia si porta dentro il testo del kit**,
  perché sotto lg quasi ogni altezza è una funzione di quante righe fa una frase.
- **Due caroselli sulla stessa pagina non hanno la stessa larghezza di slide.** Il `.swiper`
  di 03a esce di 12 (xs) o 24 (da sm) oltre il box di contenuto; quello di 05a **rientra** di
  71 (xl) e 86 (xxl) per lasciare fuori le frecce, e a xxl mostra 3 slide invece di 4. Una
  sola variabile di larghezza per tutti i caroselli è un errore: servono due profili
  (`mod-cardset/carousel/slide-width` e `…/slide-width-outer-nav`).
- **Un `maxWidth` sulla card vince sulla larghezza di slide**: dopo il binding la card a xxl
  restava 306 perché `comp-card/default/card-max-width` la tagliava. La larghezza resa è
  `min(slide-width, card-max-width)`: si leggono entrambe prima di dire che il binding non
  ha attaccato.
- **Il contenuto di uno slot non segue il componente**: le due badge del footer c'erano nei
  frame lg/xl/xxl e non in quelli xs/sm/md, perché lo slot è sovrascritto per istanza. Un
  difetto di contenuto di slot si chiude **su ogni istanza**, non sul componente.
- **Impilare in una `WRAP` si governa col `minWidth`, non con la variante.** Le due colonne
  del footer avevano `minWidth: 960`: impilavano sempre. Portandole a **336** (il box di
  contenuto di `col-md-6` a 834) impilano sotto md e vanno a fianco a md — cioè il
  comportamento del kit, con una variante sola invece di due.
- **Un padding o un gap che cambia a un breakpoint è una variabile, non una variante.**
  Il footer informativo passa da 24 a 40 di padding verticale e da 24 a 40 di stacco fra le
  righe esattamente a md: due variabili di `Layout` hanno chiuso md e xl senza aggiungere
  varianti (`comp-footer-main/block-padding-y`, `…/rows-gap`, `…/brand-gap`).
- **Colonne Bootstrap non pari non si fanno con `FILL`.** Il footer è 4/4/4 a lg e 3/5/4 da
  xl: `FILL` dà tre parti uguali a ogni larghezza. Si fissano (`FIXED`) e si lega la
  larghezza a una variabile per modo — è come la library già modella i container. Il prezzo
  è che fra due tele canoniche il componente non interpola: va nominato.
- **La sonda si ferma a 6 elementi per selettore** (`--max`, predefinito 6). Una pagina con
  più fasce perde la coda **in silenzio**: `index` sembrava averne 6 e ne ha 9, e il divario
  finiva tutto in un finto «gap» di 2328 prima del footer. Quando i conti di una pila non
  tornano, la prima ipotesi è il tetto della sonda, non la pagina.
- **Clonare un frame di pagina della *stessa* tela non azzera niente**; clonarlo da un'altra
  tela cambia il modo di `Layout`, quindi cambia variante, e allora **si perdono il contenuto
  degli slot e gli override booleani**. Per comporre una pagina nuova si clona il frame della
  stessa tela di un'altra pagina: header, intro e footer arrivano già giusti.
- **`section/section-spacer` non è il ritmo di pagina**: vale 48 (xs/sm) e 64 (da md), mentre
  fra due `section` il kit mette 32 e 48. Legarlo ha allungato due pagine di 16 per tela. Il
  ritmo sta in `page/section-gap` (32 · 32 · 48 · 48 · 48 · 48).
- **Il header è già responsive in `HUG`**: `comp-header-main` è 52 sotto md e 64 da md, quindi
  l'istanza fa da sé i 96 e i 108 del `padding-top` del body. Bloccarlo a `FIXED` è l'errore:
  a sm restava 108.
- **La matrice a 7 combinazioni su 20 di `.atom-intro-photo-element` rispecchia il kit**, non
  è incompleta: fino a sm il kit impila testo e poi foto (due fasce), da md la foto passa a
  fondo con l'overlay sopra. Sotto md `overlay` non ha senso, e per questo esiste solo
  `overlay=none`. Un'istanza si porta con `breakpoint`+`overlay` per tela: xs/none · sm/none ·
  md/dark · lg/dark.
- **Su `.atom-intro-boxed-element` `has-img` e `bg-color` sono intrecciati**: `has-img=false`
  esiste solo con `bg-color=alt`, `true` solo con `default`. Si passano **insieme**, altrimenti
  `setProperties` risponde `Unable to find a variant with those property values` e lo script
  si annulla tutto.
- **`targetAspectRatio` è in sola lettura** (`read-only property on FRAME node`): si cambia
  solo ridimensionando a larghezza `FIXED` e poi `lockAspectRatio()`. Ma su un nodo **dentro
  un'istanza** il rapporto torna quello del componente: la foto dell'intro boxed non si
  riproporziona per pagina (v. CODA 4.57).
- **Due errori che si compensano passano il collaudo e poi ti presentano il conto.** I
  caroselli avevano `gap-heading` 48 da xl (il kit ha 24) e `gap-controls` 48 (il kit ha 72):
  la **somma** tornava, quindi ogni fascia misurava giusta. Si è visto solo componendo la
  fascia 2 di `index`, dove l'intestazione sta **fuori** dal modulo e l'errore non si annulla
  più. Quando una fascia torna, verificare gli **addendi**, non solo il totale.
- **L'anatomia del carosello, in numeri** (verificata su 03a alle sei tele e sulla fascia 2 di
  `index`): `paddingTop` del modulo **24** (è il gutter della `.row g-4`), stacco
  intestazione → slide **24 sempre**, stacco slide → controlli **32 · 28 · 28 · 28 · 72 · 72**
  (da xl il margine inferiore della `.swiper` passa da 4 a 24 e il blocco guadagna 44).
- **Il carosello del kit ha tre assi, non due**: oltre a `slidesPerView` e alla geometria
  della traccia c'è `data-pi-position` — `default` (nessun margine negativo in cima, 24 sotto),
  `track` (−24 in cima, 4 sotto, e da xl come `default`), `track-over` (0 in cima, 4 sotto).
  `default` vale **+44** sulla fascia rispetto a `track` fino a lg e **+0** da xl. Nel kit
  solo **03b** è `default`; 04a e 04b sono `track-over`, tutti gli altri `track`.
- **La larghezza della slide si ricava, non si misura una per una**:
  `(traccia − 48 − 24·(n−1)) / n`, col padding della `.swiper` a **12** invece di 24 a xs.
  Le due geometrie di traccia sono `full` (375 · 564 · 744 · 984 · 1164 · 1344) e `inset`
  (uguale fino a lg, poi **974** e **1124**, perché da xl la `.swiper` rientra di 71 e 86 per
  lasciare fuori le frecce). Cinque combinazioni in uso, cinque token.
- **`.section-bg` dichiara 32 (xs/sm) e 48 (da md) di padding verticale, ma se contiene un
  carosello ne rende 8 e 24 in cima**, perché il margine negativo della `.swiper` se ne mangia
  24 e Figma non può far sbordare sopra il bordo. Il token sopra si scrive **ridotto**
  (`section-bg/padding-top-with-track`), quello sotto pieno (`section-bg/padding-y`).
- **Su un clone appena fatto `findAll` non entra nelle istanze annidate.** Clonare una fascia
  e cercarci dentro `comp-intestazione-fascia` nello **stesso** script dà `undefined`, e con
  la guardia `if (x)` l'errore passa in silenzio (mi è costato un giro sul 03b, dove il CTA
  non si era spento e non l'avevo visto). Si clona in una chiamata e si mutano i figli nella
  **successiva**.
- **`resetOverrides()` toglie anche i binding di variabile**: le card tornano alla larghezza
  del componente (216). Dopo un reset vanno rimessi, nell'ordine: variante → binding →
  testo, ognuno verificato a parte.
- **Un override di `lineHeight` o di `textCase` sopravvive al cambio di stile di testo** e
  vince in silenzio: dopo aver puntato la card a `.component/card/caption` il corpo
  restava a una riga perché l'istanza portava ancora `textCase` originale. Si scrivono
  `textCase` e `lineHeight` **anche sul nodo**, e si rilegge in una chiamata separata: il
  valore letto subito dopo la scrittura è spesso ancora quello vecchio.
- **La `.caption` del kit rende due altezze diverse a seconda di dove sta**: la classe
  dichiara `line-height: 1.25` (20), ma dentro un `.card-wrap` la riga resa è **24**, perché
  la line-box la detta il blocco che la contiene. Fuori dalla card sono 20 davvero. Due
  stili, non uno: `label/caption` e `.component/card/caption`.
- **Una booleana di visibilità puntata sul TEXT invece che sul frame che lo avvolge non
  spegne niente**: il frame resta e tiene l'ultima altezza avuta (v. la colonna senza figli).
  `has-title` di `comp-intestazione-fascia` era sul TEXT: a `false` l'intestazione restava
  156 invece di 44. Si sposta il `visible` sul **frame**, lasciando `characters` sul TEXT.
- **Un `minWidth` legato a una variabile è un pavimento che vince sulla larghezza legata.**
  `comp-card-simple-reactive` aveva `minWidth` su `BS/container/min-content-width`, che a xl
  vale 356: la card restava 356 invece di 292,66 benché la larghezza fosse legata al token
  giusto. Il kit non ha min-width sulla `.card`: pavimento rimosso.
- **Un `max-width` di card può essere costante anche se la slide non lo è.**
  `.card.card-icon { max-width: 23.625rem }` → **378 a ogni larghezza**. Legarla al token
  generico per modo (`comp-card/default/card-max-width`, 306 a xxl) tagliava la card a 306
  invece di 342,66 e il corpo andava a tre righe: **+24 sulla fascia**. La larghezza resa è
  `min(slide, 378)`.
- **Non chiamare `setProperties` su un'istanza e poi iterare `findAllWithCriteria` sul suo
  antenato nello stesso script**: la mutazione rigenera il sottoalbero e la chiamata cade con
  un errore generico («An unexpected error occurred»), annullando tutto. Intestazione in una
  chiamata, testi delle card in un'altra.
- **Un segnaposto non è l'identità di una fascia.** Ho messo il carosello 02 al figlio 5 di
  `index` con la sola guardia «il nome comincia per DA COMPORRE»: era il segnaposto della
  fascia **4**, non della 5. La fascia 4 è finita cancellata, la 5 duplicata, e le sei tele
  fuori di +166 … +366 — e il collaudo l'ha visto solo *dopo*, sul totale. La guardia deve
  leggere **il numero di fascia** che c'è nel nome, non la famiglia.
- **L'indice di `insertChild(i, nodo)` si riferisce alla lista *prima* della rimozione**:
  spostare un nodo di **una** posizione in avanti è un non-fare (`insertChild(7, x)` con `x`
  al 6 lo lascia al 6). Per mettere `x` dopo il fratello che lo segue, si sposta **il
  fratello indietro** — quella mossa dà lo stesso risultato con entrambi i modelli di
  indice, quindi non richiede di indovinare quale sia.
- **Scrivere un testo cercando i TEXT per nome sborda dal bersaglio**: mettere la copia della
  card evento per nome di nodo ha riscritto anche il titolo dell'intestazione di fascia e
  l'etichetta del CTA del carosello, perché i nomi si ripetono. Si filtra sul nome di un
  **antenato** (`comp-card-simple-text`, `comp-intestazione-fascia`, `.atom-card-carousel-controls`).
- **Una `max-width` di card può essere costante mentre la slide non lo è**:
  `.card.card-portrait` ha `max-width: 22.25rem` (**356** a ogni tela) e rapporto **2:3**,
  quindi la larghezza resa è `min(slide, 356)` e l'altezza è larghezza × 1,5. Vale anche per
  `.card.card-icon` (378). Prima di legare una larghezza di card al token della slide, si
  legge la `max-width` dichiarata: la resa è il **minimo** delle due.
- **`section-context` non è una famiglia**: nel CSS del kit compare *solo* come selettore
  nelle regole di ritmo, zero dichiarazioni proprie. E «contextual» in Figma è un'altra cosa
  (il rail laterale). Prima di cercare il componente di una classe, si guarda se quella classe
  **dichiara** qualcosa.
- **Il `.visual` ha due forme, non due componenti**: `.visual .visual-object` è
  `height: 25rem` (**400 fisso**) con `align-items: end`; `.visual.mode-minimal
  .visual-object` è `height: auto; min-height: 17rem` (**272**) con `align-items: center` e
  `flex-grow: 1` sul body. In Figma sono `mod-visual-minimal` `type=single` (272) e
  `type=double`/`triple` (400 per oggetto).
- **Impilare due colonne `col-md-6` in una `WRAP` si governa con un pavimento a due
  valori**: **384** (metà del breakpoint md, 768) da sm in su — perché 2×384 supera ogni
  larghezza sm, che arriva a 767 — e **360** a xs, il design floor della library, perché a 375
  un pavimento di 384 sborda di 9. Un solo token (`mod-visual/minimal/col-min-width`) rende
  giusto anche il `triple` (`col-md-6 col-xl-4`) a tutte e sei le tele.
- **Un `.container` dentro un `.visual-body` non è il container di pagina**: i 48+48 di
  padding del body lo strozzano, quindi vale `min(tela − 96, container max-width)`. A xs e a
  lg morde lo strozzo (279 e 928 invece di 9999 e 960) e la colonna di testo è **255** e
  **517,33**, non i 366 e 536 dei token Bootstrap. E un `min-width` di 360 su quel container
  lo fa sbordare di 81.
- **Il velo del `.visual-object` è accoppiato al tema, non è un asse a parte**:
  `data-pi-overlay=dark` è `#000` a 0,4 e porta `data-bs-theme=dark`; `light` è `#fff` a 0,6.
  Si modella con una variabile COLOR di `Theme` (`mod-visual/overlay`) e si sceglie
  appuntando il modo sulla colonna. Tre bianchi ad hoc (40 · 75 · 80 %) erano tre errori.
- **Un'interlinea in percentuale costa 0,19 per riga.** Figma arrotonda la riga a intero: 18
  a 140 % rende **25** invece dei **25,1875** che usa il browser. Misurato su TEXT nuovi: 3
  righe danno 75 in percentuale e 76 in pixel, contro i 75,5625 del kit; 8 righe 200 contro
  202 e 201,5. **Decisione dell'utente (18/09): lo stile pubblicato resta in percentuale** e
  l'interlinea in pixel si scrive come override sui blocchi di prosa composti a mano
  (`lineHeight = {unit: 'PIXELS', value: 25.1875}`). Dentro i componenti resta la percentuale,
  e il residuo è nominato.
- **Un TEXT dentro un'istanza non ricalcola quando cambia lo stile condiviso.** L'altezza
  resta latched e la tavola mostra numeri vecchi: dopo aver rimesso `body/body-default` in
  percentuale, un TEXT nuovo dava 75 e lo stesso testo dentro l'istanza restava 76.
  L'invalidatore che funziona è **riassegnare `textAutoResize` al proprio valore** (non crea
  override e non chiede di caricare il font); **non** funzionano ri-applicare lo stile né
  ridimensionare il frame di pagina. Dopo ogni cambio di stile condiviso si passa il
  rastrello su tutti i TEXT dei frame e **poi** si ri-censisce: i numeri di prima sono falsi.
- **Prima di chiamare «metrica del font» uno scarto di una riga, forzare il ricalcolo.** Il
  +24,06 di `sub-sostenibilita` a xxl era un layout vecchio: dopo il rastrello la card torna a
  due righe come il browser e la pagina chiude a −0,94 (v. CODA 4.98).
- **`BS/viewport/default-width` è il set di tele** (414 · 744 · 834 · 1024 · 1368 · 1512 dal 26/09, con
  `default-height` 896 · 1133 · 1194 · 1366 · 912 · 982), e **nessun'altra variabile deve dipenderne**. ⚠ La
  regola del 17/09 («cambiare le tele vuol dire ritararlo, e da lì scendono i `BS/col/*`») descriveva proprio il
  difetto: v. «Un valore tarato sulla tela è sbagliato».
- **Un token di colonna usato come `maxWidth` è inerte quando il contenitore è più stretto**:
  è per questo che i 24 token tarati su 390 potevano essere **+15** a xs senza che nessuna
  fascia lo mostrasse. Un errore su un `max-*` si vede solo dove quel massimo morde davvero
  (v. CODA 4.91). Il corollario: dopo aver corretto un token di cap, ri-censire tutto — se
  non si muove niente non è un fallimento, è la prova che era inerte.
- **`layoutMode` non si può sovrascrivere su un figlio di istanza, e non lo dice**: la
  scrittura passa senza errori e il valore riletto in una chiamata separata è ancora quello
  del componente. `padding*`, `primaryAxisAlignItems`, `counterAxisAlignItems`, `itemSpacing`
  e `visible` invece attaccano. Quando serve un'altra direzione di flusso, serve un cambio al
  componente.
- **Il `.row g-4` si mangia 24 del padding della section**: il margine negativo in cima al
  gutter riduce il `padding-top` reso di `.section-bg` da 32/48 a **8/24**. Ma il totale non
  cambia: modellare la fascia con il padding **pieno** (`section-bg/padding-y`) e senza il
  gutter di testa dà lo stesso numero, e si legge meglio.
- **`card-download-01` è `comp-card-link`**, non `comp-card-simple-text`: il suo `bottom` è
  già `HORIZONTAL SPACE_BETWEEN` con due colonne-slot, cioè il `.card-footer` del kit (link a
  sinistra, peso a destra). Con `comp-card-simple-text` la card verrebbe 158 invece di 112,
  perché il suo `bottom` impila i dettagli sotto il CTA.
- **Un asset di pagina che la library non ha si può caricare dal kit**: `upload_assets` con
  `count` e `nodeIds` mette il JPG come fill sui nodi indicati (`scaleMode: 'FILL'` = il
  `background-size: cover` del CSS). Vale per fondi e pattern; icone e illustrazioni restano
  istanze remote della library esterna.
- **La ricetta per aggiungere un asse di variante a un set esistente**, provata su tre set il
  18/09: (1) rinominare **tutte** le varianti aggiungendo `nuovo-asse=valore` — l'asse nasce
  da lì, non da `addComponentProperty`, che serve solo a BOOLEAN/TEXT/INSTANCE_SWAP; (2)
  clonare le varianti che servono nel valore nuovo, **spostando il clone fuori dal set**
  prima di rinominarlo, altrimenti il nome collide; (3) rimetterlo dentro, ricablare i
  riferimenti, cambiare quel che l'asse deve cambiare. Un set `FIXED` in verticale va portato
  a `HUG` dopo, o le varianti nuove restano tagliate.
- **Il ricablaggio dopo un `clone()` si fa camminando i due alberi in parallelo per indice**,
  copiando `componentPropertyReferences`, fermandosi sulle `INSTANCE` (i loro riferimenti
  interni appartengono al loro componente) e abortendo se nomi o numero di figli non
  combaciano. Su 34 riferimenti in tre set: zero salti. Cercare per nome è più fragile,
  perché i nomi si ripetono (`cta-wrap`, `row`, `text`).
- **Scrivere `fontSize` o `lineHeight` dopo `setTextStyleIdAsync` stacca lo stile**: il
  `textStyleId` torna vuoto e la geometria resta giusta solo per i valori crudi appena
  scritti. È il rovescio della trappola nota (un override di `lineHeight` *sopravvive* al
  cambio di stile): si applica lo stile **e basta**, poi si rilegge `textStyleId` in una
  chiamata separata.
- **Cambiare un asse di variante con `setProperties` non azzera gli override**, contenuto
  degli slot compreso: verificato sulle dodici card download e sulle sei intestazioni, dove
  slot, booleane, testi, padding e allineamenti sono rimasti. La trappola dell'azzeramento
  vale per il cambio di variante **guidato da una variabile**, non per quello diretto.
- **Due colonne `col-md-6` a `FILL` più un pavimento danno il kit esatto, senza token per
  modo**: a md (696) fanno 336 + 24 + 336, a lg 456, a xl 546, a xxl 636, e sotto md si
  impilano. Il token è `BS/two-columns/stack-floor` (360 a xs, 384 da sm). È meglio di
  fissare la larghezza con un token per modo: la derivi invece di dichiararla.
- **Lo stesso nome di classe nel kit può avere due forme diverse**: `contextual-share` è una
  **riga** di due bottoni-icona con un bordo sotto (**39**) in `foglia-manager` e `menu`, e una
  **colonna** con le etichette (**127**) in `foglia-educazione-finanziaria`. Prima di dare una
  classe per modellata, misurarla in **ogni** pagina che la usa.
- **Il gutter non è sempre 24**: `gx-lg-6` porta il gutter a **48** da lg, e allora le colonne
  di contenuto cambiano di 8 rispetto al caso `g-4` (a 8/12: 608 invece di 616). Il gutter va
  letto dalla classe della riga, non assunto.
- **Un blocco commentato nell'HTML del kit non è un blocco che esiste.** `foglia-manager` e
  `menu` hanno lo stesso corpo tranne il nome + ruolo sotto la foto del rail, che in manager è
  dentro un commento: sono i 52 di differenza a xxl. In Figma è una booleana, non due
  composizioni.
- **Cambiare `layoutMode` non scambia i modi di dimensionamento.** Mettendo in `VERTICAL`
  una riga che era `HORIZONTAL`, `primaryAxisSizingMode` resta `FIXED` (ora in verticale) e
  `counterAxisSizingMode` resta `AUTO`: la riga legge `HUG/FIXED` e **l'altezza si congela**
  al valore che aveva, senza sollevare errori (1207,25 invece di 1254,25 a xs; 997 invece di
  780,25 a md). Dopo ogni cambio di `layoutMode` si riscrivono **entrambi** i
  `layoutSizing*`, e si rilegge in una chiamata separata.
- **Due forme della stessa classe possono essere una booleana, non due componenti.** La
  `contextual-share` da 39 di `foglia-manager`/`menu` e quella da 127 di
  `foglia-educazione-finanziaria` sono lo stesso blocco: `.atom-contextual-share`
  conteneva gia la riga col bordo, mancava `has-caption`. Prima di dichiarare una forma
  assente, guardare se quella presente la **contiene**.
- **Una `.blockquote-footer` e una line box, non un testo**: alta 26,25 (17,5 x 150 %) con
  l'unico glifo visibile nel `cite` a 14/700 tondo, perche dentro una `figure` il trattino
  del `::before` e azzerato. Si modella con un frame a `paddingTop`/`paddingBottom` **2,625**
  attorno al `cite` da 21 — 26,25 esatti, mentre uno stile a 17,5 renderebbe 26.
- **Un `background-image` del kit che non e nel set di icone si ricrea dal file SVG**:
  `figma.createNodeFromSvg()` piu `resize()` alla misura del `background-size` e
  `layoutPositioning = 'ABSOLUTE'` a `(0,0)` con `constraints MIN/MIN`. Vale per
  `icon-blockquote.svg` (28x23 reso a 17,6). Non viola la regola della library esterna:
  quella riguarda icone e illustrazioni del set, non gli asset grafici di pagina.
- **Dentro un elenco Figma non applica `paragraphSpacing`.** Un TEXT con tre capoversi e
  `setRangeListOptions({type:'UNORDERED'})` rende 5 righe su 5, ignorando gli 8 di stacco
  scritti (e letti indietro come 8). Un elenco con lo stacco fra le voci si fa con **un TEXT
  per voce** e `itemSpacing` sul frame: il prezzo è un arrotondamento per eccesso per voce
  invece di uno per blocco (+2,06 su tre voci a lg, contro +0,06).
- **Un pavimento condiviso è giusto in un contesto e sbagliato nell'altro.**
  `BS/two-columns/stack-floor` (384) impila le due `col-md-6` di `mod-lancio` quando il modulo
  sta dentro una colonna a 8 (608 a lg: 2×384+24 = 792). E non si abbassa il token condiviso:
  a 280 il `triple` di `mod-visual-minimal` a lg passerebbe da 2 a 3 per riga. Si dà al modulo
  un pavimento **proprio** (`mod-lancio/col-min-width` = 280), calcolato sull'**intersezione**
  delle finestre valide dei suoi contesti — qui (258, 292].
- **Un `minWidth` legato a `BS/container/min-content-width` è il pavimento sbagliato due volte.**
  Dopo `comp-card-simple-reactive` (CODA 4.72) è toccato a `comp-card-simple-text`: teneva le
  card a 296 invece di 292 e ne faceva stare una per riga invece di due. Il token vale
  336 · 246 · 336 · 296 · 356 · 306, cioè le larghezze di slide dei caroselli, e il kit non ha
  `min-width` sulla `.card`. Togliendolo non si è mosso niente sugli altri 59 frame: era inerte,
  come i cap della CODA 4.91.
- **Una griglia a due colonne dentro una colonna di contenuto non usa il pavimento di pagina.**
  Si lega la larghezza delle celle a una variabile per modo che sotto md vale **tutta** la
  colonna (`page/body-column/lg-8-inner-half` = 351 · 516 · 336 · 292 · 352 · 412): così le
  celle si impilano da sé, senza pavimento arbitrario.
- **In una `WRAP` un figlio a `layoutSizingVertical = 'FILL'` prende una riga tutta sua, a
  larghezza piena.** Non e un errore: e come Figma interpreta il `FILL` sull'asse contrario di
  un wrap. Quindi l'equalizzazione delle altezze (il `same-height` del kit) **non si puo fare
  dentro una `WRAP`**: servono righe orizzontali esplicite, con una card a `HUG` che detta
  l'altezza e le altre a `FILL`. E dopo aver spostato una card fra contenitori il legame di
  larghezza va **riscritto nell'ordine** verticale → `FIXED` orizzontale → `setBoundVariable`,
  altrimenti resta legato ma inerte (largo quanto la colonna).
- **Lo stacco fra l'intestazione di una section e la griglia di card sotto non e costante**:
  e **24 · 32 · 32 · 48 · 48 · 48** (`page/card-set/heading-gap-extra`, che vale 0 · 8 · 8 ·
  24 · 24 · 24 sopra i 24 di base). Lo stacco griglia → CTA invece e 24 a ogni tela.
- **Un pavimento serve solo per il salto da una a due colonne.** Per passare da **una**
  colonna a sm a **tre** a md il pavimento dovrebbe stare sopra 246 `(516−24)/2` e sotto 216
  `(696−48)/3` insieme: finestra vuota. Lì serve una variabile per modo che sotto la soglia
  valga **tutta** la riga (`page/body-column/md-4` = 351 · 516 · 216 · 296 · 356 · 416).
  Prima di scegliere fra pavimento e variabile, calcolare la finestra.
- **Figli `ABSOLUTE` dentro uno slot congelano la misura dello slot.** Sulle varianti
  `elevation=none` di `comp-card-simple-text` le pillole del tag erano assolute e lo slot
  restava 44×33 anche a `HUG` con padding 0: la `meta` faceva 33 invece di 24. È la cugina
  della regola «un nodo i cui figli sono tutti `ABSOLUTE` non può fare HUG»: qui non precipita
  a 1, tiene l'ultima misura. Si controlla `layoutPositioning` sui figli, non solo il padding.
- **Un `maxLines` in Figma senza `line-clamp` nel kit è un troncamento inventato.** L'abstract
  di `comp-card-simple-text` aveva `maxLines: 5`: a 351 il kit ne rende **8**. In tutto il CSS
  del kit non c'è un solo `line-clamp`, quindi non ha ancora e va tolto. Un troncamento non si
  vede finché il testo non è abbastanza lungo: cercarlo quando una card è più bassa del kit di
  un numero **intero** di righe.
- **La mezza interlinea sopra una label `inline-block` sta sulla colonna, non sul campo.** Il
  `col-md-4` del filtro è 67 e il campo 65: i 2 di differenza sono il mezzo leading della label
  dentro un blocco con `line-height: 24`. Si modellano come `paddingTop` del wrapper di colonna.
- **Una tabella a colonne non uguali chiede la propria coppia di main.** `width`, `minWidth`,
  `maxWidth` e `layoutMode` non si scrivono su un figlio di istanza, e per la larghezza **non
  sollevano nemmeno un errore**: `setBoundVariable('width')` e `resize()` su una cella dentro
  `.atom-table-row` passano e non cambiano niente. L'unico carrier e una variabile per modo legata
  alla `width` della cella **su una main dedicata**, una per tabella (lezione di Poste.it,
  `DIARIO.md:16162`, ri-misurata qui). E la main della riga si clona dalla variante
  `has-separator=true`: senza separatore la riga e **51** invece di 53 e la tabella chiude a 303
  invece di 313.
- **Il pallino dell'elenco di Figma sta dentro il TEXT, non nel padding della scatola.** Una `ul`
  del kit ha `padding-left: 24` e il `li` largo `colonna − 24`; se si mette quel 24 come
  `paddingLeft` del frame, al testo ne mancano altri 24 e una voce va a capo in piu (320 invece di
  296 a 926). Si lascia `paddingLeft: 0` e si affida il rientro al list-item.
- **`.content + .content h3` porta `padding-top: 1rem`**: il primo titolo di una pila di `.content`
  e alto 20,7969 e tutti gli altri 36,7969. Non e un titolo su due righe, e un blocco con 16 sopra.
- **`main .section { margin-bottom }` e lo stesso 32/48 di `page/section-gap`**: le colonne che sono
  `section` interne prendono quel token, non uno nuovo. Dove si somma un secondo margine (i 16 del
  `margin-bottom` della `figure`) si aggiunge un **frame**, non un token che porta la somma: gli
  addendi devono restare leggibili (v. i due errori che si compensano).
- **`order-md-*` e un cambio d'ordine, e Figma non lo fa per modo**: si riordinano i figli nei frame
  xs e sm. Un clone da lg porta l'ordine di lg e l'errore non si vede sull'altezza dei figli, solo
  sul totale dell'intestazione (−41,63 a 375 sull'intestazione del comunicato).
- **Un difetto di contenuto non lo trova il collaudo delle altezze.** Il titolo della fascia 4 di
  `sub-sostenibilita` era «1,1 mld» (il numero della card) invece di «I numeri di Poste Italiane»
  su tre tele: due frasi da una riga, stessa altezza, scarto invariato. Prima di chiudere una
  fascia si rileggono le `componentProperties` delle istanze, non solo i numeri.
- **Una griglia di slide si fa dentro lo slot del modulo, non con un modulo nuovo.** Il carosello
  06 da lg e `slidesPerView: 3` con `grid.rows: 3` (otto card, 3 + 3 + 2, ultima riga centrata):
  nello slot `cards` va un frame verticale con tre righe orizzontali e le card `FIXED` legate al
  token di larghezza di slide. Il modulo tiene la sua geometria di traccia e il suo +44 da xl.
- **La cella di tabella in Figma si addebita due bordi dove il `border-collapse` del browser ne
  condivide uno.** Su una colonna stretta il testo ha 2 in meno di quanto il browser gli lascia e
  va a capo: l'intestazione della tabella del CdA faceva 80 invece di 53 a xs e sm (+27 sulla
  fascia). Si compensa sulla **cella** — padding orizzontale a 10 invece di 12 sulle colonne
  strette — non sul token di larghezza. `strokesIncludedInLayout` non si tocca: e quello a dare
  i 53 di altezza.
- **Dentro un'istanza non si aggiungono ne si tolgono figli**: se una cella deve poter mostrare
  due icone diverse riga per riga, l'icona va messa **sulla main** con una proprieta
  `INSTANCE_SWAP`, e l'istanza sceglie quale. Il valore di default di un `INSTANCE_SWAP` e l'**id**
  del componente, non la sua key (`Property value is incompatible with component property type`).
- **Nascondere un figlio di istanza lo toglie dalla lista dei figli**: `ist.children[0].visible =
  false` fa diventare `undefined` `ist.children[2]` nella stessa riga di codice. Si spengono
  dall'ultimo al primo, oppure si prendono gli id prima.
- **L'interlettera del kit ha quattro regimi, non uno.** La **prosa** di `.content` (senza classe
  di dimensione) rende `letter-spacing: normal`, cioe **zero**; le utility `.fs-base`/`.fs-default`/
  `.fs-small`/`.fs-extrasmall` dichiarano **0,3 %** (0,048 · 0,054 · 0,042 · 0,036 px), che dal
  18/09 e quello che hanno gli stili **`utility/fs-*`** della library (i `body/*` sono a zero); `.figure-description` e `.figure-extra` dichiarano
  **0,14px** (0,78 % a 18); la `.caption` **0,16px** a 16 (1 %). Sui blocchi di prosa composti a
  mano va zero: un paragrafo al limite va a capo in piu e costa una riga intera (126 invece di
  100,75 su `foglia-customerexp`). E attenzione: **l'interlettera sopravvive allo stacco dello
  stile**, quindi un TEXT che ha ricevuto `body/body-default` e poi un `fontSize`/`lineHeight` crudo
  se la porta dietro anche senza stile.
- **Dentro una scatola a misura fissa l'altezza di pagina non collauda niente.** La banda
  chiara di `comp-card-portrait` era 113 invece di 102 e il totale di `index` non si muoveva,
  perché la card è a rapporto bloccato. Dove una scatola è `FIXED` o a rapporto, il contenuto
  si verifica **guardandolo**, non sommandolo.
- **`minHeight` è un pavimento che non si dichiara**: un frame può leggere
  `layoutSizingVertical: 'HUG'`, avere figli e padding che fanno 102, e rispondere 113. Prima
  di dare torto a un HUG si legge `minHeight`.
- **Una booleana dichiarata sul set non fa niente se non è puntata a un nodo.**
  `is-carousel` esisteva con default `false` e i controlli del carosello si vedevano su 5
  varianti perché nessun nodo portava il riferimento. Per sapere se una proprietà governa
  qualcosa si leggono i `componentPropertyReferences` sui nodi della **variante**, non il
  valore sull'istanza.
- **Su un figlio di istanza `resize()` passa senza fare niente e `x` solleva
  `relative-transform`**: è l'estensione della regola su `width`/`minWidth`/`layoutMode`.
  La geometria di un figlio di istanza si cambia **solo** sul componente.
- **Il modo `Layout` appuntato si censisce, non si presume.** Un giro su tutti i nodi dei
  frame di pagina che appuntano un modo diverso da quello della pagina costa una chiamata e
  trova quello che le altezze non mostrano: la variante `breakpoint=lg` dell'intro fotografica
  teneva il `container` a 960 invece di 1140 e 1320. Si pulisce **solo** la collection
  `Layout`: il pin di `Theme` regge il tema scuro dell'overlay.
- **Il fondo del `body` del kit è `#FDFDFD`** (`colors/neutral/99`, Semantic), non bianco:
  vale per ogni frame di pagina.
- **La verifica visiva è un passaggio a sé, non un contorno del collaudo.** Scatti del kit a
  scala 1 (`scatta_pagine.mjs`) contro export dei frame (`get_screenshot` con `maxDimension`
  = altezza del frame, che dà scala 1), affiancati per fascia. ⚠ La riduzione del montaggio
  inganna: la fascia filtri di `comunicati` *sembrava* rientrata di 40 per lato ed era
  identica. Ogni sospetto si misura prima di chiamarlo difetto. E le foto del kit sono
  rettangoli grigi (`eager.mjs`): quelle aree non si confrontano.
- **Il rastrello buono è riscrivere `characters`, non riassegnare `textAutoResize`.** Un
  titolo di card leggeva 52 (due righe) in una scatola da 324 dove lo stesso testo appena
  creato misura 306 di larghezza naturale, e `textAutoResize` riassegnato non lo muoveva. Si
  scrive `characters` due volte (testo + uno spazio, poi il testo) e **solo** dove
  `getStyledTextSegments` dà un segmento: su un TEXT a più stili la riscrittura appiattisce.
- **Un `HUG` o un `FILL` congelato su un figlio di istanza si scioglie col giro
  `FIXED` → valore**: riassegnare lo stesso valore non invalida niente. Un footer leggeva
  `HUG` con figli che sommano 451 e rispondeva 160.
- **I titoli di fascia del kit sono `fw-medium` (500)**: `heading/heading-2` della library è
  Bold 700, e per quelli va `heading/heading-2-medium`, che esiste già. Su un titolo da una
  riga l'errore non si vede; su uno lungo costa una riga intera.
- **`.card-text` non ha interlettera** (`letter-spacing: normal`): è il quarto regime della
  regola sull'interlettera, e vale per il `p` di ogni card, che non porta classe `.fs-*`.
- **In uno slot di carosello vanno le slide che il kit mostra**, non tutte: col numero giusto
  la fila riempie lo slot e `CENTER` coincide con `MIN`. Uno sbordo **positivo** invece è
  giusto — è il rientro della traccia o il `m-auto` di una card più stretta della slide.
- **Dopo ogni lotto di mutazioni su istanze si passa il rastrello e si ri-censisce.** Anche
  una mutazione che non tocca una misura (156 scambi di icona) lascia altezze latch: quindici
  pagine si sono mosse, una di −325, e dopo il rastrello sono tornate tutte al numero di
  prima. Un censimento fatto prima del rastrello non è un censimento.
- **Le icone dei CTA si censiscono contro il kit per etichetta.** La mappa etichetta → icona
  si estrae dagli `xlink:href` dentro ogni `.btn` delle pagine risolte e si confronta con le
  `componentProperties`: 156 icone sbagliate su dieci pagine, che guardando gli scatti se ne
  vedevano due. Le frecce del carosello sono `001a`/`001b`, non i chevron `008a`/`008b`.
- **Per un INSTANCE_SWAP serve l'id, e la key non basta**: `search_design_system` dà la key,
  `importComponentByKeyAsync` dà l'id — e serve quando l'icona non è istanziata nel file.
- **Un override su `visible` in un antenato vince su binding e proprietà messe sotto.** Il
  frame `extended` del header non compariva a md e lg benché la variabile risolvesse `true`:
  l'override era dentro `mod-header`. Si legge con `instance.overrides`, non ispezionando il
  componente, e si toglie solo con `resetOverrides()` — dopo aver inventariato cosa si perde.
- **Scrivere `visible` cancella il binding di variabile**, senza dirlo: prima il valore
  statico, *poi* `setBoundVariable('visible', v)`. E il binding conta solo se il valore
  statico è `true`.
- **Una booleana di componente si lega a una variabile BOOLEAN** con
  `setProperties({'has-x#id': {type:'VARIABLE_ALIAS', id}})`: così una sola variante serve
  tutte e sei le tele. Figma non nega una booleana, quindi due forme alternate a una soglia
  chiedono **due** variabili complementari (`BS/is-md-up` e `BS/is-below-md`; `BS/is-lg-up`
  per ciò che il kit marca `d-none d-lg-flex`).
- **L'interlettera del kit sta sulle utility, non sul corpo del testo.** Gli stili `body/*`
  non ne portano (azzerata il 18/09): il 0,3 % vive nei quattro stili **`utility/fs-default` ·
  `utility/fs-base` · `utility/fs-small` · `utility/fs-extrasmall`**, che modellano le classi
  omonime del kit. Un TEXT prende `utility/fs-*` **solo** se il markup del kit lo mette dentro
  un elemento con quella classe; tutto il resto (prosa di `.content`, `p` delle card,
  `.card-date`, `.tag`, `cite`, `.card-title`, `.blockquote`, `.base-footer a`, `.list-file a`)
  rende `normal`, cioè zero.
- **Una classe `.fs-*` non è uno stile di testo**: dichiara dimensione e interlettera, e
  lascia **peso e interlinea** all'elemento. Puntarci uno stile completo li cambia in silenzio
  (i titoli di `.content.fs-base` sono passati da Semi Bold 130 % a Regular 150 %, +17 per tela
  su `foglia-comunicati`). Dove serve solo l'interlettera, si scrive `letterSpacing` **sul
  nodo** e si tiene lo stile che porta la geometria giusta.
- **Un'icona che sembra sbagliata sul componente può essere uno scambio per istanza**: il globo
  del link «English» non era il default di `comp-header-main` (che porta
  `dettaglio/000a-placeholder-c`) ma un `INSTANCE_SWAP` sovrascritto su ogni istanza. Si corregge
  sul componente **e** su ogni nodo di istanza, e si verifica contandoli.
- **Prima di credere a un `gap`, leggere il `display`.** `.nav-tabs.list-toggle` dichiara
  `gap: 8` e non lo rende: la `ul` è `display: block` con i `li` `inline-block`, quindi il gap
  del flexbox è inerte e lo stacco vero è la larghezza del **glifo spazio** alla dimensione
  della `ul` (6,7656 a 24px, 7,8906 a 28px). Dalla stessa riga viene il centraggio: non da
  `justify-content` (vale `normal`) ma da `text-align: center`. E un `.nav-item` alto 38,4531
  invece di 38 è la firma dell'`inline-block`, non un padding.
- **Un margine negativo orizzontale si riproduce con un padding asimmetrico.** La `ul` della
  barra a pillole è larga quanto la riga ma spostata di −3, quindi il suo box di contenuto è
  `riga − 8` e comincia a `riga + 1`: l'asse di centraggio cade 3px a sinistra del centro
  della riga (padding 1 e 1 sbagliava di +2,39 per tela; 1 e 7 lo azzera). Verticalmente lo
  stesso margine non è riproducibile e si ripiega dentro `paddingTop`.
- **La cablatura di una booleana può essere parziale fra le varianti dello stesso set**:
  su `.atom-intestazione-tab-item` il `dropdown` portava il riferimento a `has-dropdown` su 3
  varianti su 8, e sulle altre cinque il chevron si vedeva sempre. Guardare **una** variante
  non dimostra niente: si censiscono tutte.
- **Un segnaposto con l'altezza giusta può nascondere due errori che si compensano**: la
  fascia 8 di `index` aveva 34 di `paddingTop` al posto della barra a tab (52/58) e un
  carosello 24 più alto del `.tab-content`. La fascia misurava esatta. Quando un blocco è un
  segnaposto, verificare lo **spacchettamento**, non il totale.
- **Il valore di un `INSTANCE_SWAP` può essere un componente locale**: gli SVG scritti dentro
  l'HTML del kit (che nel `sprite.svg` non ci sono) si ricreano con `createNodeFromSvg` +
  `createComponentFromNode` e si passano per **id** allo swap.
- **Il lato dell'icona di un CTA non è una funzione dell'etichetta**: nel kit «Approfondisci» è
  19 volte *trailing* e 5 *leading*. Un censimento per etichetta decide **solo dove il kit è
  unanime**; lì ha trovato 36 bottoni col lato sbagliato su 855.
- **Un testo corretto sul componente non arriva alle istanze che portano un override**: unito
  il copyright del footer in un TEXT solo, tutte e 54 le istanze continuavano a leggere il
  vecchio testo. Un difetto di **testo** dentro un'istanza si chiude sull'istanza.
- **Qualunque scrittura di livello range dopo `setTextStyleIdAsync` stacca lo stile**: non
  solo `fontSize` e `lineHeight`, anche `letterSpacing` e **`textCase`**. Quando la
  combinazione che il kit rende non sta nella scala pubblicata, il portatore deve essere uno
  **stile** (così è nato `heading/heading-5-uppercase`), non un override.
- **Un token dal nome generico può avere un consumatore solo**: prima di scegliere fra
  correggere il nodo e correggere il token, si **contano i consumatori**.
  `comp-card/surface/background-transparent` si diceva «for ghost cards» e valeva #FAFCFE a
  0,88 (light) e #0D1D3D a 0,88 (dark), due valori senza ancora nel kit: i consumatori erano
  sei, tutti la fascia di `comp-card-portrait`. Non era un colore condiviso da non toccare,
  era un token mal valorizzato.
- **Un valore che il CSS dichiara letteralmente non ha asse di tema**: la fascia chiara di
  `card-portrait` sta sopra una foto e il kit non le dà override di dark, quindi il token di
  `Theme` porta lo stesso valore nei due modi. Due modi identici sembrano un errore: la
  descrizione deve dire che coincidono per costruzione.
- **Le altezze dei bottoni sono dichiarate**, come quelle dei campi del form:
  `.btn { height: 2.875rem }` = 46 e `.btn.btn-sm { height: 2.375rem }` = 38. Vale anche per
  `btn-link`, che con `border-width: 0` e padding `6px 0` sembrerebbe 42. E non si misura
  un bottone dentro un `.btn-container`: è flex e stira i figli all'altezza del più alto.
- **Il disabilitato del kit collassa tutti e sei i tipi di bottone** (fondo trasparente,
  testo e icona `#C6C6C9`, bordo trasparente) e **non sta dentro nessun selettore di tema**:
  identico in luce e in scuro.
- **Il provino della vetrina è la matrice, la pagina è una cella.** Il collaudo delle
  altezze di pagina esercita **una** combinazione per componente: stati, temi e tipi restano
  fuori. Il bottone tornava da 855 istanze e contro i suoi cinque provini ha dato quattro
  difetti. Il blocco è in `PIANO-VETRINE.md`.
- **Il campo del form ha solo il bordo inferiore**, ed e alto **40** per dichiarazione.
  A riposo 1px `#909194`, `is-valid` 1px `#198754`, `is-invalid` 1px `#DC3545`, disabilitato
  **2px tratteggiato `#C6C6C9` su fondo bianco** con il testo a `#909194`. L etichetta e
  `#5D5E61` (14/400/21) e negli stati prende `padding-left: 24` per l icona.
- **Il kit mescola due sistemi di colore sul form**: DLS sull etichetta (`#006D36`,
  `#BA1B1B`), Bootstrap di serie sul bordo del campo e sul messaggio (`#198754`, `#DC3545`).
  La library usa il DLS ovunque ed e piu coerente: non si allinea al kit su questo punto.
- **Un token puo portare il colore di un altro**: `comp-input/label/default` valeva il colore
  del testo dentro il campo e `comp-input/field-border/default` quello dell etichetta. Il
  nome non garantisce il valore.
- **Correggendo un token, scrivere solo il modo che ha un ancora nel kit.** Il kit non ha
  regole `[data-bs-theme=dark]` per il form: scrivere anche il modo scuro schiaccia una
  scelta di libreria che nessuna misura contraddice.
- **Il blu dei controlli di selezione non e il blu dell interfaccia**: checkbox e radio usano
  **#0047BB** (`colors/primary/33`), i bottoni #03338F (`colors/primary/30`).
- **Il radio selezionato del kit e un cerchio bianco con un pallino colorato da 12**, non un
  cerchio pieno con un pallino bianco. La checkbox invece si riempie davvero.
- **Il disabilitato dei controlli di selezione e un `opacity: .5`**, e sta su due nodi —
  l input e l etichetta — non su un colore.
- **Il disabilitato dei campi non è un'opacità** (a differenza dei controlli di selezione): input, select e textarea
  restano a opacità piena, con fondo bianco, bordo 2 tratteggiato `#C6C6C9`, valore e segnaposto `#909194`, e la label
  va a `#909194` perché il markup le mette `.disabled` (`.form-label.disabled`, `core.css:18151`). La chevron della
  select resta visibile. Copiare lo stato da checkbox e radio è l'errore: c'era su nove varianti (26/09).
- **La textarea del kit ha il bordo intero e raggio 4**; l input ha solo il bordo inferiore e
  raggio 0. Sono due geometrie diverse, non una svista.
- **La card-icon ha due forme**: `icon-xl` + titolo h2 (28/600/#03338F) + corpo `.caption`
  **maiuscolo**, e `icon-l` + titolo h3 (24/600) + corpo `.fst-italic`. In Figma sono
  `size=large` e `size=medium`.
- **Uno stile staccato coi valori giusti non si vede finche non lo cerchi**: il corpo della
  card-icon `size=large` portava i quattro valori di `.component/card/caption` con
  `textStyleId` vuoto. Si riapplica lo stile **e basta**, e si rilegge a parte.
- **Figma accende il clip su ogni frame nuovo, il kit lo tiene spento quasi ovunque.** Un
  `clipsContent` a filo mozza l'ombra della card (`0 3px 24px`: 21 sopra, 27 sotto, 24 ai
  lati) e non si vede nel collaudo delle altezze, perché il clip non cambia il layout. Nel
  kit clippano **solo** `.swiper` (con 24 di padding, 12 a xs), le scatole foto
  (`.concept-photo`, `.module-overlay`, `.visual-object`), le barre che scorrono davvero
  (`.nav-tabs.scroll-content-x`, `.table-responsive`) e il `body` (il viewport, cioè il
  telaio di pagina). Tutto il resto — `main`, `.section`, `.container`, `.row`, `.col-*`,
  `.card-set` non-carosello, `.swiper-wrapper`, `.swiper-slide`, `.card-wrap` — è `visible`.
  La regola per ripulire: **spegnere il clip dove è inerte** (nessun figlio sborda) e tenerlo
  dove un figlio sborda davvero o dove il frame ha un raggio e un figlio tocca l'angolo.
- **Un frame dentro uno SLOT accetta `clipsContent`** anche se il suo id è una catena
  d'istanza (`I…;…;…`): la scrittura attacca e si rilegge. È il contrario di `width`,
  `minWidth`, `layoutMode` e `x`, che su un figlio di istanza non attaccano.
- **Il fondo colorato di una card e il tema sono due assi indipendenti.** `.card-bg` non
  dichiara nulla (nel CSS compare solo come negazione nella timeline): il colore lo dà una
  utility globale — `.bg-primary` `#03338F`, `.bg-primary-accent` `#EEDC00`, entrambe
  `!important` — mentre il tema lo porta un `data-bs-theme` su un **antenato**. Nella vetrina
  `uicard0005` il blu sta in una colonna `dark` e il giallo in una colonna chiara, quindi il
  giallo ha gli stessi colori di testo della card bianca. In Figma: fill dell'istanza sui token
  `comp-card/surface/primary` · `…/accent`, e modo di `Theme` appuntato sul contenitore. Non è
  un asse di variante: `card-bg` compare **due volte in tutto il kit**, entrambe in quella
  vetrina.
- **In tema scuro il kit rende bianca la card, non scura**: `[data-bs-theme=dark] .card {
  --bs-card-bg: #fff }`. Sopra quel bianco la data e la categoria vanno a **`#E2E2E6`**
  (neutral/90), come la `.caption`; il titolo va a `#FFFFFF` (regola sugli `h*`) e il
  `.btn-link` a `#FFFFFF`. Il `.card-text` invece non ha regola e resta il `#DEE2E6` di serie
  di Bootstrap: lì la library diverge per scelta (v. CODA 4.203).
- **Il `.card-body` `16px 16px 8px` e il `.card-footer` `8px 16px 16px` fanno un solo gap da
  16**: in Figma è l'`itemSpacing` fra `body` e `bottom`, non due padding. E lo `span.card-date`
  misura 20 ma occupa una line box da **24**, perché la riga la detta il `.card-wrap` che lo
  contiene — la stessa cosa che succede alla `.caption`.
- **Il `padding-bottom` del `.card-body` esiste solo se c'è il footer**: `.card .card-body:has(+
  .card-footer) { padding-bottom: .5rem }`. Senza footer il body è **16 su quattro lati**. E dove
  il titolo *è* la CTA, `.card .card-body > .card-wrap:first-child > .card-title:has(> a.btn)`
  porta `margin-top: -.375rem` e `margin-bottom: .5rem`: il blocco parte a **10** dal bordo
  (16 − 6) e lascia **8** fino al testo. In Figma sono `paddingTop` e `itemSpacing`, non due
  padding.
- **`.btn.btn-cta` è un tondo da 46×46 dichiarato**: `width: 2.875rem` sopra il
  `height: 2.875rem` di `.btn`, con `padding: auto` e contenuto centrato. È la forma
  «bottone di sola icona» che la library non ha (CODA 4.11): finché non c'è, l'istanza si porta
  a misura con `paddingLeft`/`paddingRight` **11** (11 + 24 + 11).
- **Sulla card ritratto la CTA tonda ha due posizioni, e sono un asse**: con l'overlay
  (`content=default`, il `.card-header` del kit) sta **in alto a sinistra** a 16/16; senza
  (`content=minimal`, il `.card-footer`) sta **in basso a destra** a 16/16.
- **Fra due `span` inline dentro un blocco lo stacco include il glifo spazio**: fra
  `.card-date` e `.tag.tag-dot` il CSS dichiara `margin-left: .75rem` e il DOM rende **16,5**
  (12 + ~4,5). Vale anche fra due `.tag` in `list-inline` (8 + 4,5 = 12,5). Stessa lezione
  della `.nav-tabs.list-toggle`: prima di credere a un gap, guardare il `display`.
- **`.tag` e `.tag.tag-dot` sono due forme diverse**: la prima è una pillola piena, 32 alta,
  fondo `#E2E2E6`, testo `#03338F`, padding `4px 6px`, raggio 4; la seconda è **trasparente**,
  24 alta, testo **`#00297A`** (`colors/primary/25`), con un pallino da **8×8** dello stesso
  colore dentro un `padding-left: 14`.
- **`.picture-wrap` ha due comportamenti**: nella card reattiva l'immagine si stira
  (`.card.card-reactive .picture-wrap picture img { max-width: 100% }`), nella `card-picture` la
  scatola è alta **315 fissi** e la `picture` è **assoluta a `left: 50%`**, quindi la foto resta
  alla misura naturale e sta **centrata**. In entrambe il wrap ha raggio `16 16 0 0` e
  `overflow: hidden` — è uno dei tre clipper legittimi.
- **Prima di dire che un fill è sbagliato, guardare `visible`**: sul pallino del tag avevo
  segnato come difetto un fondo grigio che era già `visible: false`. Un `fills[0].color` letto
  senza il flag non dice niente.
- **Da xl la `.swiper` perde il margine negativo e i 24 del suo padding si vedono.** Fino a lg
  `margin-top: -1.5rem` annulla il `padding: 1.5rem` e le card stanno al bordo della traccia;
  da xl il margine è 0 e le card scendono di 24. Quindi `gap-heading` è 24·24·24·24·**48**·**48**
  e `gap-controls` 32·28·28·28·**48**·**48** (padding sotto 24 + margine sotto 8/4/24). Metterli
  entrambi nel gap verso i controlli fa tornare la fascia e lascia le card 24 troppo in alto.
- **Il ritmo fra le fasce non è costante e non lo può portare un solo `itemSpacing`**: ogni
  `section` dichiara `margin-bottom` 48 (32 a xs), ma quando la section *successiva* è un
  carosello con la traccia il `margin-top: -1.5rem` della `.swiper` collassa attraverso il
  bordo e ne mangia 24. Su `index` a 1024 gli stacchi sono 0 · 24 · 48 · 24 · 48 · 24 · 96.
- **Il diff a blocchi va mascherato sulle foto, altrimenti non misura niente**: `eager.mjs`
  mette un PNG piatto `#DDDDDD` dove il kit ha una `picsum`, e un diff normale accende il 36-47 %
  dei blocchi. Si cercano le **macchie** di blocchi piatti nel kit (non il singolo blocco: una
  foto ha zone lisce che contro il grigio resterebbero accese), si maschera la macchia intera
  quando Figma lì ha del testurato, e si dilata di 2 blocchi per il testo sopra la foto
  (`tools/gate/blocchi_foto.py`).
- **Prima di guardare uno scatto di Figma, riesportarlo**: quelli già in `scratchpad/figma-render/`
  possono essere di una sessione precedente e inventano difetti che non ci sono più.
- **Una fascia giusta nel totale può essere sbagliata dentro.** Il collaudo delle altezze vede
  il totale, il confronto fascia per fascia vede le fasce spostate, ma quel che si compensa
  *dentro* una fascia lo trova solo il diff mascherato più l'occhio. I tre livelli sono
  complementari, non alternativi.
- **Un'illustrazione scritta dentro l'HTML del kit diventa un componente, e per entrare in una
  card serve un `INSTANCE_SWAP`.** `card-icon-03.shtml` porta l'illustrazione inline (non e nel
  `sprite.svg` e non e un file `.svg`): si ricrea con `createNodeFromSvg` + `createComponentFromNode`
  e si mette nella card con una proprieta INSTANCE_SWAP, il cui valore di default e **l'id** del
  segnaposto. Dentro un'istanza non si sostituisce un figlio: si sceglie.
- **La prima chiamata `use_figma` che tocca un frame non ancora caricato puo tornare a mani vuote.**
  `findAllWithCriteria` su un frame raggiunto con `getNodeByIdAsync` ha dato **zero** istanze al
  primo giro e la lista giusta al secondo, su quattro telai su sei (18/09). Non e un filtro
  sbagliato: si ripete la chiamata e si confronta il conto, e uno script che scrive va scritto
  perche **ripeterlo sia innocuo** (cerca cio che non e ancora a posto, non cio che c'e).
- **`findAllWithCriteria` su un frame di una page che non e corrente torna quasi vuoto, senza
  errore.** Quattro telai su sei hanno dato **zero** istanze al primo giro e la lista giusta al
  secondo. Prima di qualunque ricerca su un frame di pagina si fa
  `await figma.setCurrentPageAsync(page)`; e uno script che scrive va scritto perche **ripeterlo
  sia innocuo** (cerca cio che non e ancora a posto, non cio che c e).
  ⚠ Il primo giro può anche tornare **parziale**, non vuoto: su `sub-investitori @414` `findAll` ha dato 20 testi
  su 72 e li ho creduti «fuori dagli slot»; al secondo giro erano 72, slot compresi (26/09). Su Pages, dove la page
  non si apre, si chiama `findAll` due volte e si lavora sulla seconda lista.
- **Una regola CSS con `:has(+ .section-bg)` non e una proprieta del modulo.** I 32 sotto la foto
  dell intro boxed valgono su `foglia-customerexp` e non su `sub-investitori`, che ha lo stesso
  identico include: dipende dalla fascia **successiva**. Metterli sul componente rompe le pagine
  giuste; vanno sulle istanze della pagina che soddisfa il selettore. Prima di correggere un
  componente, verificare che il difetto ci sia su **tutte** le sue istanze.
- **Scrivere `fills` sostituisce l array intero.** Rimpiazzando la foto di un `.visual-object`
  con un paint solo ho cancellato il **velo scuro** che stava sopra (secondo paint) e il suo
  binding. Si copia lo stack dal gemello che e giusto, si cambia solo l `imageHash`, e si ri-lega
  il colore con `setBoundVariableForPaint`.
- **`x` e `y` di un figlio `ABSOLUTE` sono relativi al padre**, non alla tela: scriverci le
  coordinate assolute lo manda fuori schermo senza errori.
- **In una riga di tabella non si mettono tutte le celle a `FILL`**: la riga e in `HUG` e
  perderebbe l altezza. Si lascia `HUG` alla cella piu alta e si mettono a `FILL` le altre, cosi
  la griglia dei bordi si chiude e l altezza non cambia.
- **Il `<strong>` del kit e Semi Bold 600, non Bold**: dentro un `fw-medium` (500) e dentro un
  `td` (400) `bolder` risolve a 600. Si scrive con `setRangeFontName` sul pezzo di testo, e il
  TEXT diventa a piu segmenti — quindi il rastrello non lo tocca piu.
- **Il colore dell icona di un bottone si legge dalla variante, non si sceglie.** 152 frecce di
  carosello avevano il `Vector` legato al nero della library di illustrazioni
  (`🎨 Illu_Cross/Nero`) invece che a `atom-button/icon/*`: si risale al `mainComponent`
  dell istanza di bottone e si copia il binding che porta **quella** variante.
- **Una variante che serve due tele non puo portare numeri crudi.** `slides=1` di
  `mod-cardset-carousel` vale a xs **e** a sm, ma la traccia dipinta cambia a 576: raggio 0 →
  20 e sbordo −28 → 0. Il raggio si e risolto con una variabile per modo; lo sbordo no, perche
  `x` di un figlio `ABSOLUTE` non si lega a una variabile. Si sceglie allora il valore che rende
  **uguale a tutte e due** le tele: −24 per lato copre comunque la tela a xs (351 + 48 = 399 su
  375) ed e esatto a sm. Quando un asse non e legabile, si cerca il numero che non si vede.
- **Un `::before` con `min-height` e percentuali si misura, non si deriva.** Il pannello giallo
  della fascia foto dichiara `height: calc(100% + 4rem)` ma il `100%` cambia contenitore alla
  soglia md, e `min-height: 25rem` morde solo dove il blocco e corto: le sei larghezze rese non
  seguono nessuna formula unica. Si prende la misura dal DOM a ogni tela.
- **Un pannello che sta dietro o davanti alla foto e una questione di ordine dei figli.** Sotto
  md il kit impila (titolo, poi foto) e la foto copre il pannello; da md il titolo sta sopra la
  foto e il pannello si vede. In Figma e lo stesso nodo a indice 0 oppure 1 dentro la fascia.
- **⚠ Legare una variabile su una main cancella l override della stessa proprieta sulle
  istanze.** Legato `paddingBottom` di `.atom-contextual-share` a `BS/spacer/4` (24, lo stesso
  valore che aveva), le quattro istanze che portavano l override `0` sono tornate a 24: +24 su
  `foglia-manager` e `menu` a xs e sm. Prima di legare una proprieta su un componente si
  **censiscono gli override** di quella proprieta sulle istanze, e dopo si rilegge il collaudo.
  Il binding non e mai «a costo zero» solo perche il valore non cambia.
- **Il nome del layer e il selettore del kit, non la didascalia.** La misura (`— kit 461 (-1)`)
  e la spiegazione (`— 2 in cima: la mezza interlinea…`) stanno in CODA, non nel pannello dei
  livelli. Le fasce si chiamano `NN <include del kit>` (`02 carosello 00`). Non si toccano i
  **nomi di variante** (`pi-position=track, slides=1`), che sono gli assi, ne il marcatore degli
  asset che la library non ha.
- **La scala di spaziatura del file e Bootstrap** (`BS/spacer/0…10` = 0·4·8·16·24·32·48·64·80·
  96·112, tutti alias dello stesso primitivo in tutti e sei i modi, quindi legarli non cambia
  geometria). I numeri del kit che **non** ci stanno — 12 (il mezzo gutter), 40, 14, 6, 2, 3,
  10, 11, 20 — non sono errori: sono misure. Si legano solo i valori che combaciano.
- **Rinominare un set pubblicato non rinomina le sue istanze.** Le istanze continuano a
  puntare alla main giusta e non si rompono, ma il loro **nome letterale** resta quello
  vecchio: dopo la rinomina di `comp-standard-button` in `.atom-button` (19/09) ne sono
  rimasti 314 da riscrivere a mano sulle quattro page. E la rinomina e una mutazione come
  le altre: sei telai hanno letto un altezza diversa finche non ci e passato il rastrello.
- **I tier sono `.atom-*` ⊂ `comp-*` ⊂ `mod-*`**, e una violazione e un tier basso che
  contiene un tier alto. Il bottone e un **atomo** (`.atom-button`): decisione dell utente
  del 19/09, perche 15 `.atom-*` lo compongono. Un componente senza prefisso e utility o
  icona, e sta fuori dalla scala apposta.
- **Due colonne che si impilano a una soglia sono una WRAP sola, non due varianti.** In una
  `WRAP` l'`itemSpacing` e il gap **orizzontale** e il `counterAxisSpacing` quello **verticale**:
  quando il kit cambia gutter alla soglia (`gx-lg-6`: 24 sotto lg, 48 da lg) si mette 48 sul
  primo e 24 sul secondo, e ognuno morde solo dove serve. Con le larghezze legate a token che
  **sotto la soglia valgono tutta la colonna** (`page/body-column/lg-4-gutter-48`), l'impilamento
  viene da se: niente varianti, niente pavimenti.
- **Il vocabolario della page «Template» sono i RU**: `area-top` (`sez-header`, `sez-intro`) ·
  `area-contenuti` (`sez-principale`, `sez-nav`, `sez-prefooter`) · `area-footer` (`sez-footer`).
  Viene dal main, e un telaio nuovo lo rispetta.
- **Un telaio vuoto si annota, non si didascalizza.** Le annotazioni native di Figma
  (`node.annotations = [{label, categoryId}]`, categoria *Spec*) stanno **fuori** dai figli del
  nodo, quindi il frame resta vuoto davvero; si vedono pero solo in Dev Mode, e per la lettura a
  canvas serve un'etichetta in piu, messa `ABSOLUTE` perche non entri nel flusso.
- **⚠ Ma un'annotazione per frame e un muro di pallini.** Su «Template» ne erano 240 — una per
  ogni frame di ogni telaio — e a canvas non si leggeva piu niente (rilievo dell'utente, 19/09).
  Un'annotazione serve dove porta **una regola o una misura**, e una regola si scrive **una
  volta**, sul telaio di riferimento (`lg`), non sei volte. Ne sono rimaste **sette**. Quel che
  distingue le aree lo fa meglio il **colore**: una tinta per area sui riquadri segnaposto, piu
  una legenda nel blocco titolo. E la tinta va sui **segnaposto**, non sui frame `area-*`: quelli
  sono la struttura che si duplica, e un padding o un fondo messi li se li porterebbe dietro ogni
  pagina nuova.
- **Una vetrina che dichiara numeri invecchia, e non se ne accorge nessuno.** Su
  «WIP - Showcase» erano sbagliate: **13 catene di alias su 14**, le misure di **tutti** i
  titoli (`display-5` dichiarato 32 px Bold, vero 52 Semi Bold), sette etichette hex, la
  taglia del bottone (48/40 invece di 46/38), il suo raggio (4 invece di 32) e l'offset
  dell'ombra. Tutto materiale **derivabile**: si rigenera dal file con uno script invece di
  ritoccarlo, e lo stesso script rimane come collaudo. Quel che va scritto a mano è solo il
  giudizio — quando usare un tipo, perché una scelta.
- **Una `lh 130px` è quasi sempre un 130 %.** Un'interlinea in pixel pari a quattro volte il
  corpo non esiste: se una specifica la dichiara, l'unità è stata persa nella trascrizione.
- **Prima di dare un numero per sbagliato, guardare il predicato.** «45 fill legati su 495»
  contava ogni riempimento della page, sfondi e piastre comprese: gli **swatch** sono 45 e
  sono legati tutti e 45. È la stessa regola del censimento che accusa mezza popolazione.
- **Lo spessore del bordo Figma lo tiene per lato, non su `strokeWeight`.** Un binding messo
  con `setBoundVariable('strokeWeight', v)` finisce su `strokeTopWeight`/`Right`/`Bottom`/`Left`,
  e rileggere `boundVariables.strokeWeight` dice **`undefined`**: sembra che non abbia attaccato.
  Si verifica sui quattro campi per lato. Vale anche per il raggio (`topLeftRadius`…).
- **Un token si toglie solo dopo aver cercato i suoi consumatori anche fra i nodi.** Zero alias
  entranti non basta: una variabile può essere legata direttamente a un fill. Il giro è su
  **tutte** le page (`boundVariables` di ogni nodo, con
  `figma.skipInvisibleInstanceChildren = false`) più gli stili di colore e di effetto. E gli
  swatch di una vetrina che documenta quel token **non sono consumatori**: sono la sua
  didascalia, e vanno tolti prima, altrimenti restano con un colore crudo che sembra vero.
- **Il nome semantico di un colore lo dà il kit, non il gradino del primitivo.** Le utility
  `.bg-<ruolo>-<gradino>` di `core.css` **sono** la scala semantica, già battezzata:
  `primary` · `secondary` · `neutral` · `success` · `error` · `evidence`, 33 classi in tutto.
  Prima di inventare un nome si estraggono quelle. ⚠ Due avvertenze: il kit e la library non
  usano gli stessi gradini sul blu (`.bg-primary-20` è `colors/primary/25`) e non usano gli
  stessi nomi di famiglia (kit `secondary` e `error`, library `accent` e `feedback/alert`) —
  il confronto resta **per valore**. E la rampa `success` del kit prende il gradino 90 da
  **`vivid-green`**, non da `forest-green`: una rampa può mescolare due famiglie primitive.
- ⚠ **Superata dalla decisione dell'utente del 26/09**: i semantici senza consumatori si tolgono anche loro, e la scala
  del kit in `Semantic` contiene solo i gradini che la library usa. La voce che segue resta come storia.
- **Un primitivo senza consumatori si lega creando il semantico che manca, non cancellandolo** —
  ma solo se ha un'àncora. Un semantico senza consumatori è normale: è superficie d'API, ed è il
  livello a cui il kit pubblica la sua scala. Un **primitivo** senza consumatori è peso morto.
  Dove l'àncora è debole (un colore che compare solo dentro un `mask-image`) non si inventa un
  ruolo: si scrive il perché nella descrizione e lo si lascia orfano, nominato. (24/09: su scelta dell'utente i due
  neri del `.placeholder-wave` sono stati tolti — un'àncora dentro un `mask-image` non tiene in vita un primitivo;
  `white/100-alpha-90` resta, perché è un valore di **stato** che il kit dichiara, in attesa dell'asse.)
- **L'alfa di una variabile colore si lega, ed è un valore composto.** Il valore accettato da
  `setValueForMode` su una COLOR non è solo RGBA o un alias: è anche
  **`{ color: <alias|RGB>, opacity: <alias|numero> }`**, ed è il campo «100 %» che si vede
  accanto all'esadecimale nel pannello delle variabili. ⚠ L'opacità è in **percentuale**:
  scrivere `0.8` rende `0,008`. Così un colore traslucido non è più un primitivo a sé
  (`white/100-alpha-80`) ma la composizione di un colore e di un `opacity/80`.
  Da non confondere con `setBoundVariableForPaint(paint, 'opacity', …)`, che **non esiste**
  (l'unico campo legabile di un paint è `color`), e con `node.setBoundVariable('opacity', …)`,
  che invece esiste ma sbiadisce **anche i figli**: per un fondo traslucido è la mossa sbagliata.
- **Il gradino di un colore è la sua chiarezza L\*.** Su questa library 30 primitivi su 35 hanno
  il numero uguale alla L\* CIE entro ±2. È il modo di decidere chi ha ragione quando kit e
  Figma divergono: `#00297A` misura 20,0, e il kit lo chiama `primary-20` mentre Figma lo
  chiamava `primary/25` — aveva ragione il kit. Le eccezioni note sono tre, e sono del kit:
  `.bg-primary-60` (L\* 82,6), `.bg-evidence-40` (60,0), `.bg-evidence-20` (30,6).
- **Il vocabolario dei colori è ora quello del kit** (allineato il 19/09): la rampa gialla è
  `colors/secondary/*` (non `accent`), quella rossa `colors/feedback/error-*` (non `alert`),
  `#F2F8FF` è `colors/primary/97` (non `subtle/97`), e il blu è sceso di un gradino
  (`primary/20` e `/25`, come `.bg-primary-20` e `-25`). ⚠ `accent` resta la parola giusta
  **sul bottone** (`atom-button/surface/accent`), perché lì è il kit stesso a dire
  `btn-primary-accent`: è il nome del tipo, non della rampa.
- **Un elenco di lunghezza variabile dentro un componente e uno SLOT, non dei TEXT.** Dentro
  un'istanza non si aggiungono ne si tolgono figli, quindi tre voci fisse non servono la pagina
  che ne ha due. Vale per le note a pie di tabella come per le righe: `comp-figure-table` ha
  due slot (`table`, `footnotes`) e nessuna variante.
- **⚠ Prima di dire che il kit non disegna un'affordance, cercare la classe che il JS aggiunge.**
  Avevo chiuso lo scorrimento della tabella come «segno di tela» perche `.table-responsive`
  dichiara `overflow-x: auto` e basta. Falso: `tableIndicators()` in `poste-it.js` aggiunge
  `table-overflow-start` / `-end` quando `scrollWidth > clientWidth`, e `core.css:17826` gli da
  **`border-left` / `border-right: 2px solid #E47701`**. A riposo (`scrollLeft 0`) c'e **solo il
  bordo destro**; scorrendo si accendono tutti e due; in fondo resta il solo sinistro. Misurato
  sul DOM di `foglia-customerexp`: a 375 e 744 il wrap porta `table-overflow-end` con
  `border-right-width: 2px` e `rgb(228,119,1)`, da md in su nessuna classe e 0px. Il bordo sta
  **dentro** la scatola, quindi la larghezza esterna del wrap non cambia (351 e 516): in Figma e
  un frame `ABSOLUTE` con constraints `STRETCH`, **costo geometrico zero**, ma **pieno e su un
  lato solo**, non un tratteggio su quattro. Un `grep` sul CSS della classe che si vede nel
  markup non basta: la classe che porta la regola la mette il JavaScript.
- **Un componente non deve appuntare il modo `Responsive`, e allora la sua main si legge alla
  tela di default.** `comp-figure-table` misura 768 sulla page (modo xs) e 606,56 dentro il
  frame a 1920: non e un difetto, e il comportamento giusto. Prima di rincorrere un'altezza
  «sbagliata» su una main, guardare a che modo si sta risolvendo.
- **Il bordo del campo ha due spessori, e la regola e per stato, non per gravita.** Il kit
  rende **1px** a riposo, in `is-valid` e in `is-invalid`; **2px** solo a **fuoco**
  (`#0047BB`) e da **disabilitato** (tratteggiato `#C6C6C9`). L'istinto di fare piu spesso
  lo stato d'errore e sbagliato: l'errore lo porta il **colore**, non lo spessore.
- **Il blu del focus del campo e #0047BB**, lo stesso di checkbox e radio — non il #03338F
  dei bottoni. Vale per input, select, textarea e ricerca.
- **⚠ `.input-search` in pagina è una pillola chiusa**, non un campo col bordo sotto: la classe da sola dichiara
  `border-width: 0 0 1px 0`, ma l'unico markup del kit (`comunicati`) aggiunge `border border-1 border-secondary
  rounded-5 ps-3 pe-6`, utility con `!important`: bordo 1px su quattro lati `#6C757D`, raggio 32, alto 50, testo
  20/400 a 17 dal bordo, bottone `btn-cta` 46 dentro il bordo a 2. E a fuoco il bordo **non** cambia: resta solo
  l'anello arancio da 3px di `:focus-visible`. Avevo scritto il contrario leggendo la classe e non il markup: la
  resa di un elemento la decidono anche le utility che il markup gli mette accanto.
- **Un override su un'istanza sopravvive alla correzione della main, e lascia indietro un nodo
  solo.** Tolto il padding dall'icona di stato (36 → 24), 29 istanze su 30 hanno seguito e una
  no, perche portava l'override. E il gemello della trappola del 4.255: li il binding
  **cancella** l'override, qui la modifica del valore **non lo tocca**. In tutti e due i casi
  si censiscono gli override prima, e si rilegge dopo.
- **⚠ La `x` che la sonda dà a uno pseudo-elemento è quella del genitore letterale, non del
  blocco contenitore.** Uno pseudo `position: absolute` si posiziona rispetto all'antenato
  **posizionato**, e la sonda invece ricompone la scatola a partire dal nodo su cui è scritto il
  selettore. Sul pannello giallo di `.concept-photo` sotto md il contenitore è `.concept-photo`
  (`relative`) mentre `.module-wrap` è `static`: la sonda dava `x: 90` a 744 dove il vero è
  **−24**, e in Figma restava una striscia bianca a sinistra di un pannello che il kit rende al
  vivo. Da md il contenitore diventa `.module`, che lì è `relative`, e la sonda torna giusta.
  Quando una misura di pseudo non torna, la prima cosa da guardare è **chi è `position:
  relative`**; la seconda sono i **pixel dello scatto**, che non sbagliano blocco contenitore.
- **Un bordo sotto un titolo cliccabile sta sul blocco che lo avvolge, non sul bottone.** Il
  toggle del menu contestuale è un `inline-flex` largo 246,81, ma il `border-bottom` è sul
  `div.d-lg-none.border-bottom` che lo contiene, che è un **blocco**: il bordo è largo quanto la
  colonna (351 · 516 · 696) e la riga è alta 47 (46 + 1). Da lg quel div è `display: none` e al
  suo posto c'è un `h2` alto 26, largo la colonna, **senza bordo né chevron**.
- **⚠ Con `SPACE_BETWEEN` e figli `FILL`, `itemSpacing` è inerte.** Due nodi possono portare
  scritto lo stesso gap e rendere geometrie diverse: nelle varianti di `mod-tabella`
  l'intestazione con `gap: 24` e `SPACE_BETWEEN` rendeva contigua (323 · 323 · 323 a 0/323/646)
  mentre le righe con lo stesso 24 e `MIN` rendevano staccate (307 a 0/331/662) — ed è per
  questo che la griglia era sfalsata. Il gap non si legge da solo: si legge insieme a
  `primaryAxisAlignItems`, e la prova è la **posizione dei figli**, non il numero dichiarato.
- **Il ritmo fra le fasce è `padding` sulle fasce, non un frame distanziatore, e non può essere
  un `itemSpacing`.** Misurato sul kit alle sei tele: gli stacchi fra i `main > section` sono
  **identici a 375 e 744** e **identici da 834 in su** — due regimi — ma **dentro la stessa
  pagina non sono costanti**, quindi un gap solo su `main` non li porta. La cascata che li
  spiega tutti è quattro regole: `main .section { margin-bottom: 32/48 }`;
  `:has(+ .section)` che **raddoppia** a 64/96; le regole su `section-bg` · `section-visual` ·
  `section-module` che lo riportano alla base o lo **azzerano**; e il **−24** quando la fascia
  dopo è un carosello con la traccia (il `margin-top: -1.5rem` della `.swiper` collassa
  attraverso il bordo). I token sono `page/section-gap` (32/48) · `…-double` (64/96) ·
  `…-before-track` (8/24) · `…-double-before-track` (40/72) · `…-before-context` (64 sotto md
  e **48** da md, l'unico che **scende**: da md il selettore include `+ .section-context`).
  Il gap va sul `paddingBottom` della fascia **sopra** — come dice il CSS — tranne dove quella
  fascia ha un **fondo**: lì il padding dipingerebbe, e si mette `paddingTop` su quella sotto.
- **⚠ Su un frame senza auto-layout il `padding` non fa niente, e non solleva errori.**
  `08 module-display.concept-photo` è `layoutMode: NONE`: il `paddingBottom` che gli ho scritto
  è stato accettato e ignorato, e sei telai sono calati di 32/48 senza che niente lo dicesse.
  Prima di affidare una misura a un padding si legge `layoutMode` (e `layoutSizingVertical`:
  su un `FIXED` il padding stringe il contenuto invece di crescere).
- **⚠ Il collaudo delle altezze si fa contro `kit-altezze.tsv`, mai contro un'istantanea
  presa nello stesso giro.** Il 19/09 ho verificato quattro lotti di scritture contro una
  tabella di riferimento che avevo riempito **io** coi valori letti poco prima, e per due
  righe ci ho perfino messo dentro i valori nuovi: quattro «zero movimento» di fila, tutti
  privi di valore. Contro il kit i 54 telai erano fuori di **8…112** (e `sub-investitori`
  di 311 a xs e sm). Un confronto fra una misura e se stessa non è un collaudo: il termine
  di paragone deve venire da **fuori**, cioè dal DOM del kit.
- **Non ogni scarto è latch: il rastrello lo dimostra.** Se dopo il rastrello il numero non
  si muove, e riletto due volte a distanza è identico, allora è **vero** e il difetto è nel
  disegno, non nella valutazione. Il rastrello serve anche a questo: a togliere di mezzo
  l'ipotesi comoda.
- **La produzione (`posteitaliane.it`) è il kit, servito da un altro host** — stessa
  `core.min.css`, stesso `sprite.svg`, stesse classi — ma usa forme che il pacchetto in
  `html kit/` (v1.2.2) non ha: `swiper-card`, `swiper-fascia`, `card-text-ellipsis`, `box-search`,
  `list-arrow`, `custom-pagination`. ⚠ `bg-primary-light`, `section-split` e `mode-minimal` invece **ci
  sono** (le avevo date per assenti cercando solo nelle pagine: vanno cercate anche in `core.css`, nel
  changelog e nelle vetrine `docs/`). Il kit ha anche la **paginazione** (vetrina `ui-paths`:
  `ul.pagination` di `btn-cta btn-sm`) e `ul.list-file`: `custom-pagination` e `list-arrow` sono varianti di
  forme che esistono. Si misura con `tools/gate/prod.mjs`, che ha
  lo stesso protocollo di `scatta_pagine.mjs`. Metà delle pagine monta il corpo col
  **JavaScript**: lì il sorgente non dice niente e vale solo il DOM renderizzato.
- **Un divario di pagina si scompone prima di inseguirlo: header · main · gap · footer.** Col
  totale in mano non si sa dove guardare; con le quattro parti separate, il 20/09 `Δhead` e
  `Δgap` erano **zero su tutti e 54** e il divario stava tutto in `main` e — sotto md — nel
  footer. Da lì in poi la caccia è a un componente, non a una pagina.
- **⚠ Un padding o un gap sbagliato non si vede sulla main: si vede sull'istanza.** Il
  `paddingTop: 8` sopra il titolo di `comp-intestazione-fascia` e l'`itemSpacing: 8` alla sua
  radice erano **legati a `BS/spacer/2`** e la main li leggeva **0**, perché risolve sul
  proprio modo; le istanze dentro i telai li rendevano **8**, e l'intestazione faceva 92 contro
  gli 84,41 del `.content-heading` del kit. Si censisce il valore **sulle istanze**
  (`conta[String(n.itemSpacing)]`), non sulla variante: 155 su 215 lo portavano.
- **Due difetti da 8 in due componenti condivisi valgono più di dieci correzioni di pagina.**
  Il gutter della WRAP del footer (32 invece dei 24 del `.row g-4`) e i due 8 dell'intestazione
  hanno portato i telai entro 20 da 13 a 26 su 54, e il massimo da 302 a 238. Prima di
  correggere una fascia, guardare se lo stesso numero torna su pagine diverse: se torna, il
  difetto è nel componente.
- **`.section-wrap` di un `.section-module` ha `padding-top: 2rem` e `padding-bottom: 0`**, senza
  condizioni; solo **da lg** `.concept-boxed` aggiunge `padding-bottom: 2rem` e `min-height: 25rem`.
  Un'intro boxed con 32 sotto anche a sm e md è +32 per telaio, e sulla main non si vede
  perché il padding è legato a una variabile costante.
- **Le tre `.atom-pill` che modellano il kit sono già lì, con i nomi spostati**: `type=tag` è
  **`.tag.tag-dot`** (fondo invisibile, pallino 8×8 `#00297A` in un wrap da 8 con gap 6 = i 14
  di `padding-left`, alta **24**), `type=default` è **`.tag`/`.tag-pill`** (fondo `#E2E2E6`,
  testo `#03338F`, `padding: 4px 6px`, alta **32**), `type=crumb` è il `li` della briciola
  (alto **24**, `padding: 0`). Prima di aggiungere una variante, leggere cosa **contiene**
  quella che c'è: qui il pallino c'era già, mancava solo di togliere i 4 di padding verticale.
- **Nelle dieci pagine del kit i `.tag` sono 21 e tutti `tag-dot`**: nessun tag pieno. Un +8
  per card nella riga `meta` è quasi sempre questo.
- **Un padding legato a `BS/spacer/1` su un'etichetta è sospetto**: tre varianti di `.atom-pill`
  su quattro lo portavano, e su due il kit dichiara `padding: 0`. Il binding «non cambia
  geometria» vale per gli alias dello stesso primitivo, non per un valore che il kit non ha.
- **Il `module-intro` piano e il `concept-boxed` hanno due paddingi diversi, e in Figma sono
  lo stesso set**: `main .section.section-module.module-intro:not(.concept-boxed, .concept-photo)
  .section-wrap` ha **32 sopra e 32 sotto** a ogni larghezza (più il fondo `#f5f5f7`), mentre
  `.concept-boxed` ha 32/0 sotto lg. Su `.atom-intro-boxed-element` la distinzione la porta
  `has-img`: `true` è la boxed, `false` è l'intro piana.
- **Quando si toglie un difetto da un set, il giro è su tutte le varianti, e il numero si
  scrive.** Il pavimento `BS/container/min-content-width` era stato tolto due volte da
  `comp-card-simple-reactive` e `comp-card-simple-text`, ogni volta da **una** variante:
  ne restavano sei e due. A xl quel token vale 356 e vince sulla larghezza di slide legata.
- **Un residuo che non scala con le righe non è interlinea, è arrotondamento di scatola.**
  Figma arrotonda l'altezza di ogni TEXT a intero: il costo è ~0,45 per paragrafo e **+2,06
  per elenco**, e dipende dal **numero di nodi**, non dalla larghezza. Se lo stesso blocco
  porta lo stesso scarto a 375 e a 1024 mentre le righe raddoppiano, è questo, ed è nominato.
- **Uno scarto che cambia segno fra le tele non è un errore di misura: è una struttura
  diversa.** La fascia 3 di `sub-investitori` dava +230 a 375 e −128 a 1024 perché in Figma
  c'era un modulo alto sempre uguale dove il kit ha un `<img>` che scala. Un difetto di
  padding o di riga ha lo stesso segno ovunque; un difetto di **composizione** no.
- **La fascia 3 di `sub-investitori` è un segnaposto, non un modulo**: `bg-placeholder-chart.png`
  (800×500, `img-fluid`, `opacity: .1`) centrato fra due `<br />` dentro `.content.content-pills`
  (`padding: 16px 24px`). Reso **303 · 468 · 648 · 800 · 800 · 800**, altezza = larghezza / 1,6.
  Il `<br />` di prosa vale **25,1875**.
- **Una variante che nessuna pagina del kit usa non è mai stata collaudata.** L'intro `light`
  aveva la colonna a 264 invece di 376 e il testo spostato di 12, e dentro la scatola fissa da
  470 nessuna altezza lo diceva. Quando una pagina nuova usa una variante per la prima volta,
  si confronta la sua geometria con una **gemella già collaudata** dello stesso set, prima di
  comporci sopra.
- **Con `SPACE_BETWEEN` un contenitore in `HUG` perde lo stacco minimo**: la card più alta
  passava da 422 a 390 perché i suoi due gap da 16 sparivano. Per pareggiare le altezze come
  il kit (il corpo cresce e i link restano in fondo) si lascia `MIN`, si mette a `FILL` la card
  **e il corpo**, e il `FILL` deve passare per **ogni** frame intermedio: nella card reattiva il
  corpo sta dentro `row`, che se resta in `HUG` fa ricadere il corpo sull'altezza della main
  (347).
- **La produzione dà `margin-bottom: 1rem` al `.card-title`**, il kit v1.2.2 no. Quando il titolo
  chiude il corpo della card (niente abstract) in produzione restano 16 in più. Dal 24/09 non si portano
  più nei telai (vince il kit): è una voce di `SEGNALAZIONI-PRODUZIONE.md`.
- **Il colore che la produzione mette su una fascia si legge dagli attributi, non dallo scatto**:
  `data-pi-overlay` e `data-bs-theme` (`prod.mjs --attr=data-pi-overlay,data-bs-theme`). Una fascia
  clonata da un'altra pagina si porta dietro il modo di `Theme` appuntato: «Bilanci e relazioni»
  era blu scuro con le card bianche su bianco.
- **Un'immagine caricata in WebP entra nel file ma non si vede**: `upload_assets` risponde con un
  `imageHash` e il fill si scrive, ma la tela e lo scatto restano vuoti. Si converte in JPG prima di
  caricare (le foto di `media.poste.it` arrivano in WebP).
- **Il pareggio delle card della produzione prende il massimo su tutte le slide**, anche quelle fuori
  vista: l'altezza non si ricava dalle card visibili, si legge per tela (`prod.mjs`). Sotto md il
  pareggio è spento, ma la traccia resta alta quanto la card più alta della fila.
- **Uno scarto di una riga sistematico sulla stessa card non è rendering: leggere l'HTML grezzo.** Su
  `/it/governance` due paragrafi erano una riga più corti in Figma a **ogni** tela: nel sorgente finiscono
  con `<br>&nbsp;`. Si riproduce con `\u2028` più uno spazio non separabile in coda.
- **⚠ Con `skipInvisibleInstanceChildren = false` il primo nodo che `findOne` trova può essere quello
  nascosto.** Rilegando il colore delle frecce dei titoli-CTA ho preso il `VECTOR` dell'icona *iniziale*
  (spenta) e non quello della finale: 162 scritture andate a buon fine, e il conteggio fatto con lo stesso
  predicato diceva «tutto a posto». Lo ha visto solo lo scatto. Si scrive su **tutti** i nodi del tipo
  (`findAll`) oppure si filtra su `visible`, e la verifica si fa con un predicato **diverso** da quello
  della scrittura (qui: il colore dei vettori visibili).
- **Un valore letto sulla main non è quello che rendono le istanze, se c'è un binding.** Le varianti
  `CTA-position=title` della card reattiva leggevano `paddingTop: 10` e portavano un binding a
  `BS/spacer/3` (16): le istanze rendevano 16. Prima di dare per buona una main, si legge
  `boundVariables` accanto al valore.
- **Un titolo-CTA che va a capo si fa per istanza, a `FILL`**: bottone, etichetta e TEXT a `FILL`, testo
  in `HEIGHT` e centrato. Il bottone resta 46 e il testo a due righe (60) sborda come nel browser. Si
  applica **solo** dove il bottone naturale supera la colonna, e la lista si confronta con la produzione
  (`prod.mjs --selettori='… h3 a'`: il bottone largo quanto la colonna è quello andato a capo), perché
  Figma misura il testo ~0,3 più largo e al limite sbaglia.
- **Un'istanza non accetta figli, e allora il nodo in più va nel primo antenato che è un frame, in
  `ABSOLUTE`.** La briciola che la produzione mette dentro la colonna di testo dell'intro boxed (il kit
  la mette in una riga sopra) non si sposta dentro l'istanza: `appendChild` risponde `Cannot move node.
  New parent is an instance`. Si spegne quella del componente, se ne mette una copia `ABSOLUTE` in
  `main` alle coordinate della colonna, e si fa posto con il `paddingTop` della colonna (che invece
  sull'istanza si scrive).
- **Un binding sull'istanza vince su quello della main e non si vede leggendo la main.** Le intro boxed
  da lg dei telai avevano l'intestazione legata a `global/default-spacer` (32) mentre il componente dice
  `BS/spacer/4` (24): la CTA stava 8 più in basso su nove telai e nessuna altezza lo mostrava, perché la
  foto a misura fissa detta l'intro. Si censisce `boundVariables` sulle **istanze**, non sulla variante.
- **Un `d-flex` della produzione cambia l'interlinea di uno `span`.** Nel kit la `span.card-date` è in linea e
  la riga la detta il blocco (24); in produzione il suo `card-wrap` è `d-flex`, lo `span` diventa un blocco e
  vale la sua `line-height: 1.4` (**22,39**). Stessa classe, stesso CSS, riga diversa: prima di correggere
  un'interlinea, guardare il `display` del **genitore** nel markup di quella pagina.
- **Il `paddingBottom` di una variante sopravvive al cambio di variante come override.** Portando le card del
  kit da `margin=none` (32 sotto) a `margin=default` (16) l'istanza è rimasta a 32: dopo un `setProperties` su un
  asse che cambia padding, rileggere i padding sull'istanza.
- **Un `&nbsp;` dell'HTML di produzione decide un a capo.** «2026 –&nbsp;Accordo» con uno spazio normale
  faceva a 375 una riga in meno del browser (−25). Quando si trascrive prosa, i `&nbsp;` si tengono (`\u00a0`).
- **Un TEXT clonato e riscritto a più stili può restare più alto senza motivo**: unendo sei capoversi in un
  clone del `p` del kit il TEXT misurava +16 rispetto allo stesso testo in un nodo nuovo, con tutte le
  proprietà identiche, e il rastrello non si può passare (più segmenti). Si ricrea il nodo da zero
  (`createText`) e si ricopiano i segmenti.
- **Un fill legato a una variabile su un'istanza può renderizzare il colore statico.** Legato
  `body/background/neutral` alla radice dell'intro con un colore di ripiego bianco, lo scatto restava bianco
  benché `resolveForConsumer` desse `#F5F5F7`. Si scrive il paint col colore **già risolto** e poi lo si
  lega; e si controlla il pixel dello scatto, non il binding.
- **Un TEXT nuovo messo a `FILL` prima di avere il contenuto resta largo 0.** Scritti poi i caratteri, cresce in
  altezza fino a decine di migliaia di px (una fascia di prosa misurava 26 281). Si scrive il testo, **poi** si
  mette `FILL`; se è già successo, giro `FIXED` → `resize` alla larghezza del genitore → `FILL`.
- **Una fascia di carosello clonata porta la traccia anche dove la produzione non ce l'ha.** Le tre swiper di
  «Polis» sono `swiper card-set swiper-grid`, senza `bg-track`: niente fondo grigio a nessuna tela. Prima di
  riusare una fascia si legge la classe della `.swiper`, e il `bg-wrap` si spegne dove la classe manca.
- **Un'intestazione di fascia spenta lascia i suoi 24 di `padding-top`.** Sulla fascia «due card» di «Polis»
  compensavano a 834 e 1024 una card 24 più bassa, perché il `FILL` del pareggio stava sulla card corta e non
  su quella che deve dettare l'altezza: due errori che si annullavano. Il pareggio vuole la card **più alta** in
  `HUG` e le altre in `FILL`, fino al corpo.
- **Il pareggio JS delle card-icon si fa con un'altezza `FIXED` per tela, e la card-icon va messa in cima**: il
  componente centra il contenuto in verticale (`primaryAxisAlignItems: CENTER`), che a `HUG` non si vede e a
  `FIXED` sposta l'icona in basso. In una `WRAP` il `FILL` non serve (v. sopra), e il massimo si prende su
  **tutto il gruppo**, anche fuori riga.
- **Un `<p>&nbsp;</p>` è una riga vuota, e una `p.note` è un secondo stile nello stesso blocco.** Le didascalie
  delle card di «Polis» ne hanno: `\u00a0\u2028` in testa al TEXT, e la nota dopo un `\u2028` con lo stile a
  range (14/400/21). È la stessa regola dell'HTML grezzo: una card una riga più bassa a ogni tela si guarda nel
  sorgente, non nella metrica.
- **Una foto che il CSS non dichiara `cover` non si riempie con `FILL`.** Sotto md l'intro fotografica della
  produzione mette l'`img` a **misura naturale** (768×300), assoluta e centrata, e la scatola da 220 la
  ritaglia: si vede la fascia centrale, non la foto ridotta. In Figma `scaleMode: 'CROP'` con
  `imageTransform = [[W/768, 0, sinistra/768], [0, 220/300, 40/300]]`, dove `sinistra` è quanto l'`img` esce a
  sinistra della tela (dal DOM). Prima di scegliere il modo di riempimento si leggono `object-fit`, `position`,
  `width` e `left` dell'`img`.
- **Il `slidesPerView` della produzione ha un quarto profilo**: **1·3·3·3** («In evidenza» di «Casina Poste»,
  `data-slides-per-view-md=3`), con 216 a 834 invece dei 336 del profilo 1·2·3·3. Il profilo si legge dagli
  attributi `data-slides-per-view-*` della `section`, non dalla fascia da cui si clona.
- **Prima di chiamare «della produzione» una differenza, cercare la stessa regola nel CSS del kit.** Tre voci del
  registro erano sbagliate per questo: `bg-primary-light`, `section-split` e `mode-minimal` esistevano (in
  `core.css`, nel changelog, nelle vetrine); la data maiuscola del comunicato è la `.caption` del kit
  (`text-transform: uppercase`); il nome che va a capo nel bottone da 46 è il `.btn` del kit (altezza dichiarata,
  nessun `nowrap`). La domanda giusta non è «il markup del kit ha questa classe?» ma «il CSS del kit, su questo
  markup, renderebbe diverso?».
- **Riportare un'istanza alla main si fa confrontando i binding, non i numeri.** Una main si risolve al modo
  predefinito (xs): `cta-wrap` leggeva 16 sulla main e 24 sull'istanza nel telaio a 1024 solo per questo. Il
  confronto giusto è: se la main ha un binding, l'istanza deve avere **lo stesso binding**; se non ce l'ha, il valore
  crudo. Scrivere il numero della main sopra un binding lo stacca. Lo script `card-reset` (in `HANDOFF.md`, 24/09) ha
  riportato 1.014 card con zero differenze residue.
- **Header e footer di un telaio si allineano sostituendoli, non correggendoli.** Si clonano dal telaio del kit
  della **stessa** tela (`index @W`) e si mettono al posto di quelli vecchi: 132 telai in una chiamata, nessun
  override da inventariare.
- **Un carosello con poche slide nel kit perde i controlli: è Swiper, non la pagina.** Con `watchOverflow` (attivo di
  serie) e slide ≤ `slidesPerView`, Swiper mette `swiper-button-lock`/`swiper-pagination-lock` e il CSS li nasconde;
  senza CTA sparisce la riga dei controlli e il margine sotto la `.swiper` va a 0 (−42 a 1024, −62 da xl). In Figma:
  riga dei controlli spenta e `paddingBottom` 24 sul modulo; con la CTA, `show-dots` e `has-carousel-controls` a
  `false` e la riga resta. Prima di chiamare «differenza» un carosello senza frecce, contare le slide.
- **Il 06 con `grid.fill: "row"` riempie per righe**: 6 slide fanno 2 righe da 3, 9 fanno 3×3 (misurato); da xxl la
  slide è 342,66 perché il 06 usa la geometria inset.
- **Nello slot di `mod-cardset-carousel` le card stanno in cima.** La `.swiper-slide` ha `height: 100%`, non `auto`,
  quindi lo stretch del flex non si applica e la card tiene la sua altezza. Il componente aveva `CENTER` su slot e
  `wrap` in tutte le varianti (corretto il 24/09): nel kit non si vedeva perché le card d'esempio sono uguali. Con
  meno card di `slidesPerView` la fila va a sinistra (`primaryAxisAlignItems: MIN`): Swiper non centra.
- **Un'intestazione di fascia si copia dal TEXT, non dalla proprietà.** Su un'istanza il titolo può essere un
  override del nodo mentre `section-title` tiene ancora il valore del clone d'origine: copiando le proprietà,
  Governance diventava «I nostri riconoscimenti». E un'intestazione **nascosta** (l'istanza o il suo frame a
  `visible: false`) si copia spenta: le proprietà non lo dicono. Poi si confronta con la sonda della produzione.
- **Senza titolo, un modulo carosello del kit prende `gap-heading` in cima** (24 fino a lg, 48 da xl): da xl i 24
  del padding della `.swiper` si vedono anche quando l'intestazione non c'è.
- **Una card nascosta in una fascia di produzione può essere un residuo**, non una slide fuori vista: in Carriere
  «Avviso di gara» veniva dal clone della Home. Il numero di card si prende dalla sonda, non dal telaio.
- **I consumatori di un token si contano unici, non per modo.** Un semantico consumato in light e in dark da
  un token di `Theme` compare due volte se si scorrono i modi: le pillole di `colors/neutral/100` della Foundations
  dicevano 60 e i consumatori sono 49. E una scheda che mostra le varianti di un set si collauda contando le
  **celle** contro `set.children`: la 06 ne mostrava 6 su 7 da settimane.
- **La tipografia del form del kit è tutta a 400** (DOM di `uiform0003`, 24/09): `.form-label` 14/400/21 `#5D5E61`,
  `.form-control`/`.form-select` 16/400/24, `.form-text` e `.*-feedback` 12/400/18 **corsivi**. La chevron della select
  è uno SVG di sfondo che cambia colore per stato (`#BA1B1B`, `#006D36`, `#909194` da disabilitata). I portatori in
  Figma sono gli stili `.component/input/*`: si corregge lo stile, non l'istanza.
- **Staccare un'istanza dentro una main cambia l'id del nodo**, e ogni override che le istanze avevano su quel nodo
  (una foto, un testo) si perde senza errori. Prima di `detachInstance()` su un figlio di variante si censiscono le
  istanze di quella variante e i loro override su quel nodo.
- **Un 1px colorato in uno scatto ridotto sembra scuro**: il rosso del bordo della select in errore l'ho letto grigio.
  Il colore di una riga sottile si legge dal **pixel** di uno scatto a scala 1, o dal nodo, mai a occhio.
- **Quando le card d'esempio del kit sono uguali, il DOM non decide: si fa una prova, e la si fa PRIMA del caricamento.**
  Si modifica l'HTML **generato** da `ssi_inline` (non i sorgenti del kit) — si allunga il testo di una card, si tolgono
  slide — e poi si carica, così gli script di avvio (pareggi, Swiper) girano sul contenuto modificato. Modificare il DOM
  **dopo** il caricamento non prova niente sugli script: l'utente me l'ha contestato a ragione (24/09). Rifatta così, la
  prova dice che i caroselli del kit **non** pareggiano (index a 1024: 522 contro 396) e con due card lasciano vuoto il
  terzo posto (`locked`, `centerInsufficientSlides: false`); il pareggio e le card raggruppate sono del **sito**
  (`equalizeHeightCard-*`). L'utente ha deciso comunque per il pareggio ovunque (24/09, v. le regole in testa).
- **Una section di Figma non cresce coi telai che contiene.** Aggiungendo stacchi o fasce ai telai, la section resta
  alta com'era e i telai invadono quella sotto (Manager sbordava di 7507). Dopo ogni lotto che allunga dei telai si
  rifanno le altezze delle section (margine sotto = margine sopra) e si ricontrolla la tavola.
- **Un pavimento responsive si verifica su ogni tela in cui la variante è usata, non su quella per cui è nata.** La
  variante `xs` del footer serve 375 **e** 744: un pavimento legato a `BS/container/min-width` (360 · 540) usciva di 9 e
  di 24. Il pavimento giusto impila in **tutte** le righe servite: qui (246, 351] → 336.
- **La ricetta del pareggio** (24/09, 138 caroselli e 4 griglie): prima si riportano **tutte** le card a `HUG` (card,
  `row`, `body`) e si passa il rastrello, poi si legge il massimo. In una fila orizzontale (lo slot del carosello) la
  card più alta resta `HUG` e le altre vanno a `FILL` insieme a `row` e `body`, così i link scendono in fondo come nel
  sito. In una `WRAP` o in colonne separate il `FILL` non regge: altezza `FIXED` al massimo del **gruppo intero** (il
  sito pareggia tutte e 24 le card dei manager, non riga per riga) e `row`/`body` a `FILL`. La card-icon va a `FIXED`
  con `primaryAxisAlignItems: MIN`, altrimenti il contenuto scende al centro.
- **Un buco si misura sulla larghezza delle card, non sui margini.** Il predicato «spazio a destra > spazio a sinistra»
  ha detto «nessun buco» su una fila di due card da 296 e 376 centrate: i margini erano uguali, le card no. E una
  larghezza scritta su una card di slot può **tornare indietro** senza errori dentro un lotto di scritture (6 su 18):
  a fine lotto si rileggono le larghezze contro il valore atteso, in una chiamata separata.
- **La fascia a due card del sito sta in una `col-lg-10 offset-lg-1`** (traccia 824 · 974 · 1124, card 376 · 451 · 526,
  `slidesPerView` 2 da lg). In Figma si restringe il modulo col padding (+80 · +95 · +110 per lato): la traccia è
  `ABSOLUTE` a `STRETCH` e segue da sé, e la foto 16:9 della card reattiva cresce con la larghezza. Con meno card di
  `slidesPerView` e `centerInsufficientSlides` (Trend, card-icon a 744) le card stanno **al centro**.
- **Un pin di modo viaggia coi cloni.** Le intro fotografiche dei telai di produzione, clonate da un telaio a 1024,
  si portavano dietro `Responsive=lg` sull'`.atom-intro-photo-element`: container a 960 anche a 834, 1280 e 1920 su
  cinque pagine. Dopo ogni lotto di cloni fra tele diverse si ripete il censimento dei pin (la regola sul modo
  appuntato, sopra), non solo le altezze: a 834 la scatola foto a misura fissa nascondeva lo sbordo.
- **Un binding di spaziatura su una main di tabella rompe la griglia senza farsi vedere sulla main.** `.atom-table-row`
  e `.atom-table-heading` portavano `BS/spacer/3` · `/2` · `/4` su padding e gap: la main leggeva 0, le istanze
  rendevano 16 · 8 · 24, e `mod-tabella` passava da 514 a 562 con le righe staccate. La cella del kit ha padding
  proprio e bordo condiviso: sulla riga padding 0 e gap −1, **crudi**.
- **La tipografia ha il suo livello Semantic**: gli stili legano famiglia e peso a `typography/font-family/default` e
  `typography/font-style/*` (Semantic), la dimensione a `headings/font-size/*` o `text/font-size/*` (Responsive); interlinea
  e interlettera restano crude nello stile. Un nodo non si lega mai a un primitivo, tranne gli swatch della palette primitiva.
  I conti si fanno per **tier della collection**, non per nome del token.
- **`boundVariables` di un TEXT può elencare un legame che nessun carattere usa.** 48 testi dicevano `text/font-weight/*`
  (primitivo) mentre `getRangeBoundVariable` carattere per carattere dava solo i token Semantic. Non lo tolgono né
  staccare e riapplicare gli stili per intervallo né inserire e cancellare un carattere; su un testo **d'istanza** a
  segmento unico basta `setTextStyleIdAsync('')` e poi lo stile; negli altri casi si **ricrea il nodo** (`createText`,
  stessi segmenti: stile, fill, link, `listOptions`, `indentation`) e si confrontano altezza, larghezza e firma dei
  segmenti prima di togliere il vecchio. Dentro uno slot il nodo si può ricreare (è contenuto locale).
- **Prima di ricreare un testo, ogni segmento deve avere uno stile**: un tratto senza stile (il `<span class="fw-semibold">`
  di un titolo) nel nodo nuovo torna a 12 px e il titolo fa una riga in meno. Il confronto delle altezze l'ha fermato; la
  cura è dare prima lo stile al tratto (`heading/heading-2-strong`).
- **Una copia di prova di un elenco va fatta con `listOptions` e `indentation`**, e con `resize()` *prima* di
  `textAutoResize = 'HEIGHT'`: senza, la copia è più bassa di una riga e sembra un latch dell'originale che non c'è.
- **Il censimento dei testi senza stile guarda anche i segmenti** (`textStyleId === figma.mixed` con un segmento vuoto):
  69 testi di Pages erano «stilati» a metà — date in grassetto, tratti `fw-semibold`, note in didascalia.
- **Un cambio di variante fa cadere lo scambio d'icona fatto *più in basso*.** Portando i bottoni delle frecce su
  `icon-only=true`, le istanze nei telai che avevano corretto il chevron in freccia con un override sono tornate al
  chevron della main (93 coppie su 152). Prima di cambiare variante a un atomo annidato, si legge se la **main che lo
  contiene** porta il valore giusto: se lo correggevano solo gli override, va corretta la main, prima.
- **Le varianti di un set in `GRID` si piazzano con `setGridChildPosition(riga, colonna)`**: `gridRowAnchorIndex` è in
  sola lettura, e `gridRowCount` non si scrive se le righe sono automatiche. Allargare la griglia si fa con
  `gridColumnCount` e `gridColumnSizes`; il set a larghezza fissa va ridimensionato a mano, e la section con lui.
- **Un overlay del kit (`position: fixed`) nel telaio è un'istanza `ABSOLUTE`** sotto il header, alta quanto la sonda
  la misura (`100vh − 96` = 904 con la finestra da 1000): non entra nel flusso e l'altezza del telaio non cambia. Un
  pannello `col-md-8` non è centrato: comincia al bordo del container (`inset-left` per modo), non a metà tela.
- **Un `findOne` sul bottone dentro una variante trova anche quello delle card**: cercando il «indietro» del drilldown
  ho cambiato l'icona alla CTA della card. Si cerca dentro il frame che lo contiene per nome
  (`.drilldown-section-pinned`), non su tutta la variante.
- **`layoutGrow` su un figlio di una colonna in `HUG` lo rende ad altezza fissa**: l'abstract della card mini è finito a
  51 con un testo da 66. Per spingere un link in fondo si raggruppa il contenuto sopra in un frame e si usa
  `SPACE_BETWEEN` **solo** dove l'altezza la fissa qualcos'altro (la foto da 136), con lo stacco minimo come padding.
- **Prima di chiamare «del contesto» una regola, cercare la classe nel CSS**: le misure della card del drilldown erano
  della `.card-mini` (`core.css:17708`), e la `.card-mini` nel pacchetto esiste solo lì. Il componente da correggere era
  `comp-card-mini`, non il drilldown.
- **Prima di sostituire un blocco composto con un'istanza, guardare se il frame trovato è l'involucro.** In
  `foglia-comunicati` la citazione stava dentro un frame con lo **stesso nome** che portava i margini di contesto (24
  sopra, 16 sotto): `findOne` prende l'esterno e la sostituzione dava −40. Si sostituisce il blocco interno, si tiene
  l'involucro, e si rimuove il vecchio solo se altezza e larghezza tornano identiche.
- **Un campione per ogni stile, non una scelta.** La 02 mostrava 30 stili su 70 e dichiarava quali mancavano: finché
  un campione non c'è, un difetto dello stile non si vede (l'interlinea `auto` degli stili del form è saltata fuori solo
  mettendoli in fila). Le righe della 02 si rigenerano dagli stili; la specifica e il token si leggono dallo stile.
- **Una griglia di stati si collauda leggendo le istanze, non le etichette**: nella 07 «Tertiary» e «Link» erano
  invertite e sembrava che le varianti fossero sbagliate. Prima di correggere un componente per quel che mostra una
  scheda, leggere `mainComponent.name` delle istanze.
- **⚠ Dopo un merge di branch, collaudare i telai, non la struttura.** Il 25/09 il main aveva page, id, componenti e
  variabili identici al branch, e i telai fuori di centinaia di px: legami di variabile rimasti sulle main (spaziature,
  `minWidth`) che nel branch non arrivavano alle istanze e nel main sì. La main li mostra **inerti** (il valore sul nodo
  non è quello del token), le istanze li rendono. Il censimento è una chiamata per page: ogni proprietà legata di un
  nodo di componente il cui valore ≠ `variable.resolveForConsumer(nodo).value`. Si toglie il legame tenendo il valore
  della main, e si misura prima e dopo.
- **La geometria REST di un file è il layout salvato, non quello vero.** Sul branch fuso diceva card alte 418 con figli
  che sommavano 543, footer da 905 dove il kit ne ha 749: non è un riferimento per le altezze. Sul main, appena aperto
  e rimisurato, REST e plugin coincidevano. Le **proprietà** REST invece si confrontano bene fra due file con gli
  stessi id (è così che si è trovata la regressione).
- **`findAll` può restituire nodi orfani** (genitore `null`): `getNodeByIdAsync` su di loro solleva «Unknown node type»
  e i censimenti li contano (testi senza stile che non stanno in nessuna scheda). `remove()` li toglie. Erano 42 sulla
  Foundations, resti di una scheda cancellata.
- **La page «Pages» non si apre col connettore** (`setCurrentPageAsync` va oltre i 60 s): si lavora senza cambiare page,
  con `getNodeByIdAsync` su section e telai (lettura e scrittura funzionano), e i censimenti grossi si fanno in REST
  per section (`/nodes?ids=<section>`, 5-20 MB l'una).
- **Code Connect: `publish --dry-run` controlla che il nodo esista, non che sia pubblicato né che le proprietà lette
  esistano.** Accetta anche i `.atom-*` privati. Le proprietà le controlla `tools/figma/cc_collaudo.py` contro le schede
  rigenerate da `cc_schede.py`, da rifare nello stesso commit di ogni cambio di proprietà in Figma.
- **Legare un TEXT a una proprietà di componente nuova non perde gli override**: le 2.168 pillole con un testo
  sovrascritto l'hanno visto diventare il valore della `label`. Solo la variante che aveva un testo diverso dal default
  della proprietà prende il default (`type=default` è passata da «Comunicati stampa» a «Tag»).
- **Il latch dopo una mutazione di massa è anche in larghezza.** Toccate le pillole, uno slot in `HUG` restava largo 43
  con dentro una pillola da 129, e le card crescevano di una riga. Lo scioglimento va fatto sui due assi
  (`layoutSizingHorizontal` e `…Vertical`, giro `FIXED` → `HUG`) e poi serve il rastrello sui testi: da solo lo
  scioglimento ha lasciato 12 telai fuori, il rastrello li ha rimessi tutti.
- **Code Connect: le icone della library esterna non sono layer per il runtime.** Hanno un Code Connect loro
  (coi percorsi di Poste.it), quindi `findLayers`, `children` e `getInstanceSwap(...).name` non le trovano e il
  template ripiega in silenzio sul default (ogni icona usciva `001b`). Il nome dello sprite si legge dallo snippet
  dell'istanza connessa: `findConnectedInstances(…, { traverseInstances: true })` → `executeTemplate().example` →
  `#001b-arrow-forward-m`. `findLayers` sui TEXT invece funziona. Si verifica sul render vero
  (`get_code_connect_map` su un nodo), non col `parse` né col collaudo delle proprietà.
- **Prima lo scioglimento, poi il rastrello, e il rastrello per ultimo.** Sciogliere i `HUG` su un telaio con testi
  congelati *fissa* le altezze sbagliate (`comunicati @1280` da 2292 a 2445); il rastrello dopo le riporta giuste.
- **Una prova di larghezza misura solo dopo il giro completo**: resize → scioglimento in larghezza → scioglimento in
  altezza → rastrello → misura. Col solo scioglimento in larghezza a 360 i titoli delle card andavano su tre righe
  e le card restavano alte come a 414: +78 su un carosello che era giusto (26/09).
- **Un figlio `FILL` in un genitore `HUG` non riempie niente: il genitore abbraccia il tetto del figlio.** Lo slot
  `logos` del footer in `HUG` restava largo 386 (il `maxWidth` del gruppo dei badge) dentro un container da 360.
  Quando un nodo ha un tetto, il suo genitore va a `FILL`.
- **Un `FIXED` a numero crudo tarato sulla tela sfugge al censimento delle larghezze legate**: il frame dei btn-link
  di foglia-comunicati era 351 e 516 senza variabile. A 414 lasciava 39 vuoti che nessuna altezza mostra; lo ha
  rivelato uno sbordo di 3 a 360. Si cercano fra i «bloccati» di `stress_rest.py` i `FIXED` senza variabile larghi
  come la riga di una tela vecchia, e si verifica sul kit prima di chiamarli errori (l'`img` 912 del boxed è giusta).
- **Una composizione già collaudata diventa un componente clonandola, non ridisegnandola.** `mod-visual-accent` è
  nato dalle sei fasce 08 di `foglia-customerexp`: `clone()` → `createComponentFromNode` → dentro il set → larghezza
  `FIXED` alla tela (il set in verticale le stira a `FILL`) → modo `Responsive` appuntato. Confronto figlio per figlio:
  zero scarti. E un clone di variante si ricabla **dopo** averlo rimesso nel set: fuori, `componentPropertyReferences`
  solleva «Could not find a component property» e annulla lo script.
- **Un componente può essere staccato dal file e continuare a vivere nelle istanze.** `parent` nullo (o un set con
  `parent` nullo), istanze che rendono, Code Connect che non lo vede. `remove()` su un componente lo lascia così
  (card-logo); ne sono emersi altri tre (un'illustrazione, `atom-text-block-element`, `x/atom-more`). Si trovano
  con un giro su `getMainComponentAsync()` che risale fino alla page, e si rimettono con `section.appendChild()`.
- **Un componente locale senza Code Connect non è un layer per il runtime**: né `findLayers` né `children` lo
  vedono. Si riconosce dallo scambio che lo porta, per `symbolId` (id o key del componente).
- **L'id di uno stile di testo locale finisce con una virgola** (`S:<hash>,`): senza, `setTextStyleIdAsync` non
  solleva errori e non applica niente. Lo stile si prende per nome da `getLocalTextStylesAsync()`.
- **Cambiare il default di una booleana va censito prima, sempre**: le istanze che ereditavano cambiano in
  silenzio. Il 25/09 le briciole hanno perso i livelli III e IV su 108 istanze, rimessi dal censimento del mattino.
- **In `Theme` stanno solo i colori che il kit rende diversi in tema scuro** (decisione dell'utente, 25/09). Il criterio
  è il DOM, non il CSS: `tools/gate/tema_diff.mjs` rende pagine e provini, chiaro contro `data-bs-theme=dark`, e dice
  quali elementi cambiano colore. Il resto — colori uguali nei due temi, form, header, tab, tabelle, raggi e spessori —
  sta in **`Component`** (un modo solo, token di componente) o in `Semantic` (ruoli). Una variabile nuova si mette in
  `Theme` solo con l'ancora scritta nella descrizione («Kit, tema scuro: …»).
- **Figma non sposta una variabile fra collection**: si crea la gemella, si ripuntano **tutti** i consumatori
  (`tools/figma/rimappa_variabili.js`: fill e stroke anche per intervallo, effetti, spessori per lato, raggi; main dal
  tier più basso, poi page, poi telai, così non nascono override inutili), si ripuntano gli alias, si **censisce in REST
  a zero legami** e solo allora si cancella la vecchia. Il censimento REST deve scendere nei `boundVariables` annidati
  (`individualStrokeWeights`, `rectangleCornerRadii`): letti al primo livello sembrano zero.
- **⚠ Un `use_figma` che va in timeout non si annulla**: a differenza di un errore, continua e lascia il lavoro a metà
  (60 s: le page dei componenti erano rimappate, il resto no). Gli script lunghi si scrivono **ripetibili** e si
  spezzano per page o per lotti di telai.
- **`parent.children.indexOf(nodo)` dà −1** anche quando il nodo è lì: gli oggetti dei figli non sono gli stessi
  riferimenti. L'indice si cerca per id (`findIndex(c => c.id === nodo.id)`).
- **Una proprietà SLOT si dichiara con default stringa vuota** (`addComponentProperty('cells', 'SLOT', '')`): con
  `null` la validazione rifiuta e lo script si annulla.
- **Un'istanza dentro uno slot è contenuto locale anche per la geometria**: `layoutSizingHorizontal = 'FIXED'` e
  `setBoundVariable('width', v)` attaccano, a differenza dei figli d'istanza normali. È così che una tabella a colonne
  non uguali si fa **senza main per pagina**: le larghezze stanno sulle celle nel telaio.
- **La `th` di riga del kit ha due forme**: in un `tbody` normale è grigia `#F3F3F3` e 700 (come quella di colonna), in
  `tbody.tbody-light` è bianca e 500. In Figma `th-row` e `th-row-light` di `.atom-table-cell`; Code Connect scrive
  `tbody-light` quando vede la seconda.
- **Il tondo col numero della paginazione non è un bottone**: è `.page-item` (`.atom-page-item`). Una forma che serve a
  un solo componente composto non va come valore d'asse di un atomo condiviso: resta sola in una colonna della griglia e
  eredita proprietà (l'etichetta di tutto il set) che non le stanno.
- **Scrivere `visible = false` su un nodo legato a una booleana ne cambia il default per tutto il set.** Spento il
  footer della modale con immagine, anche la variante con contenuto l'ha perso (−90 su ogni anteprima). Una forma che
  una variante non ha si **toglie** da quella variante, non si spegne; e il default si rilegge dopo.
- **Il nodo di uno SLOT porta il nome della proprietà**: rinominare il nodo (`.modal-body`) rinomina la proprietà, e il
  template che legge `getSlot('body')` fallisce. Il selettore del kit va nel commento del template, non nel nome.
- **Il `path` di `findInstance` in Code Connect parte dall'istanza e nomina ogni livello**: `['.modal-footer']` non
  trova il bottone che sta in `col > .modal-footer`, e il footer sparisce dal render senza errori (`['col',
  '.modal-footer']`). Si verifica sul render vero, non col collaudo delle proprietà.
- **Un'istanza con la main cancellata** ha `getMainComponentAsync()` a `null` (diverso da un fantasma, che ha la main
  staccata): rende ancora, ma porta legami a variabili che così non si possono togliere. Si stacca
  (`detachInstance`), e il disegno resta identico.
- **`getNodeByIdAsync` trova nodi di qualunque page**: il nome di una section non dice dove sta. «Storia» sembrava su
  Navigation ed era su `.Backup`. Prima di scrivere, si risale fino alla `PAGE`.
- **Un override di legame sulle varianti di un modulo non si vede sulla main dell'atomo.** Le due varianti di
  `mod-intro-boxed` legavano lo stacco dell'atomo dei titoli a `global/default-spacer` (32) mentre l'atomo dice
  `BS/spacer/4` (24): nella boxed l'altezza la detta la foto e non si vedeva. Il censimento dei legami si fa anche
  sulle **varianti dei moduli**, non solo sulle istanze nei telai; una vetrina con i provini del kit lo trova.
- **Uno stato che esiste solo dopo un'interazione si misura con `--prima=<js>`** (`misura_elementi.mjs`): lo script
  gira nella pagina prima della misura. È così che si è misurata la modale aperta.
- **Il velo del visual è per oggetto, non per modulo**: nel kit `data-pi-overlay` sta sul `.visual-object`, e l'unico
  `light` è il secondo pannello del `triple`. L'asse sta su `.atom-visual-multiple-element`, col pin di Theme per
  variante; il bottone resta in scuro anche sul velo chiaro (`data-bs-theme="dark"` sul suo wrap).
- **Il trim delle briciole è un attributo del singolo livello** (`span data-trim="trim"`) più la classe della lista
  (`breadcrumb-*-trim-a`): in Figma è `.atom-pill type=crumb-trim` scelto per livello, non una booleana della
  briciola, che avrebbe dovuto sapere quale livello è l'ultimo.
- **Un `input` del browser non va mai a capo: il testo del campo in Figma deve stare su una riga e il `wrap` ritagliare.**
  Con il TEXT a `FILL` + `HEIGHT` il segnaposto «gg/mm/aaaa» di un campo da 143,5 andava su due righe (+24). Il TEXT va
  a `HUG` (`WIDTH_AND_HEIGHT`: scrivere `textAutoResize` su un figlio a `FILL` torna in silenzio a `HEIGHT`) e il frame
  che lo contiene con `clipsContent`. Niente `maxLines` coi puntini: il browser taglia, non mette ellissi.
- **Spostare una variabile fuori da Theme toglie il suo modo scuro anche a chi lo usava per dipingere.** `body/background/alt`
  valeva #03338F in `dark` e le fasce `content-evidence-dark` lo usavano per diventare `.bg-primary`: dopo lo spostamento
  in Semantic (il kit non cambia `.bg-neutral-95` in scuro) le fasce sono tornate grigie sotto testo bianco. Prima di
  spostare una variabile da Theme si censiscono i suoi consumatori **in modo scuro** (nodo o antenato con Theme appuntato
  a `dark`): il criterio del DOM dice cosa cambia col tema, non chi ha usato il tema come interruttore di colore.
- **Un'icona della library esterna scambiata in un componente porta il suo colore di default**: il colore della cella
  (verde di successo) non passa allo scambio. Si lega il vettore dell'icona scambiata al token giusto, per tutte le
  istanze (`getInstancesAsync` sulle varianti).
- **Un telaio che mostra un overlay fisso si taglia alla finestra**: il drilldown è `position: fixed` alto `100vh −
  header`, e sotto ricompare la pagina senza menu. Il telaio si ferma a header + 904; il collaudo delle altezze lo
  confronta con la finestra, non con `kit-altezze.tsv`.
- **La REST non vede i legami sulle proprietà di componente, e mescola le variabili esterne alle locali.** Un
  `breakpoint` legato a una STRING o una booleana legata a `BS/is-md-up` non compaiono nel JSON dei nodi: si contano col
  plugin (`consumatori-proprieta.js`). E `variables/local` restituisce anche le variabili delle library esterne
  (`remote: true`): 548 righe invece di 534. Un censimento di orfane fatto solo in REST ne accusa di più.
- **Un selettore `… :hover` con lo spazio vale per i discendenti, non per il link.** Il blu della barra federata
  (`.fedbar-object :hover`) scatta solo dove il testo è dentro uno `span`: altrove, nel kit e in produzione, la voce
  resta `#1A1C1E`. Gli stati `:hover` si misurano con il puntatore vero (`tools/gate/hover.mjs`), non leggendo il CSS e
  non con `--prima`.
- **Uno pseudo-elemento su un genitore inline si misura mettendo al suo posto un elemento reale** con lo stesso CSS, nello
  stesso punto: il blocco contenitore è lo stesso e la scatola la dà il browser (`--prima` di `misura_elementi.mjs`). La
  ricomposizione dal calcolato aveva dato due misure diverse della stessa barra (4.229).
- **Una variabile cancellata può restare «citata» fuori dal file.** La REST la restituisce con `deletedButReferenced:
  true` anche quando nessun nodo del file la usa più (verificato lato plugin su tutte le page): la citano i file che usano
  la library **pubblicata**. `.Primitive` non si pubblica, quindi lì non succede; per `Responsive`, `Semantic`, `Theme` e
  `Component` una cancellazione tocca i file collegati alla prossima pubblicazione. Prima di togliere una variabile
  pubblicata, guardare gli usi nella scheda Libraries di Figma.
- **Togliere un token può lasciarne orfani altri a cascata**, cioè i bersagli dei suoi alias (quattro `utility/rem/*` il
  26/09). Dopo una cancellazione si rilancia il censimento, e si cercano per nome nei testi delle vetrine le variabili
  tolte: un testo che le cita non è un legame, e il censimento non lo vede (la riga `utility/rem/3,75` della scheda 03).
- **La larghezza della finestra in Playwright si dà al contesto**: `browser.newContext({ viewport })`. Passata a
  `context.newPage({ viewport })` viene ignorata **in silenzio** e si misura sempre a 1280×720: la sonda del menu dava la
  stessa voce a 364 a tutte e sei le tele. Se sei tele danno lo stesso numero, la prima ipotesi è la finestra.
- **Il posto di un'icona di sfondo è un padding, anche quando l'icona non c'è.** Il kit dà `padding-right: 44` a tutte le
  voci del drilldown, link e bottoni: il chevron (sfondo a `right 18px center`) c'è solo sui bottoni, il posto sempre.
  In Figma il testo senza figli era 36 più largo e le voci lunghe non andavano a capo. E la posizione di un'icona di
  sfondo si prende dai **pixel**, non dal CSS: il tracciato dell'SVG può non essere centrato nel suo riquadro.
- **Una reazione invalida che c'era già annulla tutto lo script che riscrive le reazioni** (`destination … was
  rejected`, NAVIGATE verso la schermata stessa). Chi riscrive reazioni in blocco toglie prima le navigazioni verso sé
  stessi e verso nodi che non esistono più.
- **`combineAsVariants` vuole i componenti nella page del set**: `createComponent` li crea nella page **corrente**, quindi
  prima si fa `setCurrentPageAsync` sulla page di destinazione.
- **La quota del connettore Figma è condivisa** (Enterprise: 20 al minuto, 600 al giorno, con le altre sessioni
  dell'utente) e a tetto risponde a intermittenza. Le letture vanno in REST col token, comprese le immagini
  (`/v1/images`, per guardare un telaio senza `get_screenshot`); col connettore solo scritture accorpate.
- **I file della Community non si leggono** né in REST né col connettore (la pagina pubblica risponde 403 a WebFetch e
  non ha dati): per confrontarli serve un duplicato in bozza e la sua chiave.
- **Un valore tarato sulla tela è sbagliato** (decisione dell'utente, 26/09). Le larghezze le dà il layout: `FILL`,
  `HUG`, `WRAP`. Una variabile di `Responsive` su una larghezza è legittima solo come **tetto** che il kit dichiara
  (container, colonna di una banda a container fisso, `max-width` di una card), legata a `maxWidth` di un nodo `FILL`,
  e **a xs vale 9999** perché lì il container è fluido. Il margine del container (12 per lato) sta sul genitore
  (`BS/container/margin`), e il contenuto si centra: niente padding che valgono `(tela − container)/2`. In una `WRAP`
  con più colonne serve anche un **pavimento** (`page/column-floor/*`: 276 a xs, poi alias del tetto), altrimenti a xs
  le colonne si affiancano. Dove il numero di card di un carosello è `slidesPerView`, le card vanno a `FILL` e la
  larghezza di slide viene da sé. Prova: la board portata ai due bordi della banda deve dare le altezze del kit
  (`tools/figma/stress-larghezza.js` + `tools/gate/stress_rest.py`).
- **Lo stress test ai bordi di banda trova quello che il collaudo alla tela non vede.** Con `inset-x` tarato su 1280 e
  1920, a 1368 e 1512 le row dei caroselli erano 1204 e 888 invece di 1116 e 1296, e il collaudo delle altezze non se
  n'era accorto (card a misura fissa). Ai bordi delle bande fisse ogni scarto di altezza è un difetto, perché il kit
  non si muove; a xs il confronto è `Δ Figma` contro `Δ kit` fra le stesse due larghezze.
- **⚠ Dopo un `resize` delle board il latch è anche di posizione e nelle `WRAP`.** Le row centrate di un carosello
  restavano a x=114 (il centro a 744) in una board da 576, e i FILL di una `WRAP` restavano larghi 744. Lo scioglimento
  (`tools/figma/scioglimento-larghezza.js`, e dentro `stress-larghezza.js`) controlla larghezza **e** x attesa nei
  genitori verticali e fa il giro su **tutti** i FILL delle `WRAP`: un FILL rimasto stretto non sborda, quindi un
  controllo sullo sbordo non lo vede (il visual di `index` restava largo 1200 in una board tornata a 1368, e nessuna
  altezza lo diceva: l'ha visto lo scatto). Il suo predicato scatta su ~600 nodi già a posto a ogni
  passaggio (falsi positivi): la prova che è stabile è un secondo passaggio con **zero** altezze mosse.
- **La REST scrive la larghezza legata come `boundVariables.size.x`** (e l'altezza come `size.y`), non `width`: un
  censimento che cerca `width` dice che non c'è niente.
- **Un'istanza messa in un frame accetta `minWidth` e `maxWidth` propri** (17 accordion e campi il 26/09); a rifiutarli
  (`cannot be overridden in an instance: min-size`) è un **figlio** di istanza. Per un figlio si cambia la main.
- **⚠ Un `minWidth` più grande del `maxWidth` legato stacca il legame**: Figma porta il `maxWidth` al valore del `minWidth`
  e toglie il binding, sulla main **e su tutte le istanze** (le 74 del `comp-footer-bottom` lg sono scese da 1024 a 992,
  28/09). Prima di scrivere un pavimento si legge il tetto risolto **sulla main** (che è al modo xs); se il pavimento lo
  supera, non si scrive.
- **Un nodo `ABSOLUTE` non va a `FILL`** (`FILL cannot be set on absolute`): una larghezza fluida con margini fissi, come
  il `calc(100% − 1rem)` della `.rack-wrap`, si fa coi vincoli `STRETCH`. ⚠ E togliere il legame prima di una scrittura
  che poi fallisce lascia il nodo al valore risolto in quel momento (9999 se il tetto era appena passato a 9999).
- **Una variante che appunta il modo di una banda e serve anche le bande sopra le porta tutte a quella banda.** Le
  quattro varianti `breakpoint=lg` di `.atom-intro-photo-element` appuntavano lg: nelle board xl e xxl la colonna di
  testo era 320 invece di 380 e 440. Pin tolto (26/09). Si appunta solo una variante che serve **una** banda.
- **Le colonne Bootstrap con offset si fanno con un auto-layout `GRID`, non con padding o tetti.** Un container a
  12 colonne `FLEX` uguali, `gridColumnGap` 24 e padding 12 **è** la griglia di Bootstrap: un figlio in `col 2` con
  `gridColumnSpan` 10 rende `10/12·C − 24` con margine `12 + C/12`, cioè la `col-10 offset-1` esatta a ogni larghezza
  (manager a 360 · 414 · 575: 276 · 321 · 455,17, come il sito). Avevo scritto che un margine proporzionale «non si esprime»:
  era sbagliato, avevo guardato solo `FILL` e padding. ⚠ Dentro un `GRID` il figlio diventa `FILL` anche in verticale, e
  con la traccia in `HUG` l'altezza collassa (32 invece di 9.166): il figlio va messo a `HUG` in verticale.
  Il `GRID` serve **solo dove l'offset cade in una banda fluida** (xs): un offset simmetrico in una banda a container
  fisso è già esatto come colonna centrata col tetto (88 colonne verificate, CODA 4.381), e lì il `GRID` è solo rischio.
- **La `span` di una colonna `GRID` non si lega a una variabile e non si sovrascrive su un'istanza** (`Unknown
  field: 'gridColumnSpan'`; `cannot be overridden in an instance: grid-column-span`; si lega solo il gap). Dove la
  frazione cambia per banda (`col-12 col-md-9 col-lg-7 col-xl-6`) serve un **asse di variante** per frazione, legato a
  una STRING di `Responsive`. Le istanze esistenti si portano prima al valore della loro banda con `setProperties`
  diretto e **poi** si legano: la variabile risolve allo stesso valore e gli override restano (26 visual, 26/09).
  ⚠ E una griglia a 12 colonne con gap 24 ha un pavimento di **264** (11 gap): a 360 il `.container` di un visual ne
  ha 240 e la colonna sborda. Dove la colonna è tutta la riga, niente griglia: pila verticale e `FILL`.
- **L'effetto `GLASS` di Figma (Liquid Glass) non si scrive dal plugin e la REST non ne espone i parametri**: `effects =
  [{type:'GLASS'}]` risponde «Expected [0] to be one of…». Si imita con strati normali (gradiente, bordo chiaro interno,
  ombra) campionando lo scatto dell'originale, e il residuo si dichiara.
  ⚠ Dal 26/09 c'è la strada buona: un'istanza del componente di vetro della library iOS 27 (`BG — Liquid Glass`),
  `ABSOLUTE` a `STRETCH` sotto il contenuto della capsula. L'effetto non si scrive, ma un componente che lo porta sì.
- **Prima di ricostruire un pezzo di una library esterna, cercare il componente composto che lo contiene già.** Avevo
  rifatto a mano le capsule della barra di Safari con il vetro di iOS 27; la library ha `Toolbar - Bottom - Safari`
  intera, con la proprietà `URL` e lo `Scroll Edge Effect` da mettere sotto (l'esempio dell'utente, 26/09). E le misure
  interne di un componente altrui sono tarate sul suo testo d'esempio: dove non reggono il nostro (la capsula da 96 per
  «apple.com») si stacca **solo** la variante che lo richiede.
- **`importComponentByKeyAsync` fallisce se la library non è abilitata nel file** («Component with key … not found»),
  anche se un'istanza di quel componente è già sulla tela. La main si prende da lì: `istanza.getMainComponentAsync()`.
- **Una main cancellata con istanze vive diventa un fantasma, e i suoi figli non si toccano**: `remove()` risponde
  «Removing this node is not allowed». Si rimette in una section (`section.appendChild(main)`) e da lì si lavora. Un
  componente di servizio che non deve finire nella library (le barre di Safari) si tiene nel file col **punto** davanti
  al nome: Figma esclude dalla pubblicazione i componenti che cominciano per `.` o `_`.
- **Una card assoluta dentro una fascia non la vede nessuna altezza**: l'`.atom-card-overlay` dell'intro fotografica a
  xs era larga 398 invece di 374 e i telai erano esatti. Un nodo `ABSOLUTE` si collauda con la sua `x` e la sua larghezza
  contro la sonda, a tutte le larghezze della banda (CODA 4.383).
- **Un figlio `ABSOLUTE` non segue il `paddingTop` del genitore**: dando 62 alla board per la status bar, l'overlay del
  drilldown è rimasto a y 96, sopra l'header spostato. Dopo un cambio di padding si spostano a mano gli assoluti.
- **Code Connect: `findLayers` entra nel contenuto degli slot** (verificato sul render vero del drilldown, 26/09): le voci
  messe per istanza negli slot di `mod-drilldown-menu` arrivano nello snippet. Resta vero che le icone della library
  esterna non sono layer per il runtime.
- **Se una tabella scorre lo dice il DOM del kit, non la geometria di Figma.** In Figma la tabella di customerexp è
  `FILL` e larga quanto lo slot, e un censimento «contenuto più largo dello slot» spegneva la linea arancione che il kit
  mostra. Per `is-scrolling` si misura `.table-responsive` (classe `table-overflow-end`) a ogni tela.
- **⚠ Le descrizioni di variabili e stili si salvano codificate in HTML, e rileggerle e riscriverle le codifica due volte.**
  Il setter del plugin (e la REST) salva `a'b` come `a&#39;b`, e il getter restituisce `a&#39;b`: uno script che fa
  `d = x.description; x.description = d.replace(...)` scrive `a&amp;#39;b`. Prima di riscrivere una descrizione letta si
  decodificano le entità; e l'uscita del connettore codifica a sua volta gli apostrofi, quindi i controlli si fanno coi
  codici dei caratteri (`String.fromCharCode(38)`), non leggendo il testo restituito.
- **L'API non riordina le variabili, e riordina male le cartelle di stili.** Né la collection né la variabile hanno un
  metodo per spostarle; `moveLocalTextStyleAfter` funziona solo dentro la stessa cartella, e `moveLocalTextFolderAfter`
  non solleva errori e non sposta niente. Gli ordini di gruppo si sistemano a mano nel pannello.
- **Il collaudo della Foundations non legge la prosa.** «68 varianti», «206 variabili», «70 stili» e le tele del 17/09
  erano superati con zero rilievi dello script: dopo ogni lotto che cambia conteggi (varianti, variabili, stili, tele)
  si estraggono le frasi con un numero e si confrontano col file.
- **`appendChild` dopo figli fissi allunga da solo `numberOfFixedChildren`.** Aggiungendo la barra di Safari in coda e poi
  alzando il conteggio di uno, la zona di sicurezza e il banner dei cookie sono diventati fissi. Dopo ogni aggiunta in coda
  si riscrive il conteggio al valore voluto, e si verifica in REST con `scrollBehavior` dei figli (il plugin non lo espone).
- **Gli stili di testo di componente sono privati** (decisione dell'utente, 27/09): stanno sotto `.component/<componente>/…`,
  i componenti li usano ma la library non li pubblica, e la 02 mostra solo la scala (heading, body, label, utility). Uno stile
  nuovo che serve a un componente solo nasce lì. ⚠ Nel kit le sole dimensioni che cambiano col breakpoint sono il titolo
  dell'intro e la `.nav-tabs` (ogni `font-size` dentro un `@media` di `core.css`): la scala pubblica è fissa a ogni banda.
  Per questo la 02 non ha colonne per breakpoint (sei colonne uguali erano rumore, rilievo dell'utente 27/09): il confronto
  per banda sta accanto ai due componenti (`tools/figma/tipografia-bande.js`). Prima di adottare un formato da Poste.it,
  guardare se qui i dati lo riempiono.
- **Un prototipo preso per tipo dentro una tavola con istanze è un pezzo d'istanza.** Per il tratteggio dei richiami
  dell'Anatomia ho preso il primo `VECTOR` della riga della 07: era la freccia del bottone (0,025 px, nessun paint), e le
  linee sono uscite invisibili senza errori. Un nodo di riferimento (linea, pallino, separatore) si prende **per id**.
- **Nomi in inglese** (il nome del componente è il selettore del kit); prosa in italiano.
- **Le guide dei componenti stanno nella section del componente, non nella Foundations** (decisione dell'utente, 28/09),
  impaginate come su Poste.it: **spiegazioni a sinistra, componenti a destra**. Il titolo della guida è **in inglese**, col
  nome della section (Button, Cards, Fields…); i titoli dei capitoli sono **asciutti** (Utilizzo, Tipologie, Taglie,
  Stati, Varianti, Da fare, da evitare), non frasi. L'anatomia non è un capitolo della guida: sta nella coppia accanto al set
  (decisione dell'utente, 28/09). Nei testi **solo ciò che l'inspect non dice**: classe del kit, proprietà
  che governa una parte, comportamento per banda, dove il kit lo usa, decisioni; mai altezze, raggi, padding, esadecimali o
  nomi di stile. Ogni indicazione dichiara la fonte: «Dal kit HTML», «Raccomandazione», «Decisione del gg/mm». Varianti e
  proprietà si leggono dai componenti (`tools/figma/guide/`), non si ricopiano.
- **Ogni componente ha la sua anatomia accanto al set, come su Poste.it** (decisione dell'utente, 28/09): la guida di famiglia
  resta a sinistra, a destra una colonna di coppie `pair · <nome>` (anatomia + set). Nell'anatomia le **misure si vedono** (padding
  rosa «/», gap blu «\\», richiesta dell'utente; il numero esce dalla banda quando la banda è più sottile, `.doc/anatomy-value`) ma i **testi** restano senza valori da inspect; i chip di proprietà e di mode si
  **leggono dal file**, non si scrivono. L'istanza è a **scala 1** («che è sto coso gigante?»): 2× solo sotto i 48×48.
- ⚠ **Un `VECTOR` con molti sottotracciati ha più `vectorPaths`**: scriverne uno solo (`vectorPaths = [{data}]` letto da
  `vectorPaths[0]`) cancella gli altri senza errori, e il tratteggio del gap è diventato un segmento 2×2. Si legge e si trasforma
  **tutto** l'array. E Figma riscrive il tracciato coi comandi staccati dai numeri (`M 6 0 L 0 6`): chi lo analizza non assume `M6`.
- **La geometria di un'istanza appena ridimensionata non è quella che resterà**: nella stessa chiamata i testi non sono ancora
  andati a capo alla larghezza nuova, e le misure dell'anatomia della tabella sono uscite 54 più in basso (due righe). Il rastrello
  sui testi annidati non si può fare lì (riscrivere un testo rigenera il sottoalbero e lo script cade): quel che dipende dalla
  geometria si legge **in una chiamata separata** (`tools/figma/anatomie/misure.js`).
- **⚠ `getInstancesAsync` non è un censimento su questo file**: con Pages non caricata ha dato ~1.000 istanze di `.atom-button`
  su ~3.300, e due chiamate di fila numeri diversi (1.213 e 499). Prima di cambiare il default di una proprietà si censisce in
  **REST** (section per section, anche `&version=`), e il riferimento per riparare è una versione della cronologia
  (`/files/:key/versions`). ⚠ E un valore scritto sul bottone **dentro una main** non arriva alle copie annidate nelle istanze
  di quella main dopo un cambio di default: 405 bottoni annidati hanno perso l'icona (28/09, CODA 4.415). Dopo ogni cambio di
  default si confrontano in REST le due versioni, per id.
- **In primary e secondary l'icona non è obbligatoria e si mette solo se serve davvero** (decisione dell'utente, 28/09): la
  freccia che ripete «vai avanti» è sbagliata. Negli esempi e nelle composizioni nuove i bottoni con etichetta vanno senza icona
  salvo motivo. Dal 28/09 il default della main `.atom-button` è **senza** icona; le istanze che l'avevano la portano esplicita (CODA 4.415).

- **Un SVG si porta in Figma con `upload_assets`, non incollandolo nello script**: lo script `use_figma` non ha `fetch`, e
  incollare decine di KB di tracciati è lento e fragile. `upload_assets` con `count` e `currentPageId`, poi un POST
  multipart del file a ogni URL: ogni SVG diventa un albero di vettori con l'id nella risposta (`placedOnNodeId`), da
  trasformare in componente in una chiamata sola (30/09: 28 icone di produzione in `.prod-icon/*`).
- **Sostituire i nodi di una main fa cadere gli override che le istanze avevano su quei nodi**: le miniature della
  gallery nei telai avevano le foto del kit per override; rimettendo le stesse foto nella main il risultato non cambia. Prima
  di sostituire, si legge in REST che cosa portano le istanze.

- **Un'istanza si conta per `componentId`, non per nome.** Le fasce intro dei telai erano istanze di `mod-intro-*`
  rinominate come la fascia («00 intro …»): il conteggio per nome diceva zero e l'ho scritto all'utente; erano 248.
- **Togliere un livello di involucro senza perdere override: `detachInstance()` sull'involucro.** L'istanza annidata
  resta istanza, con override e legami a variabili intatti (verificato in REST su 253 intro, 30/09); poi la main
  interna si promuove al nome e al tier dell'involucro, e l'involucro si cancella a zero istanze.
- **Spostare un nodo dentro la stessa main tiene il suo id, e con l'id gli override delle istanze.** Tolti i frame dei livelli
  delle briciole portando le pillole un livello su (`insertChild`), le 245 briciole dei telai hanno tenuto testi e varianti:
  il percorso d'override passa per le istanze, non per i frame. È il contrario di *sostituire* un nodo (v. le miniature
  della gallery). Un asse di variante derivato si toglie allo stesso modo senza toccare le istanze: prima si svuota la
  combinazione che resterebbe doppia, poi si rinominano le varianti (gli id non cambiano).

## Fatti misurati (non ri-derivare)

- **Breakpoint Bootstrap 5**: xs <576 · sm 576 · md 768 · lg 992 · xl 1200 · xxl 1400.
  La collection Figma si chiama **`Responsive`** e ha i sei modi `xs sm md lg xl xxl`
  (186 variabili). Nei testi più vecchi compare come «Layout»: è la stessa.
- **Le tele di pagina sono sei, una per modo** (decisione dell'utente, 26/09, che sostituisce quella del 17/09):
  **414×896** (xs) · **744×1133** (sm) · **834×1194** (md) · **1024×1366** (lg) · **1368×912** (xl) ·
  **1512×982** (xxl), tutte preset di prototipazione di Figma. Quote StatCounter Global Stats, Italia, agosto 2026:
  mobile 375×812 15,12 %, **414×896 12,37 %**, 360×800 7,51 %, 390×844 7,48 %; desktop 1920×1080 22,07 %,
  1536×864 11,54 %, **1366×768 7,57 %**, 1280×720 3,78 %; tablet 800×1280 10,46 %, 1280×800 10,33 %, 768×1024 8,93 %.
  xl: 1366 vale quasi il doppio di 1280 ed è a 2 px dal preset 1368. xxl: nessun preset è largo 1920, 1536 è a 24 px
  da 1512, e da 1400 il container è fisso a 1320 (1512 e 1920 cambiano solo i margini e ciò che va al vivo). xs: 414
  scelto dall'utente. Ogni board appunta il modo della sua banda e lega `minWidth`/`maxWidth` a `BS/viewport/min-width`
  e `max-width` (360·576·768·992·1200·1400 e 575·767·991·1199·1399·3000). Larghezze di **verifica**, non board:
  360 e 375 sotto xs, 1920 sopra xxl. ⚠ Era sbagliato quel che si scriveva il 17/09 («1536 cade in xl»): 1536 è xxl.
  ⚠ **L'identità dei preset Figma non è verificata**: l'API dei plugin non espone
  `prototypeDevice` e la pagina di aiuto di Figma non elenca le misure. I nomi (iPhone,
  iPad mini/Pro, MacBook Air, Desktop) vanno confermati nel pannello dei preset dell'app.
  360 non è una tela di progetto: si *misura* (lo stress test ci porta le board xs), non si compone. **Le board xs portano
  la status bar di Safari** (CODA 4.376, 4.398): `paddingTop` 62, che sposta la pagina come sul telefono, assoluta e
  fissa allo scroll (unica figlia fissa; su `menu @414` anche l'overlay). La barra degli indirizzi è montata come su Poste.it
  (CODA 4.399): ultima figlia in fondo alla board, vincolata in basso, fissa allo scroll e **spenta di serie**, con una
  `toolbar-safe-area` da 86 spenta nel flusso; si accendono insieme. Il kit non ha la status bar: il collaudo
  delle altezze sottrae il `paddingTop` della board (`stress_rest.py`).
  ⚠ Le varianti `breakpoint=xs` della library sono disegnate su **360**: dove l'altezza di un
  figlio dipende dalla larghezza va bloccato il rapporto (`lockAspectRatio()`), altrimenti a
  375 la variante resta alta come a 360 — succedeva all'immagine del boxed.
- **Geometria del kit per banda** (misurata sul DOM, 26/09, ai due bordi di ogni banda): container **fluido a xs**
  (= finestra), poi **540 · 720 · 960 · 1140 · 1320** fissi; riga = container − 24; gutter 24 ovunque. Slide a traccia
  piena = `(riga − 24·(n−1))/n` (a xs la riga intera); col rientro delle frecce (05a) da xl la zona delle slide è
  **926** e **1076** (95 e 110 per lato: `mod-cardset/carousel/track-inset/inset-x`). Timeline: la riga, da xl
  **926 · 1076** (`col-xl-10`). ⚠ **Nelle bande a container fisso le altezze del kit sono identiche ai due bordi**
  (su tutte le dieci pagine, `scratchpad/ciclo-schermate/kit-bande.json`): solo xs cambia con la larghezza.
- **Le altezze dei campi del form non vengono dal padding: sono dichiarate.**
  `.form-control:not(textarea) { height: 2.5rem }` → **40**, e
  `.form-control-lg.input-search { min-height: calc(1.5em + 1rem + …) }` → **50** a fs 20.
  Il conto dal padding (6 + 24 + 6 + 1 = 37) non torna mai: non cercarlo.
- **Il kit usa SSI con condizionali** (`#if expr='v("x") = "y"'`, `#set`, `#echo`): il
  renderer è `tools/ssi_inline.mjs`, che si rifiuta su direttive non supportate.
- **Caroselli Swiper** (non slick): la sonda li ferma sulla slide 0 e lo verifica.
- **Le foto del kit arrivano tutte da `picsum.photos`** (118 riferimenti in 37 file,
  nessuna foto nel pacchetto). `tools/gate/eager.mjs` le sostituisce con PNG grigi della
  misura dichiarata nell'URL. Senza quella rotta **ogni misura sotto lg è falsa**: l'`img`
  collassa alla riga di alt e l'intro boxed a 744 dava 230 invece di **494.8**. La sonda
  ora si rifiuta se resta un'immagine a 0×0 (`--consenti-immagini-vuote` per accettarlo).
- **Pagine del kit**: 10 in `dist/pages/` (`scratchpad/pagine.tsv`) + 17 vetrine
  `docs/ui-*.shtml`. Le dieci da ricostruire sono quelle che la vetrina stessa elenca in
  `docs/esempi/index.shtml`: informative · applicative · strutturali.
- **Provini della vetrina**: 47, catalogati in `scratchpad/vetrine.tsv` (include-id →
  frammento in `docs/includes/code/`). Il viewer del kit li sceglie con un condizionale
  sulla QUERY_STRING che `ssi_inline.mjs` non valuta: la sonda ricostruisce l'involucro
  da sé (`misura_elementi.mjs --provini=`).
- **⚠ Le page sono cambiate il 19/09**, prima rinominate dall'utente e poi divise per funzione:
  Cover · **Foundations** · --- · **Layout** · **Pages** · **Menu** · **Content sections** · --- · **Action** ·
  **Display** · **Input** · **Navigation** · **Overlays** · --- · **Image assets** · **Extra** · --- · **.Backup**
  («Layout» dopo Foundations: confermato dall'utente il 26/09). «Components ⚙️», «Moduli», «Menu»,
  «Template», «Pagine del kit», «WIP - Showcase», «Pagine di esempio», «WIP 🚧» e «RFA 2025»
  non esistono più. **La funzione sta nella page, il tier nel prefisso del nome**
  (`.atom-` ⊂ `comp-` ⊂ `mod-`): i due assi non si confondono, ed è il metodo di Poste.it.
  `Feedback` non c'è perché su Corporate sarebbe vuota: si crea al primo componente
  (`Overlays` è nata così il 26/09, con la modale). Le page si cercano **per id**, non per nome: Foundations `16272:4213` ·
  Pages `17348:2023` · **Menu `18522:38`** (26/09: i sei telai `menu @…` del kit e i due prototipi) · Content sections `4292:29517` · Action `17941:16836` ·
  Display `17941:16838` · Input `17941:16839` ·
  Navigation `13194:219962` · **Overlays `18459:201`** (26/09, la prima componente è `mod-modal`) · Layout `4490:7288` · Image assets `17922:95113` ·
  Extra `17922:95114` · .Backup `11412:33493`.
- **Le foto delle pagine sono quelle del kit, e stanno su «Image assets»**: 19 foto distinte
  (20 file, `669` in due rapporti) scaricate dagli URL `picsum.photos/id/NNN/w/h` che il kit
  dichiara nel markup — il pacchetto non contiene foto, solo loghi, il pattern di fondo e il
  segnaposto del grafico. Quando si tocca un fill immagine di una pagina si riusa l'`imageHash`
  di lì, non si carica un doppione. ⚠ E si **rimappano** i paint, non si riscrive l'array:
  `fills = [...]` cancella il velo dei `visual-object` e il suo binding.
- **Variabili locali** (26/09 notte, dopo la pulizia, CODA 4.393-4.397): **437** — `.Primitive` 86 · `Responsive` 176 ·
  `Semantic` 57 · `Theme` 32 · `Component` 86; orfani i cinque gradini `BS/col*` tenuti (`col-inner/2`, `/3`, `/9`, `col/1`, `/12`).
  Stili di testo 111: **35 pubblici** (heading 10 · body 18 · label 3 · utility 4), 31 `.component/*` privati (27/09, CODA 4.401-4.402)
  e 45 `.documentation/*`.
- **Variabili locali** (26/09 sera, dopo la conversione delle larghezze, CODA 4.371): **445** — `.Primitive` 88 ·
  `Responsive` **181** · `Semantic` 57 · `Theme` 32 · `Component` 87; orfani solo quattro gradini della scala
  Bootstrap (`BS/col-inner/2`, `/3`, `BS/col/1`, `/12`), lasciati alla decisione dell'utente. Il 26/09 mattina: **437** — `.Primitive` 88 · `Responsive` 173 · `Semantic` 57 ·
  `Theme` **32** · `Component` 87, **zero orfane** dopo le pulizie del 26/09 (CODA 4.362-4.363); prima 534 (il 25/09, dopo la riduzione di Theme: 114 · 218 · 74 · 38 · 87). Prima (19/09): 506 in quattro — `.Primitive` 117 ·
  `Responsive` 186 · `Semantic` 60 · `Theme` 143 (censite il 19/09, dopo la rimozione dei 12
  primitivi morti, i 13 semantici nuovi e la scala `opacity/*`; il conto di 415 su cinque
  collection era vecchio, e `Data` e `Layout` non esistono: la collection responsive si chiama
  **`Responsive`**). Stili di testo **76**: 57 pubblici (heading 13 · body 16 · label 12 ·
  asset-specific 12 · utility 4 — questi ultimi e `heading/heading-5-uppercase` sono del 18/09)
  e 19 `.documentation/*`. Un effetto (`card-shadow`: blur 24, offset 0/3, spread 0), 1 fill,
  2 griglie. Kit e Figma **non condividono un solo nome di token**:
  ogni confronto è per valore (v. `scratchpad/fondamenta/rapporto.md`).
- **Il kit ha il tema scuro**: 39 regole `[data-bs-theme=dark]` in `core.css`, usate in
  4 pagine e 5 vetrine. La collection `Theme` (light/dark) ha quindi un'ancora.
- **Il CSS di caroselli e gallery non è in `core.css`**: `grep swiper-media-gallery
  core.css` non trova niente, perché le regole stanno in
  `dist/assets/vendor/swiper/css/swiper-corporate.css`. E lì il valore dichiarato non è
  quello che si vede: la regola mette `#f3f3f3` sullo sfondo del `.ratio` della gallery,
  ma sul DOM è **#f5f5f7**, perché `bg-neutral` vince.
- **La cella di tabella è padding + interlinea + UN bordo**: 12 + 27 + 12 + 1 = **52**,
  e la tabella è alta `1 + n×52`. Il bordo è uno perché `border-collapse: collapse` lo
  fa condividere fra celle adiacenti — vale su entrambi gli assi (la larghezza è
  `contenuto + 24 + 1`). In Figma si riproduce affiancando celle da 53 con
  `itemSpacing: -1`.
- **Il pallino della timeline è 12×12, non 13**: `border: 6.5px` su `content: " "` che
  collassa a 0, con `box-sizing: border-box` globale. Lo dice solo il DOM: la sonda
  `misura_elementi.mjs` legge gli pseudo-elementi scrivendo il selettore come
  `.sel::before` (ricompone la scatola dal calcolato, perché uno pseudo non ha riquadro).
- **La barra della tab attiva non aggiunge altezza**: il `::after` è
  `position: absolute; bottom: 0` **dentro** il link, quindi copre i suoi ultimi 3px.
  La `.nav-tabs` è alta etichetta + 16 (52 a xs, 58 da md) e il suo
  `padding: .188rem` con `margin: -.188rem` si annullano: sono lo spazio dell'anello
  di focus, non layout.
- **La `.separator` dei titoli di fascia è un `::after` assoluto**: `.separator { padding-top:
  1.5rem }` e `:after { position: absolute; top: 0; height: .5rem; width: 3rem; background:
  #eedc00 }`. La barretta gialla **sta dentro i 24 di padding**, non li aggiunge: con la
  caption (che ha `margin-bottom: .25rem`) l'intestazione fa 84.41, senza fa 24 + titolo.
- **L'anatomia di una fascia di carosello**: 24 (il `padding-top` della `.content-heading`)
  + intestazione + 24 (il `padding` della `.swiper`) + card + 24 + il `margin-bottom` della
  `.swiper` (4 su `track`, 24 su `default`) + 38 di controlli. Verificato al centesimo su due
  fasce di `sub-investitori`.
- **Container e riga** (misurati): contenuto della riga = `container − 24`, `.swiper` =
  `riga + 48` per i caroselli a traccia piena (sborda 12 oltre il container fino a sm, 24 da
  sm), slide = `(riga − 24·(n−1)) / n`. Le misure alle sei tele canoniche stanno sopra.
- **Il `slidesPerView` del kit ha tre profili**, coi breakpoint Swiper **768 · 992 · 1400**:
  **1·2·3·4** (caroselli 00 · 02 · 03), **1·2·3·3** (01 · 05 · 06), **1·2·2·2** (04). A sm si
  vede **una** slide sola, non due.
- **I controlli del carosello sono due righe sotto md**: il blocco dopo la `.swiper` ha la
  `.swiper-pagination` (**assoluta**, fuori flusso) e **due** `.swiper-action` da 38 — la CTA
  e le frecce con l'autoplay. `flex-column-reverse` con `row-gap: 24` sotto md → **100**;
  `flex-md-row` da md → **38**.
- **Da xl la `.swiper` cambia margini**: per `track` e `track-over` si passa da
  `-1.5rem … 0.25rem` a `0 … 1.5rem`, quindi il margine negativo che annullava il padding
  sparisce e quello inferiore passa da 4 a 24: **+44** sulla fascia a xl e xxl.
- **La timeline è `col-12 col-xl-10 offset-xl-1`**: da xl l'albero è 10 colonne su 12, quindi
  **più stretto** (926 a 1280, 1076 a 1920, contro 936 a lg) e più alto.
- **Le «Pagine di esempio» Figma NON sono repliche del kit**: sono mockup editoriali del
  sito (contenuti e sezioni diversi; alcune pagine — Governance, Carriere, Media, Cerca,
  Glossario… — non esistono nel kit). Un confronto di altezze pagina contro pagina qui non
  misura la fedeltà (v. `HANDOFF.md`, 17/09).


## Ereditato da Poste.it, già verificato sul Corporate (17/09)

Il repo delle lezioni è `zatteogit/posteit-code-connect` (qui clonato in
`/home/user/posteit-code-connect`): il suo `CLAUDE.md` è l'archivio. Queste voci sono
state **ri-misurate su questo kit**, non copiate.

- **La conversione rem→px perde in tre punti distinti**: l'autore arrotonda il rem
  (`0.063rem` sta per 1px), il browser aggancia il valore usato alla griglia di 1/64 px,
  Figma tiene i FLOAT in float32 e arrotonda a intero la scatola di un TEXT. Dove il rem
  è la codifica lossy di un'intenzione in pixel si modella il **valore usato**; dove è
  intenzionale si converte e basta. Un residuo si chiude quando è **nominato**.
- **La ricetta della superficie (il `border-box`)**: bordo `strokeAlign: INSIDE` +
  `strokesIncludedInLayout: true`, con il padding uguale al padding CSS. ⚠ Il Corporate
  oggi codifica la **stessa geometria** in un altro modo — padding = padding CSS + bordo,
  con gli stroke **esclusi** dal layout — ed è corretto: `.atom-button` ha
  padding 16 dove il kit ha 14+2. Le due codifiche sono equivalenti al pixel; portare il
  Corporate sulla ricetta significa cambiare **insieme** padding e flag, mai uno solo
  (provato e sbagliato il 17/09: solo il flag allarga di 4px).
- **L'equalizzazione delle altezze è JavaScript e a xs è spenta** (`utilita.js:329`
  `doEqualize`: scrive `min-height`, e a xs lo rimette ad `auto` se non c'è
  `.equalize-forced` o un antenato `.content-overflow`). ⚠ **Nel Corporate non è usata da
  nessuna parte.** Le uniche classi `.equalize-group-1…4` stanno in
  `carousel-swiper-00.html`, ma `equalizeCycle` le incrocia solo con `.panel-cards`,
  `.keybtn` e `.panel-cards.mode-ctaset .cards-wrap.panel-wrap`, e dentro quei gruppi ci
  sono solo `.card.card-icon`: il selettore composto non trova nulla e la funzione esce
  sulla guardia. Misurato sul DOM il 17/09: `min-height: auto` su ogni card a 360, 1024 e
  1728. **La classe c'è, il comportamento no** — non c'è niente da riprodurre in Figma.
  (Il censimento precedente diceva «usato in un solo file»: contava le classi, non gli
  effetti. Una classe presente non è un meccanismo attivo.)
- **Responsive su griglia Bootstrap**: `FILL` in larghezza e `HUG` in altezza come
  default; il limite lo dà il **container**, non l'elemento; colonne pari → l'auto-layout
  fa da sé; quando non sono pari si usa `minWidth`/`maxWidth`, e il `minWidth` impila
  **solo** se il contenitore ha `layoutWrap: 'WRAP'`. Impilare cambiando `layoutMode` a
  `VERTICAL` è un trucco per banda: stessa geometria, comportamento sbagliato.
- **`remove()` su un COMPONENT non cancella: lo stacca** (`removed: false`,
  `parent: null`). Una pulizia via script si verifica sui **figli della page**, non
  rileggendo l'id. E i ghost non si riesumano: o si ricostruisce, o si ripuntano le
  istanze e lo si lascia morire.
- **Ordine della tavola prima di chiudere un giro**, a due livelli (dentro la section e
  sulla page): page da `(0,0)`, sezioni in fila a `y=0` col gutter dichiarato dal file,
  zero materiale sciolto al primo livello, zero sovrapposizioni, margine interno
  uniforme sui quattro lati — e un margine **negativo** è uno sbordamento, non un
  margine. Normalizzare prima, rifilare la fila dopo.
- **Asset che la library esterna non ha**: si usa un'**equivalente**, ridimensionata
  alla scatola del kit, col nome del nodo nella forma
  `<asset del kit> → <variante di library> (equivalente di libreria)`, e la segnalazione
  resta aperta. Un'equivalente rende la pagina leggibile, non colma il buco.
- **Il conteggio dei figli di una page su cui non si è ancora passati non è
  attendibile** (misurato qui il 17/09: la stessa page dice 61 prima di
  `setCurrentPageAsync` e 77 dopo). Vale per ogni censimento per pagina.

## Ordine del lavoro (decisione dell'utente, 17/09)

**Prima i componenti, poi le pagine**: fondamenta → famiglie contro le vetrine
`docs/ui-*.shtml` → una page nuova con le 10 pagine del kit ricomposte da istanze. I mockup
editoriali di «Pagine di esempio» restano come sono.

## Strumenti

| comando | cosa fa |
|---|---|
| `node tools/ssi_inline.mjs /dist/pages/x.shtml __x.html` | risolve gli SSI (scrive dentro `html kit/`, file `__*` ignorati) |
| `FIGMA_TOKEN=… node tools/figma/variabili.mjs [--modo=dark] [--rileggi]` | variabili locali dalla REST → `scratchpad/figma/variabili-locali.tsv` + `.dtcg.json` (un modo per esecuzione) |
| `python3 tools/figma/join_colori.py` | join per valore palette kit ⇄ colori Figma, con regola dell'ancora → `scratchpad/fondamenta/colori-join.tsv` |
| `node tools/gate/scatta_pagine.mjs [--pagine=] [--larghezze=] [--rifai] [--solo-misure]` | scatti a scala 1 + `scratchpad/ciclo-schermate/kit-altezze.tsv` |
| `node tools/gate/misura_elementi.mjs --pagine=\|--vetrine=\|--provini= --selettori= [--stili=] [--prima=<js>] [--out=]` | riquadri e stili calcolati di selettori del kit, alle sette larghezze (la sonda dei componenti). Un selettore che finisce in `::before`/`::after` misura lo pseudo-elemento |
| `python3 tools/gate/blocchi.py`, `scostamento.py` | diff a blocchi e scostamento fra due PNG |
| `FIGMA_TOKEN=… python3 tools/gate/commenti.py --aperti` | commenti del file (default: main) |
| `tools/figma/foundations-collaudo.js` (in `use_figma`) | collaudo in sola lettura della page Foundations: sovrapposizioni, sbordi, nomi citati, fantasmi, righe di specifica, swatch, celle contro varianti |
| `node tools/gate/prod.mjs --pagine= --larghezze= [--solo-misure] [--selettori= --stili= --attr= --max= --testo= --prima=<js>]` | la produzione (posteitaliane.it) col protocollo delle sonde: fasce, stacchi e, con `--selettori`, riquadri, testi, stili e attributi → `selettori.tsv` |
| `FIGMA_TOKEN=… python3 tools/figma/cc_schede.py [--extra=ID:nome]` | schede dei componenti per Code Connect (proprietà, varianti, livelli) → `scratchpad/code-connect-schede/` |
| `python3 tools/figma/cc_collaudo.py [--severo]` | template Code Connect contro le schede: proprietà lette ⇄ dichiarate, opzioni di variante, `id` |
| `node tools/gate/tema_diff.mjs [--larghezza=1024]` | colori di ogni elemento del kit (pagine + provini) in chiaro e con `data-bs-theme=dark` → `scratchpad/tema/diff.tsv`: l'ancora di `Theme` |
| `tools/figma/rimappa_variabili.js` (in `use_figma`) | ripunta i legami da un insieme di variabili a un altro (MAP, ROOTS in testa): per spostare variabili fra collection |
| `tools/figma/tabelle-migra.js` (in `use_figma`) | porta righe di tabella vecchie a `.atom-table-row` + `.atom-table-cell` conservando testi, icone, larghezze legate e padding |
| `tools/figma/scioglimento.js`, `tools/figma/rastrello.js` (in `use_figma`) | dopo una mutazione di massa: scioglie i `HUG` congelati sui due assi, poi riscrive i testi a un segmento |
| `FIGMA_TOKEN=… python3 tools/figma/consumatori.py [--cache] [--cerca=] [--proprieta=<json>]` | consumatori di ogni variabile locale (alias, nodi di tutte le page, stili, proprietà di componente) → `scratchpad/figma/consumatori.tsv`, con le orfane |
| `tools/figma/consumatori-proprieta.js` (in `use_figma`) | i legami variabile → proprietà di componente, che la REST non espone: a lotti di page o section, il JSON va a `consumatori.py --proprieta=` |
| `node tools/gate/hover.mjs --url=\|--kit= --selettore= [--larghezza=] [--punto=]` | colori dell'elemento e dei discendenti a riposo e con il puntatore sopra, su una pagina del kit o della produzione |
| `node tools/gate/menu-prod.mjs [--misure] [--voce=] [--larghezze=]` | il menu di posteitaliane.it: albero dei 32 pannelli del drilldown (→ `scratchpad/menu-prod.json`) o, con `--misure`, voci (riquadro, righe, padding) e comando Menu/Chiudi alle sei tele |
| `tools/figma/menu-prototipo.js`, `menu-piega.js`, `menu-transizioni.js`, `menu-page.js`, `cookie-banner.js` (in `use_figma`) | il prototipo del menu: voci di produzione negli slot, pagina sotto il menu alla piega, transizioni misurate, page «Menu», banner dei cookie (spento nel prototipo) |
| `tools/figma/foundations-02-tipografia.js`, `tools/figma/tipografia-bande.js` (in `use_figma`) | rigenera la 02 dagli stili pubblici (colonne solo per uno stile responsive); piastra «Tipografia per breakpoint» accanto a intro e tab |
| `tools/figma/foundations-anatomia.js` (in `use_figma`) | ⚠ superato dal 28/09 (le «Anatomia» delle guide sono tolte, v. `tools/figma/anatomie/`). Era: sezione «Anatomia» di una guida di componente (button, cards, fields, textarea, selection controls): istanze vere, richiami numerati, legenda che dice ruolo, classe e proprietà (niente valori da inspect); il modello è la sezione della guida del bottone, clonata prima di rifarla |
| `node tools/figma/anatomie/componi.mjs <section>[,…] [nome,…]` | stampa lo script use_figma che costruisce (o rifà) le coppie anatomia + set per le section scelte da `tools/figma/anatomie/contenuti.mjs` (motore `costruisci.js`); il secondo argomento limita ai componenti nominati. Dopo, in una chiamata a parte, lo stesso comando con `--misure` (ridisegna misure e richiami sulla geometria assestata) e poi `tools/figma/anatomie/riallinea.js` rimette in colonna le coppie e controlla le sovrapposizioni. `doc-componenti.mjs` rifà i tre `.doc/anatomy-*` (solo se non hanno istanze) |
| `node tools/figma/guide/componi.mjs <chiavi>` | stampa lo script use_figma che costruisce (o rifà) le guide di famiglia scelte da `tools/figma/guide/contenuti.mjs`, con i componenti `.doc/*`: guide a sinistra, componenti a destra |
| `FIGMA_TOKEN=… python3 tools/figma/guide/collaudo.py` | collaudo REST delle guide: sovrapposizioni nelle section, guide fuori colonna, nomi citati che non esistono, valori da inspect rimasti nei testi |
| `tools/figma/foundations-01-consumatori.js` (in `use_figma`) | rigenera dal file le pillole dei consumatori della scheda 01 · Colori (alias diretti da Theme, Component, Semantic, contati unici) |
