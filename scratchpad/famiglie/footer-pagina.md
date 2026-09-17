# Footer alla larghezza di pagina (P0.3) — 17/09

Aperto dal pilota della fase 3, che a 1024 misurava il footer **643.50 contro i 450.80 del
kit**. Misure: `scratchpad/famiglie/footer-kit.tsv`.

## Prima causa: il frame di pagina non aveva il modo appuntato

Il footer **non era rotto**. Il frame «foglia-manager @1024» non aveva il modo di `Layout`
appuntato, quindi ogni variabile responsive dentro il footer si risolveva a **xs**: le fasce
prendevano `maxWidth` 575 (il limite xs) e i container 9999 (container fluido). Appuntato
`lg`, il footer è passato da **643.50 a 378.50** senza toccare un nodo.

> È la stessa regola scritta stamattina per le varianti di breakpoint, che vale **anche per i
> frame di pagina**: un frame che compone istanze responsive deve dichiarare il suo modo.
> Aggiunta a `CLAUDE.md`.

## Poi le misure vere

| | kit @1024 | Figma prima | Figma dopo |
|---|---|---|---|
| fascia info (`.section-footer-info`) | 292.80 | 277.00 | 229.00 |
| fascia bassa (`.section-footer-extra`) | **158** | 101.50 | **158.00** ✔ |

Nel kit la fascia info è `.row.my-4.my-md-3.py-md-4`: **16 di margine + 24 di padding = 40
per lato**; la fascia bassa è `.row.my-4`, **24 per lato**. In Figma erano 64 e 16. Corretti
sul componente, non sull'istanza.

**I due badge partner.** Il kit ne ha due, affiancati a ogni larghezza: 220×110 e 150×70 da
744 in su, 190.27×95.13 e 129.73×60.53 a 360 (sono `img-fluid w-100`, si dividono la riga in
proporzione). In Figma ce n'era **uno**, e lo slot `logos` era **verticale**. Slot orizzontale,
centrato, gap 16, e aggiunto il secondo badge come **segnaposto** (`webranking-badge` non è
nella library). Con questo la fascia bassa cade **al pixel** a 1024.

**Il container che andava a capo.** Nella fascia bassa `left` (650) e `logos` (386) non
stavano nei 960 del container, che ha `WRAP`: andavano a capo e la fascia cresceva di 56.
Nel kit sono due `col-lg-6` da 480: messi tutti e due a `FILL` (468 + 468), il capo non
c'è più.

⚠ `targetAspectRatio` è **sola lettura su un RECTANGLE**: i badge non possono tenere il
rapporto da soli, quindi a xs le loro misure sono fissate a mano ai valori resi dal kit.

## Residuo, con la causa

| | kit | Figma | scarto |
|---|---|---|---|
| fascia info @1024 | 292.80 | 229.00 | **−63.80** |
| fascia info @360 | 473.59 | 454.00 | −19.59 |
| fascia bassa @360 | 271.13 | 279.13 | +8.00 |

Il −63.80 ha un nome: nel kit il testo legale è una **lista** (`ul.footer-column.list-unstyled`)
di quattro voci alte 24 — una va a capo e ne vale 48 — preceduta da un `span.h6.d-block`
(20.80) a 8 di distanza: **204.80** in colonna. In Figma è **un solo blocco di testo da
120**, dentro una colonna da 149. Stesso contenuto, forma diversa: le voci vanno separate e
spaziate come nel kit.

## Stato del pilota dopo l'intervento

| fascia | @1024 Figma / kit | @360 Figma / kit |
|---|---|---|
| header | **108.00 / 108** | **96.00 / 96** |
| intro | **204.00 / 203.78** | **335.45 / 336.05** |
| section in linea | segnaposto | segnaposto |
| footer | 387.00 / 450.80 | 733.13 / 744.72 |

Header e intro cadono entro mezzo pixel. Il footer resta l'unica fascia aperta, e il suo
residuo è tutto nella colonna del testo legale.
