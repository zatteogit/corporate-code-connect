# Famiglia timeline — kit ⇄ `mod-v-steps`

Kit: `.timeline > ul.timeline-tree > li.row > div.col-12.col-md-6.tl-element.tl-left|tl-right`,
una card `card-simple-evento-01` per riga, alternate. 3 blocchi in 1 pagina
(`sub-investitori`) più la vetrina `docs/ui-timeline.shtml`, che mostra **la stessa
composizione** (sei righe, la stessa card): niente immagini, niente paragrafo.

Figma: `mod-v-steps` (`7127:15808`) → `.atom-v-steps` (`4838:141375`) →
`.atom-v-steps-indicator` (`4822:122174`).

## Quello che il kit dichiara (DOM renderizzato, `scratchpad/famiglie/timeline-interni.tsv`)

- **la traccia è un background, non un bordo**: `.timeline { background: linear-gradient(#03338F,#03338F) no-repeat 0/2px 100% }`,
  e da md `… center/2px 100%`. Quindi 2px, a sinistra sotto md, centrata da md su.
- **il pallino è un `::before` di `.tl-element`**, e misurato sul DOM è **12×12**
  (`border: 6.5px` su `content:" "` che collassa a 0, `box-sizing: border-box` →
  12), `border-radius: 50%`, `top: -6px`, e in orizzontale `left: 7px` a xs,
  `left: -6px` / `right: -6px` da md: in tutti i casi **centrato sulla traccia**.
- **le colonne valgono metà riga esatta** (`col-md-6`), e la card è
  `larghezza/2 − 14`: 12 di gutter della colonna + 2 di `.card { margin-left: 2px }`.
  Misurato: 454 a 1024 (936/2 − 14), 334 a 768 (696/2 − 14), 334 a 360 (336 − 2).
- **il contenuto è rientrato di 16** (`.card-body`/`.card-footer` padding 16) e il
  passo fra i blocchi è 16 (`mb-3` fra data e titolo, 8+8 fra titolo e CTA).
- **il blocco di testo è alto 204** a una colonna da 334: 16 + 24 + 16 + 78 + 16 + 38 + 16.
  A 1024 il titolo sta in due righe (52) e il blocco è 178.
- **la data non è alta 22.4 ma 24**: `.card .card-date` dichiara `line-height: 1.4`
  (→ 22.4) ma il `div` che la porta ha lo strut della card (16/150% = 24) e **vince**.
  Si modella il valore usato: `body/body-small` (16/150%), grigio `#5d5e61`.
- **il titolo è `heading/heading-4`**: `.card-title.h4.fw-medium` = 20/26 Medium, esatto.
- **la card è alta 176, non 204**: `.timeline .tl-element .card .card-body { margin-top: -1.75rem }`
  alza il contenuto di 28. Il passo di riga è 200 = 176 + 24 (`mb-4`), quindi
  **due blocchi consecutivi si sovrappongono di 4px** (204 − 200), e il primo
  sborda 28px **sopra** l'albero.
- **niente JS, niente stati**: 0 occorrenze di `timeline`/`tl-element` in `core.js`;
  nel CSS 18 righe, nessuna regola di stato. Il pallino ha un colore solo.

## Quello che Figma aveva

