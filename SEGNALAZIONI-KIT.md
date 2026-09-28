# Difetti del kit Corporate da segnalare al team HTML

Kit v1.2.2 (27/04/2026). Ogni voce: che cosa, dove, come si è misurato.

## 1. Include mancante in `foglia-educazione-finanziaria`

`dist/pages/foglia-educazione-finanziaria.shtml:360` include
`/dist/includes/footer/footer-section-info-with-image.html`, che **non è nel pacchetto**
(`html-kit-corporate_1.2.2.tar.gz` contiene solo `footer-section-extra`,
`footer-section-extra-slim` e `footer-section-info`). Il file esisteva nella copia
precedente del kit. Rilevato da `tools/ssi_inline.mjs` il 17/09: la pagina rende senza
quel blocco di footer.

## 2. Colori letterali dove la variabile esiste già

Nelle scss del DLS (`dist/assets/core/scss/dls/`) restano 18 colori scritti a mano:
`#fff` 10 volte, `#03338f` 6 volte, `#0047bb` e `#000` una volta — cioè
`$color_neutral_100`, `$color_primary_25`, `$color_primary_33`, `$color_neutral_0`.
Stessa cosa sui raggi: `border-radius: 8px` (3×), `140px`, `50%`
e `.25rem`/`1rem` scritti a mano dove esistono `$border-radius-*`.

Non cambia la resa, ma ogni letterale è un punto in cui un cambio di token non arriva,
e in Figma si presenta come un valore senza variabile. Rilevato il 17/09 con un
inventario dei letterali su `_base-element.scss`, `_typography.scss`, `_utilities.scss`.

## 3. `$border-radius-sm` è più grande di `$border-radius`

`_variables.scss:42-47`: `$border-radius: .25rem` e `$border-radius-sm: .5rem`. Il
gradino «sm» è il doppio del gradino base, al contrario di quanto dicono il nome e la
convenzione Bootstrap. Chi legge `rounded-sm` si aspetta l'angolo più piccolo e ottiene
il più grande. Segnalato perché la scala va poi nominata anche in Figma: o si documenta
l'eccezione, o si rinumerano i gradini.

## 4. Le classi `.display-*` non sono usate da nessuna pagina del kit

