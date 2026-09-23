# Differenze fra produzione e kit

Cosa fa `posteitaliane.it` in modo diverso dal kit Corporate **v1.2.2** (`html kit/`). Sono
appunti presi componendo le pagine di produzione in Figma: ogni voce dice cosa rende la
produzione, cosa rende il kit e come è stata trattata in Figma.

Le misure vengono dal DOM renderizzato: `tools/gate/prod.mjs` per la produzione e
`tools/gate/misura_elementi.mjs` per il kit. Le cartelle `scratchpad/prod-render/*` hanno i
TSV di ogni sonda.

**Come si legge la colonna «Figma»**
- **pagina**: override sulle istanze della pagina di produzione. Il componente resta fedele al kit.
- **residuo**: lasciato diverso e nominato in `CODA.md`.
- **componente**: la differenza ha fatto emergere un errore del componente rispetto al **kit**,
  corretto lì.

Le differenze sono fatti misurati. Se siano scelte volute della produzione o suoi difetti non lo
sappiamo: dove una voce sembra un difetto lo dico, ma resta un'ipotesi.

---

## In generale

- **La produzione è più avanti del pacchetto.** Usa classi che nella v1.2.2 non esistono:
  `section-split` (il kit ha `section-spit`), `swiper-card`, `swiper-fascia`, `bg-primary-light`,
  `concept-boxed mode-minimal`. Stessa `core.min.css` e stesso `sprite.svg` per il resto.
- **Metà delle pagine monta il corpo col JavaScript**: per quelle pagine il sorgente HTML non
  basta e vale solo il DOM renderizzato.
- **Le foto sono vere** (da `media.poste.it`), mentre il kit usa `picsum.photos`. In Figma stanno
  su «Image assets», sezione «produzione — home».
- **Le foto sono art-directed**: il `<picture>` carica un file diverso per fascia di larghezza —
  `-s` a xs e sm, `-m` a md, `-l` da lg (misurato su intro e assemblea della Home). La scatola
  dell'immagine è centrata e in `cover`, quindi in Figma si mette il file giusto su ogni tela.
  Il kit usa un'immagine sola.

## Header

| | produzione | kit | Figma |
|---|---|---|---|
| Barra alta, a sinistra | «I nostri siti ⌄» (bottone con tendina, `p-md-0`: da md niente padding) + logo TG, a ogni larghezza (il TG sparisce a xs) | navigazione Privati · Business · Premium · Chi siamo + TG da md; sotto md solo «Privati» | pagina |
| Badge del titolo PST | grigio (`text-bg-gray`, `#C6C6C9`, testo scuro), valore in tempo reale | verde (`text-bg-success`), «PST 9,12 € +1,46» fisso | pagina |
| Icona di «English» | globo (un `<img>`) | `042a-panorama-m`, il segnaposto dello sprite | pagina (`base/083-language` della library esterna) |

Nota: l'icona del «Menu» senza cerchio **non** è una differenza. Kit e produzione rendono
entrambi l'icona nuda; è il componente Figma che aveva il cerchio (corretto) e il kit che
dichiara una regola morta (v. `SEGNALAZIONI-KIT.md`).

## Intro fotografica (fascia 1 della Home)

- Stessa struttura del kit (`col-md-5 col-xxl-4`). La Home usa l'overlay **chiaro**, che nessuna
  pagina del kit usa.
- A md il titolo è lungo e la CTA finisce **sotto** i 470 della scatola, tagliata: in produzione
  a 834 «Scopri di più» non si vede. In Figma l'intro taglia come la produzione.

## «Chi siamo»

- Testo con «mostra tutto» (`btn-link` con collapse). Lo stacco sopra il bottone è
  `mt-3 mt-lg-4`: 16 sotto lg, 24 da lg. In Figma: token `page/cta-gap/mt-3-lg-4`.

## Widget del titolo PST

- In produzione è un **iframe di terzi** (`resizableIFrame`), alto 663,56 a lg, 689,97 sotto lg
  e 493,59 da xl. Nel kit non c'è un modulo equivalente (in `sub-investitori` c'è solo
  un'immagine segnaposto).
- In Figma si usa `mod-infografica` con `.atom-PST-card`, che ha altezze proprie. **residuo**.

## Highlights

- I tre pittogrammi sono SVG di `media.poste.it` e la library esterna non li ha: restano i
  segnaposto `.atom-1_1ico-placeholder`. **residuo**.

## Calendario finanziario (timeline)

- La timeline è `col-12` a ogni larghezza. Nel kit è `col-12 col-xl-10 offset-xl-1`, quindi da
  xl più stretta.
- La data è in grassetto (`fw-bold`); nel kit è una `card-date` normale e grigia. **pagina**.

## «Bilanci e relazioni»

- Nell'intestazione resta nel DOM una `.caption` **vuota**, che porta comunque il suo
  `margin-bottom: 4`: l'intestazione fa 64,41 invece di 60,41. **pagina** (`paddingBottom: 4`).

