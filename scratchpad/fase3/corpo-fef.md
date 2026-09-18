# Fascia 2 di `foglia-educazione-finanziaria` — anatomia misurata e composta (18/09)

Una fascia sola, ma grossa: il rail più **cinque** `section` dentro la colonna a 8.

```
section > container > row > col-12 > row.gx-lg-6        ← NON reverse: il rail è a sinistra da lg
  ├ col-12 col-lg-4 > .align-self-start.mb-4 > .contextual-wrap
  │     (flex-column, flex-lg-column-REVERSE, gap-2 / gap-lg-4)
  │     ├ .contextual-object.contextual-menu-items   (71 sotto lg · 482 da lg)
  │     └ .contextual-object.contextual-share        (127 sempre)
  └ col-12 col-lg-8 > cinque section
        1. content-heading + .content (p · ul · p · p) + .btn-container
        2. quattro card-simple-comunicato-01 (col-12 col-md-6)
        3. content-heading centrata + .card-set.same-height (4 reactive) + .btn-container
        4. content-evidence-02  → mod-lancio right-content=cards
        5. swiper-media-gallery: content-heading centrata + gallery con provini
```

## Numeri della fascia

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **fascia** | 5298,4063 | 5362,8438 | 3907,1719 | 3711,8281 | 3620,6094 | 3666,1719 |
| rail (`.contextual-wrap`) | 206 | 206 | 206 | 633 | 633 | 633 |
| colonna a 8 | 5068,4063 | 5132,8438 | 3677,1719 | 3711,8281 | 3620,6094 | 3666,1719 |
| section 1 | 1059,625 | 858,125 | 645,4063 | 746,1563 | 645,4063 | 544,6563 |
| section 2 | 968 | 864 | 472 | 472 | 472 | 472 |
| section 3 | 1613,4063 | 1992,9063 | 1039,7813 | 1006,25 | 971,4063 | 1038,9688 |
| section 4 | 685,5313 | 583,1563 | 386,7188 | 411,9063 | 361,5313 | 361,5313 |
| section 5 | 525,8438 | 618,6563 | 773,2656 | 715,5156 | 810,2656 | 889,0156 |

- **Sotto lg** la fascia è `rail + 24 (mb-4) + colonna a 8`. **Da lg** è `max(rail + 24, colonna a 8)`, e vince sempre la colonna.
- Il rail **è `mod-contextual` con `has-text=false`**: 206 (variante xs) e 633 (variante lg), esatti. L'istanza va a `FILL`, così la variante `FIXED` a 280 non morde (chiude la coda della CODA 4.104).

## Gli stacchi fra le cinque section

Ogni `section` dichiara `margin-bottom` **96** (48 a xs/sm) tranne l'ultima, che ne dichiara **48** (32).
Ma le section 3, 4 e 5 hanno una `.row g-4` **direttamente** dentro `.section-wrap`: il suo
`margin-top: -24` **collassa attraverso** la section e le alza di 24. Quindi:

- gli stacchi **resi** sono **96 · 72 · 72 · 72** (da md) e **64 · 40 · 40 · 40** (xs/sm), più 48 (32) in coda;
- e le section 3, 4 e 5 hanno 24 di **padding in testa** che la section 1 non ha (la sua `g-4` è
  annidata in un `col-12`, quindi il margine negativo si annulla col gutter della prima colonna).

Modello in Figma: colonna a 8 in verticale con `itemSpacing` **72** (40 a xs/sm), `paddingBottom`
48 (32), `paddingBottom` 24 sulla section 1 e `paddingTop` 24 sulle section 3, 4 e 5.

## Dentro la section 1

`.content` = p + 24 + ul + 24 + p + 24 + p. Il `ul` ha `padding-left` **24** e ogni `li` ha
**4 sopra e 4 sotto** (fra due voci fanno 8). Righe del paragrafo (25,1875 ciascuna):
**8 · 6 · 4 · 5 · 4 · 3**; righe delle tre voci: 1/3/3 · 1/2/2 · 1/2/1 · 1/2/2 · 1/2/1 · 1/1/1.

## Dentro la section 3

`.card-set.same-height` **equalizza davvero**, ma solo da md, dove la riga è `row-cols-md-2` e le
due colonne si stirano: a 834 tutte e quattro fanno 418,6875, a 1024 393,9219. A xs e sm la riga è
`row-cols-1` e ogni card tiene la propria altezza (375,9375 la `-01`, 309,5625 la `-02`).
In Figma: due righe orizzontali, la card `-01` a `HUG` in altezza e la `-02` a `FILL`.

