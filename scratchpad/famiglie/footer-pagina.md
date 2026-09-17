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


---

## Chiusura della colonna legale (17/09, secondo giro)

Il residuo di −63.80 aveva due cause, tutte e due misurate.

**1. La lista, non il paragrafo.** Nel kit la colonna è
`h3.h6.d-block` + `ul.footer-column.list-unstyled` con **cinque voci**: *Poste Italiane
S.p.A. · Capitale Sociale: 1.306.110.000 euro i.v. · Codice Fiscale e Registro Imprese Roma
97103880585 · N. Iscrizione al REA 842633 · Partita IVA 01114601006*, ognuna alta 24 (la
terza va a capo e ne vale 48), a 8 l'una dall'altra, col titolo a 8 sopra: **204.80**. In
Figma era **un blocco unico da 120** col titolo sbagliato («Poste Italiane SPA» invece di
«Informazioni societarie»). Ricomposta voce per voce, in tutte e due le varianti di
breakpoint; stessa cosa per «Sede legale» (due voci).

**2. Il tracking che fa andare a capo la riga sbagliata.** Dopo la ricomposizione la colonna
dava 229 invece di 204.80: andava a capo *«Capitale Sociale: 1.306.110.000 euro i.v.»*
invece della riga del Codice Fiscale. Causa: `body/body-small` porta **0.3% di
letter-spacing**, che a 16px fa .048px — cioè esattamente la `.fs-base` del kit
(`_typography.scss:43`). Ma la `ul.footer-column` **non è `.fs-base`**: il DOM dà
`letter-spacing: normal`. Azzerato sui nodi della lista, **senza toccare lo stile
condiviso**: la colonna cade a **205.00 contro 204.80**, e va a capo la riga giusta.

> Il tracking degli stili Figma **non è inventato**: `body/*` a 0.3% e `label/caption` a 1%
> sono le `.fs-*` del kit (.048 · .054 · .042 · .036 px) e i suoi 0.16px. Il rilievo non è
> sullo stile: è su *quali elementi* lo indossano.

**3. Un'istanza che non si aggiornava.** Il modulo continuava a mostrare il vecchio blocco
unico: l'istanza di `comp-footer-main` dentro `mod-footer` aveva le **sovrascritture di
testo**, che sopravvivono alle modifiche del componente. `resetOverrides()` su quella sola
istanza (non sulla fascia bassa, dove il secondo badge è contenuto vero) e il modulo passa
da 387 a **443.00**.

## E la pila delle fasce ha un ritmo: 48

Il totale non tornava di 96 nemmeno con le fasce giuste, e il motivo non era nelle fasce:
nel kit `main .section` ha `margin-bottom` che qui rende **48**, fra una fascia e l'altra
**e** prima del footer. Aggiunto ai frame di pagina un contenitore `main` con gap 48 e 48 di
padding sotto. È una regola della fase 3, non del footer.

## Dove siamo, sul pilota

| fascia | @1024 Figma / kit | @360 Figma / kit |
|---|---|---|
| header | **108.00 / 108** | **96.00 / 96** |
| intro | **204.00 / 203.78** | **335.45 / 336.05** |
| section (segnaposto) | 773.31 / 773.31 | 1332.19 / 1332.19 |
| footer | 443.00 / 450.80 | 797.13 / 744.72 |
| **pagina** | **1624.31 / 1631.89 → −7.58** | 2656.77 / 2572.95 → +83.82 |

**A 1024 la pagina è a −7.58**, e tutto il residuo sta nella fascia info del footer (−7.80):
è il gutter della `.row.g-4`, da modellare. A 360 restano +52 sul footer: le due varianti xs
sono state ricomposte ma non ancora rimisurate voce per voce.


## Gli ultimi 7.80: l'ultimo `li` porta il suo margine fuori dalla lista

Misurato: la colonna del kit è **212.80**, ma titolo (20.80) + stacco (8) + lista (176) fa
**204.80**. Gli 8 mancanti sono il `margin-bottom` dell'**ultimo** `li`, che esce dalla `ul`
(alta 176 = 144 di voci + quattro stacchi) e resta dentro la colonna. Aggiunti come padding
inferiore alle due colonne di testo, nelle due varianti.

Con questo, a 1024: colonna **213.00 / 212.80**, fascia info **293.00 / 292.80**, footer
**451.00 / 450.80**, e il pilota `foglia-manager` chiude a **+0.42 su 1631.89**.

Resta aperto il **footer a xs** (+68 sul pilota a 360): le varianti `breakpoint=xs` sono
state ricomposte ma non ancora rimisurate voce per voce contro il kit.