## Card dei comunicati

| | produzione | kit | Figma |
|---|---|---|---|
| «PDF» a destra di «Scarica» | visibile | nello stesso punto, ma **commentato** nell'HTML | componente (il dettaglio stava impilato sotto: ora sulla riga del link) + pagina (acceso) |
| Riga data / «Price sensitive» | `d-flex`: stacco 12; se lo spazio manca la data si restringe e va a capo da sola, col tag a filo destro | blocco con due `span` in linea: stacco 16,5 (12 di margine + lo spazio) | pagina |
| Larghezza della card | larga quanto il **contenuto** e centrata nella slide (la slide ha `justify-content: center`, la card non ha `w-100`): 308,38 contro 416 a 1920 | larga quanto la **slide** (misurato su `foglia-educazione-finanziaria`: 336 a 834, 416 a 1920) | pagina, per scelta dell'utente (23/09) |
| Altezze pareggiate | sì, col JavaScript, su **tutte** le slide, anche quelle fuori vista | no: l'equalizzazione è nel codice ma non si attiva su nessuna pagina del Corporate | pagina (a 834 la slide fuori vista resta nella fila a opacità 0) |

## Caroselli

- **Controlli**: frecce tonde da 46 (`btn-cta`). Nel kit i controlli sono alti 38. **residuo**
  (−8 su ogni fascia con controlli).
- **`swiper-fascia`**: carosello dentro una `col-lg-10 offset-lg-1` (traccia 824 · 974 · 1124
  da lg), senza controlli da lg in su. Il kit non ha questa forma. In Figma è composta con la
  traccia e le card della library, con tre token di larghezza di slide
  (`mod-cardset/carousel/slide-width/track-lg-10/*`).
- **Pareggio delle altezze sotto md**: a 744 le card del carosello a fascia e di «In evidenza»
  **non** sono pareggiate (444 · 418 · 444 e 418 · 442 · 442), ma la traccia è alta quanto la card
  più alta della fila, anche se è fuori vista. A 834 invece «In evidenza» pareggia (365,13 × 3).
- **Controlli senza CTA sotto md**: alti 70 — frecce 46 + il `row-gap` di 24 verso una
  `.swiper-action` vuota che resta nel markup (`flex-column-reverse`). In Figma: `paddingBottom: 24`.
- **Paginazione**: puntini dinamici pieni (8 · 5,28 · 2,64). In Figma `.atom-dots` ha il secondo
  vuoto. Da verificare anche contro il kit.

## Card reattiva

- Il paragrafo è 16/24; nel kit è 18/140 %. **residuo** (+1 a riga).
- Dove il titolo chiude il corpo della card, la produzione lascia 16 sotto il `.card-title`
  (`margin-bottom: 1rem`) e il kit no (v. `CODA.md` 4.298). **pagina** (`paddingBottom: 16` sul
  corpo). ⚠ Sulle card dei comunicati l'`h3` misura invece `margin: 0`: la regola va
  ri-misurata card per card prima di applicarla a un'altra pagina.

## Section visual (fascia «Entra a far parte…»)

- Il `.visual-body` **non ha `.container`**: il titolo è largo quanto la tela meno 96
  (928 · 1184 · 1824). Nel kit il container c'è e il titolo sta in una colonna da 517 a lg, 546
  a xl e 636 a xxl.
- In Figma a 834 e 1280 il titolo va a capo dove in produzione no. La fascia ha altezza fissa,
  quindi l'altezza non cambia; il `maxWidth` di un figlio d'istanza però non si può scrivere.
  **residuo**.

## Assemblea degli azionisti

- Stessa geometria del kit (`col-md-5 col-xxl-4`, pannello giallo largo colonna + 24).
- Sotto md è impilata: blocco giallo al vivo (32 · testo · 32), poi foto al vivo alta 300.
- In Figma è una fascia in auto-layout legata agli stessi token dell'intro, impilata a 744 (v.
  `CODA.md` 4.305).

## Footer

| | produzione | kit | Figma |
|---|---|---|---|
| Blocco societario | «Poste Italiane S.p.A.» in grassetto, poi C.F. (con «n.»), REA, P.IVA | «Informazioni societarie», «Poste Italiane S.p.A.», «Capitale Sociale…», C.F., REA, P.IVA | pagina |
| Logo | 194×25 | 128×16 (PNG, inchiostro 124) | residuo (in Figma 118×16) |
| Icone social | facebook · X · linkedin · **instagram · youtube** | facebook · X · linkedin · **youtube · instagram** | residuo (i vettori stanno nel componente e sull'istanza non si riordinano) |
| Link in fondo | 14/21, sottolineati | 16/24 | pagina |
| Stacco badge → testi, sotto lg | 16 (`mb-3`) | 24 (`row g-4`) | pagina |
| Badge dei partner | tre: due Webranking e Top Employer | due immagini nel markup: `webranking-badge` e `top-employer-badge` | pagina |
