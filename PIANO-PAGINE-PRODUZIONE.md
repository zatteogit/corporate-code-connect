# Le pagine del main, ritrovate in produzione

Censimento del 20/09. Tre passaggi: **quali pagine sono disegnate sul main**, **dove stanno
in produzione**, **come si ricompongono** sulla page «Pages» del branch.

## 1 · Quello che c'è sul main

La page **«Pagine di esempio»** (`4504:144591`, file `QWgXy1MfSjIrA8SHMT6Snk`, ultima modifica
08/09) tiene **17 sezioni**. Dieci sono disegnate su **tutte e sette** le vecchie tele
(360 · 414 · 744 · 834 · 1024 · 1368 · 1728); le altre solo a xl, o a xl più una mobile.

| sezione del main | tele | id |
|---|---|---|
| Home | 7 | `4545:166488` |
| Subhome - Investitori | 7 | `4504:144592` |
| Subhome - Carriere | 7 | `4504:144832` |
| Subhome - Sostenibilità | 7 | `4511:55475` |
| Subhome - Governance | 7 | `4664:130132` |
| Subhome - Media | 7 | `4930:90217` |
| Dettaglio - I nostri manager | 7 | `4700:74117` |
| Foglia - Codice Etico | 7 | `4504:145070` |
| Foglia - Customer Experience | 7 | `4545:231062` |
| Foglia - Database finanziario | 7 | `4881:96211` |
| Glossario | xs + xl | `9048:128939` |
| Cerca | 9 varianti xl + 2 xs | `9136:106766` |
| Comunicati Stampa | 4 xl | `9136:101168` |
| Applicazioni (6 schermate xl) | xl | `9901:103158` |
| La Storia di Poste | 2 lg | `12364:114554` |
| Polis | 5 xl | `13194:136861` |
| Casina Poste | 5 xl | `13194:194918` |

⚠ **«Foglia - Customer Experience» non è una pagina di produzione**: è la pagina di esempio del
kit (`foglia-customerexp`), già ricostruita sul branch. Le altre sedici sono pagine vere.

## 2 · Dove stanno in produzione

