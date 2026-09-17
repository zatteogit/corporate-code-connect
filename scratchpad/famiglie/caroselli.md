# Famiglia caroselli (Swiper) — kit ⇄ Figma, 17/09

La famiglia più pesante del kit: **233 occorrenze** di `swiper` in `dist`, e almeno un
carosello in **sei pagine su dieci** (index ne ha dieci). Misure:
`scratchpad/famiglie/carosello-kit.tsv` (index) e `carosello-provino.tsv` (vetrina).

## 1. La specifica non sta nel markup: sta nella config

Il markup è sempre lo stesso — `.swiper > .swiper-wrapper > .swiper-slide` — e quello che
cambia è il file `-opt` accanto, cioè le opzioni di Swiper. Estratte tutte:

| carosello | gap | base | 768 (md) | 992 (lg) | 1400 (xxl) |
|---|---|---|---|---|---|
| 00 | 24 | 1 | 2 | 3 | **4** (e un secondo carosello nello stesso file: 3) |
| 01 | 24 | 1 | 2 | 3 | 3 |
| 02 | 24 | 1 | 2 | 3 | **4** |
| 03 | 24 | 1 | 2 | 3 | **4** |
| 04 | 24 | 1 | 2 | **2** | **2** |
| 05 | 24 | 1 | 2 | 3 | 3 |
| 06 | 24 | 1 | 2 | 3 | 3 |

Quindi: **`spaceBetween: 24` sempre**, e una scala `1 → 2 → 3 → (3|4)`, con il solo `04`
fermo a 2 da md in su (le sue slide contengono una `row` con due `col-xxl-6`).

## 2. La geometria resa, misurata

Primo carosello di `index` (`swiper bg-track card-set`):

| larghezza | `.swiper` | slide | gap | per vista |
|---|---|---|---|---|
| 360 | 360 (x=0) | **336** | 24 | 1 |
| 1024 | 984 (x=20) | **296** | 24 | 3 |

A 1024 il conto è esatto: 296 × 3 + 24 × 2 = **936**, cioè il container; il `.swiper` è 984
perché ha **24 di padding** per lato e sborda di 12 rispetto al container (la traccia
dipinta `bg-track` è più larga del contenuto). La quarta slide sta a x=1004, cioè fuori:
**tre piene più l'occhiello**.

## 3. Che cosa ha Figma

Un solo set, `mod-cardset-carousel` (1338×781):

- fascia titolo (`comp-intestazione-fascia`), poi la traccia, poi i controlli;
- la traccia è uno **SLOT `cards`** con **gap 24** ✓ — lo `spaceBetween` del kit, già giusto;
- dentro, **quattro** `comp-card-portrait`: tre a 430 in `FILL` e una a 356 fissa, cioè
  *tre piene più l'occhiello* ✓ — la stessa lettura del kit;
- `bg-wrap` con `x/atom-cardset-bg`, che è la traccia dipinta ✓;
- la proprietà era la solita automatica «Property 1»: rinominata **`slides`**, valore `3`.

Quindi il carosello **non è sbagliato: è incompleto.** Ha un solo passo della scala
(3 per vista) dei quattro che il kit dichiara.

## 4. Il nodo da sciogliere è la decisione 4.10

Completare la famiglia vuol dire dare al modulo l'asse `slides` con i valori **1 · 2 · 3 ·
4** — cioè esattamente la decisione 4.10, «i moduli portano il breakpoint o no», nella sua
forma più concreta: qui l'asse non è una comodità di disegno, è **scritto nella config del
kit**, e senza non si può comporre nessuna delle sette pagine che aspettano.

Due strade:

1. **`slides=1|2|3|4`** sul modulo, e la pagina sceglie il valore giusto per la sua tela.
   Quattro varianti per ogni famiglia di carosello che si modella.
2. **`breakpoint=xs|md|lg|xxl`**, che dice la stessa cosa con un nome che si lega alle tele
   e ai modi di `Layout` già appuntati sugli atomi.

La seconda è coerente con quello che è già stato fatto sull'intro; la prima è più vicina a
come lo dichiara il kit. **Da decidere prima di costruire**, perché sono quattro varianti
per sette caroselli.

## 5. Aperto

1. Le sette famiglie del kit (00–06) non sono sette componenti diversi: cambiano per
   contenuto della slide (card, righe a due colonne, gallerie) e per traccia
   (`bg-track`, `bg-track-over`, `swiper-cover01`). Da capire quante varianti servono
   davvero — probabilmente **una famiglia con un asse per il contenuto**.
