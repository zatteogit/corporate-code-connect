# Corpo di `foglia-manager` e `menu` — anatomia misurata (18/09)

Le due pagine hanno **lo stesso corpo**, a meno di un blocco che in `foglia-manager` è
commentato nell'HTML e in `menu` no (il nome + ruolo sotto la foto). È per quello che a xxl
`menu` è 52 più alta.

## Struttura del kit

```
section > container > row > col-12 > row.flex-lg-row-reverse.gx-lg-6
  ├ col-12 col-lg-4                 ← il rail: sopra sotto lg, A DESTRA da lg (row-reverse)
  │   └ .align-self-start.mb-4
  │       └ .contextual-wrap  (flex-column, flex-lg-column-REVERSE, gap-2 / gap-lg-4)
  │           ├ .contextual-object.contextual-share       (39 · 63 da md)
  │           └ .contextual-object.d-none.d-lg-block      (0 sotto lg; foto 4:5 + 16)
  └ col-12 col-lg-8
      └ section > .section-wrap > row > col-12 > row
          ├ col-12.visually-hidden  (h2 «Biografia»)
          └ col-12: .content.lead + .content + .content (figure > blockquote)
```

## Numeri

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **fascia** | 1253,8125 | 928,6875 | 779,9375 | 773,3125 | 692,9375 | 627 |
| rail (`.contextual-wrap`) | 39 | 39 | 63 | 453 | 528 | 603 |
| rail, colonna (+ `mb-4`) | 63 | 63 | 87 | — | — | 627 |
| prosa (`section` interna) | 1158,8125 | 833,6875 | 644,9375 | 725,3125 | 644,9375 | 561,75 |
| prosa, colonna (+ margin) | 1190,8125 | 865,6875 | 692,9375 | 773,3125 | 692,9375 | — |

- **Sotto lg** la fascia è `rail-colonna + prosa-colonna`, **senza gap**: 63 + 1190,81 = 1253,81.
- **Da lg** è `max(rail, prosa)`: a lg e xl vince la prosa, **a xxl vince il rail** (627 contro 609,75).
- Il margine sotto la `section` interna è 32 a xs/sm e 48 da md (`main .section { margin-bottom }`).

### Larghezze di contenuto

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| rail | 351 | 516 | 696 | **280** | **340** | **400** |
| prosa | 351 | 516 | 696 | **608** | **728** | **848** |
| riga (somma + gutter 48) | 351 | 516 | 696 | 936 | 1116 | 1296 |

La riga è `page/row-content-width`, che esiste già. Il gutter è **48** (`gx-lg-6`), non 24:
per questo la colonna a 8 è 608 e non 616 come nel caso `g-4`.

### Il rail

- `.contextual-share` = un `<p>` da **39** (due `btn btn-icon btn-sm btn-link` da 38, larghi
  101,28 e 70,73, più **1** di `border-bottom`) e da md un `mb-md-4` di 24 → **63**.
- `.contextual-object.d-none.d-lg-block` = foto **4:5** (280×350 · 340×425 · 400×500) più 16 di
  `margin-bottom`; in `menu` segue il blocco nome + ruolo, in `foglia-manager` è commentato.
- wrap = share + 24 (`gap-lg-4`) + object: 63 + 24 + 366 = 453 a lg ✓

### La prosa

Tre blocchi, **24** di stacco fra loro, più **16** in coda (il `margin-bottom` della figure):

| blocco | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| `.content.lead` (20/140 % = 28) | 304 | 220 | 192 | 192 | 192 | 164 |
| `.content` (18/140 %) | 478,5625 | 327,4375 | 226,6875 | 277,0625 | 226,6875 | 201,5 |
| `.content` (figure blockquote) | 312,25 | 222,25 | 162,25 | 192,25 | 162,25 | 132,25 |

Verifica a 834: 192 + 24 + 226,6875 + 24 + 162,25 + 16 = **644,9375** ✓

### Il blockquote

