# Coda di lavorazione, in ordine di priorità

Aggiornata il 17/09. Il criterio dell'ordine: prima ciò che **sblocca** il resto, poi le
famiglie **pesate su quanto il kit le usa**, poi la fase 3, poi il contorno.

Il peso delle famiglie non è un'opinione: è il numero di occorrenze della classe in
`dist/pages` + `dist/includes` del kit.

---

## P0 — Sblocca il resto (da fare prima delle altre famiglie)

| # | Cosa | Perché ora | Taglia |
|---|---|---|---|
| 0.1 | **Migrazione `Theme`** — 62 variabili identiche fuori, 70 dentro (`PROPOSTA-TEMA.md`, quattro passi) | ogni misura di colore e la tendina dei modi dipendono da qui; più si aspetta, più binding ci sono da spostare | **grande** (4 passi, più sessioni) |
| 0.2 | ~~Rigenerare `kit-altezze.tsv`~~ | **fatto il 17/09: 70 misure, zero differenze.** Il file era già giusto e i segnaposto impaginano come le foto vere | — |
| 0.3 | ~~Footer alla larghezza di pagina~~ | **chiuso a 1024 il 17/09**: footer 451.00 contro 450.80. Resta il **footer a xs** (+68 sul pilota a 360), da rimisurare voce per voce | piccola |

## P1 — Famiglie, in ordine di peso nel kit

| # | Famiglia | Usi nel kit | Sponda nel kit | Note |
|---|---|---|---|---|
| 1.1 | **caroselli / swiper** | **233** | `ui-carousel`, `carousel-swiper-00.html` | ✅ **chiusa il 17/09.** Due assi del kit (`slides=1·2·3·4` × `pi-position=track|track-over|default`, 10 varianti), `.atom-swiper-slide-grid` per l'unico contenuto non-card, stato bloccato dei controlli, controlli esposti. L'equalizzazione del `00` **non esiste**: la classe c'è, il comportamento no (SEGNALAZIONI §12) |
| 1.2 | **visual** | **72** | `ui-visual` | `mod-visual-accent`, `mod-visual-minimal` (3 varianti, l'unica famiglia con un asse `type` già sensato) |
| 1.3 | **box** | 14 | `ui-box` (`box-rack`) | è anche la striscia di loghi del `rack-module` che manca nell'intro fotografica |
| 1.4 | **contextual** | 10 | `ui-contextual` | |
| 1.5 | **tabelle** | 8 | `ui-tabelle` | `.atom-table-heading` ha già sei varianti di intestazione |
| 1.6 | **form** | 7 | `ui-form` | la famiglia più grande per numero di token (`comp-input/*`: 20 variabili in `Theme`) |
| 1.7 | **tag** | 3 | — | `.atom-pill` `type=tag|badge|default`, lasciate indietro dalla passata briciole |
| 1.8 | **timeline · tabs · accordion · modal · gallery · masonry · nav-v** | 0–2 | le rispettive `ui-*` | vivono nelle vetrine, non nelle dieci pagine: fedeltà utile ma non sul percorso della fase 3 |

**Dentro ogni famiglia**, e non come passata separata:
- portare le varianti sulle **tele del kit** e appuntare il modo di `Layout`;
- rinominare la proprietà automatica «Property 1» con l'asse vero del kit — **12 famiglie
  `mod-*` su 19** ce l'hanno ancora;
- chiudere i residui nominati che appartengono a quella famiglia.

## P2 — Fase 3: le dieci pagine

Una page nuova con le 10 pagine del kit ricomposte **da istanze**, alle sette larghezze,
come cancello finale al pixel. Dipende da P0.2 (il metro) e da P1.1–1.2 (le due famiglie che
compaiono in quasi tutte le pagine).

## P3 — Code Connect

I **53 documenti** sono impalcatura inventata: vanno rifatti sui componenti veri, dopo le
famiglie. `comp-standard-button` e `comp-navigazione-rail` sono già rifatti; `comp-pill-button`
è stato tolto.

## P4 — Decisioni e contorno

| # | Cosa | Stato |
|---|---|---|
| 4.1 | Nome della collection senza modi per le 62 (`Component`?) | da decidere, serve a P0.1 |
| 4.2 | I due blu inventati che restano (`comp-card/surface/background-transparent` dark, `comp-intro/abstract/surface`) | da decidere col team |
| 4.3 | `.atom-breadcrumbs`: stato **trim** e numero variabile di livelli | da valutare |
| 4.4 | `.atom-intro-photo-element`: il `rack-module` del kit (striscia di loghi) non c'è in Figma | costruire in P1.3 (box/rack) |
| 4.5 | `comp-card-portrait`: mancano i rapporti **21:9** e **21:5** (16 usi nel kit in due) | da capire se sono della card o del visual |
| 4.6 | La foto dell'intro fotografica ha una **sfumatura bianca incorporata** nell'asset | passata asset |
| 4.7 | `.comp-pill-button` ritirato col punto davanti: cancellare o tenere | da decidere |
| 4.8 | Evolutive (`EVOLUTIVE.md`): l'abstract dell'intro | da portare al team |
| 4.9 | `SEGNALAZIONI-KIT.md`: otto voci da mandare al team HTML | da mandare |
| 4.10 | **I moduli non portano il breakpoint, lo portano gli atomi** | **decisa il 17/09**: `slides` sui caroselli, `breakpoint` altrove. Resta il prezzo, nominato: un asse solo non distingue lg da xl (ritmo 28 contro 48) né xs da sm |
| 4.11 | **Forma solo-icona del bottone** (`btn-cta`: quadrato 46 / 38): `comp-standard-button` non ce l'ha, oggi si aggira con un `FIXED 38` sulle istanze | famiglia bottoni, da fare prima di P3 |
| 4.12 | **`comp-card-simple-text`**: riga data alta 34 dove il kit ne ha 22.4, e distacco dal titolo 8 dove il kit ha 16 (`mb-3`). Netto +2 per card | famiglia card, misurato il 17/09 |
| 4.13 | **`justify-content-xxl-center` del carosello 00**: unica occorrenza del kit, centra la CTA da 1400. Booleano sull'atomo o scarto nominato? | da decidere quando si compone `index` |
| 4.14 | **Padding verticale dei moduli**: la page «Moduli» usa 64 (48 a xs), la `.section` del kit ne ha 24 sopra e 0 sotto | decisione di libreria, vale per tutti i `mod-*` |

---

## Fatto finora (per contesto)

Fondamenta · pulizia del file · bottoni · pill-button · rail · card (due passate) · tema
scuro (modello) · header e footer · **intro** (boxed, fotografica, moduli, forma piana) ·
briciole · titoli · **caroselli (assi `slides` e `pi-position`)**. Più tre correzioni di strumento: i segnaposto per `picsum`, il rifiuto
sulle immagini a 0×0, e l'appuntamento del modo `Layout` sulle varianti di breakpoint.
