# Fase 3 — le dieci pagine del kit ricomposte da istanze

Aperta il 17/09. Page Figma: **«Pagine del kit»**.

## Metodo

1. **La pila delle fasce si misura dal DOM**, pagina per pagina e larghezza per larghezza
   (`misura_elementi.mjs` su `body > header`, `body > main > section`, `body > footer`).
   È la stessa sonda delle famiglie, con selettori di primo livello.
2. **Si compone da istanze**, mai da frame disegnati: un modulo per fascia, nell'ordine del
   kit, dentro un frame auto-layout verticale largo quanto la tela.
3. **Dove il modulo non c'è ancora**, si mette un **segnaposto giallo** con la misura del kit
   nel nome: il frame resta confrontabile e il buco è visibile.
4. **Il cancello è `scratchpad/ciclo-schermate/kit-altezze.tsv`**: l'altezza del frame contro
   l'altezza della pagina del kit, alla stessa larghezza. Lo scarto si attribuisce **fascia
   per fascia**, non in totale.

### Il file delle altezze, rigenerato e confermato

Rigenerato il 17/09 con la rotta dei segnaposto attiva: **70 misure, zero differenze**
rispetto al file del 16/09. Vuol dire due cose: quelle altezze erano già giuste (in quella
sessione la rete c'era e le foto di `picsum` caricavano davvero), e i PNG grigi che la sonda
serve oggi **impaginano esattamente come le foto vere**. Il metro è valido e ora è anche
riproducibile senza rete.

## Copertura: quali pagine si possono comporre oggi

Inventario degli include delle dieci pagine, incrociato coi moduli esistenti in Figma:

| pagina | fasce | si compone oggi? |
|---|---|---|
| **foglia-manager** | header · intro boxed minimal · una section in linea · footer | **sì** (pilota) |
| **comunicati** | header · intro fotografica · contenuto in linea · footer | sì, con un segnaposto |
| **menu** | header · intro minimal · drilldown menu · footer | quasi: manca il drilldown (famiglia nav) |
| foglia-comunicati · index · sub-investitori · sub-sostenibilita · foglia-customerexp · foglia-educazione-finanziaria | header · intro · **da 2 a 6 caroselli** · card · footer | no: aspettano la famiglia **swiper** (P1.1) |
| footer.shtml | solo footer | sì |

Cioè: **la fase 3 può cominciare da due pagine**, e le altre sette dipendono dai caroselli.
Questo conferma l'ordine della coda, non lo contraddice.

## Il pilota — `foglia-manager`

Due frame, a 1024 e a 360, composti da `mod-header` + `mod-intro-boxed` + segnaposto +
`mod-footer`.

| fascia | Figma @1024 | kit @1024 | scarto |
|---|---|---|---|
| header | 108.00 | 108 | **0** |
| intro (minimal) | 204.00 | 203.78 | **+0.22** |
| section in linea | 773.31 | 773.31 | segnaposto |
| footer | **643.50** | **450.80** | **+192.70** |
| **pagina** | 1728.81 | 1631.89 | +96.92 |

| fascia | Figma @360 | kit @360 | scarto |
|---|---|---|---|
| header | 96.00 | 96 | **0** |
| intro | 397.45 | 336.05 | +61.40 (contenuto: qui c'è il sottotitolo e ci sono due CTA) |
| section in linea | 1332.19 | 1332.19 | segnaposto |
| footer | 707.50 | 744.72 | −37.22 |
| **pagina** | 2533.14 | 2572.95 | −39.81 |

### Due cose che il pilota ha trovato subito

**1. Il footer non regge la larghezza di pagina.** A 1024 è alto **643.50** dove il kit dà
**450.80**: +192.70, cioè quasi il 43% in più. Allineato a suo tempo alla propria larghezza
(1199), a 1024 non si ricompone. È la prima voce della famiglia footer da riaprire.
Nel frame si vede: la fascia gialla non arriva ai bordi, resta una card centrata.

**2. I moduli non portano il breakpoint, lo portano gli atomi.** `mod-intro-boxed` ha solo
`mode=default|minimal`; il breakpoint sta dentro, sull'atomo. Per comporre a 360 bisogna
scendere nell'istanza e scegliere la variante dell'atomo — e nel caso `minimal` anche
`has-img`, perché **sotto lg il kit mostra l'immagine** (il `mode-minimal` la nasconde solo
da 992 in su). Finché resta così, ogni pagina a ogni larghezza richiede una regolazione a
mano dentro ogni modulo.

**Decisione da prendere** (in coda, 4.10): o i moduli prendono un asse `breakpoint` come gli
atomi — coerente, ma raddoppia o quadruplica le varianti di ogni famiglia — oppure la
composizione delle pagine passa direttamente dagli atomi, lasciando i moduli come vetrina.

## Prossimi passi

1. Riaprire il **footer** alla larghezza di pagina (P1 immediato: è nella pila di tutte e
   dieci le pagine).
2. Decidere il punto 4.10 (breakpoint sui moduli o composizione da atomi).
3. Comporre **comunicati** con un segnaposto per il contenuto in linea.
4. Poi la famiglia **swiper**, che sblocca le altre sette pagine.


---

## Il pilota è chiuso a 1024, e la seconda pagina pure (17/09)

| `foglia-manager @1024` | Figma | kit | scarto |
|---|---|---|---|
| header | 108.00 | 108 | **0.00** |
| intro (minimal) | 204.00 | 203.78 | +0.22 |
| section in linea | 773.31 | 773.31 | segnaposto |
| footer | 451.00 | 450.80 | +0.20 |
| **pagina** | **1632.31** | **1631.89** | **+0.42** |

Per arrivarci sono serviti, in ordine: il **modo `Layout` appuntato sul frame**, le misure
del footer (padding 40 e 24, i due badge affiancati, le colonne a `FILL`), la **lista** al
posto del blocco di testo, il **tracking** azzerato sulle voci, il `resetOverrides()` sulla
istanza che non si aggiornava, gli **8 dell'ultimo `li`**, e il contenitore `main` col
**ritmo di 48** fra le fasce.

### `comunicati @1024` — seconda pagina

Pila misurata dal DOM: header 108 · intro fotografica **470** (+48) · `section.mb-3` 136
(+16) · `.collapse.show` **115** (+48) · section 902.75 (+48) · footer 450.80.

⚠ Il `.collapse.show` non è una `section`: un censimento fatto su `main > section` lo perde,
e il conto non torna di 163. Si guarda **`main > *`**.

Composta con `mod-header` + `mod-intro-background` (overlay=dark) + tre segnaposto + i
**margini come spaziatori espliciti** (48 · 16 · 48 · 48), perché in auto-layout non esiste
un margine per singolo elemento e i margini del kit qui non sono uniformi.

Risultato: **2342.75 contro 2342.55 → +0.20**, cioè il solo residuo noto del footer. Le due
fasce vere — header e intro fotografica — cadono **esatte**.

## Dove siamo

| pagina | @1024 | stato |
|---|---|---|
| foglia-manager | **+0.42** | due fasce vere, una a segnaposto |
| comunicati | **+0.20** | due fasce vere, tre a segnaposto |
| menu | — | manca il drilldown |
| le altre sette | — | aspettano i caroselli |

Il metro funziona: quando una fascia è vera, cade entro mezzo pixel; quando è un segnaposto,
il totale resta confrontabile. **Il prossimo lavoro utile non è comporre altre pagine: è la
famiglia swiper**, che trasforma i segnaposto in fasce vere su sette pagine.

---

## La legge del ritmo di pagina, e perché i margini dichiarati non servono (17/09)

Rimisurata la pila di **tutte e dieci le pagine** a 1024 (`scratchpad/fase3/pila-fasce-1024.md`,
dati in `scratchpad/fase3/pile-1024.tsv`). Tre cose, in ordine di importanza.

### 1. Lo spazio dell'header non è dell'header

`header .sticky-wrap` è **`position: fixed`**, alto 108, a `y=0`; `body > header` è alto
**zero**. I 108 di spazio vengono da **`body { padding-top: 108px }`**. Quindi nel frame di
pagina i 108 sono spazio riservato, non la scatola di un modulo — comporlo come primo figlio
di un auto-layout verticale dà lo stesso risultato, ma la ragione è un'altra, e a 360 il
valore è 96.

### 2. Il ritmo fra le fasce è una regola, non una tabella

```css
main .section                                                  { margin-bottom: 2rem }   /* 32 */
main .section:has(+ .section)                                  { margin-bottom: 4rem }   /* 64 */
main .section:has(+ .section-bg, + .section-visual, + .section-module) { margin-bottom: 2rem }
main .section-bg|visual|module:has(+ .section)                 { margin-bottom: 2rem }
main .section-bg|visual|module:has(+ .section-bg|visual|module){ margin-bottom: 0 }
main .section-bg|visual|module:last-child                      { margin-bottom: 0 }
main .section.section-bg                                       { padding: 2rem 0 }
@media (min-width: 768px) { gli stessi valori diventano 3rem / 6rem / 3rem, e il padding 3rem }
```

Cioè da md: **96 fra due fasce normali**, **48 fra una normale e una «speciale»** (fondo,
visual, modulo, contesto) e **0 fra due speciali**. Il padding verticale delle fasce con
fondo (**48**) è del fondo, non del modulo.

### 3. Ma il gap **vero** non è il margine dichiarato: si legge dalle `y`

| fascia successiva | margine dichiarato | gap misurato |
|---|---|---|
| dopo una fascia normale, prima di una normale | 96 | **96** |
| prima di un carosello | 48 | **24** |
| dopo un carosello, prima di una normale | 96 | **72** |
| fra due speciali | 0 | **0** |

La differenza è sempre **24**, ed è la `.swiper`: `padding: 1.5rem 1.5rem` da sm
(`swiper-corporate.css`). La scatola della fascia di un carosello **contiene già** 24 sopra e
24 sotto, che il gap visivo non deve ripetere. Quindi: **in fase 3 i distanziatori si
prendono dalla tabella dei gap misurati**, non dalla legge dei margini — la legge spiega,
la misura comanda.

Conseguenza sui moduli: `mod-cardset-carousel` portava **64/64** (48/48 a xs). Portato a
**24/24** (0 a xs, dove la regola della `.swiper` non si applica). E
`mod-cardset-columns`, `mod-cardset-rows`, `mod-gallery`, `mod-infografica`, `mod-lancio`,
`mod-masonry-gallery`, `mod-v-steps` portavano 64/64 dove il kit non ha padding di sezione:
azzerati. **Questa è la decisione 4.16, risolta da una misura e non da un gusto.**

### 4. L'anatomia di una fascia di carosello

Misurata su `#swiper003` di `sub-investitori` a 1024 (fascia **422.41**):

| pezzo | valore |
|---|---|
| gutter della `.row.g-4` prima del titolo | **24** |
| `.content-heading.separator` | **84.41** |
| `.swiper` (24 di padding + card 224 + 24) | **272** |
| `margin-bottom` della `.swiper` | **4** |
| riga dei controlli | **38** |
| **fascia** | **422.41** |

24 + 84.41 + 272 + 4 + 38 = **422.41**, al centesimo. Quindi una fascia di carosello si
compone con due pezzi — `comp-intestazione-fascia` e `mod-cardset-carousel` — e l'altezza
la decide la **card nello slot**: qui 296×224.

### 5. `menu` e `foglia-manager` sono la stessa pila

`menu.shtml` è `foglia-manager.shtml` **più il drilldown dentro `<header>`**, che è `fixed` e
non occupa flusso: entrambe le pagine fanno 203.78 + 773.31 + 450.80 = **1631.89**. Comporre
quella fascia da 773.31 chiude **due pagine su dieci**.

### 6. Il footer non è uno

- otto pagine: `.section-footer-info` **292.80** + `.section-footer-extra` **158** = **450.80**
- `foglia-educazione-finanziaria`: la fascia info è alta **zero** → footer **158**
- `footer.shtml`: **835.61** (la vetrina, con tutto acceso)

`mod-footer` ha già `variant=default|mini` (451 / 197.5): il caso «solo extra» a 158 non c'è.

## La prima fascia di carosello vera: 418 contro 422.41 (17/09)

Composta `#swiper003` di `sub-investitori` a 1024 — `carousel-swiper-03a`, che ricorre anche
in `index` — con due soli pezzi: `mod-cardset-carousel` (pi-position=track, slides=3) e le
sei card nello slot. Il modulo **porta già la sua `comp-intestazione-fascia`**: la prima
versione ne aveva una in più, ed era un doppione.

| pezzo | Figma | kit |
|---|---|---|
| intestazione di fascia | 80 | **84.41** |
| card | **296×224** | **296×224** ✓ |
| controlli | **38** | **38** ✓ |
| **fascia** | **418** | **422.41** |

Lo scarto è **−4.41**, ed è tutto `comp-intestazione-fascia`: un rilievo già in coda
(famiglia titoli). L'anatomia della fascia — padding 24 sopra, gap 24 fra titolo e card,
gap 28 fra card e controlli, padding 0 sotto — cade al centesimo.

### Cosa è servito per portare la card da 186 a 224

Quattro difetti di `comp-card-simple-text`, misurati uno per uno (era la voce 4.12, che
diceva «netto +2 per card»: il conto vero è **−38**, e le cause sono quattro):

| | Figma prima | kit | |
|---|---|---|---|
| riga della data | **34** | **24** | il frame `date` aveva padding 4/4 e un `text-wrap` con altri 2/2; e il testo era `label/label-small` (semibold) dove `.card-date` è **16/150% peso 400** |
| stacco data → titolo e titolo → bottoni | 8 | **16** | `mb-3` sopra, 8 di `.card-body` + 8 di `.card-footer` sotto |
| paragrafo | acceso | **commentato nell'include** | `has-abstract=false` |
| blocco dei link | una **riga** da 46 | una **colonna** da 84 | `.d-flex.flex-column.gap-2`: due link, 38 + 8 + 38 |

E un pezzo che mancava: il **secondo link** era un nodo nascosto nel componente, e un nodo
nascosto **non è esposto sull'istanza** — `cta-wrap.children` ne mostrava uno solo. Aggiunta
la booleana `has-2nd-CTA`, il kit torna: 16 + 24 + 16 + 52 + 16 + 84 + 16 = **224**.

Quinto, di rimbalzo: il tag nello slot era `.atom-pill type=tag`, alto **34** per un padding
4/4 che il kit non ha — `.tag.tag-dot` è alto **24**, raggio 4, e in verticale non ha padding
(solo 14 a sinistra, per il pallino). Corretto sull'atomo.

### Quanto costa una fascia, e in che ordine conviene farle

Una fascia di carosello sono **due istanze e una scelta di card**. Il costo vero non è la
composizione: è che ogni card del kit scopre i difetti del suo componente Figma, e quelli si
chiudono una volta per tutte le fasce che la usano. `card-simple-comunicato-01` serve a
`03a` e `03b`, cioè a tre fasce su tre pagine.

Ordine consigliato, per numero di fasce sbloccate da una card sola:
1. `card-icon-01` (caroselli **00** e **05a**) → `index`, `sub-investitori`, `foglia-customerexp`
2. `card-simple-comunicato-01` ✔ **fatta** (03a · 03b) → `sub-investitori`, `index`, `foglia-comunicati`
3. `card-simple-reactive-01/02` (01 · 05c) → `index`, `foglia-educazione-finanziaria`, `foglia-customerexp`
4. `card-portrait-01` (02) → `index`
5. `card-icon-02/03` (05b · 06) → `sub-sostenibilita`
6. la slide-griglia del **04** (tre `card-simple-evento-01`) → `index`, `sub-investitori`

## Seconda fascia, e l'intestazione che pesava su tutte (17/09)

Composta anche `#swiper005` di `sub-investitori` (`carousel-swiper-05a`, card statistica
`card-icon-01`). Due correzioni sulla card e una sull'intestazione, e le due fasce chiudono:

| fascia | Figma | kit | scarto |
|---|---|---|---|
| carosello **03a** (card comunicato) | **422** | 422.41 | **−0.41** |
| carosello **05a** (card statistica) | **393** | 394.02 | **−1.02** |

Entrambi gli scarti sono conversione rem→px: il titolo dell'intestazione rende 36 dove il
kit ha 36.41 (28 × 1.3), e la card statistica 183 dove il kit ha 183.20.

### `comp-card-icon`: la didascalia prendeva l'interlinea sbagliata

A 296 il kit rende **183.20**: padding 16, icona **64**, 16, titolo 24/130% semibold **blu**
(#03338f), 16, didascalia **16/150% corsiva** grigia, 16. In Figma il titolo era già esatto
(`heading/heading-3-strong` + `comp-card/text/primary`) e l'ombra pure, ma la didascalia era
`label/caption` (16/125% = **20**) col fill `comp-card/text/default` (#46474a): il kit la
rende **24** e **#5d5e61**. Nuovo stile `asset-specific/card/italic-caption` (16/150%
corsivo) e fill `comp-card/text/lighter`. Card **183**.

### `comp-intestazione-fascia`: la barretta non è un blocco

```css
.separator { position: relative; padding-top: 1.5rem }              /* 24 */
.separator:after { position: absolute; top: 0; height: .5rem; width: 3rem;
                   background-color: #eedc00 }                       /* 48 × 8 */
.content-heading .caption { display: block; margin-bottom: .25rem }  /* 4 */
```

La barretta gialla è un `::after` **assoluto in cima a 24 di padding**: non spinge giù il
contenuto. In Figma era un blocco in flusso da 8 con un gap di 8 (**16** invece di 24), e il
titolo aveva 8 di padding-top dove il kit dà **4** alla caption. Netto: **−4 con la caption,
0 senza** — che è esattamente perché la prima fascia sbagliava di 4.41 e la seconda di 0.81.

Rifatta: il frame `separator` è alto **24** con la barretta in cima (la visibilità resta
legata a `has-separator`), gap **0**, la `row` ha **4** di stacco e il titolo nessun padding.
L'intestazione `type=full` passa da 80 a **84** (kit 84.41), e senza caption a **96**
(kit 96.81). Vale per **124 istanze**.

### Una trappola nuova: `<br />` non è `\n`

Il titolo del `05a` va a capo con un `<br />`. Scritto in Figma come `\n` diventa un
**capoverso**, e `paragraphSpacing` (24 su questo stile) si aggiunge: il titolo veniva **96**
invece di 72. Si usa **` `** (line separator), che è un capo di riga dentro lo stesso
capoverso.

## Terza pagina: `sub-investitori @1024`, quattro fasce su sei vere (17/09)

| fascia | Figma | kit | scarto |
|---|---|---|---|
| header (spazio riservato) | 108 | 108 | **0** |
| 1 · intro boxed | **454** | **454** | **0** |
| *margine* | 24 | 24 | |
| 2 · carosello 05a | **393** | 394.02 | −1.02 |
| *margine* | 72 | 72 | |
| 3 · immagine segnaposto del kit | *segnaposto* 606.38 | 606.38 | — |
| *margine* | 72 | 72 | |
| 4 · carosello 04b (slide-griglia) | *segnaposto* 780.41 | 780.41 | — |
| *margine* | 72 | 72 | |
| 5 · timeline | **1196** | 1192.41 | +3.59 |
| *margine* | 72 | 72 | |
| 6 · carosello 03a | **422** | 422.41 | −0.41 |
| *margine* | 48 | 48 | |
| footer | 451 | 450.80 | +0.20 |
| **pagina** | **4770.79** | **4768.41** | **+2.38** |

Il totale è la somma esatta dei residui già nominati: −1.02 e −0.41 di conversione rem→px
sulle intestazioni, +3.59 della timeline (i 4px che Figma non può togliere, meno 0.41), +0.20
del footer. **Nessuno scarto nuovo.**

### `has-breadcrumbs`, e la briciola che a xs non c'è

L'intro boxed veniva **510** contro i **454** del kit: la differenza, **56**, è la briciola
(24 + 32 di stacco). Nel kit due include su cinque la hanno
(`module-intro-boxed-minimal-01`, `module-intro-01`) e tre no (`boxed-01`, `boxed-02`,
`photo-01`): è una variabile, e mancava. Aggiunta `has-breadcrumbs` su
`.atom-intro-boxed-element`.

⚠ E qui la prima versione ha **rotto il pilota a 360**: legare la visibilità della riga a una
booleana con default `true` l'ha **accesa nelle varianti xs**, dove era spenta — +88 sul
frame. Nel kit la briciola è `.breadcrumb.d-none.d-sm-block`: **sotto sm non esiste**.
Quindi nelle varianti `breakpoint=xs` la riga resta spenta e **non segue** la booleana, che
vale da sm in su. Rimisurato: intro a 360 di nuovo **335.45** contro 336.05.

### Il ritmo a xs è 32, non 48

Il contenitore `main` del pilota a 360 aveva gap e padding **48**, copiati da 1024. La legge
del ritmo dice **2rem** sotto md: **32**. Corretto, e il frame passa da 2672.77 a **2640.77**.
Resta **+67.82**, che è il footer a xs (+68.41) meno lo 0.60 dell'intro: l'unico residuo vero
di quella pagina, già in coda.

### Stato dei frame

| frame | Figma | kit | scarto |
|---|---|---|---|
| `foglia-manager @1024` | 1632.31 | 1631.89 | +0.42 |
| `foglia-manager @360` | 2640.77 | 2572.95 | **+67.82** (footer a xs) |
| `comunicati @1024` | 2342.75 | 2342.55 | +0.20 |
| `sub-investitori @1024` | 4770.79 | 4768.41 | **+2.38** |

### Perché la fascia 4 resta a segnaposto

`carousel-swiper-04b` mette **tre card per slide** in una `.row.g-4`: a 1024 sono due slide
da 456 con card da 178 a passo 202, e la `.swiper` è `bg-track bg-track-over`. Il modulo ha
`pi-position=track-over` solo per `slides=1` e `slides=2`, e l'asse `slides` è legato alla
larghezza (1→360, 2→834, 3→1024, 4→1728): qui servirebbe la geometria di `slides=2` sulla
tela di 1024. È la decisione 4.10 che torna: l'asse `slides` confonde «quante se ne vedono»
con «a che larghezza».

⚠ Nota sul `track-over`: a differenza del `track`, **non** ha `margin-top: -1.5rem`, quindi
fra intestazione e carosello restano 24 in più. Anatomia della fascia 4:
24 + 60.41 + **24** + 630 + 4 + 38 = 780.41.

---

## Tutti i breakpoint: il meccanismo, e `sub-investitori` alle sei tele (17/09)

Per comporre una pagina a ogni larghezza non serve un frame disegnato per larghezza: serve
che **gli assi responsive dei componenti seguano il modo `Layout` appuntato sul frame**. Tre
cose l'hanno reso possibile, più due trappole.

### 1. Il container e la riga, misurati alle sette tele

| tela | container | x | contenuto riga | `.swiper` | slide | per vista |
|---|---|---|---|---|---|---|
| 360 | 360 | 0 | **336** | 360 | **336** | 1 |
| 414 | 414 | 0 | **390** | 414 | **390** | 1 |
| 744 | 540 | 102 | **516** | 564 | **516** | 1 |
| 834 | 720 | 57 | **696** | 744 | **336** | 2 |
| 1024 | 960 | 32 | **936** | 984 | **296** | 3 |
| 1368 | 1140 | 114 | **1116** | 1164 | **356** | 3 |
| 1728 | 1320 | 204 | **1296** | 1344 | **306** | 4 |

Il contenuto della riga è sempre `container − 24` (i 12 di padding delle colonne), la
`.swiper` è `riga + 48` (24 di padding per lato, e sborda 12 oltre il container), e la slide
è `(riga − 24·(n−1)) / n`: a 1728 fa 306, a 1368 fa 356, a 1024 fa 296. Tutte le misure
del kit escono da questa formula.

### 2. Il `slidesPerView` del kit ha **tre profili**, non uno

Dai file `-opt.html` (breakpoint Swiper **768 · 992 · 1400**):

| profilo | caroselli | xs | sm | md | lg | xl | xxl |
|---|---|---|---|---|---|---|---|
| **A** 1·2·3·4 | 00 · 02 · 03 | 1 | 1 | 2 | 3 | 3 | 4 |
| **B** 1·2·3·3 | 01 · 05 · 06 | 1 | 1 | 2 | 3 | 3 | 3 |
| **C** 1·2·2·2 | **04** | 1 | 1 | 2 | 2 | 2 | 2 |

Tre variabili `Layout` nuove — `mod-cardset/carousel/slides-1234`, `-123`, `-12` — da legare
alla proprietà `slides`. Così la fascia sceglie da sé quante slide mostrare, e il profilo è
una scelta di composizione (quale carosello è) e non di larghezza.

### 3. Il rientro del carosello è una variabile, e le varianti non appuntano più il modo

`mod-cardset-carousel` aveva il padding orizzontale **scritto** per variante (12 · 69 · 44 ·
216) e ogni variante **appuntava** il proprio modo `Layout`. Due conseguenze: una variante
serviva una sola tela, e un'istanza dentro un frame a xs restava sulla geometria di lg.

Ora il padding è legato a `mod-cardset/carousel/padding-x` = **12 · 114 · 69 · 44 · 126 ·
216** (misurato: `(tela − contenuto riga) / 2`) e le dieci varianti **non appuntano** più il
modo. Verificato: la stessa variante dentro sei frame appuntati dà contenuto **336 · 516 ·
696 · 936 · 1116 · 1296**, cioè il kit a ogni larghezza.

### 4. Due variabili avevano i valori sbagliati, e una era un mio doppione

- **`mod-intro/default/show-breadcrumbs`** diceva `false` fino a md. Nel kit la briciola è
  `.breadcrumb.d-none.d-sm-block`: **compare da sm**. Corretta.
- **`mod-cardset/carousel/show-2nd-col`** diceva `true` da sm. I breakpoint dello Swiper
  partono da **768**: a sm si vede **una** slide sola, larga tutto il contenuto della riga
  (516 a 744). Corretta.
- **`atom-v-steps/breakpoint`**, che avevo creato stamattina, duplicava
  `mod-v-steps/breakpoint` (valori identici). Rimossa, le sei istanze ripuntate a quella che
  c'era già.

⚠ Resta da decidere `BS/container/min-content-width`, che a sm vale **246** — cioè due slide
in 516. È un token `BS/*` con consumatori sconosciuti: non l'ho toccato, ma porta lo stesso
errore di `show-2nd-col`.

### 5. L'intro boxed: tre assi, tutti e tre funzione della larghezza

`breakpoint`, `bg-color` e (per `mode=minimal`) `has-img` sono tutti dettati dal kit dentro
`@media (min-width: 992px)`: lo sfondo `#f5f5f7` e l'immagine nascosta del minimal esistono
solo da lg. Legati a variabili (`mod-intro/boxed/bg-color`,
`mod-intro/boxed/minimal-has-img`). Risultato: l'intro cade **esatta a md, lg, xl e xxl**.

E un difetto vero, che si vedeva solo alle tele larghe: il frame `img` aveva il **rapporto
640:390 bloccato**, quindi a `FILL` in larghezza l'altezza cresceva — 499.69 a xl, 609.38 a
xxl. Nel kit da lg l'altezza è **390 dichiarati** (`height: 390px`, `img` in
`position: absolute`). `unlockAspectRatio()` sulle varianti lg: l'intro torna **454** a lg,
xl e xxl. Sotto lg il rapporto resta, perché lì l'immagine è davvero proporzionale.

### 6. La trappola che costa ogni volta

**Un cambio di variante guidato da una variabile azzera gli altri override dell'istanza.**
Già scritto in `CLAUDE.md` per `has-image`/`has-p`; qui è tornato su `has-breadcrumbs`, che
a md/xl/xxl era rimasto acceso (+56) perché il passaggio a quel modo l'aveva riportato al
default. Regola di fase 3: **dopo ogni cambio di modo, ri-applicare gli override di contenuto
del frame.**

### Stato: `sub-investitori` alle sei tele

| tela | pagina | kit | scarto | intro |
|---|---|---|---|---|
| 360 (xs) | 5501.74 | 5081.78 | +419.96 | −26.78 |
| 744 (sm) | 5196.98 | 4870.89 | +326.09 | −0.59 |
| 834 (md) | 5522.29 | 5180.19 | +342.10 | **+0.22** |
| **1024 (lg)** | **4770.79** | **4768.41** | **+2.38** | **0** |
| 1368 (xl) | 4790.79 | 4884.41 | −93.62 | **0** |
| 1728 (xxl) | 4623.79 | 4684.41 | −60.62 | **0** |

Il meccanismo regge: header, intro, timeline e footer si ricompongono da soli. **Quello che
resta è il contenuto delle due fasce di carosello a ogni larghezza**: l'intestazione cambia
numero di righe (il titolo del 05a fa 2 righe a 1024 e 3 a 360) e la card cambia altezza col
suo contenuto, e nessuna delle due è ancora stata misurata sotto lg. Più il footer, che a xs
è il residuo già noto.

Prossimo passo, nell'ordine: misurare l'anatomia delle due fasce di carosello alle sette tele
(intestazione, card, controlli), come è stato fatto a 1024; poi le stesse per il `04b`,
quando sarà deciso il 4.40.

## La ricetta applicata a tutti gli assi di larghezza (17/09)

Censiti tutti gli assi di variante che dipendono dalla larghezza. **Sette erano già legati**
a una variabile `Layout`, **cinque erano a mano**:

| componente | dentro | stato prima | ora |
|---|---|---|---|
| `comp-footer-main` | `mod-footer` (2 varianti) | a mano | legato a `comp-footer/breakpoint` |
| `.atom-card-carousel-controls` | `mod-cardset-rows` | a mano | legato a `atom-carousel-bar/breakpoint` |
| `.atom-card-carousel-controls` | `mod-gallery` | a mano (`xs` fisso) | legato |
| `.atom-intestazione-tab-item` | `mod-cardset-columns` | a mano (`xs` fisso) | legato alla variabile **nuova** `atom-intestazione-tab-item/breakpoint` |
| `.atom-intro-photo-element` | `mod-intro-background` | a mano | **non legato**: manca la combinazione (v. sotto) |

Variabili nuove: `atom-intestazione-tab-item/breakpoint` = xs·xs·md·md·md·md (l'etichetta
passa da 24 a 28 a md) e `atom-nav-tabs/breakpoint` = xs·xs·md·lg·lg·lg (l'etichetta cresce
a md, il gap passa da 48 a 60 a lg: **tre** stati).

E una variabile corretta su misura: **`mod-intro/background/breakpoint`** diceva `xs` fino a
md. L'intro fotografica del kit (`comunicati`) è **424.59 sotto md** (immagine impilata,
alta 220) e **470 da md**, costante fino a 1728: lo scatto è a **md**, non a lg.

