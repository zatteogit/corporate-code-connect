# Fondamenta — token del kit contro le variabili della library

Passo 1 dell'ordine deciso il 17/09 (`HANDOFF.md`). Sponda codice: kit Corporate
v1.2.2, `dist/assets/core/scss/dls/_variables.scss` + `core.css` compilato + markup
di `dist/pages` e `docs`. Sponda Figma: branch «1709» `O5pxcEoEBZW5F8VgBo6LiT`,
**415 variabili locali** in 5 collection (Primitive 114 · Semantic 47 · Theme 131 ·
Layout 118 · Data 5) e **53 stili di testo** (34 pubblici + 19 `.utility/.doc/*`
interni, prefissati col punto come vuole la convenzione), 1 stile effetto,
1 fill, 2 griglie.

Come si è misurato:

```bash
FIGMA_TOKEN=… node tools/figma/variabili.mjs      # REST → TSV + DTCG
python3 tools/figma/join_colori.py                # join per valore + regola dell'ancora
node .claude/skills/figma-code-sync/assets/dtcg-verify.mjs \
     scratchpad/figma/variabili.dtcg.json "html kit/dist/assets/core/scss/dls/_variables.scss"
```

Gli stili di testo non sono variabili: si leggono col connettore
(`getLocalTextStylesAsync`), e infatti non compaiono nel DTCG.

> **Il join è per valore, non per nome.** Le due sponde condividono **zero** nomi
> (413 token contro 89): il kit nomina ruolo + gradino (`$color_primary_20`),
> Figma nomina colore + gradino (`colors/ultramarine-blue/25`). Un diff per nome
> qui riporterebbe 500 difetti su due palette quasi identiche.

---

## Colori

**36 dei 39 valori della palette del kit hanno il gemello in Figma.** Tabella
completa in [`colori-join.tsv`](colori-join.tsv).

