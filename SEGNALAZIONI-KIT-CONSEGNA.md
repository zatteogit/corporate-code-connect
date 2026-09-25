# Kit HTML Corporate v1.2.2 — 24 rilievi

Documento per il team che mantiene il kit. Raccoglie quello che è emerso ricostruendo in
Figma le dieci pagine di `dist/pages/` alle sei larghezze canoniche (375 · 744 · 834 · 1024 ·
1280 · 1920), fra il 17 e il 18 settembre 2026.

**Come sono stati rilevati.** Non leggendo il CSS: ogni misura viene dal **DOM renderizzato**
in Chromium, con gli SSI risolti, le immagini pigre forzate e i caroselli fermi sulla prima
slide. Dove scrivo un numero, è quello che il browser calcola. Dove scrivo «non ha effetto»,
l'ho verificato sul valore *usato*, non su quello dichiarato.

**Cosa non è.** Non è una lista di bug bloccanti: il kit rende, e nove rilievi su ventitré non
si vedono affatto. È l'elenco dei punti in cui il codice dice una cosa e ne fa un'altra, o in
cui manca un pezzo — cioè i punti che costano tempo a chi lo usa.

**Priorità che proponiamo**

| | quanti | cosa sono |
|---|---|---|
| **A — si vedono** | 5 | testo sbagliato in pagina, o colori che rendono un elemento illeggibile |
| **B — il pacchetto non basta a sé stesso** | 2 | un include che non c'è, e le foto che stanno fuori |
| **C — codice inerte** | 7 | classi e regole che non fanno niente: chi le legge crede che funzionino |
| **D — fragilità** | 5 | funziona, ma per la strada sbagliata |
| **E — geometria** | 2 | due misure che non tornano |
| **F — iconografia** | 3 | glifi fuori dal set, o usati per la cosa sbagliata |

---

# A — Si vedono

## A1. «Comumnicati stampa» — refuso in due pagine su tre

La caption del carosello dei comunicati (`#swiper003`) è scritta **«Comumnicati stampa»**, con
una *m* di troppo, in:

- `dist/pages/index.shtml`
- `dist/pages/foglia-comunicati.shtml`

In `dist/pages/sub-investitori.shtml`, stessa sezione e stesso include, è scritta bene.
La `.caption` è resa in **maiuscolo**, quindi il refuso è in evidenza: COMUMNICATI STAMPA.

## A2. «Agomenti correlati» — refuso nel carosello 05c

`dist/pages/foglia-customerexp.shtml`, sezione `#swiper005`:

```html
<span class="caption" aria-hidden="true">Agomenti correlati</span>
<h2 class="heading fw-medium visually-hidden">Agomenti correlati</h2>
```

Manca la *r* di «Argomenti». Il titolo è `visually-hidden` ma resta il testo che leggono gli
screen reader, e la caption è visibile.

## A3. In tema scuro il DLS non ridefinisce il colore dei link

Le regole `[data-bs-theme=dark]` ribaltano titoli, `.content`, briciole, caption, bottoni e
bullet dei caroselli, ma **non `a`**. Dentro una fascia scura un link resta quindi
`$color_primary_33` = `#0047bb` — **blu su blu**, perché la fascia è `.bg-primary` = `#03338f`.

Misurato su `dist/pages/index.shtml` a 1368: `a.stretched-link` dentro la section
`bg-primary data-bs-theme="dark"` rende `rgb(0, 71, 187)`.

Oggi non si vede, perché in quel punto il link è uno `stretched-link` che copre il blocco e
non mostra testo. Si vedrà al primo link di testo dentro una fascia scura.

## A4. Card bianca con titolo bianco dentro una fascia scura

`[data-bs-theme=dark] .card` impone `--bs-card-bg: #fff`, e `[data-bs-theme=dark] h1…h6`
impone `color: #fff`. Il titolo di una card è un `h4`: dentro una fascia scura la card resta
bianca **e** il suo titolo diventa bianco.

Misurato sul provino `uicard0001` con l'attributo attivo: `.card` rende `#ffffff` e
`.card-title` rende `#ffffff`; `.card-text`, che non è un heading, resta `#46474a` e si legge.