2. Il carosello `00` è l'unico posto dove il kit usa l'**equalizzazione JS** delle altezze
   (`equalize-group-1…4`), che a xs è spenta: in Figma si riproduce con `FILL` verticale sui
   figli, e non a xs.
3. I controlli (`.swiper-wrap-controls`) hanno un fondo `#f5f5f7` a xs e sono trasparenti da
   lg: già visto misurando l'intro con carosello, da verificare qui.

---

# Parte II — l'asse `slides` costruito (17/09, dopo la decisione dell'utente)

Decisione presa: **`slides` sui caroselli, `breakpoint` altrove**; una famiglia con assi;
tele del kit; profondità una famiglia per volta. Qui sotto, quello che è stato misurato e
scritto.

## 6. Il ritmo verticale non è uno solo: cambia a 576 e a 1200

Il pezzo che mancava non era la scala delle slide — era il **ritmo**, che il kit cambia due
volte e che in Figma era fisso a 40/40. Tutto viene da `swiper-corporate.css`, sul
`.swiper[data-pi-position=track]` (e dal `.row.g-4` che mette 24 fra le due colonne):

| | margine `.swiper` | intestazione → card | card → controlli |
|---|---|---|---|
| < 576 (xs) | `-1.5rem -.75rem .5rem` | 24 − 24 + 24 = **24** | 24 + 8 = **32** |
| 576 – 1199 | `-1.5rem -1.5rem .25rem` | **24** | 24 + 4 = **28** |
| ≥ 1200 (xl, xxl) | `0 -1.5rem 1.5rem` | 24 + 0 + 24 = **48** | 24 + 24 = **48** |

Verificato sul DOM di `#swiper002` (`carosello-002-flusso.tsv`): a 360 e 834 e 1024 la
`.swiper` sta **24 sopra** la sua colonna (il margine negativo la tira su), a 1728 no —
e infatti a 1728 il distacco dall'intestazione è 48, non 24.

## 7. Il `bg-track` non è la scatola: è uno `::after`

L'errore vecchio in Figma era dipingere la traccia come un pannello dentro una scatola con
padding 64. Il kit la fa con uno pseudo-elemento sulla `.swiper`:

```
.bg-track.swiper::after { top: 2.5rem; height: calc(100% - 5rem);
                          width: calc(100% + 3.5rem); left: -1.75rem; border-radius: 0 }
@media (min-width: 576px) { width: 100%; left: 0; border-radius: 20px }
```

Con `100%` riferito alla **scatola di padding della `.swiper`**, che è `card + 48` in
altezza e `track + 48` in larghezza. Quindi, misurato in pixel rispetto alle card:

- **verticale, a ogni larghezza**: la fascia grigia comincia **16 sotto** il bordo alto
  delle card e finisce **16 sopra** il bordo basso. È *più corta* delle card, non più alta.
- **orizzontale da sm in su**: larga `track + 48`, sporge 24 per lato, raggio **20**.
- **orizzontale a xs**: larga `track + 80`, sporge 40 per lato, raggio **0** (a tutta tela).

In Figma si codifica esattamente così: `bg-wrap` assoluto a `(-24, -24)`, grande
`track+48 × card+48`, padding `40/0/40/0`, con dentro `x/atom-cardset-bg` a `FILL/FILL`.
Le `constraints` `STRETCH/STRETCH` fanno il resto quando la variante cambia larghezza.

## 8. Le quattro varianti

`mod-cardset-carousel` (`4486:17502`), asse **`slides`**, tele del kit e modo `Layout`
appuntato su ognuna:

| `slides` | tela | modo | pad ↔ | track | slide | bg | g1 | g2 |
|---|---|---|---|---|---|---|---|---|
| 1 | 360 | xs | 12 | 336 | **336** | 416 @ −40, r 0 | 24 | 32 |
| 2 | 834 | md | 69 | 696 | **336** | 744 @ −24, r 20 | 24 | 28 |
| 3 | 1024 | lg | 44 | 936 | **296** | 984 @ −24, r 20 | 24 | 28 |
| 4 | 1728 | xxl | 216 | 1296 | **306** | 1344 @ −24, r 20 | 48 | 48 |

