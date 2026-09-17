# Memoria operativa — UI Library Corporate ⇄ kit

Progetto: allineare la library Figma **UI Library - Corporate** al kit HTML Corporate
(`html kit/`, **v1.2.2 del 27/04/2026**), con lo stesso metodo usato per Poste.it
(repo GitHub privato `zatteogit/posteit-code-connect`, in locale `/Users/matteo/dev/posteit`:
il suo `CLAUDE.md` è l'archivio delle lezioni, da leggere quando una trappola sembra nuova).

- **File Figma**: main `QWgXy1MfSjIrA8SHMT6Snk`; **si lavora sul branch «1709»**
  `O5pxcEoEBZW5F8VgBo6LiT` (altre persone lavorano sul main). Branch brevi, aggiornati
  spesso dal main; pubblicazione solo dal main e solo per decisione umana.
- **Skill**: `.claude/skills/figma-code-sync/` (caricarla sempre, più `figma-use` prima di
  ogni `use_figma`).
- **Token Figma**: mai su file tracciato. Si passa in ambiente (`FIGMA_TOKEN`) alla
  singola chiamata; un `.env` locale è già escluso dal `.gitignore`.
- **Diario del lavoro**: `HANDOFF.md`. Difetti del kit da segnalare: `SEGNALAZIONI-KIT.md`.

## Avvio in una sessione nuova (anche cloud)

```bash
npm install                                  # playwright-core, @figma/code-connect
npx playwright install chromium              # se tools/gate/chromium.mjs non trova il browser
node tools/gate/scatta_pagine.mjs --solo-misure --pagine=index   # prova rapida della catena
```

- `FIGMA_TOKEN` va impostato come **segreto dell'ambiente**, mai scritto nel repo.
- Per scrivere su Figma serve il connettore Figma (MCP) autenticato; la REST col token basta
  per leggere (file, nodi, variabili, immagini, commenti).
- Non sono nel repo, e restano solo sul Mac: `knowledge/raw_data/` (documenti di progetto) e gli
  scatti `scratchpad/kit-render/` (si rigenerano con `scatta_pagine.mjs`).
- Prossimo passo: `HANDOFF.md`, «Decisione (utente, 17/09)», punto 1 — fondamenta.

## Regole non negoziabili (ereditate da Poste.it)

- **Il criterio è la fedeltà di resa al kit.** Tolleranza sulle conversioni rem→px, ma un
  residuo si chiude quando è *nominato*, non quando è piccolo.
- **Bidirezionale**: ciò che è nel kit e non in Figma si crea; ciò che è in Figma e non nel
  kit si elimina — dopo la regola dell'ancora (CSS, markup, JS, stati dinamici, commenti HTML).
- **Il kit è in sola lettura.** Non si modifica HTML/CSS/SCSS; le correzioni lato codice si
  scrivono in `SEGNALAZIONI-KIT.md`.
- **Icone e illustrazioni solo dalla library esterna**, come istanze remote.
- **Auto-layout finché è possibile**; ogni scrittura che cambia una dimensione chiede di
  ricontrollare l'ordine della tavola.
- **Verità = DOM renderizzato**, non la lettura del CSS. Due passaggi (misura → scrittura),
  verifica in una chiamata separata, stato di partenza stampato prima di scrivere.
- **Ri-censire una voce prima di eseguirla**; un censimento che accusa mezza popolazione
  descrive il proprio predicato.
- **Leggere la descrizione del token prima di chiamarlo indocumentato**: su questa
  library le descrizioni contengono già le scelte deliberate (la griglia a 6 colonne, la
  soglia xs come «design floor»). Un rilievo resta un rilievo, ma cambia di tono.
- **Il modo predefinito di `Layout` è `xs`**: cambiare un valore a xs si propaga a ogni
  istanza non appuntata a un altro modo. Prima di scrivere, seguire gli alias entranti.
- **Nomi in inglese** (il nome del componente è il selettore del kit); prosa in italiano.

## Fatti misurati (non ri-derivare)

- **Breakpoint Bootstrap 5**: xs <576 · sm 576 · md 768 · lg 992 · xl 1200 · xxl 1400.
  La collection Figma **`Layout`** ha i sei modi `xs sm md lg xl xxl` (118 variabili).
- **Larghezze dei frame di pagina in Figma** (e quindi delle misure del kit):
  **360 · 414** (xs) · **744** (sm) · **834** (md) · **1024** (lg) · **1368** (xl) · **1728** (xxl).
  Alcuni frame xs includono `utility-safari-navigation-bar-iphone` (62px) che il kit non ha.
- **Il kit usa SSI con condizionali** (`#if expr='v("x") = "y"'`, `#set`, `#echo`): il
  renderer è `tools/ssi_inline.mjs`, che si rifiuta su direttive non supportate.
- **Caroselli Swiper** (non slick): la sonda li ferma sulla slide 0 e lo verifica.
- **Pagine del kit**: 10 in `dist/pages/` (`scratchpad/pagine.tsv`) + 17 vetrine
  `docs/ui-*.shtml`.
- **Variabili locali del branch**: 415 (Primitive 114 · Semantic 47 · Theme 131 ·
  Layout 118 · Data 5) + 53 stili di testo (34 pubblici, 19 `.utility/.doc/*`),
  1 effetto, 1 fill, 2 griglie. Kit e Figma **non condividono un solo nome di token**:
  ogni confronto è per valore (v. `scratchpad/fondamenta/rapporto.md`).
- **Il kit ha il tema scuro**: 39 regole `[data-bs-theme=dark]` in `core.css`, usate in
  4 pagine e 5 vetrine. La collection `Theme` (light/dark) ha quindi un'ancora.
- **Le «Pagine di esempio» Figma NON sono repliche del kit**: sono mockup editoriali del
  sito (contenuti e sezioni diversi; alcune pagine — Governance, Carriere, Media, Cerca,
  Glossario… — non esistono nel kit). Un confronto di altezze pagina contro pagina qui non
  misura la fedeltà (v. `HANDOFF.md`, 17/09).

## Ordine del lavoro (decisione dell'utente, 17/09)

**Prima i componenti, poi le pagine**: fondamenta → famiglie contro le vetrine
`docs/ui-*.shtml` → una page nuova con le 10 pagine del kit ricomposte da istanze. I mockup
editoriali di «Pagine di esempio» restano come sono.

## Strumenti

| comando | cosa fa |
|---|---|
| `node tools/ssi_inline.mjs /dist/pages/x.shtml __x.html` | risolve gli SSI (scrive dentro `html kit/`, file `__*` ignorati) |
| `FIGMA_TOKEN=… node tools/figma/variabili.mjs [--modo=dark] [--rileggi]` | variabili locali dalla REST → `scratchpad/figma/variabili-locali.tsv` + `.dtcg.json` (un modo per esecuzione) |
| `python3 tools/figma/join_colori.py` | join per valore palette kit ⇄ colori Figma, con regola dell'ancora → `scratchpad/fondamenta/colori-join.tsv` |
| `node tools/gate/scatta_pagine.mjs [--pagine=] [--larghezze=] [--rifai] [--solo-misure]` | scatti a scala 1 + `scratchpad/ciclo-schermate/kit-altezze.tsv` |
| `node tools/gate/misura_elementi.mjs --pagine=\|--vetrine= --selettori= [--stili=] [--out=]` | riquadri e stili calcolati di selettori del kit, alle sette larghezze (la sonda dei componenti) |
| `python3 tools/gate/blocchi.py`, `scostamento.py` | diff a blocchi e scostamento fra due PNG |
| `FIGMA_TOKEN=… python3 tools/gate/commenti.py --aperti` | commenti del file (default: main) |
