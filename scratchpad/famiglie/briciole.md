# Famiglia briciole (`.breadcrumb`) — kit ⇄ Figma, 17/09

Misure dal DOM sul provino `uipaths0001` (`docs/includes/code/code-html-ui-paths-breadcrumb.html`),
sette larghezze; tabella: `scratchpad/famiglie/briciole-kit.tsv`. Regole del kit:
`_base-element.scss:1255-1307` + il mixin `breadcrumb-trim`.

## 1. Che cos'è, nel kit

`<nav><ol class="breadcrumb d-none d-sm-block">` — **da sm in su**: a xs la briciola non
c'è (`d-none`). Nel kit compare in due soli include (`object/module-intro-01.html` e
`object/module-intro-boxed-minimal-01.html`), quindi solo dentro l'intro; nelle dieci
pagine le intro boxed non ce l'hanno, la mostra il provino della vetrina.

| cosa | valore misurato | regola |
|---|---|---|
| `.breadcrumb` | blocco, 56 di altezza (24 + 32) | `padding: 0 0 2rem 0`, `background: transparent` |
| `li` | 24 alto, 16px, lh 24, peso 400, `#5d5e61` | `$font-size-base`, `line-height: 1.5`, `$color_neutral_40` |
| `li:first-child` | **maiuscolo, peso 600** | `text-transform: uppercase`, `$font-weight-semibold` |
| `li .icon` (chevron) | 14×14 al bordo del `li`, glifo reso **8.17×14** | `.875rem`, `vertical-align: middle`, `top: -1px` |
| icona → testo | **7.98** reso | `margin-right: .25rem` **+ lo spazio bianco fra due inline** |
| `li + li` | pallino 6×6 a 8 dal bordo, testo a 24 | `background-image: icon-dot.svg`, `padding-left: 1.5rem` |
| testo → testo fra due briciole | **28.5** reso | 4.5 di spazio bianco + 24 di padding |
| `a` | stesso colore, nessuna sottolineatura | |

Il **trim** (`breadcrumb-trim`, quattro varianti di breakpoint) accorcia le briciole
intermedie a `...` con `text-indent: -9999px`, e le riapre su hover/focus. È uno stato
interattivo: in Figma non è modellato, e per ora non serve.

## 2. Che cos'era in Figma

`.atom-breadcrumbs` (COMPONENT, non set): `root` con chevron + `LIVELLO`, poi tre istanze
di `.atom-pill` (`type=crumb`) come briciole successive.

| cosa | Figma prima | kit | scritto |
|---|---|---|---|
| prima briciola | stile `label/caption` = 16/**125%** | 16/150% | stile `body/body-small-strong` |
| briciole seguenti | `label/label-small` = Semi Bold | **Regular** | stile `body/body-small` |
| altezza atomo | **32** | 24 | **24** |
| `type=crumb` padding | 4/0/4/0 | 0 | **0** |
| chevron | 16×20, glifo 6.5×11.5 (schiacciato, e fuori scatola) | 14×14, glifo 8.17×14 | **14×14, glifo 8.17×14 centrato** |
| chevron → testo | 0 | 7.98 | **8** |
| stacco fra briciole | 8 + 6 + 8 = 22 | 28.5 | **12 + 6 + 10 = 28** |

Una briciola su tre portava anche un **override locale** a `label/label-small`: cambiare la
variante non bastava, l'override andava riscritto sull'istanza (rilevato dallo scatto, non
dai numeri: il secondo «Livello» restava grassetto).

**Non** era un rilievo, verificato prima di toccare: il fondo grigio `#e2e2e6` del pill
`type=crumb` ha il paint **invisibile** (`visible: false`), quindi non dipinge niente. La
quinta volta che la verifica smentisce la premessa.

## 3. Effetto a valle: l'intro chiude il suo residuo

La briciola alta 32 invece di 24 era il residuo di 8px nominato nel rapporto dell'intro.
Chiuso: la riga della briciola è ora **960×56** come nel kit, e le due varianti
`breakpoint=lg, has-img=true` dell'atomo intro (e il modulo `mod-intro-boxed/mode=default`)
misurano **1024×510**, cioè esattamente il kit.

## 4. Residui, nominati

- **0.64px**: nel kit l'icona sta 0.64 sotto il centro del `li` (`vertical-align: middle`
  più `top: -1px`); in Figma è centrata. Sotto la soglia di rumore, ma è misurato.
- **0.5px** sullo stacco fra briciole (28 contro 28.5): lo spazio bianco fra inline-block
  rende 4.45–4.5, e non è un valore che si possa dichiarare in auto-layout.
- Il pallino: Figma lo dipinge col token `$color_neutral_40` (#5d5e61), il kit con
  **#646568** scritto a mano nell'SVG (v. `SEGNALAZIONI-KIT.md` §8). Qui **Figma tiene il
  token**: la differenza è di un gradino di grigio e la scelta documentata è il token.

## 5. Aperto

1. `.atom-breadcrumbs` è un COMPONENT singolo: non ha né lo stato **trim**, né il numero
   variabile di livelli (tre pill fisse). Se serve, diventa un set con `levels=2|3|4`.
2. Le altre varianti di `.atom-pill` (`tag`, `badge`, `default`) restano 34/34/32 alte e
   Semi Bold: sono la famiglia **tag**, da misurare contro `docs/ui-tags.shtml`.