Le larghezze di slide **non sono scritte**: le card sono `FILL` e l'auto-layout le divide,
che è la stessa formula del kit — `slide = (track − 24·(n−1)) / n`. Le quattro colonne
misurate sul kit (336 · 336 · 296 · 306) escono da sole.

## 9. Quattro difetti trovati e chiusi

1. **`atom-carousel-bar/breakpoint`** (variabile `Layout`) valeva `xl` sui modi lg/xl/xxl,
   ma l'insieme `.atom-card-carousel-controls` **non ha una variante `xl`**: da lg in su
   l'istanza ricadeva sul default `xs` e i controlli restavano impilati (124 invece di 38).
   Portata a `md` su lg/xl/xxl — l'àncora è il `flex-md-row` del markup, che ha due soli
   stati.
2. **Padding laterale dei controlli**: 24 o 16 a seconda della variante, mentre nel kit la
   riga è **a filo** con la traccia (CTA a sinistra sul bordo, frecce a destra sul bordo).
   Azzerato su tutte e sette le varianti.
3. **Bottoni della barra alla taglia sbagliata**: `size=default` (46) dove il kit usa
   `btn-sm` (38). Tutti i caroselli del kit, 13 su 13, usano `btn btn-icon btn-sm`.
   Portati a `sm`, e il gap del rail da 16 a **8** (`gap-2`).
4. **Riga xs dei controlli a 116 invece di 100**: il `row-gap-4` è 24 e non 32, e la colonna
   della CTA — vuota a xs, perché la CTA scende sotto — restava alta 46 e dettava l'altezza
   della riga. Messa a `FILL` verticale: **100 esatti, come il kit**.

Dopo i quattro: `.atom-card-carousel-controls` misura **38** da md in su e **100** a xs,
cioè i numeri del kit al pixel.

## 10. Un difetto trovato e aggirato: il bottone solo-icona

Il kit ha una forma quadrata per il bottone senza etichetta:

```
.btn.btn-cta            { width: 2.875rem }    /* 46 × 46 */
.btn.btn-sm.btn-cta     { width: 2.375rem }    /* 38 × 38 */
```

`comp-standard-button` **non ce l'ha**: con `show-label=false` resta largo quanto icona +
padding (56 a taglia default, 52 a `sm`), e il `minWidth` valeva 46 su *tutte* le 36
varianti. Due mosse:

- `minWidth` portato a **38** sulle 18 varianti `size=sm` (sulle `default` resta 46: sono
  esattamente i due valori del kit);
- sulle istanze del rail, larghezza **FIXED 38** — un aggiramento, non la cura.

La cura è un asse forma sul bottone (`shape=label|icon`), e **non si fa dentro la famiglia
caroselli**: `comp-standard-button` è usato ovunque. Sta in coda come voce della famiglia
bottoni.

## 11. Residui, nominati

| # | residuo | dove | perché resta |
|---|---|---|---|
| a | `comp-intestazione-fascia` è **−5.22 / −4.81 / −4.41 / −4.41** più bassa del kit alle quattro tele | famiglia intestazioni | non è questa famiglia |
| b | `slides=3` copre lg **e xl**, ma a xl il ritmo è 48/48 e non 24/28 | asse `slides` | un asse solo per scelta dell'utente; servirebbe `breakpoint` in più |
| c | `slides=1` copre xs **e sm**, ma a sm il ritmo è 24/28 e non 24/32 | idem | idem |
| d | padding verticale del modulo 48 (xs) / 64, la `.section` del kit ne ha 24 sopra e 0 sotto | convenzione della page «Moduli» | vale per **tutti** i moduli: è una decisione di libreria, non di famiglia |
| e | le card dello slot sono alte 369 a ogni tela | contenuto illustrativo | l'altezza vera la porta la pagina in fase 3 |
| f | `.atom-autoplay-control` è 46×46 (sarebbe 38 da `btn-sm.btn-cta`) | rail | **spento** di default: il kit lo tiene commentato in tutti e 18 i file |
| g | le varianti `overflow=false` del rail sono alte 62 | rail | non toccate, non misurate: stati fuori dal carosello base |

## 12. Una trappola nuova, da ricordare

**Una card i cui figli sono tutti `ABSOLUTE` non può fare HUG in verticale**: mettendola a
HUG l'altezza precipita a 1. `comp-card-portrait` è fatta così (immagine come fill del
frame, testo e bottone assoluti). Quindi, in una fila di slide, **una card tiene l'altezza
in `FIXED` e le altre la seguono in `FILL`** — è l'unico modo per avere insieme lo stretch
dello Swiper e un'altezza determinata.

