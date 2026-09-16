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
| R1 | **Manca il pill.** `.rounded-pill` (`50rem` = 800px) compare in **18 file** del kit; in Figma `Semantic/corner/full` risolve `radius/5` = **32px**, cioè `$border-radius-xxl`. Il nome promette il pill e consegna l'xxl | `core.css:142`, `9769`; TSV Semantic | creare `radius/pill` (800) + `corner/pill`, e rinominare `corner/full` → `corner/xxl` |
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

## Tema chiaro/scuro

`dtcg-verify` dichiara «nessun meccanismo di tema» sulla sponda codice, ma **lo dice
solo perché `_variables.scss` non emette custom properties**: il kit il tema scuro ce
l'ha, con 39 regole `[data-bs-theme=dark]` in `core.css` (due `@include color-mode(dark)`
nelle scss) e lo usa in 4 delle 10 pagine e in 5 vetrine. La collection `Theme`
(131 variabili × light/dark) ha quindi un'ancora vera. **Il confronto light/dark
non è stato fatto** — è il primo pezzo del prossimo giro, e va fatto sul DOM
renderizzato con l'attributo attivo, non leggendo il CSS.

---

## Che cosa manca prima di poter cancellare qualcosa

Le voci C4, C5, C6, R5 finiscono in una lista di eliminazione solo dopo il
**censimento dei riferimenti**, che questa sessione non ha fatto: gli alias fra
variabili si leggono dal dump REST, ma **stili e nodi no**. Zero binding su nodi non
vuol dire inutilizzato — il livello dei componenti tiene vive le variabili
attraverso gli alias, e la lista da cancellare è l'intersezione dei due zeri.
Serve una passata `use_figma` per pagina (10 pagine, in parallelo, una sola
`setCurrentPageAsync` per chiamata).
