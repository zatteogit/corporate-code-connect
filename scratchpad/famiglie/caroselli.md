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