---

# Parte III — l'asse `pi-position`: la traccia, e il ritmo che la segue

## 13. Il kit ha già il nome giusto

Il tipo di traccia non è una categoria da inventare: sta scritto nel markup, in un attributo
che ha esattamente tre valori. Censimento su tutto `dist/`:

| `data-pi-position` | classi | quante | dove |
|---|---|---|---|
| `track` | `swiper bg-track card-set` | **11** | 00 · 01 · 02 · 03a · 05a · 05b · 05c · 06 |
| `track-over` | `swiper bg-track bg-track-over card-set` | 1 | 04a |
| `track-over` | `+ swiper-cover01` | 1 | 04b |
| `default` | `swiper card-set` | 1 | 03b |
| `default` | `swiper swiper-preview` e `swiper-thumbs` | 2 | `swiper-gallery-01` (altra famiglia) |

E servono **tutti e tre** per la fase 3, perché tutti e tre compaiono nelle dieci pagine:
`track` in index, educazione-finanziaria, investitori, sostenibilità, customerexp;
`default` in comunicati; `track-over` in index; `swiper-cover01` in investitori.

## 14. L'attributo decide due cose insieme

Non è solo pittura: `data-pi-position` cambia i margini della `.swiper`, e quindi il ritmo.

| `pi-position` | intestazione → card | card → controlli |
|---|---|---|
| `track` | 24 · 24 · **48** (xs · 576-1199 · ≥1200) | 32 · 28 · 48 |
| `track-over` | **48 · 48 · 48** | 32 · 28 · 48 |
| `default` | **48 · 48 · 48** | **48 · 48 · 48** |

Il perché è tutto nei margini: `track` ha `margin-top: -1.5rem` fino a 1199 e se lo mangia
il gutter della riga; `track-over` non ce l'ha mai; `default` non ha nemmeno il margine
basso ridotto (resta `1.5rem` a ogni larghezza). Ecco perché il ritmo **non si può legare a
un booleano**: deve essere un asse.

## 15. E la banda cambia solo in verticale

`.bg-track.bg-track-over.swiper::after` sovrascrive `top` e `height`, niente altro — la
larghezza, il raggio e lo sbordamento restano quelli di `bg-track`. Tradotto sulle card:

| | inizio banda | fine banda |
|---|---|---|
| `track` | 16 **sotto** il bordo alto | 16 **sopra** il bordo basso |
| `track-over` | 24 **sopra** il bordo alto | 16 **sopra** il bordo basso |

In Figma è lo stesso `bg-wrap` a `(-24, -24)` grande `track+48 × card+48`: cambia solo il
padding, `40/0/40/0` per `track` e `0/0/40/0` per `track-over`. Il `default` non ha banda:
il `bg-wrap` è tolto, non nascosto.

## 16. `swiper-cover01` non è una variante del modulo

È solo il riempimento della banda: `.bg-track.swiper.swiper-cover01::after` sostituisce il
`background-color` con un `background-image`. E `.atom-cardset-bg` ha già l'asse giusto —
`color = grey | white | photo`. Quindi la banda è stata messa a **nested instance esposta**:
il pannello del modulo mostra il suo `color`, e `photo` è `swiper-cover01`. Nessuna variante
in più.

## 17. Il set, dieci varianti

| `pi-position` | `slides` | tela | modo | banda |
|---|---|---|---|---|
| `track` | 1 · 2 · 3 · 4 | 360 · 834 · 1024 · 1728 | xs · md · lg · xxl | 337 alta, a +16 dalle card |
| `default` | 1 · 2 · 3 · 4 | idem | idem | — |
| `track-over` | 1 · 2 | 360 · 834 | xs · md | 377 alta, a −24 dalle card |

`track-over` si ferma a 2 perché il suo unico carosello nel kit è il `04`, che dichiara
`1/2/2/2`: da md in su non sale mai a 3.

Un fatto che esce dal conto e vale la pena dire: **da xl in su `track` e `default` hanno lo
stesso ritmo** (48/48). A quelle larghezze le due varianti differiscono *solo* per la banda.

## 18. Ordine della tavola

Il set è passato da 861 a **7440** di altezza e a 1808 di larghezza, e nella colonna dove
stava sbordava su `mod-lancio`, `mod-accordion` e `mod-cardset-columns`. Spostato in una
colonna sua a destra di tutto (gutter 157, come gli altri), `sez-principale` allargata a
9846.5 × 7640. Zero sovrapposizioni, né dentro la section né fra le section della page.

