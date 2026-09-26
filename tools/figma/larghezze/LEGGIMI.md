# Conversione delle larghezze tarate sulla tela (26/09, CODA 4.371)

Gli script eseguiti in `use_figma`, con le liste di id del 26/09 dentro (le liste vengono da
`tools/figma/larghezze_legate.py`, file `scratchpad/figma/larghezze-legate-tutti.json`). Servono come ricetta:
per rifarli su un file diverso si rigenera la lista e si riusa il corpo.

- fase 1a (inline nel diario): `inset-x` → padding 12 + contenuto `FILL` col tetto della riga, centrato (main di
  carosello, timeline, barre di tab con un `container` nuovo); `page/row-content-width` e `mod-v-steps/max-width` a
  9999 a xs.
- `fase1b-row.js`: row e col-12 legate a larghezze di tela → `FILL` col tetto, padding 12 sul genitore; container dei
  template → `FILL` col tetto del container. Se il genitore ha fratelli `FILL` a tutta larghezza, salta.
- `fase1c-avvolgi.js`: i saltati → wrapper `container` (padding 12, centrato), o `FILL` se annidati in una row convertita.
- `fase2-colonne.js`: colonne di pagina → `FILL` col tetto (xs 9999), pavimento `page/column-floor/*` nelle `WRAP`,
  margine del container dove manca.
- `fase3-slide.js`: card di carosello → `FILL` dove le card sono quante le slide visibili.
- `fase4-componenti.js`: intro, card-overlay, modale, offcanvas, drilldown, card-icon, pavimenti del form, accordion
  dei template, pin lg dell'intro fotografica.

Dopo ogni fase: collaudo delle altezze contro il kit; alla fine, stress test (`../stress-larghezza.js` +
`../../gate/stress_rest.py`) e secondo scioglimento a zero altezze mosse.

Aiuti di lettura (REST, col token in ambiente): `albero.py <section> "<board>" [prof]` stampa l'albero di una board con
sizing, padding e legami; `fasce.py <section> <pagina> <w>` confronta le fasce di una board con le sezioni del kit;
`indice.py` si carica con `exec` e indicizza `scratchpad/figma/rest-cache/` (N, P, bvs). `liste/`: gli id delle fasi.