Nelle dieci pagine non ci sono card dentro fasce scure, quindi è latente — ma la regola della
card in dark esiste proprio per quel caso.

## A5. Il grigio degli SVG inline non è il grigio della palette

Gli SVG scritti dentro il markup usano **`#646568`**: il pallino separatore delle briciole
(`dist/assets/core/images/generic/icon-dot.svg`) e il chevron «indietro» della prima briciola,
in 8 file (9 occorrenze) fra `dist/includes/object/module-intro-01.html`,
`module-intro-boxed-minimal-01.html` e sei provini della vetrina.

`#646568` **non è nella palette**. Il grigio del testo delle briciole è `$color_neutral_40` =
**`#5d5e61`**: la riga rende quindi un pallino di un grigio e un testo di un altro, a un
gradino di distanza.

---

# B — Il pacchetto non basta a sé stesso

## B1. Include mancante in `foglia-educazione-finanziaria`

`dist/pages/foglia-educazione-finanziaria.shtml:360` include
`/dist/includes/footer/footer-section-info-with-image.html`, che **non è nel pacchetto**:
`html-kit-corporate_1.2.2.tar.gz` contiene solo `footer-section-extra`,
`footer-section-extra-slim` e `footer-section-info`. Il file esisteva nella copia precedente.

La pagina rende senza quel blocco di footer.

## B2. Tutte le immagini editoriali arrivano da `picsum.photos`

`dist/` e `docs/` contengono **118 riferimenti a `https://picsum.photos/…` in 37 file** (gli
`<source>`/`<img>` di intro, card, gallerie, caroselli). Gli asset locali del pacchetto — 340
fra loghi, badge e icone — non comprendono **nessuna** foto editoriale.

