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
