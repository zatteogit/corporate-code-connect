# Famiglia: le card — `comp-card-*` contro `.card` del kit

Terza famiglia. Sponda codice: i **nove provini** `uicard0001…0010` della vetrina
`ui-cards`, misurati sul DOM alle sei larghezze. Sponda Figma: sette set —
`comp-card-simple-text`, `comp-card-simple-reactive`, `comp-card-portrait`,
`comp-card-icon`, `comp-card-link`, `comp-card-logo`, `comp-card-mini` — più i token
`comp-card/*` in `Layout` (2) e in `Theme` (22).

## Quello che il kit rende

| elemento | misura (uguale a 360, 414, 744, 834, 1024, 1368, 1728) |
|---|---|
| `.card` | raggio **16**, bordo **0**, ombra `rgba(0,0,0,.12) 0 3px 24px 0` |
| `.card-body` | padding **16**, e **8** in basso quando segue un footer |
| `.card-footer` | padding **8/16/16**, raggio in basso 16 |
| `.card-title` | `h4 fw-medium` → **20/500**, interlinea 26 (130%) — ma in `card-icon` è `h2 fw-semibold` (28/600) o `h3` (24/600) |
| `.card-text` | **18/400** (in `card-portrait`: `fs-base`, 16) |
| fra testo e bottone del footer | **16** (8 di padding sotto il body + 8 sopra il footer) |

## Rilievi

| # | Rilievo | Stato |
|---|---|---|
| K1 | **`comp-card/default/card-spacer` passava a 32 da lg in su.** Il kit ha `$card-spacer-x/y: 1rem` senza media query, e il DOM dà **16 a tutte e sette le larghezze**. Il token è legato **55 volte** su `Componenti` (padding e `itemSpacing`) in sette famiglie di card | **corretto**: `BS/spacer/3` in tutti e sei i modi, verificato 16×6 e sul main (padding 16/16/16/16) |
| K2 | Raggio, bordo e ombra: `corner/smooth` = 16 ✓, `border/width` = 0 ✓ (e un bordo senza spessore non disegna niente, quindi il colore è ininfluente), ombra = `$card-box-shadow` dopo la correzione delle fondamenta | ✅ |
| K3 | **Il ritmo verticale interno regge**: in Figma `bottom` ha `paddingTop 8` e il contenitore un `gap 8`, quindi fra il contenuto del body e quello del footer ci sono **16** — esattamente gli 8+8 del kit | ✅ (la misura ha smentito il mio sospetto: v. nota) |
| K4 | **La card in dark.** `comp-card/surface/default` in dark è `#0d1d3d`; nel kit `[data-bs-theme=dark] .card` imposta `--bs-card-bg: #fff`, cioè **la card in dark resta bianca** | **da decidere** col modello del tema (§ sotto) |
| K5 | I titoli delle card in Figma indossano `label/label-large` (Medium 20, interlinea **150%**, spaziatura 0,5%); nel kit il titolo è un `h4` (Medium 20, **130%**, spaziatura 0) e in `card-icon` un `h2`/`h3` semibold | **da decidere**: lo stile giusto esiste già (`heading/heading-4`), ma sono 28 titoli su due famiglie e va deciso insieme alla famiglia tipografica |
| K6 | `comp-card/spacer/x` (16 in tutti i modi) non è legato a **nessun** nodo su `Componenti`: doppione di `card-spacer`? | da verificare su `Moduli` prima di dire qualcosa |

## Il censimento dei letterali guardava solo il modo light

Rilievo di metodo su me stesso. Il DTCG esce **un modo per esecuzione**, e la prima
passata era sul light: i cinque letterali fuori da `Primitive` erano solo quelli del
light. Rifatta con `--modo=dark`, i letterali sono **nove**, e quattro sono blu che
**non stanno in nessun'altra parte** — né fra i primitivi, né nel kit:

| token (dark) | valore |
|---|---|
| `body/background/default` | `#001133` |
| `body/background/alt` e `alt-2` | `#142850` |
| `body/background/default-transparent` | `#00113300` |
| `comp-card/surface/default` | `#0d1d3d` |
| `comp-card/surface/background-transparent` | `#0d1d3de0` |
| `atom-button/surface/transparent` | `#ffffff99` |
| `comp-card/surface/hover` | `#ffffff33` |
| `comp-intro/headings-col/surface` | `#fafcfee0` |

È la forma numerica del rilievo sul tema: **il dark di Figma è costruito su quattro blu
che il kit non contiene**, mentre il dark del kit è il tema di serie di Bootstrap più
quattro colori per ribaltare i contenuti su una fascia scura — e la card, lì, resta
bianca. Finché non si decide che cosa rappresenta il modo `dark`, confrontare i 71
valori che cambiano fra i due modi non misura niente.

## Nota di metodo

Tre volte oggi la verifica ha smentito la premessa da cui partivo: il `border-box` dei
bottoni (che Figma dichiarava già, in un altro modo), il conteggio del `rounded-pill`
(gonfiato dalla pelle della vetrina) e il ritmo verticale della card (che era giusto).
Due volte su tre me n'ero accorto **dopo** aver scritto. La regola del progetto —
misura, scrivi, verifica **in una chiamata separata** — non serve a confermare: serve a
scoprire che la premessa era sbagliata, e va eseguita anche quando la premessa sembra
ovvia.
