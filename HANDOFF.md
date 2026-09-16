# Diario — UI Library Corporate ⇄ kit

## 17/09 — avvio

- Kit: v1.2.2 in `html kit/` (commit `e684693`). Figma: branch «1709»
  `O5pxcEoEBZW5F8VgBo6LiT` del main `QWgXy1MfSjIrA8SHMT6Snk`.
- Portati da Poste.it: skill `figma-code-sync`, `chromium.mjs`, `eager.mjs`, `blocchi.py`,
  `scostamento.py`, `commenti.py`. Scritti per il Corporate: `tools/ssi_inline.mjs`
  (SSI con condizionali) e `tools/gate/scatta_pagine.mjs` (sette larghezze, Swiper).
- **Base del kit**: 10 pagine × 7 larghezze = 70 scatti, 0 errori →
  `scratchpad/ciclo-schermate/kit-altezze.tsv`. Una sola anomalia: l'include mancante
  (`SEGNALAZIONI-KIT.md` §1). `menu` e `foglia-manager` hanno le stesse altezze tranne a
  1728: `menu` è `foglia-manager` col drilldown aperto sopra.

### Inventario Figma (branch, 17/09)

- Pagine: Cover · Moduli · Template · Pagine di esempio · Menu · Componenti ⚙️ · RFA 2025 ·
  WIP 🚧 · WIP - Showcase · Backup.
- Variabili locali: **5 collection, 415 variabili** — `Primitive` 114, `Semantic` 47,
  `Theme` 131 (light/dark), `Layout` 118 (xs…xxl), `Data` 5 — più 14 collection remote.
- Pubblicati sul main: 213 componenti, 43 set, 38 stili (34 testo, 2 griglie, 1 fill,
  1 effetto).
- Moduli: 20 set (`mod-header`, `mod-footer`, `mod-intro-*`, `mod-cardset-*`,
  `mod-accordion`, `mod-tabella`, `mod-gallery`, `mod-masonry-gallery`, `mod-v-steps`,
  `mod-infografica`, `mod-visual-*`, `mod-lancio`, `mod-nav-v`, `mod-widget-*`).
  Componenti: `comp-header-*`, `comp-footer-*`, `comp-card-*`, `comp-navigazione-*`,
  `comp-input-*`, `comp-select`, `comp-selection`, `comp-text-area`, `comp-*-button`,
  `comp-intestazione-fascia`, più una sezione `.atoms`.

### Le pagine d'esempio Figma non sono il kit

Abbinamento per nome e confronto di altezze (Figma − kit):

| Figma | kit | xs360 | xs414 | sm | md | lg | xl | xxl |
|---|---|--:|--:|--:|--:|--:|--:|--:|
| Home | index | −60 | −60 | −654 | −323 | +430 | +249 | +422 |
| Subhome - Investitori | sub-investitori | +1942 | +2042 | +1653 | +151 | +550 | +493 | +556 |
| Subhome - Sostenibilità | sub-sostenibilita | +1512 | +1391 | +935 | +923 | +708 | +443 | +680 |
| Foglia - Customer Experience | foglia-customerexp | −761 | −803 | −867 | +280 | −685 | −26 | +690 |
| Dettaglio - I nostri manager | foglia-manager | +1088 | +930 | +343 | +264 | +450 | +404 | +296 |

L'affiancamento a scala 1 di Home a 1368 lo spiega: **contenuti, sezioni e ordine
diversi** (Figma ha «Piano Industriale», investitori, carriere, comunicati reali; il kit ha
contenuti segnaposto e altre sezioni). Le pagine Figma sono mockup editoriali, e alcune non
hanno nessun corrispettivo nel kit. Il metodo di Poste.it (frame di pagina = replica del kit,
confronto al pixel) **non si applica così com'è**: serve una decisione su cosa confrontare.

### Decisione (utente, 17/09): prima i componenti, poi le pagine

1. **Fondamenta**: token del kit (`dist/assets/core/scss`, `core.css`) contro le 5
   collection locali; griglia e container contro `Layout` (xs…xxl).
2. **Famiglie**: ogni set contro le 17 vetrine `docs/ui-*.shtml`, misurate dal DOM alle
   sette larghezze (la sonda va estesa alle vetrine).
3. **Pagine**: una page Figma nuova con le 10 pagine del kit ricomposte da istanze, alle
   sette larghezze, come cancello finale al pixel.
4. I mockup editoriali di «Pagine di esempio» **non si toccano**: non sono misura di fedeltà.