| | Figma prima | kit | esito |
|---|---|---|---|
| traccia | colonna in flusso da 28 con gap 16 a destra e a sinistra | 2px, fuori flusso | colonna rifatta: traccia assoluta da 2px, gap 0 |
| colore traccia | `atom-icon/active` = **#4270e4** | **#03338f** | portata a `atom-icon/default` (#03338f) |
| pallino | 12×12 in flusso, centro a 10 dal bordo | 12×12, `top: -6` | assoluto a `(-5, -6)` sulla traccia |
| card | `(riga − 60)/2` = 329.5 su 719 | `riga/2 − 14` = 345.5 | esatta |
| rientro del contenuto | 8 | 16 | 16 |
| data | **assente** | 16/150% grigio | aggiunta, `body/body-small` + `comp-card/text/lighter` |
| titolo | `label/caption` 16/125% = 20 | `heading/heading-4` 20/130% = 26 | corretto |
| `has-image`, `has-p` | accesi per difetto | mai usati nella timeline | spenti per difetto (restano facoltativi, §4.5.8.13) |
| testo modificabile | solo `p` | — | aggiunte `date#`, `title#`, `has-date#` |
| passo della pila | 0 (= altezza del blocco) | 200 su blocco 204 | `itemSpacing: -4` su `mod-v-steps` |
| `v-position` (top/mid/last) | `last` rompeva la traccia e portava un residuo invisibile 85×2 | traccia continua, sempre | residuo rimosso; la proprietà resta ma non rende niente |
| `status` (default/active) | `active` dipinge il pallino #4270e4 | un colore solo | resta, senza ancora nel kit |

## Verifica (chiamata separata, istanza in un frame col modo `Layout` appuntato)

| modo | larghezza | albero | passo | card | titolo | traccia |
|---|---|---|---|---|---|---|
| xs | 336 | 1204 *(kit 1200)* | **200** ✓ | **334@2** ✓ | **78** ✓ | **@0** ✓ |
| sm | 696 | 1048 | 174 | 694@2 | 52 | @0 |
| md | 696 | 1204 *(kit 1200)* | **200** ✓ | **334@362** ✓ | **78** ✓ | **@347** ✓ |
| lg | 936 | 1048 *(kit 1044)* | **174** ✓ | **454@482** ✓ | **52** ✓ | **@467** ✓ |
| xl | 1076 | 1048 | 174 | 524@552 | 52 | @537 |
| xxl | 1296 | 1048 | 174 | 634@662 | 52 | @647 |

Il pallino è a `(462, 22)` a 936 e a `(-5, 22)` a 336, contro `(462, 22)` e `(-5, 22)`
del kit: coincide. Il bottone è 121 contro i 149.5 del kit perché l'etichetta è più
corta, ma **il bordo destro combacia** nelle varianti a sinistra (440 contro 440):
non è uno scostamento di geometria.

## Residui nominati

1. **L'albero è 4px più alto** (1204 contro 1200 a sei step; 1048 contro 1044).
   Nel kit l'ultimo blocco sborda 4px **dentro** il margine finale e l'albero lo taglia;
   in Figma l'ultimo blocco è intero. Si chiuderebbe solo con un'altezza fissa.
2. **Il contenuto sta 28px più in basso rispetto alla scatola dell'albero.**
   Nel kit il primo blocco sborda 28px sopra `.timeline` (`margin-top: -1.75rem`).
   **Figma non può far sbordare il contenuto sopra il bordo di un auto-layout**:
   `paddingTop` negativo è rifiutato (`Number must be greater than or equal to 0`) e
   l'`itemSpacing` negativo viene troncato alla dimensione del figlio adiacente
   (provato: `0.01 + 204` con gap `-28` resta 228). Traccia, pallino e testo sono
   spostati **insieme**, quindi la geometria interna è esatta: cambia solo dove cade
   il bordo della scatola. Da recuperare in fase 3 con un offset sul frame di pagina.
3. La traccia di un singolo step è **0.375px più corta** del passo (173.625 contro 174):
   Figma tiene gli scostamenti di `STRETCH` in proporzione, non in assoluto. Gli
   step si sovrappongono di 24, quindi non si apre nessun varco: si vede solo
   sulla coda dell'ultimo.

## Ancore mancanti (decisione aperta, → CODA.md)

`v-position` (3 valori) e `status` (2 valori) non hanno ancora nel kit: né CSS, né
markup, né JS, né stati dinamici, né commenti HTML, e la descrizione del componente
non li documenta. Renderli non cambia nulla di ciò che il kit disegna. Toglierli
vuol dire ripuntare 13 istanze (`swapComponent`) e cancellare il set: è una mossa
da decidere, non da fare di straforo.
