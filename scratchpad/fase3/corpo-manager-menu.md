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