E lo stacco intestazione → card è **48**, non 24: sono due gutter (quello della colonna
`.card-set` più quello della riga interna).

## `mod-gallery`, corretta il 18/09

Il modulo dava intestazione propria + slide + controlli. Ora ha, come il kit:

- la **scatola `.swiper.swiper-preview`**, modellata come solo padding verticale (nel kit è
  larga `riga + 48` e sborda di 24 per lato, ma non ha sfondo, quindi l'overflow non si vede):
  sopra **24 · 24 · 8 · 8 · 24 · 24** (`mod-gallery/preview-padding-top`; il kit dichiara
  1.5rem, passa a .5rem da 768 e torna a 1.5rem da 1200, `swiper-corporate.css:158` e `:182`),
  sotto **24** (il `margin-bottom` della swiper);
- la **striscia dei provini** (`has-thumbs`, spenta sotto md come nel kit): sei provini a
  `FILL` con `spaceBetween` **20** e padding 24 sopra e sotto. Il provino è
  `(contenuto − 100) / 6`, il `.ratio` è provino − 8 (padding 4) e l'altezza è `ratio × 9/16`;
- i **controlli con le frecce**: bastava accendere `has-carousel-controls` sull'atomo, che ha
  già la variante `breakpoint=xs` da **100** legata a variabile — 38 da md, 100 sotto.

I gap del modulo sono passati da 32 a **24**, che è quello che il kit rende fra intestazione,
swiper, provini e controlli.

## Lo stacco intestazione → griglia non è costante

Misurato sulla section 3 alle sei tele: **24 · 32 · 32 · 48 · 48 · 48**. Sta in
`page/card-set/heading-gap-extra` (0 · 8 · 8 · 24 · 24 · 24) sopra i 24 di base. Lo stacco
griglia → CTA invece è 24 ovunque.

## Collaudo (18/09), sei tele

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| **fascia** | −1,22 | +0,41 | −1,30 | −2,20 | −0,73 | **−0,05** |
| section 1 | +2,38 | +3,88 | +2,59 | +1,84 | +2,59 | +3,34 |
| section 2 | **0** | **0** | **0** | **0** | **0** | **0** |
| section 3 | −1,66 | −1,91 | −1,78 | −1,75 | −1,41 | −1,47 |
| section 4 | −1,53 | −1,16 | −1,72 | −1,91 | −1,53 | −1,53 |
| section 5 | −0,41 | −0,41 | −0,39 | −0,39 | −0,39 | −0,39 |
| **pagina** | −3,53 | −1,16 | −2,39 | −3,28 | −1,64 | −0,98 |

La section 1 è l'unica che sborda in più: è l'elenco (un arrotondamento per eccesso per voce)
più i tre paragrafi. Le altre perdono per l'interlinea in percentuale dentro i componenti.

## Vecchio collaudo a lg, prima della gallery


| section | Figma | kit | scarto | da cosa |
|---|---|---|---|---|
| 1 | 748 | 746,1563 | **+1,84** | l'elenco (tre TEXT arrotondati per eccesso) più i tre paragrafi |
| 2 | 472 | 472 | **0** | |
| 3 | 1004,50 | 1006,25 | **−1,75** | intestazione −0,41 e card in percentuale |
| 4 | 410 | 411,9063 | **−1,91** | intestazione −0,41 e paragrafo a 8 righe in percentuale |
| 5 | — | 715,5156 | — | segnaposto: v. sotto |
| **fascia** | **3710,0159** | **3711,8281** | **−1,81** | |

## Cosa resta: `mod-gallery` non combacia col kit

Il modulo dà intestazione propria (84) + slide (390) + controlli (38). Il kit ha, in più:

1. la **striscia dei provini** (`.swiper-thumbs`), che compare **da md**: 107,3594 · 99,11 ·
   110,3594 · 121,6094, sei provini 16:9 con `spaceBetween: 20` e `slidesPerView: 6`;
2. la **scatola della `.swiper`**, che è `riga + 48` di larghezza e aggiunge 32 o 48 in altezza
   sopra la slide (48 a 375 · 744 · 1280 · 1920, 32 a 834 · 1024);
3. i **controlli su due righe sotto md** (38 + 24 + 38 = **100**), come nei caroselli, e 38 da md.

Anatomia della section 5, verificata alle sei tele:
`24 + intestazione 60,4063 + 24 + swiper + 24 + provini + 24 + controlli`, con
swiper **293,4375 · 386,25 · 471,5 · 422 · 505,5 · 573**, provini **0 · 0 · 107,3594 · 99,1094 ·
110,3594 · 121,6094**, controlli **100 · 100 · 38 · 38 · 38 · 38**.
