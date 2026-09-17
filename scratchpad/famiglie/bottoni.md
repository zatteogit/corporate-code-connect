# Famiglia: bottoni — `comp-standard-button` contro `.btn` del kit

Passo 2, prima famiglia. Sponda codice: i cinque provini della vetrina
(`uibutton0001` tipi · `0002` cta · `0003` sm · `0004` icon · `0005` tema scuro),
misurati sul DOM con `tools/gate/misura_elementi.mjs --provini=…`. Sponda Figma:
`comp-standard-button`, 36 varianti (`type` × `size` × `state`), letta variante per
variante — non solo la prima, che è il modo classico di non vedere niente.

## Che cosa dice il kit

| classe | h | font | padding | bordo | sfondo | testo | hover |
|---|--:|---|---|--:|---|---|---|
| `.btn` (default) | 46 | 20px/600, interlinea 30px, `letter-spacing: normal` | 6/14 | 2 | — | — | — |
| `.btn-sm` | 38 | 16px/600, interlinea 24px | 6/12 | 2 | — | — | — |
| `.btn-cta` | 46×46 | — | 0 | 2 | quadrato, sola icona | — | — |
| `btn-primary` | | | | | `#03338f` | `#fff` | sfondo `#4270e4` |
| `btn-primary-accent` | | | | | `#eedc00` | `#03338f` | sfondo `#fff47e`, testo `#4270e4` |
| `btn-primary-basic` | | | | | `#c5cee1` | `#03338f` | sfondo `#fff` |
| `btn-secondary` | | | | | trasparente | `#03338f` | sfondo `#4270e4`, testo `#fff` |
| `btn-tertiary` | | | | | trasparente | `#03338f` | testo `#4270e4` **+ bordo `#4270e4`** |
| `btn-link` | | | padding-x **0** | 0 | trasparente | `#03338f` | testo `#4270e4` **+ sottolineatura** |

Disabilitato (tutte le classi): testo `#c6c6c9`, sfondo e bordo trasparenti — il DLS
sovrascrive i valori di Bootstrap. *(Prima lettura sbagliata: il `--bs-btn-disabled-bg:
#0d6efd` che si legge su un bottone **non** disabilitato è il valore di Bootstrap che la
regola più specifica poi ribalta. Il valore efficace, non quello dichiarato.)*

Nel tema scuro: `primary` si inverte (sfondo `#fff`, testo `#03338f`), `secondary`,
`tertiary` e `link` diventano bianchi, `accent` e `basic` **non cambiano**.

## Che cosa dice Figma, e come si corrispondono

**Nessun tipo manca da nessuna delle due parti: due si chiamano male e uno vale male.**

| kit | Figma | prova |
|---|---|---|
| `btn-primary` | `primary` | ✅ |
| `btn-primary-accent` | `primary-accent` | ✅ |
| `btn-primary-basic` | `primary-transparent` | stesso ruolo, **valore diverso** (sotto) |
| `btn-secondary` | `secondary` | ✅ |
| `btn-tertiary` | **`tertiary-ghost`** | padding 16 e hover **col bordo** `#4270e4`: è il tertiary del kit |
| `btn-link` | **`tertiary`** | padding orizzontale **0** e hover **sottolineato**: è il link del kit |

Le ultime due righe non sono un'impressione: `padding` e `text-decoration` sono due
proprietà indipendenti e dicono la stessa cosa. In Figma i nomi sono scambiati rispetto
al selettore del kit, che è la regola di denominazione del progetto.

Anche l'asse delle taglie è spostato di un gradino: **Figma `large` = il default del
kit (46), Figma `default` = `.btn-sm` (38)**.

## Rilievi

| # | Rilievo | Stato |
|---|---|---|
| B1 | `size=default` scriveva l'etichetta a **18px** (stile `label/label-default`); il kit a **16** | **corretto**: le 18 varianti passano a `label/label-small` (Semi Bold 16/150%) |
| B2 | `type=primary-accent, size=default, state=hover` legava il **primitivo** `colors/luminous-yellow/95`, mentre la gemella `large` lega `atom-button/surface/accent-hover` | **corretto**: ora lega il token del componente |
| B3 | `size=large` scrive l'etichetta in **Medium (500)**; il kit è **600**. Lo stile `label/label-large` è Medium e nessuno stile di Figma è Semi Bold a 20px | **da decidere**: o si crea lo stile mancante, o si cambia `label/label-large` (e allora cambia per tutti i suoi consumatori) |
| B4 | `letter-spacing` degli stili etichetta: **0,5%**; il kit ha `normal` (0) | **da decidere**: stesso problema di B3, è dentro lo stile |
| B5 | `primary-transparent` è `#03338f` al **20%** (su bianco rende `#ccd6e9`); il kit ha `#c5cee1` **pieno** = `ultramarine-blue/60` | **da decidere** insieme al nome: il token `atom-button/surface/transparent` è anche uno dei cinque letterali fuori da `Primitive` |
| B6 | I nomi `tertiary` / `tertiary-ghost` sono scambiati rispetto a `.btn-link` / `.btn-tertiary` | **da decidere**: rinominare tocca anche Code Connect (`code-connect/atom-button.figma.ts`) |
| B7 | L'asse `size` dice `large`/`default` dove il kit dice default/`sm` | **da decidere**, stessa famiglia di B6 |

