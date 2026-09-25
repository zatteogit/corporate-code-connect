# Famiglia tabs — kit ⇄ `.atom-nav-tabs` + `.atom-intestazione-tab-item`

Kit: `.nav.nav-tabs` (+ `.nav-item > .nav-link`) dentro `.scroll-content-x`, con
`.tab-content > .tab-pane`. 2 blocchi in `index` e 2 provini di vetrina
(`uitabs0001` classica, `uitabs0002` a pillole `list-toggle`).

Figma prima: **nessuna barra**, solo `.atom-intestazione-tab-item` (`2886:16902`,
4 istanze, tutte sulla page Componenti: **non usato da nessun modulo**).

## Il contratto del kit (`core.css` 18021-18075 + 18854 + 18913)

```
.nav-tabs { --bs-nav-link-font-weight: 500; --bs-nav-link-color: #5d5e61;
            --bs-nav-link-hover-color: #5d5e61; --bs-nav-link-disabled-color: #909194;
            padding: .188rem .188rem 1rem .188rem; margin: -.188rem -.188rem 0 -.188rem;
            font-size: 1.5rem; line-height: 1.5; gap: 3rem }
@media md { .nav-tabs { font-size: 1.75rem } }
@media lg { .nav-tabs { gap: 3.75rem } }
.nav-tabs.nav-tabs .nav-link { padding-bottom: 0; border: none; white-space: nowrap; position: relative }
.nav-tabs.nav-tabs .nav-link.active { color: #03338f }
.nav-tabs.nav-tabs .nav-link.active:after { position:absolute; bottom:0; height:3px; width:100%;
                                            background:#03338f; content:" " }
.nav-tabs.nav-tabs .nav-link:hover  { color: #4270e4 }  /* + :after #4270e4 */
```

Misurato sul DOM:

| grandezza | xs (360) | md (768) | lg (1024) |
|---|---|---|---|
| etichetta | 24/36 peso **500** | 28/42 | 28/42 |
| altezza del link | **36** | 42 | **42** |
| gap fra le voci | **48** | 48 | **60** |
| altezza della barra utile (`.scroll-content-x`) | **52** | 58 | **58** |
| barra attiva (`::after`) | **3** alta, larga come il link, **dentro** l'altezza | | |

Il punto che non si legge dal CSS: **la barra attiva non aggiunge altezza**. È
`position: absolute; bottom: 0` dentro il link, quindi copre gli ultimi 3px del
link (a 360: link 16-52, `::after` 49-52). Figma la aveva in flusso, con un gap
di 4: l'elemento veniva 38 invece di 36.

E il secondo punto: `padding: .188rem` con `margin: -.188rem` **si annullano**.
Servono a lasciare spazio all'anello di focus, non al layout: la barra utile è
alta etichetta + 16, e i 3.008px sbordano ai lati.

## Quello che si è fatto

| | Figma prima | kit | esito |
|---|---|---|---|
| barra `.nav-tabs` | **non esisteva** | gap 48/60, padding inferiore 16 | creata `.atom-nav-tabs`, 3 varianti (xs/md/lg): **52** e **58** di altezza ✓ |
| barra attiva | in flusso, gap 4 → elemento 38 | assoluta in fondo, elemento 36 | assoluta, `STRETCH/MAX`: **36** a xs, **42** da md ✓ |
| etichetta | `heading/heading-3` 24/130% = 31 | 24/150% = 36 peso 500 | nuovi stili `asset-specific/tabs/label-xs` e `-md` |
| stati | default, hover, active | + **disabled** (#909194) | aggiunto; nuova `Theme/atom-nav-tabs/text/disabled` |
| colori | fill diretti | #5d5e61 / #4270e4 / #03338f | legati a `atom-label/lighter`, `/hover`, `/primary` |
| breakpoint | assente | 24 sotto md, 28 da md | nuova proprietà `breakpoint[xs\|md]` |
| freccia dropdown | accesa per difetto | le `nav-tabs` del kit non ce l'hanno | spenta per difetto, senza ancora |

## Decisione aperta

`uitabs0002` è la stessa `nav-tabs` con `list-toggle list-toggle-evidence gap-2
p-1 pb-3`: **gap 8**, padding 4/4/16/4, e le voci sono pillole alte 38.45 a xs e
42.36 da md, non link con la barra sotto. È una seconda resa della stessa barra,
con un atomo di voce diverso (le pillole): non modellata, perché l'atomo pillola
è di un'altra famiglia. 1 blocco in `index` + 1 provino. → CODA.md