⚠ Mutare un'istanza **rigenera il suo sottoalbero**: iterare una lista di istanze annidate
e modificarle dentro il ciclo fa cadere lo script con `The node with id … does not exist`.
Si cerca **un nodo per volta**, si modifica, e si rilegge.

### Il footer: il kit ha cinque altezze, l'atomo ne ha due

Legato `comp-footer-main`, il footer adesso si ricompone per larghezza — e si vede il
problema vero:

| tela | kit | Figma | scarto |
|---|---|---|---|
| 360 | 744.72 | 771.50 | +26.78 |
| 744 | 695.59 | 707.50 | +11.91 |
| 834 | **658.80** | 707.50 | **+48.70** |
| 1024 | 450.80 | 451.00 | +0.20 |
| 1368 | **426.80** | 451.00 | **+24.20** |
| 1728 | 426.80 | 427.00 | +0.20 |

Il kit ha **cinque valori distinti** (744.72 · 695.59 · 658.80 · 450.80 · 426.80) e
`comp-footer-main` ha **due** varianti (`xs` e `md`), con la variabile che scatta a lg.
Servono almeno due stati in più: uno per **md** e uno per **xl**. È la voce «footer a xs»
della coda, che ora ha numeri a tutte le larghezze.

### `.atom-intro-photo-element`: la matrice non copre le tele strette