## Una correzione sbagliata, e perché si è vista

Avevo portato `strokesIncludedInLayout` a `true` su tutte e 36 le varianti, ragionando
che il `border-box` del kit (padding 6 + bordo 2 = 16 di rientro) andasse dichiarato.
La verifica in chiamata separata ha detto l'opposto: le varianti col bordo sono passate
da 176 a **180**. Con lo stroke `INSIDE` **escluso** dal layout, Figma stava già
riproducendo il `border-box`: il bordo si disegna dentro il padding, e il testo resta a
16 dal bordo esterno come nel kit. Rimesso a `false`, larghezze tornate a 176.

La lezione è quella di sempre, e vale la pena riscriverla: **la verifica non è una
formalità dopo la scrittura, è il momento in cui si scopre che la premessa era
sbagliata.** Qui la premessa era «Figma non dichiara il box-sizing»; la misura ha detto
che lo dichiarava già, in un altro modo.

## Eseguito dopo le decisioni dell'utente (17/09)

| Decisione | Scrittura | Verifica |
|---|---|---|
| I nomi seguono il kit | `type` → `primary · primary-accent · primary-basic · secondary · tertiary · link`; `size` → `default · sm`. Rinomina in **due passate con nomi temporanei**: le due mappe non sono iniettive (`tertiary`→`link` mentre `tertiary-ghost`→`tertiary`), e in un passaggio solo due varianti avrebbero portato lo stesso nome | i sei tipi e le due taglie leggono come i selettori del kit |
| `primary-basic` vale come il kit | **non** ho cambiato `atom-button/surface/transparent`: il censimento dice che quel token ha **due mestieri** — 14 istanze di bottone **sopra le foto** (nelle card portrait, mini e in un placeholder) con opacità 0,6, e i 3 main del tipo «basic» con 0,2. Ho creato `atom-button/surface/basic` → `Semantic/colors/primary/60`, uguale in light e dark come nel kit, e ci ho legato le due varianti `primary-basic` a opacità 1 | `#c5cee1` in entrambi i modi; le 14 istanze sopra le foto non sono state toccate |
| Etichette: prima il censimento | `label/label-large` lo indossano **185 nodi** fra Componenti e Moduli (e 573 nel Backup), di cui **17 bottoni**: cambiare lo stile condiviso avrebbe spostato 168 nodi che non c'entrano. Creati quindi quattro stili nuovi — `label/button-default`, `-default-hover`, `label/button-sm`, `-sm-hover` — Inter Semi Bold 20/16, interlinea 150%, **letter-spacing 0**, sottolineati solo gli hover | tutte e 36 le varianti: Semi Bold, 20 o 16, `ls=0`, `lh=150%`; sottolineate **solo** `link/hover` nelle due taglie. Scatole 177×46 e 149×38 (121/145 per `link`, che nel kit ha padding orizzontale 0) |
| Code Connect | riscritto `code-connect/comp-standard-button.figma.ts` (prima `atom-button.figma.ts`): generava `btn-tertiary-ghost`, `btn-primary-transparent` e `btn-lg`, tre classi che **nel kit non esistono**. Ora `type` dà la classe `btn-*`, `size` dà `btn-sm` (il default non ha classe), `has-*-icon` dà `btn-icon`, `disabled` dà l'attributo | `figma connect parse` legge 54 documenti senza errori; le property citate esistono tutte nel set |

### Due cose trovate misurando, che valgono oltre i bottoni

1. **Il letter-spacing `0,5%` degli stili `label/*` non ha ancora nel kit.** Misurato:
   bottoni `normal`, briciole `normal`, menu contestuale `normal`, titolo card `normal`,
   tabella `0,14px` (≈0,78% su 18px), `.caption` `0,16px` (=1% su 16px, e Figma lo
   modella giusto). Lo 0,5% non è nessuno di questi.
2. **Il titolo della card indossa `label/label-large` (interlinea 150%) ma nel kit è un
   `h4`**: 20px, Medium, interlinea **130%** (26px su 20). Sono 16 titoli su
   `comp-card-portrait`, 12 su `comp-card-link`, più altri. Lo stile giusto esiste già —
   `heading/heading-4` — ed è Medium 20/130%.

Sono due voci della **famiglia tipografica**, non dei bottoni: vanno sanate lì, con lo
stesso metodo (censimento dei portatori prima di toccare uno stile condiviso).

## Ancora da guardare, su questa famiglia

- `btn-cta` (46×46, sola icona): in Figma dovrebbe essere `show-label=false`. Da
  misurare, non da assumere.
- `btn-icon`: l'icona è un `INSTANCE_SWAP` — va verificato che arrivi dalla library
  esterna come istanza remota, non ridisegnata.
- Il tema scuro dei bottoni: dopo la correzione del blu, `atom-button/surface/primary`
  in dark è `#ffffff` e `atom-label/inverted` è `#03338f`, che è esattamente quello che
  fa il kit. Da confermare con un affiancamento, non solo coi numeri.