---

# Parte IV — il contenuto di slide non-card

## 19. Il censimento dice che ce n'è uno solo

Estratto il contenuto di ogni `.swiper-slide` di tutti e quattordici i caroselli:

| carosello | dentro la slide |
|---|---|
| 00 · 05a | `card-icon-01` |
| 01 | `card-simple-reactive-01` |
| 02 | `card-portrait-01` |
| 03a · 03b | `card-simple-comunicato-01` |
| **04a · 04b** | **`.row.g-4` con tre `card-simple-evento-01`** |
| 05b | `card-icon-02` |
| 05c | `card-simple-reactive-02` |
| 06 | `card-icon-03` |
| `swiper-gallery-01` | `.ratio.ratio-16x9` — ma è `mod-gallery`, altra famiglia |

Quindi «contenuto non-card» non è una categoria: è **una cosa sola**, la slide-griglia del
`04`. Tutto il resto è una card per slide, e quale card è una scelta di contenuto dello
slot, non una variante del modulo.

## 20. La griglia, misurata

```html
<div class="swiper-slide">
  <div class="row g-4">
    <div class="col-12 col-xxl-6">…</div>
    <div class="col-12 col-xxl-6">…</div>
    <div class="col-12">…</div>
  </div>
</div>
```

Sul DOM (`carosello-004.tsv`), con `slidesPerView: 1/2/2/2`:

| larghezza | slide | dentro |
|---|---|---|
| 360 | 336 × 660 | tre card 336 × 204, gutter 24 |
| 834 | 336 × 660 | idem (due slide affiancate) |
| 1024 | 456 × 582 | tre card 456 × 178, gutter 24 |
| 1728 | 636 × 406 | **due card 306 × 204 affiancate** + una 636 × 178 sotto |

La griglia cambia **una volta sola**, a 1400: è l'unico `col-xxl-*` in gioco. E il gutter è
24 in tutte e due le direzioni (`g-4`), come nel resto del kit.

## 21. `.atom-swiper-slide-grid`

Nuovo componente in `.atoms`, due varianti:

| `breakpoint` | tela | struttura | misura | kit | Δ |
|---|---|---|---|---|---|
| `xs` | 456 | tre card impilate, gap 24 | 456 × **588** | 582 | +6 |
| `xxl` | 636 | riga di due (gap 24) + una sotto | 636 × **410** | 406 | +4 |

Legato alla variabile `Layout` **`atom-swiper-slide-grid/breakpoint`** (xs su cinque modi,
`xxl` solo su xxl), con lo stesso meccanismo di `.atom-card-carousel-controls`: l'istanza
segue il modo appuntato sulla tavola che la contiene, senza che nessuno debba ricordarselo.

Le card sono `comp-card-simple-text` con `has-abstract=false` e lo slot `tag` svuotato —
che è esattamente la `card-simple-evento-01` del kit: data, titolo, un link.

Messo nello slot delle due varianti `track-over`, il risultato è il carosello `04`:

| variante | track Figma | track kit | Δ |
|---|---|---|---|
| `track-over, slides=1` @360 | 336 × **666** | 336 × 660 | +6 |
| `track-over, slides=2` @834 | 696 × **666** | 696 × 660 | +6 |

**Tutto lo scarto è +2 per card, e non viene da qui.**

## 22. Il +2 per card, nominato

Confrontate le due scatole a 456 con lo stesso testo:

