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

## Ancora da guardare, su questa famiglia

- `btn-cta` (46×46, sola icona): in Figma dovrebbe essere `show-label=false`. Da
  misurare, non da assumere.
- `btn-icon`: l'icona è un `INSTANCE_SWAP` — va verificato che arrivi dalla library
  esterna come istanza remota, non ridisegnata.
- Il tema scuro dei bottoni: dopo la correzione del blu, `atom-button/surface/primary`
  in dark è `#ffffff` e `atom-label/inverted` è `#03338f`, che è esattamente quello che
  fa il kit. Da confermare con un affiancamento, non solo coi numeri.
