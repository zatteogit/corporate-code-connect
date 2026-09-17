# Famiglia gallery — kit ⇄ `mod-gallery` + `.atom-thumbnail`

Kit: `section.swiper-container.swiper-media-gallery` → `dist/includes/object/swiper-gallery-01.html`,
cioè `.swiper.swiper-preview.card-set` (slide = `.ratio.ratio-16x9.rounded-3.bg-neutral`
+ `span.d-block.text-center.mt-4`) e `.d-none.d-md-flex.swiper.swiper-thumbs`.
1 blocco in `foglia-educazione-finanziaria` + 1 provino di vetrina
(`docs/includes/code/code-html-ui-carousel-swiper-gallery.html`).

Figma: `mod-gallery` (`4362:186709`) e `.atom-thumbnail` (`4829:123025`, 18 istanze,
tutte su Componenti). I controlli e le miniature in fila stanno in
`.atom-card-carousel-controls` (`has-thumbs=true`), già chiuso con la famiglia caroselli.

## Trappola: il CSS della gallery non è in `core.css`

`grep swiper-media-gallery core.css` → **zero**. Le regole stanno in
`dist/assets/vendor/swiper/css/swiper-corporate.css`:

```
.swiper-media-gallery .swiper-preview .swiper-slide .ratio { background-color: #f3f3f3 }
.swiper-thumbs .swiper-slide                { padding: 4px }
.swiper-thumbs .swiper-slide:hover          { cursor: pointer }
.swiper-thumbs .swiper-slide.swiper-slide-thumb-active { padding: 2px; border: 2px solid #0047bb;
                                                         border-radius: 1.25rem }
@media md { .swiper.swiper-preview { padding-top: .5rem } }
@media xl { .swiper.swiper-preview { padding-top: 1.5rem } }
```

E il valore dichiarato lì **non è quello che si vede**: la regola mette `#f3f3f3`
sullo sfondo del `.ratio`, ma sul DOM il riquadro è **#f5f5f7**, perché la classe
`bg-neutral` sul `.ratio` vince. Un altro caso di «verità = DOM renderizzato».

## Misure del kit (1024)

| | valore |
|---|---|
| `.swiper-preview` | padding **8**/24/24/24 (padding-top 8 da md, 24 da xl), margin-bottom 24 |
| slide | 608×**390** = ratio 342 + **24** (`mt-4`) + didascalia **24** |
| `.ratio.ratio-16x9` | 16:9 esatto, raggio **16** (`rounded-3`), sfondo **#f5f5f7** |
| didascalia | 16/24, centrata, larghezza a contenuto (il genitore è `align-items: center`) |
| `.swiper-thumbs` | padding 24, margin-bottom 24; **assente sotto md** (`d-none d-md-flex`) |
| miniatura | riquadro 84.66×51.11, immagine 76.66×43.11 (16:9), raggio **16** |
| miniatura attiva | padding **2** + `border: 2px #0047bb` + raggio **20** |
| miniatura inattiva | padding **4**, nessun bordo |

Il punto: **il riquadro esterno della miniatura è lo stesso nei due stati** —
immagine + 8 — perché 4+4 di padding e 2+2 di padding più 2+2 di bordo fanno
sempre 8. È il modo del kit per non far saltare la fila quando cambia la selezione.

## Quello che si è fatto

| | Figma prima | kit | esito |
|---|---|---|---|
| raggio della miniatura | 8 dentro e fuori | 20 fuori, **16** dentro | corretti |
| padding della miniatura inattiva | 2 | **4** | corretto |
| bordo nel layout | `strokesIncludedInLayout: false` → riquadro = img + 4 | riquadro = img + **8** | incluso; ora i tre stati fanno **195.5 × 113.47** con l'immagine 187.5 × 105.47 |
| colore del bordo attivo | fill diretto | #0047bb | nuova `Theme/atom-thumbnail/border/active` |
| sfondo del `.ratio` | nessuno | **#f5f5f7** | legato a `body/background/neutral` |
| didascalia della slide | `atom-text-block-element p-type=note`, alta **17**, con padding 32 ai lati | `span` 16/150% centrato, alto **24**, senza padding | sostituita con un TEXT `body/body-small` centrato: slide 926 → **568.88** = 520.88 + 24 + 24, la stessa formula del kit |

## Residui nominati

1. **Il ritmo verticale fra anteprima e miniature** è 32 in Figma (gap del `col`) e
   24+24+24 nel kit (padding inferiore dell'anteprima, suo margine, padding
   superiore della striscia). Le miniature in fila stanno dentro
   `.atom-card-carousel-controls`, già chiuso sui numeri del carosello: allinearlo
   alla gallery vuol dire toccare un atomo condiviso. → CODA.md
2. **Il bottone sovrapposto alla slide** (`comp-standard-button` con l'icona
   `video-library`, 56×46, assoluto) non ha ancora: l'include del kit ha soltanto
   il `.ratio`, l'immagine e la didascalia. La descrizione del modulo dice «foto o
   video», quindi è plausibile per gli elementi video, ma il kit non lo mostra.
3. **`state=hover` della miniatura non ha ancora**: nel kit l'hover cambia solo il
   cursore (`cursor: pointer`), non la resa.
4. Le miniature del kit sono dimensionate da Swiper (`slidesPerView`), non dal
   design: 84.66 a 1024 è un valore calcolato. In Figma la misura è di esempio.