| | kit | Figma |
|---|---|---|
| padding card | 16 / 8 + 8 / 16 | 16 / 16 |
| riga data | 22.4 (`line-height` del `.card-date`) | **34** (frame `date` con padding 4/4 su una riga da 26) |
| data → titolo | 16 (`mb-3`) | **8** (gap dell'auto-layout) |
| titolo → bottone | 16 | 16 ✓ |
| bottone | 38 | 38 ✓ |
| **totale** | **178** | **180** |

Il conto netto è +3.6 sulla testata, che il margine residuo dell'`h3` riporta a +2. È un
rilievo di `comp-card-simple-text`, cioè della famiglia card, e ci va in coda lì: qui è
stato solo misurato.

## 23. Cosa resta davvero, in questa famiglia

1. **L'equalizzazione JS del carosello `00`** (`equalize-group-1…4`), unico posto del kit
   che la usa, spenta a xs.
2. Il contenuto di slot delle varianti `default`: oggi è `comp-card-portrait`, mentre il
   `03b` del kit usa `card-simple-comunicato-01`. È contenuto, non geometria.
3. `mod-gallery` è uno Swiper ma è un'altra famiglia: ha le miniature, e per quelle esistono
   già le varianti `has-thumbs` dei controlli.

---

# Parte V — l'equalizzazione che non equalizza, e lo stato che mancava

## 24. Il `00` non equalizza niente

La voce in coda diceva: «il carosello `00` è l'unico posto dove il kit usa l'equalizzazione
JS delle altezze». **Era un censimento di classi, non di effetti.**

`carousel-swiper-00.html` mette `equalize-group equalize-group-1…4` sui quattro wrapper dei
tab. Ma `start-script.js` chiama l'equalizzazione solo con tre bersagli —`.panel-cards`,
`.keybtn`, `.panel-cards.mode-ctaset .cards-wrap.panel-wrap` — e `equalizeCycle` compone
`${gruppo}-${i} ${bersaglio}`, con una guardia sulla lunghezza. Dentro quei gruppi ci sono
**solo `.card.card-icon`**: il selettore composto non trova nulla, `doEqualize` non parte.

Verificato sul DOM, non sul JS: **`min-height: auto`** su ogni `.card`, `.card-body` e
`.swiper-slide` di `#swiper0001`, a 360, 1024 e 1728.

Quindi **non c'è niente da riprodurre in Figma**. Corretta la voce in `CLAUDE.md` e aperta
la §12 di `SEGNALAZIONI-KIT.md`.

## 25. Ma la misura ne ha scoperto un altro: la barra bloccata

Misurando il `00` a 1728 sono saltate fuori una barra larga 0 e una pagination 0×0. È lo
**stato bloccato** di Swiper: quando le slide ci stanno tutte, aggiunge
`swiper-button-lock` e `swiper-pagination-lock`, e il CSS li manda a `display: none`.
Resta la sola CTA.

Non è marginale. Succede a quattro caroselli su quattordici, e sono in tre pagine su dieci:

| carosello | slide | per vista | bloccato da |
|---|---|---|---|
| 00 | 4 | 1/2/3/4 | **xxl** (index) |
| 04 | 2 | 1/2/2/2 | **md** (index, investitori) |
| 05a · 05b · 05c | 3 | 1/2/3/3 | **lg** (investitori, sostenibilità, customerexp) |

Misurato su `#swiper004`: a 360 la barra è quella piena (100), da 834 in su dots e frecce
hanno `display: none` e resta la CTA **a sinistra**, sul bordo della traccia — 38 di altezza.

## 26. Due correzioni

1. **L'istanza dei controlli è ora esposta** su tutte e dieci le varianti del modulo: dal
   pannello si arriva a `has-CTA`, `has-carousel-controls` e `show-dots`, che è esattamente
   quello che serve per lo stato bloccato. Prima bisognava entrare nell'istanza.
2. **La variante `has-carousel-controls=false, breakpoint=md` aveva la CTA centrata**: era
   `counterAxisAlignItems: CENTER`. Nel kit da md in su la CTA sta a sinistra (`.swiper-action`
   si restringe al contenuto dentro un `justify-content-between`), e si centra **solo a xs**,
   dove è larga tutta la traccia con `justify-content-center`. Portata a `MIN`.

E `pi-position=track-over, slides=2` — che è il carosello `04` a 834 — è stato messo nello
stato bloccato: è quello che rende il kit a quella larghezza.

## 27. Un residuo nuovo, nominato

Il carosello `00` ha `justify-content-xxl-center` sulla riga dei controlli: **da 1400 in su
centra la CTA** invece di lasciarla a sinistra. È l'unica occorrenza in tutto il kit, uno su
quattordici. Gli altri quattro caroselli bloccati la tengono a sinistra. La variante
dell'atomo segue la maggioranza; il caso del `00` resta da decidere — un booleano
`cta-centered`, oppure lo si lascia come scarto quando si comporrà `index`.

## 28. La famiglia è chiusa

Restano solo cose che non sono di questa famiglia: il +2 per card di
`comp-card-simple-text`, i 4–5 di `comp-intestazione-fascia`, la forma solo-icona del
bottone. E `mod-gallery`, che è uno Swiper ma è un'altra famiglia.
