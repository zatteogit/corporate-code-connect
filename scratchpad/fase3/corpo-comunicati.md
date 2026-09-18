# `comunicati` — anatomia misurata e composta (18/09)

Tre fasce: la ricerca coi filtri a pillola, il pannello dei filtri su fondo neutro, l'elenco
dei comunicati raggruppati per mese.

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **fascia 1** `section.mb-3` | 136 | 136 | 136 | 136 | 136 | 136 |
| **fascia 2** `.collapse.show` | 297 | 297 | 115 | 115 | 115 | 115 |
| **fascia 3** `section` | 1209,875 | 1031,125 | 1005,9375 | 902,75 | 877,5625 | 852,375 |

## Fascia 1 — ricerca e filtri (136 a ogni tela)

`row.mb-5` (il gruppo di ricerca, **50**) + **32** di `mb-5` reso + `row.mb-2` (**54**: la barra
delle pillole da 38 più i 16 di `pb-3`). Il campo di ricerca è `col-lg-10 offset-lg-1`, cioè
351 · 516 · 696 · **776 · 926 · 1076** — nuova variabile `page/body-column/lg-10-offset-1`,
alias di `BS/col-inner/12` e `/10`.

La barra è `justify-content-start` sotto md e `justify-content-md-center` da md, e sotto md
**scorre** (`scroll-content-x`): le cinque pillole fanno 466 contro i 351 della riga. In Figma
è un wrapper a larghezza di riga che ritaglia, con la fila a `HUG` dentro.

## Fascia 2 — il pannello dei filtri (297 sotto md, 115 da md)

`section.bg-neutral-97.py-4`: 24 sopra e sotto, tre `col-md-4` con `g-4`.
Ogni campo è **67** = **2** + label 21 + 4 + controllo 40. Il 2 è la **mezza interlinea sopra
la label**, che è `inline-block` dentro un blocco con `line-height: 24`: sta sulla colonna, non
sul campo.

**Il pavimento non funziona qui.** Per passare da **una** colonna a sm a **tre** a md servirebbe
un pavimento sopra 246 `(516−24)/2` e sotto 216 `(696−48)/3` insieme: finestra vuota. Serve una
variabile per modo, `page/body-column/md-4` (351 · 516 · 216 · 296 · 356 · 416). Il pavimento
va bene solo quando il salto è da una a **due** colonne.

## Fascia 3 — l'elenco per mese

`row.gap-6` (**48** fra i mesi) con due gruppi `row.gap-4` (**24**): intestazione + card.
Le card sono `comp-card-simple-text` `elevation=none, margin=none`, a larghezza di riga.

Anatomia della card, verificata al centesimo a 1024:
`16 + meta 24 + 16 + titolo + 16 + abstract + 16 + CTA 38 + 32`
dove il 32 finale è il `mb-3` del `.card-wrap` dentro il `.card-footer` più i 16 di padding.

## Quattro difetti di componente, trovati e corretti

1. **Lo slot del tag teneva le pillole in `ABSOLUTE`** sulle quattro varianti `elevation=none`:
   lo slot restava 44×33 (misura vecchia) e la `meta` faceva **33** invece di 24. Rimesse in
   flusso. Sulle due `elevation=default` erano già `AUTO`, ed è per questo che le card di
   `foglia-educazione-finanziaria` tornavano e queste no.
2. **Lo stesso slot aveva padding 16 su due varianti su tre.** Azzerato.
3. **L'abstract aveva `maxLines: 5` con troncamento.** Nel kit **non c'è un solo `line-clamp`**
   in tutto il CSS: a 351 l'abstract della prima card fa **8** righe e Figma ne mostrava 5.
   Tolto: sugli altri 59 frame non si è mosso niente (nessun'altra card supera le 5 righe).
4. **Il footer della card era solo in colonna.** Il kit ha due forme: `d-flex flex-column gap-2`
   (fef, caroselli) e `d-flex flex-row flex-wrap gap-2 gap-sm-4` (qui). Nuovo asse
   **`cta-direction = vertical | horizontal`**, sei varianti, con lo stacco in riga legato a
   `comp-card/cta-row-gap` (8 a xs, 24 da sm).

## Collaudo (18/09)

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| fascia 1 | **0** | **0** | **0** | **0** | **0** | **0** |
| fascia 2 | **0** | **0** | **0** | **0** | **0** | **0** |
| fascia 3 | −2,88 | −2,13 | −1,94 | −1,75 | −1,56 | −1,38 |
| **pagina** | −3,47 | −2,31 | −1,73 | −1,55 | −1,36 | −1,17 |

Lo scarto della fascia 3 è l'interlinea in percentuale dentro i componenti: due intestazioni
a −0,41 e gli abstract delle card.
