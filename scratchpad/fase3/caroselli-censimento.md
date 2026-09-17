# Caroselli del kit: censimento per famiglia (17/09)

Tredici fasce di carosello su sei include diversi, in sei pagine. Più una gallery.

| pagina | fascia | sezione | include | geometria | slidesPerView | slide |
|---|---|---|---|---|---|---|
| index | 2 | (section-bg bg-neutral) | **00** | track-inset | 1·2·3·4 | 351·516·336·296·292,66·251 |
| index | 3 | swiper001 | **01** | track-full | 1·2·3·3 | 351·516·336·296·356·416 |
| index | 5 | swiper002 | **02** | track-full | 1·2·3·4 | 351·516·336·296·356·306 |
| index | 7 | swiper003 | **03a** | track-full | 1·2·3·4 | 351·516·336·296·356·306 |
| index | 8 | swiper004 | **04a** | track-full | 1·2·2·2 | 351·516·336·456·546·636 |
| sub-investitori | 2 | swiper005 | **05a** | track-inset | 1·2·3·3 | 351·516·336·296·292,66·342,66 |
| sub-investitori | 4 | swiper004 | **04b** | track-full | 1·2·2·2 | 351·516·336·456·546·636 |
| sub-investitori | 6 | swiper003 | **03a** | track-full | 1·2·3·4 | 351·516·336·296·356·306 |
| sub-sostenibilita | 2 | swiper005 | **05b** | track-inset | 1·2·3·3 | 351·516·336·296·292,66·342,66 |
| sub-sostenibilita | 4 | swiper006 | **06** | track-inset | 1·2·3·3 | 351·516·336·296·292,66·342,66 |
| foglia-comunicati | 3 | swiper003 | **03b** | track-full | 1·2·3·4 | 351·516·336·296·356·306 |
| foglia-customerexp | 10 | swiper005 | **05c** | track-inset | 1·2·3·3 | 351·516·336·296·292,66·342,66 |
| foglia-educazione-finanziaria | 4 | swiper001 | **01** | track-full | 1·2·3·3 | 351·516·336·296·356·416 |
| foglia-educazione-finanziaria | 3 | swiper-gallery001 | gallery | (a parte) | — | — |

## Le due geometrie di traccia

La `.swiper` non è larga uguale in tutti i caroselli:

| geometria | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **full** | 375 @0 | 564 @90 | 744 @45 | 984 @20 | 1164 @58 | 1344 @288 |
| **inset** | 375 @0 | 564 @90 | 744 @45 | 984 @20 | **974 @153** | **1124 @398** |

«full» sborda di 12 (xs) o 24 (da sm) oltre il box di contenuto; «inset» da xl **rientra** di 71
e 86 per lasciare fuori le frecce. Fino a lg le due coincidono.

## La formula

    slide = (traccia − 48 − 24·(n−1)) / n        con n = slidesPerView di quel modo

A xs il padding della `.swiper` è **12** per lato, non 24: `(375 − 24) / 1 = 351`.
I breakpoint Swiper sono **768 · 992 · 1400**, quindi a xl si vedono ancora 3 slide: il
profilo «1·2·3·4» in Figma è `[1, 1, 2, 3, 3, 4]`.

## Le cinque combinazioni in uso, e i token

| geometria × profilo | token | usato da |
|---|---|---|
| full × 1-2-3-4 | `mod-cardset/carousel/slide-width/track-full/1-2-3-4` | 02 · 03a · 03b |
| full × 1-2-3-3 | `…/track-full/1-2-3-3` | 01 |
| full × 1-2-2-2 | `…/track-full/1-2-2-2` | 04a · 04b |
| inset × 1-2-3-4 | `…/track-inset/1-2-3-4` | 00 |
| inset × 1-2-3-3 | `…/track-inset/1-2-3-3` | 05a · 05b · 05c · 06 |

Più `mod-cardset/carousel/track-width/{full,inset}` per la traccia dipinta (`bg-wrap`).

## Le intestazioni, lette dall'altezza

`comp-intestazione-fascia` con la `.separator`: 24 di padding + (caption 20 + 4) + h2 a righe
di 36,41 (28px / 130%).

| altezza | composizione | fasce |
|---|---|---|
| 44 | caption sola, senza titolo | 05c |
| 60,41 | h2 su 1 riga, senza caption | 00 · 04a · 04b · gallery |
| 84,41 | caption + h2 su 1 riga | 05b · 06 · 01(lg+) · 02(lg+) · 03a(md+) · 03b(md+) |
| 96,81 | h2 su 2 righe, senza caption | 05a (da sm) |
| 120,81 | caption + h2 su 2 righe | 01(sm,md) · 02(sm,md) · 03a(xs,sm) · 03b(xs,sm) |
| 133,22 | h2 su 3 righe, senza caption | 05a (xs) |
| 157,22 | caption + h2 su 3 righe | 01(xs) · 02(xs) |

## Altezze di slide misurate (la parte che dipende dal contenuto)

| include | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| 00 | 183,2 | 183,2 | 183,2 | 183,2 | 207,2 | 207,2 |
| 01 | 375,94 | 468,81 | 418,69 | 396,17 | 378,75 | 412,53 |
| 02 | 526,5 | 534 | 504 | 444 | 534 | 459 |
| 03a | 224 | 198 | 224 | 224 | 224 | 224 |
| 03b | 224 | 198 | 224 | 224 | 224 | 224 |
| 04a | 660 | 582 | 660 | 582 | 582 | 406 |
| 04b | 660 | 582 | 660 | 582 | 582 | 406 |
| 05a | 183,2 | 183,2 | 183,2 | 183,2 | 207,2 | 183,2 |
| 05b | 171,22 | 171,22 | 196,41 | 196,41 | 196,41 | 171,22 |
| 05c | 309,56 | 402,44 | 301,12 | 278,61 | 276,72 | 304,88 |
| 06 | 244,41 | 220,41 | 244,41 | 244,41 | 244,41 | 244,41 |

**00 e 05a usano la stessa card** (`card-icon`, 183,2): cambia solo il profilo di
`slidesPerView` e l'intestazione. **03a e 03b hanno la stessa slide**: cambia il contenitore,
perché 03b sta in una `section-bg` che aggiunge 40 (xs) o 72 (da md) di padding.

**Da guardare:** il carosello **06** da lg non scorre più, diventa una griglia — la `.swiper`
è alta 829,22 = 3 righe di 244,41 con 48 di gap. E **04a/04b** hanno la slide-griglia
(CODA 4.40).