Conseguenza: **il kit non rende in rete chiusa o offline.** Ogni foto diventa una `img` alla
sua dimensione di fallback (misurata: 113×24, la scatola dell'alt). Dove la resa dipende da
un'altezza dichiarata il danno non c'è — `.concept-boxed .img-module { height: 390px }` tiene
la scatola — ma dove l'altezza la fa l'immagine, la pagina collassa: l'intro boxed a 744 passa
da **494,8** a **230**.

Chiediamo: placeholder locali nel pacchetto, anche generati, almeno uno per proporzione.

---

# C — Codice inerte

Sette punti in cui una classe o una regola è dichiarata e non produce niente. Nessuno rompe la
resa; tutti costano tempo a chi legge il markup e crede che funzionino.

## C1. `.swiper-wrap-controls`: annunciata nel changelog, assente dal markup

Il changelog (riga 39) dichiara:

> Predisposto un wrap esteso con classe `.swiper-wrap-controls` intorno al blocco controlli
> con background `#f5f5f7` limitato ai cutpoint più piccoli (fino a SM incluso).

Il CSS c'è:

```css
.section-module .swiper-wrap-controls   { background-color: #f5f5f7 }
@media (min-width: 768px) {
  .section-module .swiper-wrap-controls { background-color: transparent }
}
```

La classe **non compare in nessun file HTML del pacchetto**: sta solo in `core.css`,
`core.min.css`, `_base-element.scss` e nel changelog. Nei quattordici caroselli il blocco dei
controlli è un `div` con sole utility Bootstrap, senza wrap.

Quindi **il fondo grigio dei controlli a xs non si vede da nessuna parte**. Da chiarire se il
wrap va aggiunto al markup o la regola va tolta.

## C2. `.equalize-group` nel carosello 00 non equalizza niente

`dist/includes/object/carousel-swiper-00.html` mette `equalize-group equalize-group-1…4` sui
quattro wrapper dei tab. Ma `start-script.js` invoca l'equalizzazione solo così:

```js
equalizeCycle('.equalize-group', '.panel-cards');
equalizeCycle('.equalize-group', '.keybtn');
equalizeCycle('.equalize-group', '.panel-cards.mode-ctaset .cards-wrap.panel-wrap');
```

`equalizeCycle` compone il selettore `${myclass}-${i} ${mycardclass}` con una guardia
`if (document.querySelectorAll(tgtcycle).length > 0)`. Dentro quei quattro gruppi ci sono
**solo `.card.card-icon`**: nessun `.panel-cards`, nessun `.keybtn`. Il selettore non trova
nulla, la guardia scatta, `doEqualize` non viene mai chiamata.

Verificato sul DOM: `min-height` vale **`auto`** su ogni `.card`, `.card-body` e
`.swiper-slide` di `#swiper0001`, a 360, 1024 e 1728.

Sono le uniche quattro occorrenze di `.equalize-group` in tutto `dist/`. O manca la riga
`equalizeCycle('.equalize-group', '.card-icon')`, o le classi sul markup sono un residuo.
Oggi le quattro card di ogni tab si allineano da sole perché hanno lo stesso contenuto: con
contenuti diversi non si allineerebbero.

## C3. `.visual.mode-multi` non ha CSS

Il provino `uivisual0002` (`docs/includes/code/code-html-ui-visual-object-multi.html`) apre con
`<div class="visual mode-multi">`, ma `mode-multi` **non esiste in nessun foglio di stile**:
cercata in `core.css`, `core.min.css` e in tutto `dist/assets/core/scss/`.

Il blocco rende esattamente come `.visual` nudo — che è quello che usa `index` per la stessa
cosa, due `col-md-6`.

## C4. La gallery dichiara uno sfondo che non si vede

`dist/assets/vendor/swiper/css/swiper-corporate.css:64`

```css
.swiper-media-gallery .swiper-preview .swiper-slide .ratio { background-color: #f3f3f3 }
```

Ma quel `.ratio` porta anche `bg-neutral`, che sul DOM rende **`#f5f5f7`**: la regola non ha
effetto. Le due tinte sono vicine ma diverse, e non si capisce quale sia quella voluta.

## C5. `gap-2` sulla barra a pillole non fa niente

`dist/pages/index.shtml`, `ul.nav.nav-tabs.list-toggle.list-toggle-evidence.gap-2.p-1.pb-3.mb-0`.

Quella `ul` rende **`display: block`** (con i `li` `inline-block`), quindi il `gap: 8` del
flexbox è inerte. Lo stacco reso fra le pillole è la **larghezza del glifo spazio** alla
dimensione della `ul`: **6,7656** con `font-size: 24` e **7,8906** con 28 — misurato sulle
posizioni dei bottoni a 375, 834 e 1024.

Due conseguenze pratiche: chi cambia `gap-2` non vede cambiare niente, e chi cambia la
dimensione del testo sposta le pillole senza capire perché. Per lo stesso motivo il centraggio
non viene da `justify-content` (che vale `normal`) ma da `text-align: center`.

Se lo stacco voluto è 8, la `ul` va messa in `display: flex` — e allora torna utile anche
`justify-content: center`.

## C6. Le classi `.display-*` non sono usate da nessuna pagina

`.display-4`, `.display-5` (con l'override di interlinea a 1.25) e `.display-6` sono definite,
ma non compaiono in nessuna delle 10 pagine di `dist/pages/` né nelle 17 vetrine
`docs/ui-*.shtml`. O sono previste per l'uso editoriale — e allora manca un esempio nelle
vetrine — oppure sono residui.

## C7. `masonry_resources` è spento in tutte e dieci le pagine

Ognuna delle dieci pagine apre con `<!--#set var="masonry_resources" value="off" -->`: il
modulo masonry non è mai attivo negli esempi e le sue risorse non vengono caricate. Non è un
difetto — è un'informazione che vale la pena confermare: «off» è una scelta o una
dimenticanza?

---

# D — Fragilità

## D1. Il bottone solo-icona è quadrato per caso

```css
.btn.btn-cta        { --bs-btn-padding-x: auto; --bs-btn-padding-y: auto; width: 2.875rem }
.btn.btn-sm.btn-cta { --bs-btn-padding-x: auto; --bs-btn-padding-y: auto; width: 2.375rem }
```

`auto` non è un valore valido per `padding`: Bootstrap lo inserisce in
`padding: var(--bs-btn-padding-y) var(--bs-btn-padding-x)` e **la dichiarazione intera viene
scartata dal parser**. Il risultato giusto esce lo stesso, ma per un'altra strada — la `width`
esplicita e la `height` di `.btn-sm`. Basta che qualcuno tolga la `width` e il bottone torna
largo quanto icona + padding di default.

## D2. `$border-radius-sm` è più grande di `$border-radius`

`_variables.scss:42-47`: `$border-radius: .25rem` e `$border-radius-sm: .5rem`. Il gradino
«sm» è il **doppio** del gradino base, al contrario di quanto dicono il nome e la convenzione
Bootstrap. Chi legge `rounded-sm` si aspetta l'angolo più piccolo e ottiene il più grande.

## D3. Colori e raggi letterali dove la variabile esiste già

Nelle scss del DLS (`dist/assets/core/scss/dls/`) restano 18 colori scritti a mano: `#fff` 10
volte, `#03338f` 6 volte, `#0047bb` e `#000` una volta — cioè `$color_neutral_100`,
`$color_primary_25`, `$color_primary_33`, `$color_neutral_0`. Stessa cosa sui raggi:
`border-radius: 8px` (3×), `140px`, `50%`, `.25rem` e `1rem` scritti a mano dove esistono i
`$border-radius-*`.

Non cambia la resa, ma ogni letterale è un punto in cui un cambio di token non arriva.
Inventario su `_base-element.scss`, `_typography.scss`, `_utilities.scss`.

## D4. `.nav-tabs`: il `gap` cambia a lg, la dimensione del testo a md

`core.css:18011` (`gap: 3rem`), `:18854` (`@media md { font-size: 1.75rem }`), `:18913`
(`@media lg { gap: 3.75rem }`).

I due salti sono su breakpoint diversi, quindi **fra 768 e 991 la barra ha il testo grande
(28/42) e il gap piccolo (48)**. Può essere voluto, ma è l'unico caso del kit in cui due
proprietà della stessa barra cambiano a soglie diverse: vale la pena confermarlo.

Misurato su `uitabs0001` a 360, 768, 1024 e 1728.

## D5. Un commento di lavorazione rimasto nella config di produzione

`dist/includes/object/carousel-swiper-00-opt.html:49`, nella configurazione Swiper del secondo
carosello:

```js
1400: { slidesPerView: 3 } // Qui volevi 3 invece di 4
```

Il commento è rivolto a una persona («qui volevi»), non al codice, ed è nel pacchetto
distribuito. Non cambia la resa — il valore attivo è 3 — ma vale la pena toglierlo, e
soprattutto chiarire quale delle due configurazioni del file è quella buona: il primo carosello
dello stesso file dichiara `1400: { slidesPerView: 4 }`.

---

# E — Geometria

## E1. `.timeline`: il primo blocco sborda 28px sopra il suo contenitore

`core.css:17999` — `.timeline .tl-element .card .card-body { margin-top: -1.75rem }`

Il margine negativo allinea il pallino alla data, ma si applica **anche alla prima riga**: a
360 il `.card-body` della prima card sta a `y = timeline.y − 28`, cioè fuori dalla scatola, e
con `mt-3` (16) sopra sborda di 12px su ciò che precede (in `sub-investitori`, il
`.content-heading`). Anche il primo pallino resta metà fuori dalla traccia.

Non è una rottura visiva, ma è una sovrapposizione non dichiarata. Basterebbe un
`padding-top: 1.75rem` su `.timeline`, o escludere la prima riga dal margine negativo.

## E2. `module-intro-boxed-02` rende 32px più alta su una pagina che sull'altra

Lo stesso include, con la stessa riga di markup e la stessa `section`, in due pagine:

```html
<section class="section section-module module-intro concept-boxed">
    <!--#include virtual="/dist/includes/object/module-intro-boxed-02.html" -->
</section>
```

- `dist/pages/sub-sostenibilita.shtml` (`<body id="sub-home">`)
- `dist/pages/foglia-customerexp.shtml` (`<body id="foglia">`)

La `section` misura **32px in più** su `foglia-customerexp`, **a 744 e a 834 e solo lì**:

| | 375 | 744 | 834 | 1024 | 1280 | 1920 |
|---|---|---|---|---|---|---|
| `sub-sostenibilita` | 432,2969 | 494,7813 | 518,7813 | 454 | 454 | 454 |
| `foglia-customerexp` | 432,2969 | **526,7813** | **550,7813** | 454 | 454 | 454 |

I 32 stanno tutti nel `.picture-wrap`, e **non nell'immagine**:

| | 744 | 834 |
|---|---|---|
| `img` (identica sulle due pagine) | 290,1875 | 309 |
| `.picture-wrap` su `sub-sostenibilita` | 290,1875 | 309 |
| `.picture-wrap` su `foglia-customerexp` | **322,1875** | **341** |

Il `<picture>` è una scatola inline e l'`img` ha `vertical-align: middle`: sulla pagina più
lunga la baseline del `.picture-wrap` cade 16px più in basso e la line box cresce di 32.

Tutto il resto combacia: l'HTML risolto dei due blocchi è **identico byte per byte**, `<head>`
compreso (a meno del `meta description`), e i valori calcolati di `.picture-wrap`, `<picture>`
e `img` sono gli stessi (`font-size: 16px`, `line-height: 24px`, `vertical-align: middle`,
`display: block`). Nessuna regola CSS è agganciata all'id del `body` e nessuna funzione di
`utilita.js` o `poste-it.js` tocca il `.picture-wrap` dell'intro.

**Perché lo segnaliamo.** Lo scarto è riproducibile a ogni giro ma dipende dalla *pagina*, non
dal blocco: una intro dichiarata identica non può essere alta 32px in più perché sotto c'è
altro contenuto. Sospettiamo una line box calcolata prima dello swap del `<source>`, quindi un
artefatto di rendering e non un'intenzione — ma non abbiamo una prova, e serve la parola di chi
ha scritto il kit.

---

# F — Iconografia

## F1. Quattro icone scritte dentro l'HTML, fuori dallo sprite

Le quattro pillole di `.nav-tabs.list-toggle` in `dist/pages/index.shtml` (Performance
finanziarie · Environment · Social · Governance) portano **SVG scritti dentro il markup**, non
simboli dello `sprite.svg`.

Lo sprite del kit ha 100 simboli e non contiene nessuno dei quattro glifi: nessun grafico a
barre, nessuna foglia, nessun gruppo di persone, nessun edificio istituzionale. Sono le uniche
icone di tutto il kit fuori dal set: restano fuori dal controllo di versione dell'iconografia e
non seguono i colori del tema.

Proposta: aggiungerle allo sprite — sono già Material Symbols come le altre — e usarle con
`<svg class="icon"><use xlink:href="#…"></use></svg>` come in ogni altro bottone.

## F2. `042a-panorama-m` usata per due azioni che non c'entrano con un'immagine

Lo stesso glifo «panorama» sta su due comandi che non hanno relazione con un'immagine:

- il link di cambio lingua della barra federata (`<a lang="en" class="fedbar-object">`, in
  tutte e dieci le pagine);
- la pillola «Filtri» di `dist/pages/comunicati.shtml`
  (`label.btn.btn-icon.btn-secondary.btn-sm`).

Sulla pillola il glifo è abbastanza neutro da passare. Sul cambio lingua no: la convenzione è
un globo, e il set ne ha uno.

## F3. Il chevron delle briciole ha la scatola più larga del glifo

Nello stesso punto di **A5**: il chevron «indietro» ha `viewBox="0 0 7 12"` ma il CSS gli
impone `width: .875rem; height: .875rem` (14×14). Con il `preserveAspectRatio` di serie il
glifo rende **8,17×14** dentro una scatola di 14: la scatola è più larga del glifo di 5,8px.

Non è un difetto di resa — chi disegna deve però sapere che la scatola dell'icona non è il
glifo. Misurato sul provino `uipaths0001` a 1368.

---

## Nota di metodo

Dove il kit e la nostra ricostruzione in Figma divergono **di proposito**, l'abbiamo scritto:
i tre refusi (A1, A2) in Figma sono corretti, e il glifo del cambio lingua (F2) segue il kit
per non introdurre una differenza visibile su tutte le pagine. Ogni altra divergenza è un
difetto nostro, non vostro.