Le varianti sono `xs|sm|md|lg` × `overlay=none|light|dark|primary-accent|gradient`, ma
esistono solo **7 combinazioni su 20**: `xs`/`sm` hanno soltanto `overlay=none`, `md`
soltanto `dark`. Le tre pagine che usano l'intro fotografica (`comunicati`, `index`,
`foglia-educazione-finanziaria`) la vogliono con `overlay=dark`, quindi **legare il
breakpoint a una variabile la farebbe ricadere in silenzio sul default** — la trappola già
scritta in `CLAUDE.md`. Prima vanno create `xs, overlay=dark` e `sm, overlay=dark`.

## Le due fasce di carosello alle sei tele, e cinque difetti sotto (17/09)

Misurata l'anatomia delle due fasce a tutte e sette le tele. La formula di 1024 —
`24 + intestazione + swiper + 4 + controlli` — **non regge alle altre larghezze**, e i tre
scarti (66 a xs/414, 62 a sm, 44 a xl/xxl) hanno tre cause diverse, tutte nel kit.

### 1. I controlli sono due righe sotto md

Il blocco dopo la `.swiper` ha **tre** figli: la `.swiper-pagination` (**assoluta**, 80×16,
fuori flusso) e **due** `.swiper-action` da 38 — la CTA centrata e le frecce con l'autoplay.
È `flex-column-reverse` sotto md e `flex-md-row` da md, con `row-gap: 24`:

- sotto md → 38 + 24 + 38 = **100**
- da md → **38**

### 2. Da xl la `.swiper` cambia margini

`swiper-corporate.css`, `@media (min-width: 1200px)`: per `track` e `track-over` il margine
passa da `-1.5rem … 0.25rem` a `0 … 1.5rem`. Cioè il `margin-top` negativo che annullava il
padding **sparisce** e il `margin-bottom` passa da 4 a 24: **+24 sopra, +20 sotto = +44**,
esattamente lo scarto misurato a xl e xxl.

Legati a variabili: `mod-cardset/carousel/track/gap-heading` = 24·24·24·24·**48**·**48** e
`…/gap-controls` = 28·28·28·28·**48**·**48**.

### 3. La larghezza della slide è una funzione della larghezza

Avevo fissato le card a **296**, il valore di lg. Nuova variabile
`mod-cardset/carousel/slide-width` = **336 · 516 · 336 · 296 · 356 · 306** (misurata:
`(contenuto riga − 24·(n−1)) / n`), legata alla larghezza delle card nello slot. Nel kit le
slide stanno in fila e **sbordano**, non si dividono la traccia: per questo la larghezza è
fissa e non `FILL`.

### 4. Nove varianti su dieci non implementavano lo slot dichiarato

`mod-cardset-carousel` dichiara la proprietà `cards#15808:9` di tipo **SLOT**, ma **solo**
`pi-position=track, slides=3` aveva un nodo SLOT: nelle altre nove `cards` era un frame
qualunque, e componendo quelle varianti le proprie card non si potevano mettere —
`remove()` rispondeva `Removing this node is not allowed`.

`figma.createSlot` non esiste nella Plugin API. Ma **puntare il riferimento basta**:
`frame.componentPropertyReferences = { slotContentId: 'cards#15808:9' }` e sull'istanza quel
nodo diventa di tipo `SLOT`, con `remove()` e `appendChild()` funzionanti. Verificato prima
di applicarlo, poi applicato a tutte e nove.

⚠ E il contenuto dello slot **non sopravvive al cambio di variante**: cambiando `slides` via
variabile lo slot torna al contenuto d'esempio del componente. Va riempito **per frame**,
dopo che il modo è deciso.

### 5. La timeline del kit è `col-xl-10`

Da xl la colonna della timeline è 10 su 12 (`col-12 col-xl-10 offset-xl-1`), quindi l'albero
è **più stretto** e più alto: 926 a 1368 e 1076 a 1728, contro i 936 di lg. In Figma il
modulo era `FILL` e a 1728 prendeva 1296: la fascia veniva **1040 contro 1200.41**. Dati i
valori misurati a `mod-v-steps/max-width` (336 · 516 · 696 · 936 · **926** · **1076**) e
legato il `maxWidth`, la fascia torna a −4.41 a xl e xxl.

E il rientro: `mod-cardset/carousel/padding-x` è stato **rinominato `BS/container/inset-x`**,
perché non è del carosello — è di ogni fascia — e ora lo usa anche la timeline.

### Stato: `sub-investitori` alle sei tele

| tela | pagina | intro | car 05a | car 03a | timeline | footer |
|---|---|---|---|---|---|---|
| 360 | **+28.96** | −26.78 | −5.42 | +31.19 | +3.19 | +26.78 |
| 744 | **+49.09** | −0.59 | −1.02 | **−0.81** | +39.59 | +11.91 |
| 834 | **+51.10** | **+0.22** | −1.02 | **−0.41** | +3.59 | +48.70 |
| **1024** | **+2.38** | **0** | −1.02 | **−0.41** | +3.59 | **+0.20** |
| 1368 | **−5.62** | **0** | −25.02 | **−0.41** | −4.41 | +24.20 |
| 1728 | **−5.62** | **0** | −1.02 | **−0.41** | −4.41 | **+0.20** |

Era +419.96 · +326.09 · +342.10 · +2.38 · −93.62 · −60.62. Quello che resta ha un nome:

1. **il footer** (+26.78 · +11.91 · **+48.70** · +0.20 · +24.20 · +0.20) — cinque altezze,
   due varianti: voce 4.41;
2. **l'intro a xs** (−26.78) — famiglia intro;
3. **l'intestazione del 03a a xs** (+31.19): il titolo va a tre righe in Figma e a due nel
   kit a 336 di larghezza;
4. **la card statistica a xl** (−25.02): nel kit la didascalia va a capo a 356, in Figma no —
   è il testo d'esempio, non la geometria;
5. **la timeline a sm** (+39.59) a 516 di larghezza;
6. il ±1 / ±4.41 di conversione rem→px, costante a ogni tela.

---

## La tela xs diventa 414, e gli slot dichiarano cosa accettano (17/09)

**Decisione dell'utente**: la tela da **360 si toglie**. Era servita in fase di sviluppo del
kit per vedere quanto reggesse alle larghezze minime, non è una tela di progetto. Le tele di
pagina diventano **sei, una per modo**: 414 · 744 · 834 · 1024 · 1368 · 1728.

Conseguenze sulle variabili, rilette a 414:

| variabile | prima (xs a 360) | ora (xs a 414) |
|---|---|---|
| `mod-cardset/carousel/slide-width` | 336 | **390** |
| `mod-v-steps/max-width` | 336 | **390** |
| `BS/container/inset-x` | 12 | 12 *(invariato: (414−390)/2 = 12)* |

E una cosa che si è vista solo cambiando tela: **le varianti `breakpoint=xs` della library
sono disegnate su 360**. Dove l'altezza di un figlio dipende dalla larghezza, la variante
resta alta come a 360: l'immagine del boxed era 360×193.45 **senza rapporto bloccato**, e a
414 restava 193.45 invece di 209.6. Nel kit sotto md l'immagine è proporzionale
(`width × 309/575`), quindi il rapporto va **bloccato** — `lockAspectRatio()` — sulle
varianti xs, mentre da lg va sbloccato perché lì l'altezza è dichiarata (390). Fatto, e
l'intro a 414 passa da −55.80 a **−26.78**, che è lo stesso residuo di contenuto già noto a
360: non era la tela.

### Gli slot dichiarano cosa accettano e quanti

`editComponentProperty` accetta `preferredValues` e `slotSettings` su una proprietà SLOT.
Dichiarati i tre slot che la fase 3 usa:

| slot | accetta | impostazioni |
|---|---|---|
| `mod-cardset-carousel` / `cards` | `comp-card-icon`, `comp-card-simple-text`, `comp-card-simple-reactive`, `comp-card-portrait`, `.atom-swiper-slide-grid` | min 2, solo questi, **niente stretch** (le slide hanno larghezza propria e sbordano) |
| `mod-v-steps` / `steps` | `.atom-v-steps` | min 2, solo questo, **stretch** (i passi sono `FILL`) |
| `mod-tabella` / `rows` | `.atom-table-row` | min 1, solo questo, **stretch** |

Il censimento delle slide del kit, che ora sta nella descrizione dello slot:
**15 · 8 · 6 · 6 · 6 · 6 · 3 · 3 · 2 · 2** (caroselli 00 · 06 · 01 · 02 · 03a · 03b · 05a ·
05b · 04a · 04b). Avevo messo **6** slide nel `05a`, che ne ha **3**: corretto su tutti i
frame. Non cambia l'altezza della fascia — le slide stanno in fila — ma il conteggio ora è
quello del kit.

### Stato: `sub-investitori` alle sei tele canoniche

| tela | pagina | kit | scarto |
|---|---|---|---|
| **414** (xs) | 4903.50 | 4889.02 | **+14.48** |
| 744 (sm) | 4919.98 | 4870.89 | +49.09 |
| 834 (md) | 5231.29 | 5180.19 | +51.10 |
| **1024** (lg) | 4770.79 | 4768.41 | **+2.38** |
| 1368 (xl) | 4878.79 | 4884.41 | **−5.62** |
| 1728 (xxl) | 4678.79 | 4684.41 | **−5.62** |

---

## Le sei tele canoniche, scelte sui dati (17/09)

Richiesta dell'utente: *«per ogni breakpoint scegliamo una larghezza di tela, anche
adeguando le relative variabili per ogni modo, che sia la più rappresentativa in questo
momento storico degli utilizzatori in Italia del nostro sito e contemporaneamente sia
rappresentata in Figma da uno dei device di prototipazione»*.

I due vincoli si incrociano così:

| modo | tela | perché |
|---|---|---|
| xs | **375** | la prima risoluzione mobile in Italia (15,12 %), il doppio della seconda che cade in xs |
| sm | **744** | nessuna risoluzione di telefono o tablet diffusa cade in sm; 744 è la larghezza di tablet dentro sm |
| md | **834** | 820×1180 (3,32 %) e la famiglia iPad 11" stanno in md; 834 è la misura di prototipazione |
| lg | **1024** | 768×1024 (8,93 %) in verticale e la famiglia iPad 12,9"; unica larghezza di tablet in lg |
| xl | **1280** | 1536×864 (11,54 %), 1366×768 (7,57 %) e 1280×720 (3,78 %) cadono tutte in xl; 1280 è la tela che Figma presenta |
| xxl | **1920** | la prima risoluzione desktop in Italia (22,07 %), tre volte la seconda |