| # | Rilievo | Dove si è visto | Proposta |
|---|---|---|---|
| C1 | **I gradini non coincidono**: `$color_primary_20` = `ultramarine-blue/**25**`, `$color_primary_25` = `/**30**`, `$color_orange_40` = `orange/**50**`; `$color_green_40/60/95` stanno in `forest-green`, `$color_green_90` in `vivid-green` | join per valore | Non è un difetto di valore ma di vocabolario, e il numero nel nome è l'unica cosa che i due lati leggono allo stesso modo. Decidere una volta: o i gradini Figma si allineano al kit, o la corrispondenza si scrive nella `$description` di ogni primitivo |
| C2 | **`$color_overlay_light_80` (`#ffffffcc`) non esiste in Figma** — usato 2× nelle scss, compilato in `rgba(255,255,255,0.8)` | `_variables.scss:147`, `core.css` | creare `colors/white/100-alpha-80` |
| C3 | `colors/white/100-alpha-90` in Figma è **0.900**; il kit compila `rgba(255,255,255,0.9019607843)` = `#ffffffe6` = 230/255 | REST + `core.css` | residuo di 0,5/255. Nominato: si chiude portando l'alfa Figma a **0.901961** |
| C4 | **Doppione di valore**: `#f5f5f7` sta in Figma due volte, `greyscale/97` e `cool-gray/95`. Solo il primo ha ancora nel kit (`$color_neutral_97`) | join per valore | eliminare `cool-gray/95` dopo il censimento dei riferimenti |
| C5 | **13 colori solo-Figma, nessuna ancora nel kit** (cercati in css, scss, html, shtml, js, svg dell'intero kit, vendor compreso): `midnight-blue/18`, `vivid-green/20`, `vivid-green/80`, `cool-gray/28`, `cool-gray/58`, `greyscale/70`, `purple/30`, `purple/70`, `red/60`, `red/70`, `powder-blue/95`, `orange/80`, `black/0-alpha-5` | `colori-join.tsv`, colonna «ancore nel kit» vuota | candidati all'eliminazione, **non ancora eliminabili**: manca il censimento dei riferimenti (alias + stili + nodi). La lista da cancellare è l'intersezione dei due zeri |
| C6 | **Salti di livello**: 5 token di `Theme` portano un colore scritto a mano invece di un alias — `atom-button/surface/transparent` `#03338f33`, `body/background/default-transparent` `#ffffff00`, `comp-card/surface/background-transparent` `#fafcfee0`, `comp-card/surface/hover` `#ffffff33`, `comp-intro/headings-col/surface` `#fafcfee0` | DTCG, letterali fuori da `Primitive` | tre di questi valori non hanno nemmeno un primitivo che li porti: prima si creano i primitivi, poi si aliasa |
| C7 | **Due variabili omonime in `Semantic`**: `colors/neutral/97` e `colors/neutral/98` esistono in doppia copia. Una aliasa `Primitive/colors/greyscale/97|98`, l'altra punta a un id che il file non contiene (`VariableID:2790:3049`, `VariableID:4418:33994`) | rifiuti di `variabili.mjs` | «cancellata-ma-ancora-legata» o alias a libreria remota: si distingue solo col plugin API (`getVariableByIdAsync`). Da chiarire prima di toccarle |

Le ombre primitive e gli alfa del nero sono nel §Ombre.

## Tipografia

Gli stili pubblici seguono il kit da vicino, **letter-spacing compreso**: il kit lo
scrive in px (`.054px` su 18px, `.048` su 16, `.042` su 14, `.036` su 12), Figma in
percentuale (0,3%) — sono lo stesso numero. Corrispondono `h1`…`h5` (36/28/24/20/16
con i pesi giusti: bold, bold, medium, medium, semibold), `display-5` (52, interlinea
125% come l'override del kit), `display-6` (44), `.lead` (20/140% regular),
`.fs-default` → `body/body-default`, `.fs-base` → `body/body-small`, `.fs-small` →
`body/body-extrasmall`, `.fs-extrasmall` → `body/body-note`, `.caption` (16 semibold,
125%, 1% ≡ 0,16px, maiuscolo).

| # | Rilievo | Dove si è visto | Proposta |
|---|---|---|---|
| T1 | **`headings/font-size/heading-2` cambia per modo**: 28 a xs/sm, **32 da md in su**. Nel kit i 32px valgono **solo** `.module-intro .module-heading h2` (`_typography.scss:193-198`; `$h2-font-size` ha perfino il commento «override on intro → 2») | TSV Layout, riga `headings/font-size/heading-2` | in Figma ogni h2 diventa 32 da md in su. Il token torna a 28 fisso e il 32 si modella sul modulo intro |
| T2 | `.display-4` (60px) è nel CSS del kit e non ha stile in Figma — ma **nessuna** `display-*` compare nel markup del kit (0 file su 10 pagine + 17 vetrine) | grep su `dist/pages`, `docs` | ancora *dead*: non si crea niente. Da decidere se `heading/display-5|6` restano come stili editoriali o escono |
| T3 | `.fs-large` (20px, 1.5, regular) non ha uno stile Figma; `label/label-large` è **medium**. Usata in 1 solo file del kit | grep | ancora debole: verificare l'uso reale prima di creare uno stile |
| T4 | `headings/font-size/heading-4` e `heading-5` aliasano `utility/rem/1,25` e `utility/rem/1` **saltando** `text/font-size/9` e `/11` (stesso valore, catena diversa dalle sorelle) | TSV | uniformare la catena: tutte le misure di testo passano da `text/font-size/*` |
| T5 | 19 stili `.utility/.doc/*` sono interni e dichiarati tali nella descrizione | connettore | corretto così: restano fuori dalla superficie pubblica |

## Radius, bordi, ombre

| # | Rilievo | Dove si è visto | Proposta |
|---|---|---|---|
| R1 | **Manca il pill.** ⚠ *Corretto il 17/09: non «18 file» ma **un solo uso** in `dist/` — gli altri stanno in `docs/`, che usa la pelle del sito di documentazione. V. `scratchpad/famiglie/pill-button.md`.* `.rounded-pill` (`50rem` = 800px); in Figma `Semantic/corner/full` risolve `radius/5` = **32px**, cioè `$border-radius-xxl`. Il nome promette il pill e consegna l'xxl | `core.css:142`, `9769`; TSV Semantic | creare `radius/pill` (800) + `corner/pill`, e rinominare `corner/full` → `corner/xxl` |
| R2 | `corner/streight` | TSV Semantic | refuso: `corner/straight` |
| R3 | `stroke/4` (3px) **ha ancora**: `.stretched-link:hover::after { border: 3px solid #4270e4 }` | `core.css:15750` | niente da fare — la voce sarebbe finita per sbaglio nella lista delle eliminazioni |
| R4 | `elevation/2` (x0 y3 blur24 spread0, nero 12%) è **esattamente** `$box-shadow`/`$card-box-shadow` | `_variables.scss:127,133` | ✅ |
| R5 | **`elevation/1` (x2 y2 blur24, nero 8%) non ha ancora**, e `comp-card/default/elevation/*` lo usa **a xs**, passando a `elevation/2` da sm in su: un asse di breakpoint che il codice non ha (il kit ha una sola ombra, senza media query; `.card-flat` la toglie e basta) | TSV Layout; `_base-element.scss:1742` | portare `comp-card/default/elevation/*` a `elevation/2` in tutti i modi. Dopodiché `elevation/1` e `shadow/color/1` (8%) restano senza riferimenti. **Decisione di disegno**: se l'ombra più leggera su mobile è voluta, va chiesta al kit, non tenuta solo in Figma |
| R6 | `black/0-alpha-5` (5%) non ha ancora: il kit usa 7,5% / 12% / 12,5% | join | vedi C5 |

## Layout e griglia

Il container è Bootstrap non modificato: **540 · 720 · 960 · 1140 · 1320**, margine
12px (`utility/rem/,75`), gutter 24px (`utility/rem/1,5`) — identici nel kit e in
`BS/container/*`. Le soglie `BS/viewport/min-width`/`max-width` (576/767, 768/991,
992/1199, 1200/1399, 1400/3000) sono quelle di Bootstrap 5.

| # | Rilievo | Dove si è visto | Proposta |
|---|---|---|---|
| L1 | **`BS/breakpoint/width` a xs vale 360**, che è una larghezza di tela, non una soglia: la soglia xs di Bootstrap è **0** (`xs <576`) | TSV Layout; `core.css:744` (`--bs-breakpoint-xs: 0`) | i due numeri vanno tenuti distinti: la tela sta già in `BS/viewport/default-width` (414/744/834/1024/1368/1728). La soglia va a 0 e non deve avere scope che la portino in un selettore di larghezza |
| L2 | **`BS/grid/column-count` = 6 a xs e sm**, 12 da md. Bootstrap ha 12 colonne a **ogni** breakpoint, e la documentazione del kit lo scrive («un layout flessibile a 12 colonne», `docs/responsive.shtml:77`). Anche i due stili griglia locali (`grid-container`, `grid-no-margin`) sono a 6 colonne | TSV Layout; stili griglia | delle due l'una: o la griglia a 6 colonne è una convenzione di disegno — e allora non deve entrare nell'aritmetica delle colonne — o si porta a 12. Va deciso, perché da questo dipendono tutte le larghezze `col/*` |
| L3 | **`BS/col/*` e `BS/col-inner/*` a xs portano i numeri di sm meno 1** (`col/12` = 539 contro 540; `col/6` = 269 contro 270). A xs il container è fluido — lo dice il modello stesso, `BS/container/max-width` = 9999 — quindi un numero per-modo lì è sbagliato per costruzione | TSV Layout | o `FILL`, o valori calcolati su una tela dichiarata (360 → 336 di contenuto; 414 → 390) con la scelta scritta nella descrizione |
| L4 | `BS/container/min-content-width` a xs = 336 = 360 − 2×12 ✓, ma a sm = 246 e a md = 336: la serie non è monotona (246 < 336 < 296 < 356 < 306) | TSV Layout | da leggere insieme a L2/L3: probabilmente è la larghezza di una colonna, non del container |

## Il blu dell'interfaccia — la divergenza più pesante

Il primitivo è innocente: **l'alias sceglie il gradino sbagliato**, e lo sceglie 21
volte.

| | kit | Figma |
|---|---|---|
| blu dell'interfaccia | `$color_primary_25` = **`#03338f`**, 63 usi | `ultramarine-blue/25` = **`#00297a`**, 22 token di `Theme` in light |
| `#00297a` nel kit | `$color_primary_20`, **2 righe in tutto**: `.tag-dot` (colore e pallino) | — |

I 22 token di `Theme` che in light valgono `#00297a` sono `atom-button/surface|border|icon/primary`,
`atom-label/primary`, `atom-label/accent`, `atom-icon/default`, `atom-dot/default|active`,
`atom-tab/active-indicator`, `atom-accordion/element-bottom-border/active`,
`atom-selection-element/default`, `atom-textblock-element/border/evidence`,
`base-text/primary`, `comp-card/icon|surface|text/primary`, `comp-input/field-border/active`,
`comp-intestazione/primary`, `comp-intro/text/primary`. Nel kit **tutti** questi elementi
sono `#03338f`: il bottone primario è `--bs-btn-bg: #03338f`, il secondario ha testo e
bordo `#03338f`, il terziario testo `#03338f`, e `#4270e4` (`primary_50`) è lo stato
hover — che in Figma è corretto.

L'unica coppia che regge è `atom-dot/*`: `.tag-dot` nel kit è davvero `#00297a`.

Controprova che non si tratta di una palette nuova: `base-text/link` in light è
`#0047bb` = `$color_primary_33`, esattamente il colore che il kit dà ad `a`. La
collection sbaglia gradino sulla famiglia «primary», non sul blu in generale.

> **Decisione, non esecuzione.** Sono 21 token e si vedono su ogni bottone della
> library. Se il `#00297a` è una scelta di disegno più recente del kit, allora va
> segnalata al team HTML e vince Figma; se è un errore di gradino, si riportano i 21
> alias a `ultramarine-blue/30`. Non tocco niente finché non lo decidi.

## Tema chiaro/scuro

`dtcg-verify` dichiara «nessun meccanismo di tema» sulla sponda codice, ma **lo dice
solo perché `_variables.scss` non emette custom properties**. Il tema scuro c'è:
33 blocchi `[data-bs-theme=dark]` in `core.css`, usati in 4 delle 10 pagine e in 5
vetrine. Su 131 variabili di `Theme`, **71 cambiano fra light e dark e 60 restano
identiche**.

Ma i due «scuri» non sono la stessa cosa, ed è il rilievo che conta:

- **Nel kit il buio non è del tema, è dello sfondo.** Il blocco grande
  `[data-bs-theme=dark]` è il tema scuro **di serie di Bootstrap**, non toccato dal DLS
  (`--bs-body-bg: #212529`, testo `#dee2e6`, tutti i `rgb(…)` con i decimali sono le
  costanti di Bootstrap). Le uniche regole scritte dal DLS portano solo quattro colori —
  `#fff`, `#03338f`, `#4270e4`, `#e2e2e6` — e servono a ribaltare testi, icone e bottoni
  su una fascia già scura. La prova: `[data-bs-theme=dark] .card { --bs-card-bg: #fff }`,
  cioè **la card in dark resta bianca**.
- **In Figma il buio è un tema vero**: `body/background/default` in dark vale `#001133`
  e `body/background/alt` `#142850` — due blu che **non stanno nella collection
  `Primitive`** (arrivano per alias da una library remota), e che nel kit non compaiono
  in nessuna regola.
- `base-text/link` in dark è **giallo** (`#eedc00`); il kit in dark non ridefinisce il
  colore dei link, che quindi resta l'azzurro di serie di Bootstrap.

Quindi: la collection `Theme` ha un'ancora (il kit il dark ce l'ha), ma il **modello**
è diverso — fascia invertita contro tema di pagina. Prima di confrontare i 71 valori
uno per uno va deciso che cosa rappresenta il modo `dark` in Figma; e la misura va
fatta sul DOM renderizzato con l'attributo attivo, non leggendo il CSS.

---

## Censimento dei riferimenti (10 pagine, sola lettura)

Una passata `use_figma` per pagina, in parallelo, una sola `setCurrentPageAsync` per
chiamata: **226.772 nodi, 443.967 binding** letti. La lista da cancellare è
l'intersezione di due zeri — nessun alias fra variabili (dal dump REST) **e** nessun
binding sui nodi.

| Variabile | alias entranti | binding sui nodi | verdetto |
|---|--:|--:|---|
| `black/0-alpha-5`, `cool-gray/28`, `cool-gray/58`, `cool-gray/95`, `purple/30`, `purple/70`, `vivid-green/80`, `powder-blue/95` | 0 | **0** | **eliminabili**: nessun riferimento da nessuna parte, nessuna ancora nel kit |
| `midnight-blue/18`, `red/60`, `red/70`, `vivid-green/20`, `orange/80` | 0 | 1 ciascuna | l'unico consumatore è il **campione** `sw` sulla tavola «WIP - Showcase», cioè la tavola che documenta la palette: si documentano da sole |
| `greyscale/70` | 1 (`Semantic/colors/neutral/70`) | 1 (campione) | viva in Figma, senza ancora nel kit: **decisione**, non pulizia |
| `elevation/{x,y,blur,spread,color}/1`, `shadow/color/1` | 1 ciascuna | **0** | vive solo attraverso `comp-card/default/elevation/*` a xs (R5). Sistemato R5, l'intera catena resta senza riferimenti |
| `Semantic/colors/neutral/97|98` — **copie nascoste** | 0 | **44** (38 + 6) | vedi sotto |

### C7 risolto: due copie, una rotta e ancora usata

Le due copie omonime non sono ambigue una volta lette per intero:

| | copia viva | copia nascosta |
|---|---|---|
| `neutral/97` | `17017:42`, descritta, → `greyscale/97` | `2927:34318`, `hiddenFromPublishing: true`, senza descrizione, → `2790:3049` **che il file non contiene** |
| `neutral/98` | `17017:43`, descritta, → `greyscale/98` | `4418:33995`, idem, → `4418:33994` **assente** |

Le copie nascoste sono residuo di una ricostruzione precedente — ma **44 nodi le
legano ancora** (38 per la 97, quasi tutti `x/atom-cardset-bg` e `row` sulla page WIP;
6 per la 98). Sono nodi che risolvono un valore attraverso una catena morta. Prima si
ri-legano alle copie vive, poi si cancellano le nascoste: nell'ordine inverso i nodi
perdono il valore.

> **Limite dichiarato**: il censimento gira con `skipInvisibleInstanceChildren = true`,
> quindi un binding che esistesse **solo** come override su un figlio invisibile di
> un'istanza non sarebbe contato. I main dei componenti vengono percorsi comunque, per
> cui tutto ciò che la library usa davvero è nel conto; il rischio residuo riguarda
> soltanto gli override.

---

## Eseguito il 17/09 (scritture verificate in una chiamata separata)

Solo le voci senza decisione di disegno dentro. Stato di partenza stampato prima di
scrivere; valori riletti dopo, in un'altra chiamata.

| Voce | Scrittura | Verifica |
|---|---|---|
| R1 | creati `Primitive/utility/rem/50` = 800, `Primitive/radius/pill` → rem/50, `Semantic/corner/pill` → radius/pill (scope `CORNER_RADIUS`, pubblicato, descrizione che avverte di non confonderlo con `corner/full`) | `corner/pill` risolve **800** attraverso `radius/pill → utility/rem/50` |
| C2 | creato `Primitive/colors/white/100-alpha-80` = `#ffffffcc` | alfa 0.8 ✓ |
| C3 | `colors/white/100-alpha-90` portata da 0.900 a **230/255 = 0.901961**, con la descrizione che nomina il residuo | ✓ |
| R2 | `corner/streight` → **`corner/straight`** | rinominata, nessun `corner/streight` residuo |

Dopo queste quattro, il join dei colori non ha più righe «solo kit»: **la palette del
kit è coperta al 100%** (38 valori distinti su 38).

### Secondo giro, dopo le decisioni dell'utente

| Voce | Decisione | Scrittura | Verifica |
|---|---|---|---|
| Blu primary | Figma segue il kit | creato `Semantic/colors/primary/30` → `ultramarine-blue/30`; **27 coppie (token, modo)** di `Theme` ripuntate su di esso, `atom-dot/*` in light lasciate su `/25` | nessun token di `Theme` risolve più `#00297a` tranne i due `atom-dot` voluti; 28 coppie ora su `#03338f` |
| T1 | h2 fisso a 28 | `headings/font-size/heading-2` = 28 in tutti e sei i modi; creato `mod-intro/heading-2/font-size` (28 fino a sm, 32 da md) | riletti: 28/28/28/28/28/28 e 28/28/32/32/32/32 |
| R5 | ombra uguale a tutti i modi | `comp-card/default/elevation/{x,y,blur,spread,color}` a xs portate su `elevation/*/2` | 0 · 3 · 24 · nero 12% in tutti i modi = `$card-box-shadow` |
| Pulizia | rilegare, non cancellare | 44 nodi (43 su WIP + 1 su «Pagine di esempio») ripuntati dalle copie rotte di `neutral/97|98` a quelle vive | le copie rotte rendevano già `#f5f5f7` e `#fafafa`: **la rilegatura è a resa zero**, come doveva essere |
| L2/L3 | 6 colonne = convenzione | descrizione esplicita su `BS/grid/column-count`; `BS/col/*` e `BS/col-inner/*` a xs ricalcolate sulla tela dichiarata (414 − 2×12 = 390) invece dei numeri di sm | `col/12` 539 → 390, `col-inner/12` 515 → 366 |

**Due onestà da mettere a verbale.**

1. **Le descrizioni dei token dicevano già una parte di quello che ho «scoperto».**
   `BS/grid/column-count` conteneva «xs/sm use 6 visualization columns … Do not read the
   compact grid as a change to `$grid-columns`», e `BS/breakpoint/width` dice «xs uses the
   360px design floor. Contract value, not a canvas width». Il mio censimento aveva la
   colonna «descrizione» nel TSV e non l'ha letta. L2 e L1 restano rilievi — la griglia di
   disegno entra comunque nell'aritmetica delle colonne, e 360 non è la soglia di
   Bootstrap — ma **erano già annotati**, non ignorati.
2. **Il ricalcolo delle colonne a xs ha un raggio d'azione che andava previsto prima.**
   Il modo predefinito di `Layout` è **xs**, e da `BS/col-inner/*` dipendono
   `comp-card/default/card-max-width`, `mod-intro/headings/width`,
   `mod-intro/abstract/width`, `mod-v-steps/*`, `textblock/max-width`. Cambiare le
   colonne a xs ha cambiato quei valori su ogni istanza non appuntata a un altro modo.

Sulla card ho quindi misurato il DOM invece di fidarmi dell'aritmetica
(`tools/gate/misura_elementi.mjs`, nuovo, stesso protocollo della sonda delle pagine):

| tela | `.card` renderizzata | `.container` |
|--:|--:|--:|
| 360 | **336** (x = 12: riempie esattamente il contenuto) | 360 |
| 414 | **378** (x = 18: sei pixel per lato in più) | 414 |
| 1368 | 292,66 | 1140 |

Due larghezze dentro lo stesso breakpoint che **non coincidono**: a xs la card è fluida,
e qualunque numero per-modo lì è sbagliato per costruzione. Né il vecchio valore (425,
più largo del contenuto: impossibile) né quello che il ricalcolo aveva prodotto (301)
descrivono il kit. `comp-card/default/card-max-width` a xs ora punta a `BS/col/12` — cioè
al contenuto pieno — **come tetto, non come misura**, e la descrizione lo dice. Il
modello giusto è `FILL` sul componente, ed è lavoro del passo 2 (famiglie).

Il DOM ha anche confermato le altre due scritture: `h2` è 28px a 360, 414 e 744 e
**32px solo in `.module-intro`** a 1368; l'ombra della card è
`rgba(0,0,0,0.12) 0 3px 24px 0` **anche a 360**.

> Da inseguire nel passo 2: alle larghezze ≤744 solo la **prima** card del set ha
> l'ombra, a 1368 ce l'hanno tutte e tre. È uno stato del carosello, non un
> breakpoint: va capito prima di modellare `mod-cardset-carousel`.

Restano da decidere, e quindi non toccate: L1 (la soglia xs a 360 contro lo 0 di
Bootstrap, oggi dichiarata «design floor» nella descrizione), C1 (vocabolario dei
gradini), e ogni cancellazione — la lista provata è pronta e ferma.
