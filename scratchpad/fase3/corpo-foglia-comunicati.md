# `foglia-comunicati`, fascia 2 — anatomia misurata (18/09)

Il corpo del comunicato è **una riga con quattro colonne impilate**, senza stacco fra loro:
ognuna è una `section` interna e porta il proprio margine sotto (32 a xs/sm, 48 da md).

```
section > container > row > col-12 > row
  ├ colA  col-12 offset-xl-1 col-xl-10   intestazione + prosa
  ├ colB  col-12                          figure.figure-table (a tutta riga, non stringe da xl)
  ├ colC  col-12 offset-xl-1 col-xl-10   h2.h5 + figure con blockquote
  └ colD  col-12 offset-xl-1 col-xl-10   sei blocchi .content.fs-base
```

## Numeri (kit, misurati sul DOM)

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **fascia** | 5237,9531 | 4201,5625 | 3558,2188 | 3106,5469 | 3106,5469 | 3059,6719 |
| colA | 2387,1875 | 1796,6563 | 1459,1875 | 1257,6875 | 1257,6875 | 1232,5 |
| colB | 1011,3438 | 892,2813 | 755,2031 | 603,8281 | 603,8281 | 582,1406 |
| colC | 457,8438 | 367,8438 | 303,0469 | 273,0469 | 273,0469 | 273,0469 |
| colD | 1381,5781 | 1144,7813 | 1040,7813 | 971,9844 | 971,9844 | 971,9844 |
| larghezza di contenuto (A · C · D) | 351 | 516 | 696 | 936 | **926** | **1076** |
| larghezza di contenuto (B) | 351 | 516 | 696 | 936 | **1116** | **1296** |

Da xl la colonna a 10 con `offset-xl-1` è **più stretta** della riga: 926 e 1076 contro 1116 e
1296. La colonna della tabella resta a tutta riga.

## colA — intestazione e prosa

`.content-heading.separator` = **24** di padding (dentro cui sta la barretta gialla) più un
`.d-flex.flex-column` con tre righe che **cambiano ordine a md**:

| | sotto md | da md |
|---|---|---|
| ordine | caption · h1 · share | caption · share · h1 |
| h1 | `mt-2` = 8 | `mt-md-3` = 16 |
| share | `mt-3` = 16, vale **54** | `mt-md-n5` = −32, vale **6** |

La caption ha 4 di `margin-bottom`, l'h1 4 di `mb-1`. Intestazione: 259,625 · 223,2188 ·
146,8125 · 146,8125 · 146,8125 · 146,8125.

Poi **24** e la prosa: `.content` con un capoverso, 24, `.content` con dieci capoversi (riga
25,1875, stacco 24 a xs/sm e 20 da md — è il `margin-top` del `p`).

## colB — la tabella

`figure.figure-table` con `margin-bottom: 1rem` (**16**), dentro:

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| figcaption (+8) | 54,7812 | 54,7812 | 31,3906 | 31,3906 | 31,3906 | 31,3906 |
| `.figure-description` | 81 | 62 | 62 | 27 | 27 | 27 |
| stacco (`margin-top` della `.table-wrap`) | 16 | 16 | 16 | 16 | 16 | 16 |
| `.table-wrap` | 529 | 502 | 394 | 313 | 313 | 313 |
| `.figure-extra` | 282,5625 | 217,5 | 195,8125 | 152,4375 | 152,4375 | 130,75 |

La tabella è `1 + n × 52` e la cella è `padding 12 + interlinea 27 + padding 12 + 1 bordo`.
A 375 la tabella è **445,1875** dentro una colonna di 351: sborda e scorre
(`.table-wrap.table-responsive`), e in Figma è un frame che ritaglia.

Le colonne non sono uguali (`table-layout: auto`), quindi servono **due main dedicate** con le
quattro celle `FIXED` legate a quattro variabili per modo:

| token | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| `page/figure-table/col-1` | 123,8906 | 160,8281 | 254,75 | 375,4063 | 447,6719 | 519,9531 |
| `page/figure-table/col-2` | 106,7656 | 114,2813 | 133,4063 | 161,4531 | 192,5313 | 223,6094 |
| `page/figure-table/col-3` | 106,7656 | 114,875 | 135,4844 | 165,3594 | 197,1875 | 229,0313 |
| `page/figure-table/col-4` | 106,7656 | 125,0156 | 171,3594 | 232,7813 | 277,6094 | 322,4063 |

Righe da **53** con `itemSpacing: -1`: le sei righe chiudono a 529 · 502 · 394 · 313 · 313 · 313,
esatte a tutte e sei le tele.

## colC — la citazione

`.content-heading` (h2.h5, 20,7969 per riga) + 8, poi **24** (il gutter `g-4`), poi
`.content` con 24 sopra, la `figure` e 16 sotto. La figure è quella di `foglia-manager`:
`padding-left` 48, icona assoluta da 17,6, blockquote a 20 / Light Italic / riga 30, e la
`figcaption` come line box da 26,25 attorno al `cite` da 21.

## colD — le note

Sei `.content.fs-base` con **24** di stacco. Dal secondo in poi l'`h3` porta
`padding-top: 1rem` (`.content + .content h3`): 20,7969 il primo, 36,7969 gli altri. Il `p` ha
20 di `margin-top`, gli `span.d-block` no. L'elenco finale è una `ul` con `padding-left: 24`,
`li` a riga 24 e **8 sotto ognuno** (l'ultimo compreso): 296 da lg in su.

## Collaudo

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| colA | +2,81 | +3,34 | +3,81 | +5,31 | +5,31 | +5,50 |
| colB | +2,66 | +1,72 | +1,80 | +1,17 | +1,17 | +0,86 |
| colC | +0,41 | +0,41 | +0,20 | +0,20 | +0,20 | +0,20 |
| colD | +1,42 | +1,22 | +1,22 | +1,02 | +1,02 | +1,02 |
| **fascia** | **+7,30** | **+6,69** | **+7,03** | **+7,70** | **+7,70** | **+7,58** |
| **pagina** | **+6,48** | **+5,88** | **+7,23** | **+7,91** | **+7,91** | **+7,78** |

Tutto lo scarto è l'arrotondamento per eccesso della scatola di un TEXT: dieci capoversi di
prosa, cinque titoli h5, una figcaption. Nessun addendo sbagliato: la tabella chiude esatta a
tutte e sei le tele, e così la `ul` del calendario.