Le quote sono di Statcounter per l'Italia, agosto 2026:

- Statcounter, *Mobile Screen Resolution Stats Italy* — <https://gs.statcounter.com/screen-resolution-stats/mobile/italy>
- Statcounter, *Desktop Screen Resolution Stats Italy* — <https://gs.statcounter.com/screen-resolution-stats/desktop/italy>
- Statcounter, *Tablet Screen Resolution Stats Italy* — <https://gs.statcounter.com/screen-resolution-stats/tablet/italy>

⚠ **Il lato Figma non è verificato.** L'API dei plugin non espone `prototypeDevice` in questo
ambiente e la pagina di aiuto di Figma (*Set prototype device and background settings*,
<https://help.figma.com/hc/en-us/articles/21158597546391>) non elenca le misure dei preset.
Che 375 · 744 · 834 · 1024 · 1280 · 1920 siano *esattamente* sei preset del pannello è una
mia ricostruzione: va confermata nell'app. Se un preset non c'è, la tela si sposta e con
essa i valori delle variabili qui sotto — non la struttura.

### Variabili adeguate ai nuovi modi

| variabile | xs | sm | md | lg | xl | xxl |
|---|---|---|---|---|---|---|
| `BS/container/inset-x` | 12 | 114 | 69 | 44 | 82 | 312 |
| `mod-cardset/carousel/slide-width` (03a) | 351 | 516 | 336 | 296 | 356 | 306 |
| `mod-cardset/carousel/slide-width-outer-nav` (05a) | 351 | 516 | 336 | 296 | 292,66 | 342,66 |
| `mod-v-steps/max-width` | 351 | 516 | 696 | 936 | 926 | 1076 |

La seconda variabile è nuova: **due caroselli sulla stessa pagina non hanno la stessa
larghezza di slide**. Il `.swiper` di 03a esce dal box di contenuto (12 a xs, 24 da sm);
quello di 05a *rientra* di 71 a xl e 86 a xxl per lasciare fuori le frecce, e a xxl mostra
tre slide invece di quattro. Lo slot delle card è centrato (`primaryAxisAlignItems: CENTER`):
i 95 di margine a xl e i 110 a xxl vengono da sé, e coincidono col rientro del kit più i 24
di padding della `.swiper`.

## Due difetti nell'intestazione di fascia, chiusi

Misurando `sub-investitori` a 375 la fascia 03a dava 556 contro 524,81. Tutto lo scarto era
nell'intestazione: **156 contro 120,81**.

1. **Peso**: il titolo usava `heading/heading-2`, cioè **Bold**. Nel kit l'`h2.heading` di
   base è 700, ma **28 su 32** portano `.fw-medium` → 500, e tutte le intestazioni di fascia
   sono fra quelle. Nuovo stile **`heading/heading-2-medium`** (28 / Medium / 130 %), applicato
   ai tre varianti `type=full`. Il gemello Bold resta, come `heading/heading-3-strong` accanto
   a `heading/heading-3`.
2. **Padding laterale**: la variante `alignment=center` aveva 16 di padding destro e sinistro
   sulla riga del testo. Il kit non li ha (`.content-heading` misura 351 a 375, con l'h2 a
   351). Rimossi: il titolo recupera 32 di larghezza e sta in due righe come nel browser.

Effetto misurato: 03a a 375 da 556 a 520 (kit 524,81) e la timeline a 744 da 1232 a 1196
(kit 1192,41) — la stessa intestazione sta in ogni fascia, quindi la correzione vale su 124
istanze.

## Il footer, chiuso (era CODA 4.41)

Il footer valeva fino a **+48,70** e sta in tutte e dieci le pagine. Aperto in due, come il
kit: `comp-footer-main` (`.section-footer-info`) e `comp-footer-bottom` (`.section-footer-extra`).

**`comp-footer-bottom`** — tre difetti, tutti di contenuto e di ritmo:
- lo slot `logos` aveva **una** badge su due, e quella che c'era portava l'immagine dell'altra
  stirata a 220×110. Caricata la badge vera del kit (`webranking-badge@2x.webp`) e messa su
  tutti i sei frame più il pilota; le due badge ora sono 220×110 e 150×70 (199,19×99,59 e
  135,81×63,38 a 375, dove il kit le scala in blocco di 0,9054);
- il gap fra il copyright e i link era 24, nel kit è **16** (`gap-3`), mentre i 24 separano la
  fila delle badge dal blocco di testo (`row g-4`). Le due colonne sono ora raccolte in un
  `col-testi` con gap 16;
- risultato: **275,59 · 246 · 246 · 158 · 158 · 158**, cioè il kit al centesimo a tutte e sei
  le tele.

**`comp-footer-main`** — quattro difetti:
- la prima colonna era alta 84 contro 72: il logo stava senza la sua `.footer-media-area` (24
  di altezza con l'immagine da 16 centrata), la social bar era alta 36 con cinque tondi da 24
  (o 36) invece di 32, e il gap era 32 invece di 16. Ricostruita: area 24, gap legato a
  `comp-footer-main/brand-gap` (16 fino a sm, 24 da md), barra 208×32 col passo del kit
  (3 + 32·5 + 10,5·4 + 3);
- il padding verticale era 40 fisso: il kit ha `.row my-4` (24) e da md `.my-md-3 + .py-md-4`
  (40). Legato a `comp-footer-main/block-padding-y`;
- lo stacco fra la fascia del marchio e la griglia dei link era 16: il kit ha 24 e da md
  aggiunge `.mb-md-3` (40). Legato a `comp-footer-main/rows-gap`;
- le due colonne dei link avevano `minWidth: 960`, quindi impilavano sempre. Portate a **336**
  (il box di contenuto di `col-md-6` a 834): impilano sotto md e vanno a fianco a md, che è il
  comportamento del kit — **senza aggiungere una variante**;
- la variante `md` (che nel kit vale da lg) teneva tre colonne `FILL`, cioè sempre 4/4/4. Il
  kit è 4/4/4 a lg e **3/5/4 da xl**. Le tre colonne sono ora `FIXED` con la larghezza legata
  a `comp-footer-main/col-{1,2,3}/width` (296/296/296 · 261/451/356 · 306/526/416).

Il footer passa da **+22,31 / +11,91 / +48,70 / +0,20 / +24,20 / +0,20** a
**+0,41 / +0,41 / +0,20 / +0,20 / +0,20 / +0,20**.

## Dove sta `sub-investitori` adesso

| tela | Figma | kit | Δ | intro | 05a | fascia 3 | fascia 4 | timeline | 03a | footer |
|---|---|---|---|---|---|---|---|---|---|---|
| 375 | 5096,26 | 5103,69 | **−7,42** | −0,79 | −5,42 | 0 | 0 | +3,19 | −4,81 | +0,41 |
| 744 | 4872,48 | 4870,89 | **+1,59** | −0,59 | −1,02 | +0,01 | 0 | +3,59 | −0,81 | +0,41 |
| 834 | 5182,79 | 5180,19 | **+2,60** | +0,22 | −1,02 | +0,01 | 0 | +3,59 | −0,41 | +0,20 |
| 1024 | 4770,79 | 4768,41 | **+2,38** | 0 | −1,02 | +0,01 | 0 | +3,59 | −0,41 | +0,20 |
| 1280 | 4878,79 | 4884,41 | **−5,62** | 0 | −1,02 | +0,01 | 0 | −4,41 | −0,41 | +0,20 |
| 1920 | 4678,79 | 4684,41 | **−5,62** | 0 | −1,02 | +0,01 | 0 | −4,41 | −0,41 | +0,20 |

Le fasce 3 e 4 sono ancora segnaposto, alti esattamente quanto il kit (v. CODA 4.40).
Gli scarti che restano sono nominati: la timeline (±3,6 / −4,4, CODA 4.24), l'intestazione
del 05a a 375 (−5,42: tre righe da 36 contro 109,22, cioè il titolo va a capo allo stesso
punto ma con l'interlinea arrotondata), il 03a a 375 (−4,81) e il −1,02 costante del 05a.

`foglia-manager` è passato dalla tela 360 a **375**: da +67,82 a **−0,19**.

La page «Pagine del kit» è in ordine: nove frame in fila a `y = 0`, gutter 100, niente
sciolto.

---

## Le dieci pagine alle sei tele: 60 frame

La page «Pagine del kit» ha ora **60 frame**, dieci pagine per sei tele, in fila a `y = 0`
con gutter 100 dentro una pagina e 400 fra pagine. Niente sciolto.

| pagina | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| index | −0,59 | −0,19 | +0,20 | +0,20 | +0,20 | +0,20 |
| menu | −0,19 | −0,19 | +0,42 | +0,42 | +0,42 | +0,42 |
| footer | −0,41 | −0,41 | −0,61 | −0,61 | −0,61 | −0,61 |
| comunicati | −0,59 | −0,19 | +0,20 | +0,20 | +0,20 | +0,20 |
| sub-investitori | −7,42 | +1,59 | +2,60 | +2,38 | −5,62 | −5,62 |
| sub-sostenibilita | −0,38 | −0,18 | +0,42 | +0,20 | +0,20 | +0,20 |
| foglia-comunicati | **0** | **0** | +0,61 | +0,61 | +0,61 | +0,61 |
| foglia-customerexp | −0,40 | **−32,18** | **−31,58** | +0,20 | +0,20 | +0,20 |
| foglia-educazione-finanziaria | −1 | −0,59 | **0** | **0** | **0** | **0** |
| foglia-manager | −0,19 | −0,19 | +0,42 | +0,42 | +0,42 | +0,42 |

**Cosa è vero in questi frame e cosa no.** Header, intro e footer sono istanze dei moduli, e
misurano. Le fasce centrali di nove pagine su dieci sono **segnaposto grigi** alti esattamente
quanto il kit, col nome della `section` che ci va: lo scheletro è fedele al pixel, il contenuto
è da comporre (CODA 4.56). Solo `sub-investitori` ha moduli veri in ogni fascia — ed è per
questo che è l'unica con scarti sopra l'unità: sono i residui nominati dei moduli
(timeline ±3,6/−4,4, intestazione del 05a a xs −5,42, 03a a xs −4,81).

### Come sono state costruite

Un frame nuovo si **clona da un frame della stessa tela** di un'altra pagina che usi lo stesso
intro. Così il modo di `Layout` non cambia, e quindi non cambia variante: il contenuto degli
slot (le due badge del footer) e gli override booleani restano al loro posto. Clonare da
un'altra tela li azzera tutti — è costato tre giri di correzioni su `foglia-manager` prima di
capirlo.

Gli abbinamenti usati:

- intro **boxed** → si clona `sub-investitori`: `sub-sostenibilita`, `foglia-customerexp`,
  `foglia-comunicati` (in modo «solo titolo»)
- intro **fotografica** → si clona `comunicati`: `index`, `foglia-educazione-finanziaria`
- intro **boxed minimal** → `foglia-manager` e `menu` (che nel kit hanno la stessa pila, tranne
  la fascia 2 a 1920: 627 contro 679)
- nessun intro → `footer`, che è la vetrina dei due template di footer

### Le tre correzioni di modulo che hanno sbloccato le pagine

1. **`mod-footer/has-info`** e **`comp-footer-bottom/has-partner-badges`** (chiudono CODA 4.37).
   La prima spegne la fascia informativa: serve a `foglia-educazione-finanziaria`, il cui footer
   è solo l'extra (275,59 · 246 · 246 · 158 · 158 · 158), e al «Footer slim» di `footer.shtml`.
   La seconda toglie le badge partner: è la «Slim structure» che l'include del kit documenta a
   commento. Insieme danno 152 · 112 · 72 · 72 · 72 · 72, il kit al centesimo.
2. **`comp-footer/slim-breakpoint`** = xs · xs · md · md · md · md. Il footer extra «slim» va
   in riga a **md** (`.flex-md-row`), quello pieno a **lg** (`col-lg-6`). Due soglie diverse
   sullo stesso componente, due variabili.
3. **`page/section-gap`** = 32 · 32 · 48 · 48 · 48 · 48, lo stacco fra due `section`.
   ⚠ Non è `section/section-spacer`, che vale 48/64: legarlo per sbaglio aveva allungato
   `foglia-manager` e `menu` di 16 per tela.

Più due 32 mancanti nelle varianti **xs** e **sm** di `.atom-intro-photo-element`: i 32 della
`section` sopra e il `pb-5` sotto il testo. Con quelli, le tre pagine col fotografico chiudono
a ±1.

### Due trappole nuove, misurate

- **La sonda si ferma a 6 elementi per selettore.** `index` sembrava avere sei fasce e ne ha
  **nove**: il divario finiva in un finto «gap» di 2328 prima del footer. Con `--max=12` la
  pila è tornata. Quando i conti di una pila non tornano, la prima ipotesi è il tetto della
  sonda.
- **Il header è già responsive in `HUG`**: `comp-header-main` è 52 sotto md e 64 da md, quindi
  l'istanza fa da sé i 96 e i 108 del `padding-top` del body. Bloccarlo a `FIXED` lo teneva a
  108 anche a sm.

### Gli scarti che restano, nominati

- **`foglia-customerexp` a sm e md, −32,18 e −31,58**: la pagina usa
  `module-intro-boxed-02`, la cui foto è 32 più alta (322,19 e 341 contro 290,19 e 309).
  `targetAspectRatio` è in sola lettura, e su un nodo dentro un'istanza il rapporto torna
  quello del componente: la foto non si riproporziona per pagina. Servirebbe un asse
  `img-ratio` sull'atomo (CODA 4.57).
- **`foglia-comunicati`, il fondo**: l'intro «solo titolo» del kit non ha sfondo, ma in Figma
  `has-img=false` esiste solo con `bg-color=alt`, che lo dipinge. Le altezze tornano, il
  colore no (CODA 4.59).
- **`sub-investitori`**: i residui dei moduli, già nominati sopra.

### Prossimo passo

Comporre le fasce centrali, una famiglia per volta anziché una pagina per volta: i caroselli
sono 14 fasce su nove pagine, le `section-context` e `section-visual` tornano in tre pagine
ciascuna. Il censimento di quale profilo di carosello (traccia piena o rientro delle frecce)
usa ogni fascia è la prima cosa da fare — v. CODA 4.51.

---

## Caroselli: quattro fasce vere, e la scoperta che le altre non dipendono dal carosello

Dopo il censimento e la ristrutturazione dei token, ho composto:

| fascia | pagina | scarto alle sei tele |
|---|---|---|
| **03a** | index (fascia 7) | −0,81 · −0,81 · −0,41 · −0,41 · −0,41 · −0,41 |
| **03b** | foglia-comunicati (fascia 3) | −0,81 · −0,81 · −0,41 · −0,41 · −0,41 · −0,41 |
| **00** | index (fascia 2) | −0,61 a tutte e sei |
| **06** | sub-sostenibilita (fascia 4) | −0,81 · −0,81 · −0,81 · *griglia* · *griglia* · *griglia* |

Il 06 da lg non è più un carosello: la `.swiper` diventa una **griglia 3×3** alta 829,22
(tre righe di 244,41 con 48 di gap). Lì la fascia resta a segnaposto, alta quanto il kit
(CODA 4.64).

### Le fasce che restano sono bloccate dalle card

Questa è la cosa utile da sapere per il prossimo giro. La geometria del carosello è chiusa:
traccia (`full`/`inset`), profilo di `slidesPerView`, `pi-position`, i due gap e i controlli.
Le dieci fasce che mancano aspettano **componenti card**, che sono un'altra famiglia:

| card del kit | fasce | stato in Figma |
|---|---|---|
| `card-icon-01` | 00 · 05a | `comp-card-icon size=medium` ✔ |
| `card-icon-03` | 06 | `comp-card-icon size=large` ✔ (corretto in questo giro) |
| `card-icon-02` | 05b | **manca**: icona 24, titolo 24, corpo `.card-text` su più righe |
| `card-simple-comunicato-01` | 03a · 03b | ✔ |
| `card-simple-reactive-01` | 01 (×2 pagine) | da mappare: immagine + titolo + testo + footer |
| `card-simple-reactive-02` | 05c | da mappare: come sopra senza il testo |
| `card-portrait-01` | 02 | da mappare |
| `card-simple-evento-01` | 04a · 04b | da mappare, tre per slide-griglia (CODA 4.40) |

### Due correzioni di componente

**`comp-card-icon size=large`** aveva lo stacco titolo → corpo a 8 dove il kit ha 16, e il
corpo su `label/caption` senza maiuscolo. Il corpo di `card-icon-03` è una `.caption` del kit:
16 / 600 / **maiuscolo** / letter-spacing 0,16. E qui è emersa una cosa che vale in generale:
**la stessa classe `.caption` rende 20 fuori dalla card e 24 dentro un `.card-wrap`**, perché
la line-box la detta il contenitore. Nuovo stile `asset-specific/card/caption`; `label/caption`
resta per il caso fuori.

**Due varianti nuove nei controlli** (dal giro precedente): «frecce senza CTA» a xs e md, che
mancavano e servono a ogni carosello senza bottone.

### Tre trappole nuove, misurate

- **Su un clone appena fatto `findAll` non entra nelle istanze annidate.** Con la guardia
  `if (x)` l'errore passa in silenzio: sul 03b il CTA non si era spento e non l'avevo visto.
  Si clona in una chiamata e si mutano i figli nella successiva.
- **`resetOverrides()` toglie anche i binding di variabile.** Dopo un reset: variante →
  binding → testo, ognuno verificato a parte.
- **Un override di `textCase` o `lineHeight` sopravvive al cambio di stile** e vince in
  silenzio. E il valore riletto subito dopo la scrittura è spesso ancora quello vecchio: la
  card del 06 sembrava sbagliata per due giri, e in realtà era già giusta.

## Le ultime due card, e tre fasce nuove (17/09)

### `card-portrait-01` → `comp-card-portrait`

Il kit dichiara `.card.card-portrait { max-width: 22.25rem }`, cioè **356 a ogni tela**, e un
rapporto **2:3**. Quindi la larghezza resa è `min(slide, 356)` e l'altezza è larghezza × 1,5:

| tela | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| slide (traccia piena, 1·2·3·4) | 351 | 516 | 336 | 296 | 356 | 306 |
| card = `min(slide, 356)` | 351 | **356** | 336 | 296 | 356 | 306 |
| altezza = card × 1,5 | 526,5 | 534 | 504 | 444 | 534 | 459 |

Due scritture: `comp-card-portrait/max-width` = 356 costante, e `lockAspectRatio()` sulle
undici varianti — sono disegnate su 360, quindi senza il blocco a 375 restavano alte come a
360.

**Fascia 5 di `index` (carosello 02)**: composta alle sei tele, slide esatte al pixel
(scarto 0 su tutte e sei), fascia a −1,22 / −0,81 / −0,81 / −0,41 / −0,41 / −0,41.

### `card-simple-evento-01` → `comp-card-simple-text`

Non c'era niente da costruire. È `comp-card-simple-text` con `has-abstract=false`,
`has-CTAs=true`, `has-2nd-CTA=false`, `has-details=false` e lo slot `tag` vuoto. E
**`.atom-swiper-slide-grid` era già esatta**: 456×582 a xs (tre card impilate, gap 24) e
636×406 a xxl (una `row` di due card da 306 più una da 636).

Serviva un token solo: `mod-cardset/carousel/track-over/padding-top` = 48·48·48·48·24·24,
il `padding-top` della section esterna che avvolge 04a e 04b — reso 28 a xs/sm e 34 da md,
perché il margine negativo della `.swiper` se ne mangia una parte.

**Fascia 4 di `sub-investitori` (04b)**: −0,41 alle sei tele.
**Fascia 8 di `index` (04a)**: **0 esatto** alle sei tele.

### La riparazione dell'ordine delle fasce di `index`

Inserendo il carosello 02 ho scritto `m.children[5]` con la sola guardia «il nome comincia
per DA COMPORRE». Il figlio 5 **era** un segnaposto, ma della fascia **4**
(`section-bg.section-spit.bg-primary`): la fascia 4 è finita cancellata e la 5 duplicata.
Sei tele fuori di +165,92 / +161,27 / −29,47 / +170,17 / +365,94 / +276,13, e il collaudo
l'ha visto solo sul totale.

Riparata scambiando i figli 5 e 7 e rimettendo il margine in mezzo. Da qui in poi la guardia
legge **il numero di fascia**, non la famiglia.

### Censimento dopo la famiglia card

| pagina | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| index | −4,95 | −3,80 | −3,12 | −2,29 | −2,13 | −2,16 |
| sub-investitori | +0,16 | +1,18 | +2,19 | +1,97 | −6,03 | −6,03 |
| sub-sostenibilita | −2,18 | −1,99 | −1,56 | −0,96 | −0,97 | **+24,22** |
| foglia-educazione-finanziaria | −2,31 | −1,57 | −1,10 | −1,08 | −0,91 | −0,94 |
| foglia-comunicati | −0,81 | −0,81 | +0,20 | +0,21 | +0,21 | +0,20 |
| foglia-customerexp | −4,51 | **−36,37** | **−35,70** | −3,91 | −3,89 | −3,93 |
| footer | −0,41 | −0,41 | −0,61 | −0,61 | −0,61 | −0,61 |
| foglia-manager | −0,19 | −0,18 | +0,42 | +0,42 | +0,42 | +0,42 |
| comunicati | −0,59 | −0,18 | +0,21 | +0,20 | +0,20 | +0,21 |
| menu | −0,19 | −0,18 | +0,42 | +0,42 | +0,42 | +0,42 |

I tre scarti in grassetto sono nominati: `+24,22` è la 4.75 (metrica del font sul corpo della
card 05b a xxl), `−36,37`/`−35,70` sono la 4.57 (foto del boxed-02, −32) più la 4.74 (05c,
−4,1 costante). Il `−6,03` di `sub-investitori` da xl è la timeline (4.24). Tutto il resto è
il residuo sub-pixel delle fasce composte, che si somma per pagina.

## section-visual e section-context (17/09)

### Il censimento, prima di tutto

| classe | fasce | dove |
|---|---|---|
| `section-visual` | **2** | `index` 6 (due oggetti), `foglia-educazione-finanziaria` 3 (`mode-minimal`) |
| `section-context` | **2** | `foglia-customerexp` 4 (una `figure-table`) e 5 (prosa su `bg-pattern`) |
| `section-spit` | 3 | `index` 4, `foglia-customerexp` 2, `sub-sostenibilita` 5 — altra famiglia |

**`section-context` non è una famiglia.** Nel CSS del kit la classe compare in **una sola
regola**, e come selettore del ritmo: `main .section:has(+ .section-bg, + .section-visual,
+ .section-module, + .section-context) { margin-bottom: 3rem }`. Zero dichiarazioni proprie.
È una marca semantica, non un componente. E «contextual» in Figma (`.atom-contextual-object`,
`mod-contextual`) è un'altra cosa: il rail laterale di `foglia-manager` e `menu`.

### section-visual: due forme, un modulo

`.visual .visual-object` è `height: 25rem` (**400 fisso**) con `align-items: end`.
`.visual.mode-minimal .visual-object` è `height: auto; min-height: 17rem` (**272**) con
`align-items: center` e `flex-grow: 1` sul body. In Figma sono già le tre varianti di
`mod-visual-minimal` (`single` · `double` · `triple`).

**Quattro correzioni al modulo:**

1. **Le tre varianti appuntavano `Layout` a lg.** Slegate.
2. **Il pavimento delle colonne.** Il kit impila `col-12 col-md-6` sotto 768. Con una `WRAP`
   il pavimento giusto è **384** (metà di 768: 2×384 supera ogni larghezza sm, che arriva a
   767) e **360** a xs, perché a 375 un pavimento di 384 sborda di 9. Un solo token,
   `mod-visual/minimal/col-min-width`, rende giusto anche il `triple` a tutte e sei le tele.
   Lo stesso pavimento c'era, come letterale 384, anche sull'istanza dell'atomo dentro la
   colonna: a xs la scatola del testo veniva 288 invece di 279.
3. **Il container dentro il body.** `type=single` mette un `.container` dentro un
   `.visual-body` che ha 48 di padding per lato: il contenitore vale `min(tela − 96,
   container max-width)`, cioè 279 · 540 · 720 · 928 · 1140 · 1320. A xs e a lg lo strozzo
   morde, quindi la colonna di testo è **255** e **517,33** e non i 366 e 536 di
   `BS/col-inner`. Il `min-width` di 360 legato su quel container lo faceva sbordare di 81.
   Pavimento rimosso, `mod-visual/minimal/text-width` corretto nei due modi.
4. **Il velo e la freccia.** Il velo era un fill ad hoc per istanza, con tre bianchi diversi
   (40 · 75 · 80 %). Il kit ha due sole opzioni e le accoppia al tema: `dark` = `#000` a 0,4
   (e porta `data-bs-theme=dark`), `light` = `#fff` a 0,6. Nuova `mod-visual/overlay` nella
   collection `Theme`. E il bottone dell'atomo non aveva la freccia: 187 invece di 214.

**Le due fasce chiudono a zero esatto alle sei tele**: 272 costante (fef 3) e
800 · 800 · 400 · 400 · 400 · 400 (index 6). Le scatole di testo combaciano col kit
(279 · 648 · 321 · 416 · 544 · 864), tranne dove il kit stringe il body al testo
(secondo oggetto a sm, entrambi a xxl): là il `.visual-body` è un flex item che fa
shrink-to-fit e Figma tiene il frame a `FILL`. Non cambia altezza né resa visibile.

### section-context: la fascia di prosa

`foglia-customerexp` 5 è `section-context section-bg bg-pattern` in tema scuro. Anatomia,
misurata:

```
section-bg/padding-y (32 · 32 · 48 · 48 · 48 · 48)
  intestazione     55,20  =  24 (separator) + 31,20 (h3 24/130%)
  stacco           32     (costante alle sei tele: 24 di gutter + gli 8 dell'h3 che collassano)
  contenuto        Σ paragrafi + 24 × (n − 1)
section-bg/padding-y
```

Colonna: `col-12 col-lg-8 offset-lg-2` → **351 · 516 · 696 · 616 · 736 · 856**. Nuovo token
`page/body-column/lg-8-offset-2` (sei usi nel kit). A xs è un letterale 351 perché
`BS/col-inner/12` vale 366: **i token di colonna a xs sono tarati su una tela di 390**, non
sui 375 di progetto (CODA 4.86, da decidere).

**Due cose scoperte qui valgono per tutta la prosa che resta:**

- **L'interlinea in percentuale costa 0,2 per riga.** `body/body-default` era 140 % su 18 e
  Figma arrotondava la riga a 25 invece di 25,2: 16 righe = −3,2, 28 righe = −5,6. Portato a
  **PIXELS 25,1875**, il valore *usato* dal browser (1,4 × 18 agganciato alla griglia di
  1/64). Resta solo l'arrotondamento a intero della scatola del TEXT, che è per paragrafo.
- **`comp-intestazione-fascia type=full` non ha il livello di titolo**: è inchiodato a
  `heading/heading-2-medium` (28). Due delle 25 intestazioni del kit sono `h3 fw-medium` (24),
  entrambe in questa pagina. Per ora un override di stile sull'istanza; l'asse `title-level`
  è un cambio di API (CODA 4.87).

Il fondo `bg-section-pattern-01.jpg` non era nella library: caricato dal kit con
`upload_assets` come fill immagine sulle sei fasce.

| tela | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| fascia 5 | +1,55 | **+26,23** | +2,36 | +1,80 | +2,36 | +1,55 |
| foglia-customerexp | −2,96 | −10,14 | −33,34 | −2,11 | −1,53 | −2,38 |

Il **+26,23** a sm è una riga in più sul terzo paragrafo: stesso font (Inter 18,
letter-spacing normale) e stessa colonna (516), ma il motore di testo di Figma ci mette 5
righe dove il browser ne fa 4. È la 4.75.

### Quello che resta di `section-context`

La fascia 4 è una `figure-table figure-table-bordered`: figcaption + descrizione + tabella
5 colonne × 6 righe + **due** `figure-extra`. Le altezze di riga cambiano per tela (52 · 79 ·
106) perché dipendono da quante righe fa la cella più lunga, e sotto md la tabella scorre in
orizzontale (604,53 dentro un box di 351). Non è lavoro da «contextual»: è la famiglia
**tabelle**, con la 4.25 ancora aperta sulle larghezze di colonna. Va fatta come tale.

## section-spit: tre fasce, e la radice dei token a xs (18/09)

### Il censimento ha cambiato l'ordine

Prima di partire con le tabelle ho censito quello che resta: **19 segnaposto**. E la tabella
è **una** fascia, mentre `section-spit` sono **tre**. L'ordine che avevo proposto («prima le
tabelle») era sbagliato: rifatto il conto, si parte dallo spit.

| gruppo | fasce | note |
|---|---|---|
| `section-spit` | **3** | due include: `content-evidence-dark-01` (index 4, customerexp 2) e `content-evidence-01` (sub-sostenibilita 5) |
| corpi di pagina (`section` semplici) | 11 | `foglia-manager` e `menu` hanno lo stesso contenuto |
| una volta ciascuna | 5 | tabella, carosello 06 a griglia, module-display, immagine segnaposto |

### La radice dei token a xs

Cercando la larghezza della colonna sono risalito a `BS/viewport/default-width`: valeva
**414 · 744 · 834 · 1024 · 1368 · 1728**, cioè il set di tele *precedente*. A xs quel valore
fa anche da container (Bootstrap non dà max-width a xs), e da lì scendono i 24 `BS/col/*` e
`BS/col-inner/*`: `col/12` = 414 − 24 = 390, `col-inner/12` = 366.

Ritarato sulle sei tele di progetto e ricalcolati i 24 token (`col/12` → 375,
`col-inner/12` → 351). **Sui 60 frame non si è mosso niente**, e il motivo è istruttivo:
quei token li consumano quasi tutti come `maxWidth`, e un cap più larzo del contenitore è
inerte. Uno scarto di +15 a xs poteva starci dentro per settimane senza farsi vedere.

Il +1 per tela comparso su `index` e `foglia-educazione-finanziaria` non viene da qui ma
dall'interlinea in pixel del giro precedente: il `carosello 01` passa da −1,08 a **−0,08** a
lg. Il ritaraggio ha invece permesso di togliere i due letterali che avevo messo a xs nei
token di colonna di corpo, che ora sono alias puri.

### `content-evidence-dark-01` — due fasce, nessun modulo

In Figma non c'è: `mod-lancio` è l'*altro* include (card a destra) e `mod-widget-foto` è la
card persona. Le due fasce sono composte da atomi nel frame di pagina.

Anatomia, misurata:

```
section-bg/padding-y (32 · 32 · 48 · 48 · 48 · 48)          ← il .row g-4 ne mangia 24 in cima,
  riga = page/row-content-width (351 · 516 · 696 · 936 · 1116 · 1296)    ma il totale non cambia
    colonna testo = page/body-column/lg-6 (351 · 516 · 696 · 456 · 546 · 636), gap 24
      comp-intestazione-fascia (caption + h2)      120,81 · 84,41
      img (solo sotto lg, rapporto 696:358)        180,53 · 265,41 · 358
      .content.content-evidence (bordo 2 a sinistra, padding 8/16)
      .btn-container (btn-primary-accent sm)       38
    colonna immagine (solo da lg), centrata in verticale
section-bg/padding-y
```

Sotto lg il kit ha **due** copie dell'immagine (`d-lg-none` in linea, `d-none d-lg-flex` a
destra): in Figma sono due nodi e la visibilità si decide per frame.

| tela | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| index 4 e customerexp 2 | −0,30 | −0,34 | −0,16 | +0,06 | −0,34 | +0,01 |

### `content-evidence-01` — la card download era un altro componente

La terza fascia (`sub-sostenibilita` 5) ha due `card-download-01` a destra invece della foto,
e va a due colonne da **md** (`col-md-6`), non da lg: nuovo token `page/body-column/md-6`
(351 · 516 · **336** · 456 · 546 · 636).

La card l'avevo data per `comp-card-simple-text`, e sarebbe venuta **158** invece di 112,
perché il suo `bottom` impila i dettagli sotto il CTA mentre il kit li mette in fila. Provando
a girare quel `bottom` in orizzontale è uscita una trappola nuova: **`layoutMode` non si può
sovrascrivere su un figlio di istanza, e non solleva errori** — il valore riletto è ancora
quello del componente.

Il componente giusto è **`comp-card-link`**, che ha già il `bottom` in
`HORIZONTAL SPACE_BETWEEN` con due colonne-slot. Con `has-top=false`, `has-abstract=false`,
`column-1` = un `btn-link sm` e `column-2` = il peso, la card fa **112** esatti — e **138** a
md, dove il titolo va a due righe, come il kit.

| tela | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| sub-sostenibilita 5 | +0,47 | −0,16 | +0,28 | −0,34 | −0,16 | −0,16 |

### Censimento dopo lo spit

| pagina | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| index | −4,25 | −3,13 | −2,28 | −1,23 | −1,47 | −1,14 |
| sub-investitori | +0,16 | +1,18 | +2,19 | +1,97 | −6,03 | −6,03 |
| sub-sostenibilita | −1,71 | −2,14 | −1,28 | −1,31 | −1,13 | **+24,06** |
| foglia-educazione-finanziaria | −1,31 | −0,57 | −0,10 | −0,08 | +0,09 | +0,06 |
| foglia-comunicati | −0,81 | −0,81 | +0,20 | +0,21 | +0,21 | +0,20 |
| foglia-customerexp | −3,26 | −10,48 | **−33,50** | −2,05 | −1,88 | −2,37 |
| footer | −0,41 | −0,41 | −0,61 | −0,61 | −0,61 | −0,61 |
| foglia-manager | −0,19 | −0,18 | +0,42 | +0,42 | +0,42 | +0,42 |
| comunicati | −0,59 | −0,18 | +0,21 | +0,20 | +0,20 | +0,21 |
| menu | −0,19 | −0,18 | +0,42 | +0,42 | +0,42 | +0,42 |

**16 segnaposto** restano: 11 corpi di pagina, la tabella, il carosello 06 a griglia, il
module-display, l'immagine segnaposto e la barra a pillole dentro la fascia 2 di `index`.

## I tre assi di library (18/09)

Autorizzati dall'utente. Tutti e tre chiusi, e **sui 60 frame non si è mosso niente**: il
censimento dopo è identico a quello prima, come deve essere per un'aggiunta di asse col
valore di default uguale al comportamento storico.

### La ricetta, provata tre volte

1. **Rinominare tutte le varianti** aggiungendo `nuovo-asse=valore`. L'asse nasce da lì:
   `addComponentProperty` serve solo per BOOLEAN, TEXT e INSTANCE_SWAP.
2. **Clonare** le varianti che servono nel valore nuovo, spostando il clone **fuori dal set**
   prima di rinominarlo (dentro, il nome collide).
3. Rimetterlo dentro, **ricablare i riferimenti** e cambiare quel che l'asse deve cambiare.

Il ricablaggio si fa camminando i due alberi **in parallelo per indice**, copiando
`componentPropertyReferences`, fermandosi sulle `INSTANCE` e abortendo se nomi o numero di
figli non combaciano. Su **34 riferimenti** in tre set: zero salti. Cercare per nome è più
fragile, perché i nomi si ripetono (`cta-wrap`, `row`, `text`).

### `comp-card-link` → `title-level = h3 | h4`

Due varianti. `h3` (heading/heading-3, 24) è il default storico; `h4` (heading/heading-4, 20)
è il `card-title h4 fw-medium` di `card-download-01`. Le dodici card di `sub-sostenibilita`
portate su `h4`: card 112 (138 a md), fascia invariata.

Qui è uscita una trappola nuova: **scrivere `fontSize` o `lineHeight` dopo
`setTextStyleIdAsync` stacca lo stile.** Il `textStyleId` era tornato vuoto e la geometria era
giusta solo per i due valori crudi che avevo scritto dopo.

### `comp-intestazione-fascia` → `title-level = h2 | h3`

Da 6 a 9 varianti: le tre `type=full` clonate per `h3`. Su `type=mini` il valore è `h3` per
costruzione (il suo titolo *è* un h3); su `tabs` e `dropdown` non c'è titolo e il valore è
inerte. Le sei intestazioni della fascia 5 di `foglia-customerexp` portate su `h3`: 55 di
altezza, come l'override di stile che avevano prima — ma ora la fonte di verità è il
componente.

| variante | altezza |
|---|---|
| `type=full, title-level=h2` | 84 (24 separator + 20 caption + 4 + 36) |
| `type=full, title-level=h3` | **79** (… + 31) |
| `type=full, title-level=h3`, caption spenta | **55** = 24 + 31 |

### `mod-lancio` → `right-content = cards | image`

L'asse era la parte facile. Misurando il modulo sono venuti fuori **quattro scarti** rispetto
al kit, che c'erano già:

| | Figma prima | kit |
|---|---|---|
| gap fra le colonne | 32 | **24** (il gutter `g-4`) |
| gap interno della colonna | 32 | **24** |
| padding verticale di `.content-evidence` | 16 + 16 | **8 + 8** |
| CTA | `size=default` (46) | **`sm`** (38) |

Più un bottone **dentro** il blocco citazione, che nessuno dei tre include del kit ha
(nascosto, non rimosso: è un componente condiviso). Corretti tutti, poi aggiunta la variante
`image`.

**Le colonne restano a `FILL` con un pavimento**, e questo dà il kit esatto senza token per
modo: a md (696) 336 + 24 + 336, a lg 456, a xl 546, a xxl 636, e sotto md si impilano. Il
token è `BS/two-columns/stack-floor` (360 a xs, 384 da sm), rinominato da
`mod-visual/minimal/col-min-width` perché ora serve due moduli. È **meglio** dei token
`page/body-column/*` che ho usato nelle fasce composte a mano: lì la larghezza è dichiarata,
qui è derivata.

Sulla variante `image` il kit ha **due** copie della foto — `d-lg-none` in linea fra
intestazione e testo, `d-none d-lg-flex` a destra — e le governano due booleane
(`has-img-inline`, `has-img-side`) da accendere per tela nel frame di pagina: Figma non può
cambiare visibilità al breakpoint dentro una variante sola.

Collaudo a 936: colonne **456 + 24 + 456**, immagine **456 × 234,55** — gli stessi numeri
della fascia che avevo composto da atomi.

### Quello che resta di questo giro

Le tre fasce `section-spit` sono ancora **composte da atomi**, non istanze di `mod-lancio`.
Ora il modulo esiste e misura giusto, quindi lo scambio è possibile e sarebbe più fedele allo
scopo della fase 3 — ma è lavoro a parte, e le fasce già chiudono fra −0,34 e +0,47.

## Il corpo di `foglia-manager` e `menu` (18/09)

Dodici fasce — due pagine per sei tele — più i tre buchi di library che le bloccavano.

### I tre buchi

| buco | com'è finito |
|---|---|
| la `contextual-share` da 39 «non esiste in Figma» | esisteva: `.atom-contextual-share` conteneva già la riga col bordo. Mancava `has-caption`, puntata sul frame `caption-wrap` |
| `mod-contextual`: blocco `menu` a 578 contro 482 | la lista aveva 11 voci segnaposto invece di 9. Portata a 9 → 482, e la variante lg con `has-text=false` fa 633 come il kit. Modi `Layout` slegati (nessuna altezza si è mossa) |
| manca lo stile del blockquote a 20 | tre stili nuovi: `body/lead-quote` (20, riga 30 esatta), `body/lead-quote-footer` (17,5), `body/lead-quote-cite` (14 / Bold, riga 21 esatta) |

### Le variabili nuove

Il gutter di questa riga è **48** (`gx-lg-6`), non 24: la colonna a 8 è 608 a lg, non 616.

- `page/body-column/lg-4-gutter-48` — 351 · 516 · 696 · **280 · 340 · 400**
- `page/body-column/lg-8-gutter-48` — 351 · 516 · 696 · **608 · 728 · 848**

### Come si compone una fascia con due colonne di larghezza diversa e ordine invertito

Il kit è `row.flex-lg-row-reverse.gx-lg-6`: il rail è **sopra** sotto lg e **a destra** da lg.
Nessuna singola configurazione di auto-layout fa entrambe le cose, e le due colonne non sono
pari (4/8), quindi `FILL` non basta. La forma che regge è:

- **da lg**: riga `HORIZONTAL`, gap 48, figli `FIXED` con la larghezza legata ai due token —
  prosa prima, rail dopo, che è l'ordine reso dal `row-reverse`;
- **sotto lg**: riga `VERTICAL`, gap 0, figli `FILL` con il binding **rimosso** — rail prima,
  prosa dopo, che è l'ordine del DOM.

Comporre per tela lo consente: sono dodici frame indipendenti, non un componente.
E l'altezza della fascia cade da sé: sotto lg è la **somma** delle due colonne (senza gap),
da lg è il **massimo**. A xxl vince il rail (627 su manager, 679 su menu) e non la prosa.

### Il prezzo dell'interlinea in pixel, misurato

Un solo blocco di prosa è a 18 (gli altri sono 20, dove il 140 % dà 28 esatti). Con
l'interlinea in pixel la scatola del TEXT arrotonda **per eccesso**: 19 righe rendono 479
contro 478,5625. È tutto lo scarto delle dodici fasce (da +0,31 a +0,94, zero a xxl).
In percentuale sarebbe stato −0,19 per riga, cioè **−3,56 a xs**: dieci volte tanto. La
decisione del 18/09 (stile pubblicato in percentuale, pixel come override sulla prosa
composta a mano) qui si paga bene.