`.display-4`, `.display-5` (con l'override di interlinea a 1.25) e `.display-6` sono
definite, ma non compaiono in nessuna delle 10 pagine di `dist/pages/` né nelle 17
vetrine `docs/ui-*.shtml` (verificato il 17/09). O sono previste per l'uso editoriale —
e allora manca un esempio nelle vetrine — oppure sono residui.

## 5. In tema scuro il DLS non ridefinisce il colore dei link

Le regole `[data-bs-theme=dark]` del DLS ribaltano titoli, `.content`, briciole, caption,
bottoni e bullet dei caroselli, ma **non `a`**. Dentro una fascia scura un link resta
quindi `$color_primary_33` = `#0047bb` — blu su blu, perché la fascia è
`.bg-primary` = `#03338f`.

Misurato il 17/09 su `dist/pages/index.shtml` a 1368: `a.stretched-link` dentro la
section `bg-primary data-bs-theme="dark"` rende `rgb(0, 71, 187)`. In quel punto il link
è invisibile per costruzione (uno `stretched-link` copre il blocco e non mostra testo),
quindi il difetto non si vede nel kit — ma si vedrà al primo link di testo dentro una
fascia scura.

La library Figma prevede già il giallo `#eedc00` per questo caso
(`Theme/base-text/link` in dark): è un'intenzione di disegno che il codice non ha.

## 6. Card bianca con titolo bianco dentro una fascia scura

`[data-bs-theme=dark] .card` impone `--bs-card-bg: #fff`, e
`[data-bs-theme=dark] h1…h6` impone `color: #fff`. Il titolo di una card è un `h4`:
dentro una fascia scura la card resta bianca **e** il suo titolo diventa bianco.

Misurato il 17/09 sul provino `uicard0001` con l'attributo attivo: `.card` rende
`#ffffff` e `.card-title` rende `#ffffff`; `.card-text`, che non è un heading, resta
`#46474a`. Nelle dieci pagine del kit non ci sono card dentro fasce scure, quindi il
difetto è latente — ma la regola della card in dark esiste proprio per quel caso.

## 7. Tutte le immagini editoriali arrivano da `picsum.photos`

`dist/` e `docs/` contengono **118 riferimenti a `https://picsum.photos/…` in 37 file**
(gli `<source>`/`<img>` di intro, card, gallerie, caroselli). Gli asset locali del
pacchetto — 340 fra loghi, badge e icone — non comprendono **nessuna** foto editoriale.

Conseguenza: il kit non rende in rete chiusa o offline. Ogni foto diventa una `img` alla
sua dimensione intrinseca di fallback (misurata: 113×24, l'alt box), e chi misura il kit
dietro un proxy vede pagine senza immagini. Dove la resa dipende dall'altezza dichiarata
il danno non c'è — `.concept-boxed .img-module { height: 390px }` e l'immagine in
`position: absolute` tengono la scatola — ma dove l'altezza la fa l'immagine, la pagina
collassa.

Rilevato il 17/09 misurando l'intro boxed: la scatola resta 640×390 anche senza immagine,
quindi le misure restano valide, ma la verifica visiva no.

Chiediamo: placeholder locali nel pacchetto (anche generati), almeno uno per proporzione.

## 8. Il grigio degli SVG inline non è il grigio del token

Gli SVG scritti dentro il markup usano `#646568`: il pallino separatore delle briciole
(`dist/assets/core/images/generic/icon-dot.svg`) e il chevron «indietro» della prima
briciola, in 8 file (9 occorrenze) fra `dist/includes/object/module-intro-01.html`,
`module-intro-boxed-minimal-01.html` e sei provini della vetrina.

`#646568` **non è nella palette**: il grigio del testo delle briciole è
`$color_neutral_40` = **#5d5e61**, e la resa del kit mette quindi un pallino di un grigio
e un testo di un altro, a un gradino di distanza. In Figma il pallino è legato al token,
quindi da quel lato la differenza resta aperta finché il kit non allinea l'SVG.

Nello stesso punto: il chevron ha `viewBox="0 0 7 12"` ma il CSS gli impone
`width: .875rem; height: .875rem` (14×14). Con `preserveAspectRatio` di serie il glifo
rende **8.17×14** dentro una scatola di 14, cioè la scatola è più larga del glifo di 5.8px.
Non è un difetto di resa, ma chi disegna deve sapere che la scatola dell'icona non è il
glifo. Misurato il 17/09 sul provino `uipaths0001` a 1368.

## 9. Un commento di lavorazione rimasto nella config di produzione

`dist/includes/object/carousel-swiper-00-opt.html:49` contiene, nella configurazione Swiper
del secondo carosello:

```js
1400: { slidesPerView: 3 } // Qui volevi 3 invece di 4
```

Il commento è rivolto a una persona («qui volevi»), non al codice, ed è rimasto nel
pacchetto distribuito. Non cambia la resa — il valore attivo è 3 — ma vale la pena
toglierlo, e soprattutto chiarire quale delle due configurazioni del file è quella buona:
il primo carosello dello stesso file dichiara `1400: { slidesPerView: 4 }`.

Rilevato il 17/09 estraendo le configurazioni di tutti e sette i caroselli.

## 10. `.swiper-wrap-controls`: la classe è annunciata nel changelog, ma non esiste nel markup

Il changelog (riga 39) dichiara:

> Predisposto un wrap esteso con classe `.swiper-wrap-controls` intorno al blocco controlli
> con background `#f5f5f7` limitato ai cutpoint più piccoli (fino a SM incluso).

Il CSS c'è, in due punti:

```css
.section-module .swiper-wrap-controls        { background-color: #f5f5f7 }
@media (min-width: 768px) {
  .section-module .swiper-wrap-controls      { background-color: transparent }
}
```

Ma la classe **non compare in nessun file HTML del pacchetto**: cercata in tutto `dist/`,
sta solo in `core.css`, `core.min.css`, `_base-element.scss` e nel changelog. Nei quattordici
caroselli il blocco dei controlli è un `div` con sole utility Bootstrap
(`d-flex flex-column-reverse … flex-md-row justify-content-between row-gap-4`), senza wrap.

Conseguenza per chi disegna: **il fondo grigio dei controlli a xs non si vede da nessuna
parte**, ed è stato giustamente lasciato fuori dalla library. Da chiarire se il wrap va
aggiunto al markup o la regola va tolta.

Rilevato il 17/09 costruendo l'asse `slides` del carosello.

## 11. Il bottone solo-icona è quadrato solo per larghezza, non per altezza

```css
.btn.btn-cta        { --bs-btn-padding-x: auto; --bs-btn-padding-y: auto; width: 2.875rem }
.btn.btn-sm.btn-cta { --bs-btn-padding-x: auto; --bs-btn-padding-y: auto; width: 2.375rem }
```

`--bs-btn-padding-x: auto` non è un valore valido per `padding` — Bootstrap lo inserisce in
`padding: var(--bs-btn-padding-y) var(--bs-btn-padding-x)`, e la dichiarazione intera viene
scartata dal parser. Il risultato giusto esce lo stesso, ma per un'altra strada: la `width`
esplicita e la `height` di `.btn-sm` (`2.375rem`). Funziona, ma è fragile: basta che
qualcuno tolga la `width` e il bottone torna largo quanto icona + padding di default.

Rilevato il 17/09 cercando come rendere quadrati i bottoni della barra del carosello.

## 12. `.equalize-group` nel carosello 00 non equalizza niente

`dist/includes/object/carousel-swiper-00.html` mette `equalize-group equalize-group-1…4`
sui quattro wrapper dei tab (`#swiper0001`…`#swiper0004`). Ma `start-script.js` invoca
l'equalizzazione solo così:

```js
equalizeCycle('.equalize-group', '.panel-cards');
equalizeCycle('.equalize-group', '.keybtn');
equalizeCycle('.equalize-group', '.panel-cards.mode-ctaset .cards-wrap.panel-wrap');
```

e `equalizeCycle` compone il selettore `${myclass}-${i} ${mycardclass}`, cioè
`.equalize-group-1 .panel-cards` e simili, con una guardia
`if (document.querySelectorAll(tgtcycle).length > 0)`.

Dentro quei quattro gruppi ci sono **solo `.card.card-icon`**: nessun `.panel-cards`,
nessun `.keybtn`. Il selettore composto non trova nulla, la guardia scatta, e
`doEqualize` non viene mai chiamata.

Verificato sul DOM renderizzato, non leggendo il CSS: `min-height` vale **`auto`** su ogni
`.card`, `.card-body` e `.swiper-slide` di `#swiper0001`, a 360, 1024 e 1728.

Sono le uniche quattro occorrenze di `.equalize-group` in tutto `dist/`. O manca la riga
`equalizeCycle('.equalize-group', '.card-icon')` in `start-script.js`, o le classi sul
markup sono un residuo da togliere. Nel dubbio: oggi le quattro card di ogni tab si
allineano da sole perché hanno lo stesso contenuto, ma con contenuti diversi non si
allineerebbero.

Rilevato il 17/09 chiudendo la famiglia caroselli.

## 13. `.visual.mode-multi` non ha CSS

Il provino `uivisual0002` della vetrina (`docs/includes/code/code-html-ui-visual-object-multi.html`)
apre con:

```html
<div class="visual mode-multi">
```

ma `mode-multi` **non esiste in nessun foglio di stile**: cercata in `core.css`,
`core.min.css` e in tutto `dist/assets/core/scss/`, non compare mai. Il blocco rende
esattamente come `.visual` nudo, che è infatti quello che usa `index` per la stessa cosa —
due `col-md-6`.

È la terza classe inerte trovata nel pacchetto, dopo `.swiper-wrap-controls` (§10) e
`.equalize-group` del carosello 00 (§12). Da chiarire se `mode-multi` è un residuo o se
manca la regola.

Rilevato il 17/09 lavorando la famiglia visual.

## 14. `masonry_resources` è spento in tutte e dieci le pagine

Ognuna delle dieci pagine di `dist/pages/` apre con:

```html
<!--#set var="masonry_resources" value="off" -->
```

Quindi il modulo masonry non è mai attivo nelle pagine di esempio, e le sue risorse non
vengono caricate. In Figma esiste `mod-masonry-gallery`, costruito. Non è un difetto del
kit — è un'informazione che cambia la priorità di lavorazione, e vale la pena sapere se
«off» è una scelta o una dimenticanza.

Rilevato il 17/09 ricensendo i pesi delle famiglie.


---

## 15. Il CSS della gallery dichiara uno sfondo che non si vede

`dist/assets/vendor/swiper/css/swiper-corporate.css:64`

```css
.swiper-media-gallery .swiper-preview .swiper-slide .ratio { background-color: #f3f3f3 }
```

Ma il `.ratio` della gallery porta anche `bg-neutral`, che sul DOM rende **#f5f5f7**:
la regola non ha effetto. Le due tinte sono vicine ma diverse, e non si capisce quale
sia quella voluta. Va tenuta una delle due.

Rilevato il 17/09 misurando `foglia-educazione-finanziaria`.

---

## 16. `.timeline`: il primo blocco sborda 28px sopra il suo contenitore

`core.css:17999` — `.timeline .tl-element .card .card-body { margin-top: -1.75rem }`

Il margine negativo allinea il pallino alla data, ma si applica **anche alla prima
riga**: a 360 il `.card-body` della prima card sta a `y = timeline.y − 28`, cioè fuori
dalla scatola, e con `mt-3` (16) sopra sborda di 12px su ciò che precede (nel caso di
`sub-investitori`, il `.content-heading`). Anche il primo pallino resta metà fuori dalla
traccia, che parte dal bordo superiore dell'albero.

Non è una rottura visiva, ma è una sovrapposizione non dichiarata: basterebbe un
`padding-top: 1.75rem` su `.timeline` (o il margine negativo escluso dalla prima riga).

Rilevato il 17/09 misurando `sub-investitori` alle quattro larghezze.

---

## 17. `.nav-tabs`: il `gap` cambia a lg, la dimensione del testo a md

`core.css:18011` (`gap: 3rem`), `18854` (`@media md { font-size: 1.75rem }`),
`18913` (`@media lg { gap: 3.75rem }`).

I due salti sono su breakpoint diversi, quindi fra 768 e 991 la barra ha il testo
grande (28/42) e il gap piccolo (48). Può essere voluto, ma è l'unico caso del kit in
cui due proprietà della stessa barra cambiano a soglie diverse: vale la pena
confermarlo.

Rilevato il 17/09 misurando `uitabs0001` a 360, 768, 1024 e 1728.

## 18 — «Comumnicati stampa»: errore di battitura in due pagine su tre

La caption del carosello dei comunicati è scritta **«Comumnicati stampa»** (con la *m* di
troppo) in due pagine:

- `dist/pages/index.shtml`, sezione `#swiper003`
- `dist/pages/foglia-comunicati.shtml`, sezione `#swiper003`

In `dist/pages/sub-investitori.shtml`, stessa sezione e stesso include, è scritta
correttamente «Comunicati stampa».

Non cambia la geometria (la caption è alta 20 in tutti i casi), ma è testo visibile in due
delle dieci pagine di esempio. In Figma ho modellato la forma corretta.

## 19 — «Agomenti correlati»: errore di battitura nel carosello 05c

In `dist/pages/foglia-customerexp.shtml`, sezione `#swiper005`, la caption e il titolo
nascosto dicono **«Agomenti correlati»** invece di «Argomenti correlati»:

```html
<span class="caption" aria-hidden="true">Agomenti correlati</span>
<h2 class="heading fw-medium visually-hidden">Agomenti correlati</h2>
```

Il titolo è `visually-hidden` ma resta il testo accessibile letto dagli screen reader, e la
caption è visibile. In Figma ho modellato la forma corretta.

## 20 — `module-intro-boxed-02`: la stessa intro rende 32px più alta su una pagina che sull'altra

`module-intro-boxed-02.html` è incluso in **due** pagine, con la stessa riga di markup e la
stessa `section`:

```html
<section class="section section-module module-intro concept-boxed">
    <!--#include virtual="/dist/includes/object/module-intro-boxed-02.html" -->
</section>
```

- `dist/pages/sub-sostenibilita.shtml` (`<body id="sub-home">`)
- `dist/pages/foglia-customerexp.shtml` (`<body id="foglia">`)

**La `section` misura 32px in più su `foglia-customerexp`, a 744 e a 834 e solo lì:**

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
lunga la baseline del `.picture-wrap` cade 16px più in basso e la line box cresce di 32. Tutto
il resto combacia: l'HTML risolto dei due blocchi è identico byte per byte, `<head>` compreso
(a meno del `meta description`), e i valori calcolati di `.picture-wrap`, `<picture>` e `img`
sono gli stessi sulle due pagine (`font-size: 16px`, `line-height: 24px`,
`vertical-align: middle`, `display: block`). Nessuna regola CSS è agganciata all'id del `body`
(`grep -rn "foglia\|sub-home" dist/assets/**/*.css` non trova niente) e nessuna funzione di
`utilita.js` o `poste-it.js` tocca `.picture-wrap` dell'intro.

**Perché lo segnalo.** Lo scarto è riproducibile a ogni giro, ma dipende dalla pagina e non
dal blocco: una intro dichiarata identica non può essere alta 32px in più perché sotto c'è
altro contenuto. Sospetto una line box che il browser calcola prima dello swap del `<source>`,
quindi un artefatto di rendering e non un'intenzione di progetto — ma non ho una prova, e
serve la parola di chi ha scritto il kit.

**Nel frattempo, in Figma l'intro segue la resa di `sub-sostenibilita`** (che è quella coerente
con la geometria dichiarata: `.picture-wrap` = l'immagine). La foto in Figma combacia al
centesimo con quella del kit su entrambe le pagine — 540 × 290,1875 a 744 e 720 × 309 a 834 —
e per questo `foglia-customerexp` resta a **−32,59** a sm e **−31,78** a md.

Rilevato il 18/09 misurando le due pagine alle sei tele, separatamente e insieme.

## §21 — Refuso nella caption della fascia «comunicazioni ufficiali»

`dist/pages/foglia-comunicati.shtml` (e l'include della fascia) scrive
`<span class="caption">Comumnicati stampa</span>`: **Comumnicati** invece di *Comunicati*.
Si vede in chiaro sullo scatto, perché la `.caption` è resa in maiuscolo.
In Figma la caption è scritta giusta: la fedeltà qui si ferma, di proposito.

## §22 — `042a-panorama-m` usata come icona di due azioni che non c'entrano

Il kit mette lo stesso glifo «panorama» su due comandi che non hanno relazione con
un'immagine:

- il link di cambio lingua della barra federata (`<a lang="en" class="fedbar-object">`, in
  tutte e dieci le pagine);
- la pillola «Filtri» di `comunicati` (`label.btn.btn-icon.btn-secondary.btn-sm`).

Sulla pillola il glifo e' neutro e in Figma lo abbiamo rispecchiato. Sul cambio lingua no:
la library usa `083-language` (il globo), e rispecchiare il kit sarebbe una regressione
visibile su tutti e 54 i frame di pagina. Divergenza dichiarata, in attesa di una decisione.


## 23. `.nav-tabs.list-toggle`: un `gap` inerte e quattro icone fuori dal set (index, fascia 2)

**Dove**: `dist/pages/index.shtml`, `ul.nav.nav-tabs.list-toggle.list-toggle-evidence.gap-2.p-1.pb-3.mb-0`.

Due cose, entrambe innocue per la resa ma fuorvianti per chi legge il markup.

1. **`gap-2` non fa niente.** Quella `ul` rende `display: block` (con i `li` `inline-block`),
   quindi il `gap: 8` del flexbox è inerte: lo stacco reso fra le pillole è la larghezza del
   glifo spazio alla dimensione della `ul` — 6,7656 con `font-size: 24` e 7,8906 con 28. Chi
   cambia `gap-2` non vede cambiare niente, e chi cambia la dimensione del testo sposta le
   pillole senza sapere perché. Se lo stacco voluto è 8, la `ul` va messa in `display: flex`
   (e allora torna utile anche `justify-content: center` al posto di `text-align: center`).

2. **Le quattro icone sono SVG scritti dentro l'HTML**, non simboli dello `sprite.svg`:
   il set del kit ha 100 simboli e nessun grafico a barre, nessuna foglia, nessun gruppo di
   persone, nessun edificio istituzionale. Sono le uniche icone di tutto il kit fuori dal set:
   restano fuori dal controllo di versione dell'iconografia e non seguono i colori del tema.
   Proposta: aggiungerle allo sprite (sono già Material Symbols come le altre) e usare
   `<svg class="icon"><use xlink:href="#…"></use></svg>` come in ogni altro bottone.

In Figma la prima è stata ricreata dal path come componente locale
(`icon-inline/000-bar-chart-m`), nominata per quello che è.

---

## Tre gradini della scala colore non corrispondono alla loro chiarezza

**Dove**: `dist/assets/core/css/core.css`, le utility `.bg-<ruolo>-<gradino>`.

La scala colore del kit nomina ogni gradino con la **chiarezza CIE L\*** del colore: su 20
utility verificate, 17 combaciano entro ±2 (`.bg-neutral-40` è #5D5E61, L\* 39,9;
`.bg-success-60` è #00A751, L\* 60,1; `.bg-primary-95` è #EEF0FF, L\* 95,0). È una convenzione
ottima, e proprio per questo le tre eccezioni saltano all'occhio:

| classe | colore | L\* misurata | scarto |
|---|---|---|---|
| `.bg-primary-60` | `#C5CEE1` | **82,6** | +22,6 |
| `.bg-evidence-40` | `#DF7400` | **60,0** | +20,0 |
| `.bg-evidence-20` | `#703A00` | **30,6** | +10,6 |

`.bg-primary-60` è il caso più forte: con L\* 83 è un azzurro chiarissimo, mentre il nome lo
colloca a metà scala, fra `primary-50` (#4270E4, L\* 49,9) e `primary-90` (#DAE2FF, L\* 90,1).
Chi sceglie un colore dal nome — e con una scala L\* è esattamente quello che si fa — prende
un contrasto che non è quello che si aspetta: su fondo bianco `.bg-primary-60` dà 1,3:1, non
il ~4:1 che un gradino 60 promette.

Proposta: rinominarle `.bg-primary-83`, `.bg-evidence-60` e `.bg-evidence-30`, oppure — se i
nomi sono ormai in uso e non si toccano — dichiarare nella documentazione che quei tre gradini
sono etichette storiche e non chiarezze.

In Figma la library seguiva il kit su questi tre e li ha ereditati: sono nominati nella
descrizione delle variabili, non corretti in silenzio.

---

## L'hover della fascia della card ritratto usa un ottavo di bit

**Dove**: `dist/assets/core/css/core.css`,
`.card.card-portrait:hover .card-overlay .card-body`.

La regola dichiara `background-color: rgba(255, 255, 255, 0.9019607843)`. Il numero è
**230/255**, cioè un valore pensato in byte e scritto in decimale con dieci cifre. A riposo la
stessa fascia è un pulito `rgba(255, 255, 255, 0.8)`.

Non cambia nulla nella resa, ma costringe chiunque ricostruisca il token a portarsi dietro
`90,19607843137255 %` invece di `90 %`. Proposta: `0.9`.

## Il cerchio giallo del bottone «Menu» non si vede mai

**Dove**: `dist/assets/core/css/core.css`, righe 16840 e 18766.

Da md in su il kit dichiara il cerchio dietro l'hamburger:
`header .section-navbar ul.nav > li .navbar-object.navbar-object-mainmenu span.icon
{ width: 2rem; padding: .25rem; background-color: #fff47e }` (riga 18766, dentro la media
query). Ma la regola senza media query di riga 16840 ha **una classe in più** nel selettore
(`… .section-navbar .navbar ul.nav > li …`) e mette `width: auto; padding: .25rem 0;
background-color: transparent`: vince sempre, per specificità. Misurato sul DOM di `index` a
375, 834 e 1920 e su posteitaliane.it a 1920: l'icona è **24×32 senza fondo** a ogni larghezza.

In più il markup porta la classe `icon-round-xs-trasparent`, che in `core.css` non ha nessuna
regola. Se il cerchio è voluto da md in su, la regola di riga 18766 va scritta con lo stesso
selettore di riga 16840; se non è voluto, va tolta insieme alla classe. La library segue il DOM
(icona nuda).

## `section-spit` nelle pagine, `section-split` nella vetrina

**Dove**: `dist/pages/index.shtml:180`, `foglia-customerexp.shtml:61`, `sub-sostenibilita.shtml:136` scrivono
`section-spit`; la vetrina `docs/ui-content.shtml` e i frammenti `code-html-ui-content-evidence-dark.html` /
`-light.html` scrivono `section-split`, e il changelog dice «Aggiunta classe ".section-spit"». Nessuna delle due ha
regole in `core.css`, quindi oggi non cambia la resa. La produzione usa `section-split`. Va scelto un nome solo
(presumibilmente `section-split`) e corretto il resto.

## «Slide precendente» nelle etichette delle frecce

**Dove**: 12 include di `dist/includes/object/` (per esempio `carousel-swiper-05b.html`, `swiper-gallery-01.html`).
L'`aria-label` della freccia sinistra dice «Slide precendente»: lo legge lo screen reader. Il refuso è passato
in produzione (misurato su Polis e Casina Poste).

## Un'etichetta lunga va a capo dentro un bottone ad altezza fissa

**Dove**: `core.css`, `.btn { height: 2.875rem }` (e `.btn-sm` 2.375rem), senza nessuna regola `white-space`.

Il bottone ha l'altezza dichiarata ma il testo è libero di andare a capo: quando l'etichetta non entra nella
colonna, le righe diventano due (60 px) e sbordano sopra e sotto il bottone da 46. Misurato in produzione sui
titoli-CTA delle card dei manager (`/it/azienda/chi-siamo/i-nostri-manager`): 14 nomi su 27 a 834, 2 a 1024. La
produzione aggiunge `white-space-normal`, che non cambia niente perché è già il comportamento di serie. O il bottone
passa a `min-height` (e cresce con il testo), o l'etichetta va tenuta su una riga (`nowrap` più `text-truncate`).

## La barra federata del kit non è quella del sito

**Dove**: `dist/includes/header/` (barra federata) e `core.css` (`.text-bg-success` sul badge PST).

Decisione dell'utente del 24/09: **sull'header vince la produzione**, e la library segue posteitaliane.it. Il kit
v1.2.2 differisce in tre punti, misurati sul DOM del sito a 375 · 744 · 1024:
- a sinistra il sito ha **«I nostri siti ⌄»** (`button.fedbar-object offcanvas-toggle p-md-0`, 16/600, padding 12
  sotto md e 0 da md) a ogni larghezza e il **logo TG Poste da sm** (`li.d-none.d-sm-block`, 8 dopo il bottone);
  il kit ha Privati · Business · Premium · Chi siamo + TG da md e il solo «Privati» sotto md;
- il **badge del PST** del kit ha un solo stato, `text-bg-success`, con un valore fisso, ma il titolo è dinamico e
  può scendere. La library ha due stati: `positive` (verde) e `negative` (grigio `#46474A`, il `.bg-neutral-30` del
  kit, testo bianco, 9,29:1). Qui **non** segue il sito, che usa `text-bg-gray` chiaro per ogni valore (decisione
  dell'utente del 24/09: un solo grigio, quello del kit);
- l'icona di «English» sul sito è un **globo** (`<img>`); il kit usa `042a-panorama-m`, il segnaposto dello sprite.
  La library usa `base/083-language` della library esterna.

Da allineare nel kit: barra federata e icona come il sito; per il PST, uno stato negativo accanto a `text-bg-success`
(fondo `#46474A`, testo bianco), non il `text-bg-gray` del sito.

## Due stati del form che il kit non ha: `warning` e `read-only`

**Dove**: `core.css` (regole di `.form-control`, `.form-select`, `.form-label`, `.form-text`) e la vetrina `ui-form`.

La library ha due stati di campo che nel kit v1.2.2 non esistono: **zero** regole CSS, **zero** occorrenze nel markup e
nel JavaScript (`grep -i warning`, `grep readonly` su `core.css`, pagine e vetrine). Decisione dell'utente del 24/09:
**restano nella library** e si chiede al kit di definirli. Sono su tre componenti — `comp-input-field` (6 varianti
`warning`, 3 `read-only`), `comp-select` (2 e 2) e `comp-text-area` (2 e 1) — e oggi sono fatti così:

- **`warning`**: bordo `#DF7400` (`.bg-evidence-40` della palette del kit) con icona di avviso accanto all'etichetta,
  come `is-valid` e `is-invalid`;
- **`read-only`**: nessun bordo, testo allineato a sinistra senza rientro, icona matita (`002a-edit`) a destra.

Da decidere nel kit, e poi da riportare nella library:
1. **lo spessore del bordo di `warning`**: in Figma è 2px, mentre nel kit `is-invalid` e `is-valid` sono 1px e i 2px
   sono solo del fuoco e del disabilitato. Per coerenza col kit sarebbe 1px;
2. **etichetta e messaggio di `warning`**: in Figma restano neri (`#1A1C1E`), quindi lo stato si vede solo dal bordo;
   in `is-valid`/`is-invalid` il kit colora anche l'etichetta (`#006D36`, `#BA1B1B`). Sulla textarea il messaggio è
   perfino un altro grigio (`#5D5E61` invece di `#1A1C1E`);
3. **`read-only` sulla select**: `<select>` non ha l'attributo `readonly` in HTML. O il kit definisce una forma di sola
   lettura per la select (per esempio il valore come testo semplice), o lo stato va tolto da `comp-select`.

Finché il kit non li definisce, nella library sono marcati come propri nella descrizione dei tre set.

## Il campo di ricerca esce dal sistema di colore e non mostra il fuoco col mouse

**Dove**: `dist/pages/comunicati.shtml` (`input.form-control.form-control-lg.input-search.border.border-1.border-secondary.rounded-5.ps-3.pe-6`).

Misurato sul DOM a 375 e 1024 (24/09):
- il bordo è `#6C757D`, il `.border-secondary` di serie di Bootstrap, fuori dalla palette del kit (i campi usano `#909194`,
  `.bg-neutral-60`). La library usa `#909194` anche per la ricerca;
- `.border`, `.border-1` e `.border-secondary` sono `!important`, quindi `.form-control:focus` (2px `#0047BB` sotto) non
  attacca: a fuoco col mouse il campo **non cambia aspetto**. Da tastiera c'è l'anello `:focus-visible` arancio da 3px.
  Gli altri campi del kit mostrano il fuoco anche col mouse (bordo blu da 2px). Proposta: togliere `border-secondary` e
  dare al campo la regola di fuoco degli altri (bordo `#0047BB`), oppure una sua regola di fuoco esplicita;
- l'`input` è largo 2px più del suo `.input-group` (353 in 351 a 375), per il `ms-n6` del bottone.


## Due refusi nella tabella del Consiglio di Amministrazione

**Dove**: `dist/pages/foglia-customerexp.shtml:175` e `:302`.

- l'intestazione dell'ultima colonna è «Comitati.» con il punto (le altre intestazioni non lo hanno);
- nella riga di «Membro B» c'è «Nomine e remuneraziojne» (la riga di «Silvia Maria Rovere» dice «remunerazione»).

La library li riproduce com'è il kit (il telaio collauda il kit): si correggono alla fonte.


## Il tema scuro arriva a metà su form e tabelle

**Dove**: `core.css:156` (le variabili scure di Bootstrap) contro le regole del kit su form e tabelle.
Misurato sul DOM (`tools/gate/tema_diff.mjs`, 25/09) mettendo `data-bs-theme=dark` sul documento:

- **form**: etichetta, testo, bordo e testo d'aiuto restano quelli chiari (colori scritti a mano), ma cambiano il
  `form-control-plaintext` e l'`input-group-text` (#212529 → #DEE2E6), il segnaposto (`--bs-secondary-color`), la
  chevron della select, il fondo delle checkbox `is-valid`/`is-invalid` (→ #212529) e i colori di validazione di
  Bootstrap. Il risultato è un campo con l'etichetta scura su fondo scuro e il prefisso chiaro;
- **tabelle**: diventa scuro solo il fondo dei `td` (`--bs-table-bg` = `--bs-body-bg`, #212529), mentre `th`, testo e
  bordi restano chiari: testo #1A1C1E su #212529.

Il kit non usa form e tabelle in tema scuro in nessuna pagina, quindi la library li tratta come **senza** tema scuro
(i loro token stanno in `Component`). Proposta: o regole `[data-bs-theme=dark]` complete per `.form-*` e `.table-wrap`,
oppure fissare i colori chiari anche per le variabili di Bootstrap dentro quei blocchi.

## La barra federata non ha un hover visibile

**Dove**: `core.css:16658` (`.fedbar-object :hover`) e `:16722` (`.pi-targetarea :hover`). Tutte e due le regole hanno
uno spazio prima di `:hover`, quindi valgono per i **discendenti** del link, non per il link. Il blu `#0047BB`
arriva solo dove il testo è avvolto in uno `span`, come «Privati» nel kit. Le altre voci del kit («Business»,
«Premium»…), «I nostri siti» e «English» della produzione hanno il testo come figlio diretto: al passaggio del mouse
restano `#1A1C1E`. Misurato con un hover vero (`tools/gate/hover.mjs`, 26/09) sul kit (`index`) e su
posteitaliane.it a 1024.

In Figma l'hover della barra coincide col riposo (`comp-header/text/hover` e `…/icon/hover` = `colors/neutral/10`),
perché è quello che rendono sia il kit sia il sito. Proposta: scrivere `.fedbar-object:hover` e
`.pi-targetarea:hover` senza spazio. Se è quello che si vuole, la library torna al blu cambiando i due token.