Tutte verificate il 20/09 (HTTP 200, titolo letto). **Il sito di produzione è il kit**: stessa
`core.min.css`, stesso `sprite.svg`, stesse classi (`pi-domain-posteit` sull'`html`).

| sezione del main | produzione | fasce nell'HTML |
|---|---|---|
| Home | `/` | 9 |
| Subhome - Investitori | `/it/investitori` | 7 |
| Subhome - Carriere | `/it/carriere` | 5 |
| Subhome - Sostenibilità | `/it/sostenibilita` | 6 |
| Subhome - Governance | `/it/governance` | 5 |
| Subhome - Media | `/it/media` | 4 |
| Dettaglio - I nostri manager | `/it/azienda/chi-siamo/i-nostri-manager` | 1 + JS |
| — scheda singola | `/it/azienda/chi-siamo/i-nostri-manager/laura-furlan` | 1 + JS |
| Foglia - Codice Etico | `/it/governance/sistema-di-governance/codice-etico` | 3 |
| Foglia - Database finanziario | `/it/investitori/database-finanziario` | 1 + JS |
| Glossario | `/it/education/educazione-finanziaria/glossario` | 1 + JS |
| Cerca | `/it/cerca-nel-sito` | 1 + JS |
| Comunicati Stampa (indice) | `/it/media/comunicati` | 3 |
| — comunicato singolo | `/it/comunicati-stampa/benetton-group-17-04-2026` | 1 + JS |
| Applicazioni · Calendario Finanziario | `/it/investitori/calendario-finanziario` | 1 + JS |
| Applicazioni · Eventi | `/it/media/eventi` | 1 + JS |
| Applicazioni · Presentazioni e Risultati | `/it/investitori/presentazioni` | 1 + JS |
| Applicazioni · Bilanci e relazioni | `/it/investitori/bilanci-e-relazioni` | 1 + JS |
| Applicazioni · Trend di mercato | `/it/investitori/bilanci-e-relazioni/trend-di-mercato` | 3 |
| La Storia di Poste | `/it/azienda/la-nostra-storia` | 3 |
| Polis | `/it/progetto-polis` | 7 |
| Casina Poste | `/it/azienda/casina-poste` | 7 |

**Non trovate in produzione**: «Rassegna Stampa» (una delle sei schermate di *Applicazioni*) e
«Customer Experience» — zero occorrenze nella sitemap italiana (947 URL). La prima è
probabilmente stata ritirata, la seconda è del kit.

### Due gruppi, due metodi

- **Editoriali** (Home · Investitori · Carriere · Sostenibilità · Governance · Media · Polis ·
  Casina Poste · Codice Etico · Comunicati indice · Trend di mercato · La Storia): le fasce
  stanno nell'HTML statico. Si misurano come le pagine del kit.
- **Applicative** (manager, Database finanziario, Glossario, Cerca, Calendario, Eventi,
  Presentazioni, Bilanci, comunicato singolo): l'HTML ha **una** fascia e il resto lo monta il
  JavaScript. Qui serve il DOM renderizzato, non il sorgente.

## 3 · ⚠ La produzione è più avanti del kit che abbiamo

Il pacchetto in `html kit/` è la **v1.2.2 del 27/04/2026**. In produzione compaiono classi che
lì non ci sono:

| classe in produzione | nel kit v1.2.2 |
|---|---|
| `section-split` | c'è `section-spit` (senza la «l») |
| `swiper-card` · `swiper-fascia` | i caroselli sono `carousel-swiper-NN` |
| `bg-primary-light` | assente dalle utility `.bg-*` |
| `concept-boxed mode-minimal` | `mode-minimal` è solo su `.visual` |

Sono **quattro differenze da verificare una per una** prima di modellare: potrebbero essere
rinomine, oppure moduli nuovi. Finché non sono chiarite, una pagina di produzione non si può
dire «ricostruita col kit»: si ricostruisce con quello che la library ha, e il residuo si nomina.

## 4 · Ordine proposto

1. **Home** — è la pagina più vista e usa moduli che la library ha già tutti (intro fotografica,
   due caroselli di card, `section-split`, `module-display`, `section-visual`, timeline).
2. Le cinque **subhome** (Investitori · Carriere · Sostenibilità · Governance · Media).
3. **Polis** e **Casina Poste**, che sono subhome di progetto.
4. Le **foglie** editoriali (Codice Etico, Comunicati indice, Trend di mercato, La Storia).
5. Le **applicative**, che chiedono prima una sonda sul DOM renderizzato.

Le tele restano le sei di progetto (375 · 744 · 834 · 1024 · 1280 · 1920), non le sette vecchie
del main.

## 5 · La sonda della produzione

`tools/gate/prod.mjs` — stesso protocollo di `scatta_pagine.mjs`, su URL veri.

```bash
node tools/gate/prod.mjs --pagine=home                      # sei tele, misure + scatti
node tools/gate/prod.mjs --pagine=home --larghezze=1024 --solo-misure
node tools/gate/prod.mjs --url=https://… --nome=prova
```

Tre cose che sono costate una prova ciascuna, e che restano nel codice:

- **Chromium non vede la CA del proxy.** Parte con un profilo temporaneo, quindi lo store
  NSS di `$HOME/.pki/nssdb` non lo legge e ogni `goto` muore con
  `ERR_CERT_AUTHORITY_INVALID`. Non si spegne la verifica: si **appunta** la chiave pubblica
  della CA del proxy con `--ignore-certificate-errors-spki-list`, che accetta quella e solo
  quella.
- **`networkidle` non scatta mai** sul sito vero — analytics e long-polling tengono la rete
  sveglia, e la navigazione va in timeout. Si aspetta il `load` e poi si dà tempo al JS di
  montare (`--attesa`, 4000 ms).
- **Il banner dei cookie è `.content-alert-browser`** (più `#trustarc-banner-overlay`), ed è
  `position: fixed`: non entra nelle altezze — la somma delle fasce più gli stacchi fa
  `main` al centesimo, con e senza — ma copre due fasce negli scatti. Si **toglie dal DOM**
  invece di cliccare «Accetta» o «Non accetto»: cliccare manderebbe un consenso vero al sito,
  e una sonda non deve avere effetti fuori dal proprio container.

## 6 · La Home misurata (20/09)

| tela | altezza | fasce |
|---|---|---|
| 375 | 7847,47 | 11 |
| 744 | 7488,50 | 11 |
| 834 | 7065,97 | 11 |
| 1024 | 6318,31 | 11 |
| 1280 | 6106,16 | 11 |
| 1920 | 6006,97 | 11 |

**Undici** fasce, non le nove del sorgente: due le monta il JavaScript.

⚠ **Il ritmo della Home è già tutto nei token che abbiamo.** Gli stacchi misurati sono
`8 · 64 · 8 · 40 · 32 · 8 · 32 · 8 · 32 · 8` a 375 e `24 · 96 · 24 · 72 · 48 · 24 · 48 · 24 ·
48 · 24` da 834: cioè, nell'ordine, `…-before-track` · `…-double` · `…-before-track` ·
`…-double-before-track` · `page/section-gap` · `…-before-track` · `section-gap` ·
`…-before-track` · `section-gap` · `…-before-track`. Nessun numero nuovo.

E il `<header>` misura **0**: in produzione è `.sticky-wrap`, `position: fixed` — l'altezza
la fa il `padding-top` del body, esattamente come in Figma.