`figure:has(.blockquote)`: `padding-left: 3rem` (**48**), icona di apertura come
`background-image` a `top left` grande **17,6**, testo **20 / Light Italic / 300 / 1.5**
(riga **30**). Dentro: `.blockquote` (n × 30) + **16** di `margin-bottom` + `.blockquote-footer`
(**26,25** = 17,5 × 1.5, colore #6C757D, senza il prefisso «— » che ha fuori dalla figure).

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| `.blockquote` (larghezza = colonna − 48) | 303 | 468 | 648 | 560 | 680 | 800 |
| `.blockquote` (altezza) | 270 | 180 | 120 | 150 | 120 | 90 |

## Cosa manca in Figma

1. **La share da 39.** Il kit ha **due** forme di `contextual-share`: questa (una riga di due
   bottoni-icona con un bordo sotto, 39) e quella di `foglia-educazione-finanziaria` (una
   colonna con le etichette, **127**). `.atom-contextual-share` è la seconda; la prima non c'è.
2. **`mod-contextual` non combacia con nessuna delle due al pixel**: il suo blocco `menu` è
   **578** dove il kit ne fa **482**, e la sua `share` (127) è quella di fef. Per `fef` la
   forma è giusta (`has-menu` + `has-share` = 482 + 24 + 127 = 633 nel kit), l'altezza no.
3. **Lo stile del blockquote a 20.** `body/body-quote` è **16**, e quello combacia col
   blockquote *dentro la card* (`class="blockquote card-text fs-base"`, due usi). Quello nella
   figure è **20**: serve uno stile in più.

---

## Composto (18/09) — dodici fasce

### Cosa mancava, e com'è finita

1. **La share da 39** non era una forma mancante: `.atom-contextual-share` conteneva già la
   riga da 39 col bordo sotto. Mancava la booleana **`has-caption`** (puntata sul frame
   `caption-wrap`, non sul TEXT). Il margine sotto è un override di istanza — nel kit è
   `my-4` (24 sempre) in fef e `mb-md-4` (0 sotto md, 24 da md) in manager e menu: due classi
   diverse, non un token responsive.
2. **`mod-contextual`**: la lista del blocco `menu` era di **11** voci segnaposto contro le
   **9** del kit. Portata a 9 → il blocco fa **482** e la variante lg con `has-text=false`
   fa **633**, come il kit. I due modi `Layout` appuntati sono stati slegati e le altezze
   non si sono mosse: niente dentro consumava `Layout`. Resta aperto il `FIXED` a 280 della
   variante (v. CODA 4.104), che serve alla fascia di `fef`.
3. **Gli stili della citazione**: `body/lead-quote` (20 / Light Italic / 150 % → riga **30**
   esatta), `body/lead-quote-footer` (17,5 / 150 %) e `body/lead-quote-cite`
   (14 / **Bold** / 150 % → riga **21** esatta). L'icona di apertura è
   `generic/icon-blockquote.svg`, ricreata come vettore e legata a `colors/primary/30`.

### Struttura in Figma

```
fascia (VERTICAL, FILL/HUG, centrata)
  row  (FIXED = page/row-content-width)
    │  da lg: HORIZONTAL, gap 48, prosa poi rail (il kit è flex-lg-row-reverse)
    │  sotto lg: VERTICAL, gap 0, rail poi prosa
    ├ col-12 col-lg-8   FIXED = page/body-column/lg-8-gutter-48 · pad-bottom 32 (xs/sm) | 48 (da md)
    │   └ section > .section-wrap  (gap 24, pad-bottom 16)
    │       ├ .content.lead        gap 52 (24 di margine + una riga vuota da 28 per il <br />)
    │       ├ .content             un TEXT a 18, interlinea in PIXEL 25,1875
    │       └ figure.text-start    pad-left 48, icona assoluta a (0,0) da 17,6
    │           ├ blockquote       pad-bottom 16
    │           └ figcaption       pad 2,625 sopra e sotto attorno al cite
    └ col-12 col-lg-4   FIXED = page/body-column/lg-4-gutter-48 · pad-bottom 24 (mb-4)
        └ .contextual-wrap  gap 24
            ├ .contextual-object   spento sotto lg (d-none d-lg-block)
            │   ├ img-wrap         pad-bottom 16, foto 4:5 con rapporto bloccato, raggio corner/smooth
            │   └ .d-flex          gap 8 — nome + ruolo: acceso su menu, spento su foglia-manager
            └ .atom-contextual-share   has-caption=false, pad-bottom 0 (xs/sm) | 24 (da md)
```

Due variabili nuove di `Layout`, perché il gutter qui è **48** (`gx-lg-6`) e non 24:
`page/body-column/lg-4-gutter-48` (351 · 516 · 696 · 280 · 340 · 400) e
`page/body-column/lg-8-gutter-48` (351 · 516 · 696 · 608 · 728 · 848).

### Collaudo

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **foglia-manager** | +0,44 | +0,56 | +0,31 | +0,94 | +0,31 | **0** |
| **menu** | +0,44 | +0,56 | +0,31 | +0,94 | +0,31 | **0** |
| pagina, manager | +0,24 | +0,38 | +0,73 | +1,36 | +0,73 | +0,42 |
| pagina, menu | +0,24 | +0,38 | +0,73 | +1,36 | +0,73 | +0,42 |

Lo scarto è **solo** l'arrotondamento per eccesso della scatola del TEXT a 18 con interlinea
in pixel: 19 righe rendono 479 contro 478,5625, 11 righe 278 contro 277,0625. In percentuale
sarebbe stato −3,56 a xs (0,19 per riga x 19). A xxl entrambe chiudono a **zero**, perché lì
vince il rail — che è fatto di misure intere — e non la prosa.

### I numeri di `menu` (misurati, il rail ha 52 in più da lg)

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **fascia** | 1253,8125 | 928,6875 | 779,9375 | 773,3125 | 692,9375 | **679** |
| rail (`.contextual-wrap`) | 39 | 39 | 63 | 505 | 580 | 655 |
| rail, colonna (+ `mb-4`) | 63 | 63 | 87 | 529 | 604 | **679** |
| nome + ruolo (`.d-flex.gap-2`) | — | — | — | 52 | 52 | 52 |

Il blocco nome + ruolo è **52** a ogni tela: caption 20 (16/125 %, colore #5D5E61) + 8 di
`gap-2` + span 24 (16/150 %). Da lg è il rail a dettare l'altezza della fascia su `menu` a
xl e xxl? No: a lg e xl vince ancora la prosa (773,31 e 692,94 contro 529 e 604), a **xxl**
vince il rail (679 contro 609,75). Su `foglia-manager`, senza quel blocco, a xxl il rail fa
627 e vince comunque.
