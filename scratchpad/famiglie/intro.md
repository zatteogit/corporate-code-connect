# Famiglia intro (`module-intro`) — kit ⇄ Figma, 17/09

Misure dal DOM renderizzato con `tools/gate/misura_elementi.mjs`, sette larghezze
(360 · 414 · 744 · 834 · 1024 · 1368 · 1728), pagine `sub-investitori`,
`foglia-manager`, `foglia-comunicati`, `index`. Tabella grezza:
`scratchpad/famiglie/intro-kit.tsv` (126 righe).

## 1. Le quattro forme del kit (e chi dipinge il fondo)

L'intro è una `section.section-module.module-intro` con un modificatore di *concept*.
Le regole che contano sono tre, tutte in `_base-element.scss` e tutte con la variabile
giusta (nessun letterale da segnalare):

| forma | classi | fondo misurato | dove |
|---|---|---|---|
| piana | `module-intro` | **#f5f5f7 a ogni larghezza** | `foglia-comunicati` |
| boxed | `module-intro concept-boxed` | trasparente < 992, **#f5f5f7 da lg** | `sub-investitori`, `foglia-customerexp`, `sub-sostenibilita` |
| boxed minimal | `+ mode-minimal` | come boxed | `foglia-manager`, `menu` |
| fotografica | `concept-photo module-overlay` + `data-pi-overlay` | trasparente (dipinge la foto) | `index`, `comunicati`, `foglia-educazione-finanziaria` |

- piana: `main .section.section-module.module-intro:not(.concept-boxed, .concept-photo)`
  → `$color_neutral_97`;
- boxed: `main .section.section-module.concept-boxed` dentro `@media (min-width: 992px)`
  → `$color_neutral_97`. Sotto lg non dipinge: si vede la pagina;
- `mode-minimal` non cambia il fondo: da lg in su **nasconde l'immagine**
  (`.concept-boxed.mode-minimal .img-module { display: none }`, stessa media query) e
  toglie il `min-height` al `.section-wrap`.

Altezze misurate (px): piana 108 (xs) → 164 (sm) → 170 (md…xxl); boxed 256 → 230 → 235 →
**454** (da lg); boxed minimal 168 → 224 → 229 → **204** (da lg); fotografica 470 (lg…xxl).

## 2. Il titolo: 28 fino a sm, 32 da md

`h1.heading.h2`, Inter 700: **28px a 360/414/744**, **32px a 834/1024/1368/1728**. Lo
scatto è a **md (768)**, non a lg. È esattamente il token `mod-intro/heading-2/font-size`
creato stamattina. Le 14 istanze di `Title` portavano `heading/heading-2` (fisso a 28
dopo la decisione sull'h2), quindi il 32 del kit era perduto: creato lo stile di testo
**`heading/intro-title`** (Inter Bold, lh 130%, ls 0, `fontSize` legato al token) e
applicato ai 14 nodi. Verifica su frame appuntati ai modi:
`{xs:28, sm:28, md:32, lg:32, xl:32, xxl:32}` — coincide col DOM.

## 3. Colonne

Il boxed usa `col-lg-4` / `col-lg-8`: impilate sotto lg (larghezza = container),
1/3–2/3 da lg (a 1024: 320 + 640 nel container 960). La piana è tutta `col-12`.

## 4. Il fondo neutro ha un token suo

`.atom-intro-boxed-element` con `bg-color=alt` dipingeva **#f3f3f3**
(`body/background/alt`) dove il kit dà **#f5f5f7**. Sono due tinte diverse e il kit ne usa
tre, tutte ancorate:

| valore | dove nel kit | token Figma |
|---|---|---|
| **#f5f5f7** (`$color_neutral_97`) | `.bg-neutral`, `.bg-neutral-97`, fascia dell'intro piana, fascia del boxed da lg | **`body/background/neutral`** (creato) |
| **#f3f3f3** (`$color_neutral_95`) | `.bg-neutral-95`, fascia bassa del footer (`.section-footer-extra`), `th` delle tabelle, livelli 02/03 del drilldown | `body/background/alt` |
| **#f2f8ff** (`$color_primary_97`) | striscia federata dell'header (`header .section-fedbar`) | `body/background/alt-2` |

`body/background/neutral` → `Semantic/colors/neutral/97`, uguale nei due modi (il kit non
la ribalta in dark). Le descrizioni di `alt` e `alt-2` sono state riscritte con l'ancora
misurata: la vecchia diceva che #f3f3f3 era «un residuo da chiudere», e non lo è.

## 5. Scritto in Figma (17/09)

1. Stile `heading/intro-title` creato e applicato ai 14 titoli intro.
2. `Theme/body/background/neutral` creato (#f5f5f7 nei due modi).
3. `.atom-intro-boxed-element`: la variante `bg-color=alt` ridipinta col token nuovo;
   gli **8 bianchi letterali** delle varianti `bg-color=default` legati a
   `body/background/default` (in dark quel token è la fascia #03338f, che è proprio
   quello che si vede nel kit dove l'elemento è trasparente su fascia scura).
4. `.atom-intro-boxed-element`: aggiunta la variante mancante
   **`breakpoint=lg, has-img=false, bg-color=alt`** (il kit dipinge la fascia da lg
   anche senza immagine): il `bg-color=alt` esisteva solo con `has-img=true`.
5. `mod-intro-boxed`: la proprietà automatica **«Property» → `mode`**, e aggiunta la
   variante **`mode=minimal`** (atomo senza immagine), che è il `mode-minimal` di due
   pagine su dieci.
6. `mod-intro-boxed / mode=default`: l'atomo annidato passa a `bg-color=alt` — a lg il
   kit misura #f5f5f7, non bianco.
7. `mod-intro-background`: la proprietà automatica **«Property 1» → `overlay`**, valore
   `light` (era «Default»).
8. I due bianchi letterali sui contenitori dei moduli legati ai token
   (`neutral` sul boxed, `default` sulla fotografica).
9. Ordine della tavola: il set con due varianti ha preso il gutter 24, `sez-intro` è
   passata a 2874 di larghezza e `sez-extra` è stata spostata a x=4366 per tenere il
   gutter di pagina (100). Zero sovrapposizioni fra le sei sezioni.

⚠ **Trappola trovata**: appendere una variante a un COMPONENT_SET con auto-layout
`HORIZONTAL` e `primaryAxisSizingMode=FIXED` **schiaccia le varianti a metà larghezza**
(1325 → 663, perché i figli erano `FILL`). Rimediato mettendo il set a HUG e riportando
le varianti a 1325 `FIXED`. Da qui in avanti: dopo ogni `appendChild` su un set, si
rilegge la larghezza delle varianti.

## 6. Aperto (in ordine di peso)

1. **Geometria dei moduli**: `mod-intro-boxed/mode=default` è 1325×542 dove il kit
   misura 454 di altezza (1024 e 1368) — 88px di troppo; `mode=minimal` è 359 contro
   204. E 1325 non è nessuna delle sette tele. Va deciso se i moduli si portano su una
   tela dichiarata (1368) e si rimisurano i padding, o se restano provini fuori scala.
2. **La forma piana non esiste in Figma**: `.module-intro` senza concept (1 pagina su 10
   + provino `uimoduleintro0006`) non ha né modulo né atomo. Non coincide col boxed
   minimal: altezza 170 contro 204, e la fascia c'è a ogni larghezza, non solo da lg.
3. **L'asse della fotografica è `data-pi-overlay`, non il tema**: il kit ha cinque casi —
   `""`/`gradient` (gradiente `linear-gradient(270deg, transparent 0%, rgba(0,0,0,.75) 70%)`
   sul `.section-wrap`), `light` (#fff 70%), `dark` (#000 70%), `primary-accent`
   (#eedc00 100%); gli ultimi tre sono un `::before` con `top:-2rem; left:-1.5rem;
   width:calc(100% + 3rem); height:calc(100% + 4rem); min-height:25rem`. Il tema
   (`data-bs-theme`) **segue** l'overlay. In Figma `mod-intro-background` ha la sola
   `overlay=light` e l'atomo ha `theme=light|dark`: mancano tre varianti e la relazione
   fra overlay e tema.
4. **`.atom-intro-boxed-element` ha larghezze incoerenti nello stesso breakpoint**:
   1325 con immagine, 1045 senza. Nessuna delle due è una tela del kit.
5. `.atom-intro-photo-element` ha solo `breakpoint=xs|lg` (l'altro atomo ne ha quattro):
   da decidere se la scala dei breakpoint si uniforma.
6. Nota, non rilievo: **i tre atomi intro hanno il punto davanti**
   (`.atom-intro-boxed-element`, `.atom-intro-photo-element`, `.atom-intro-abstract`),
   cioè non sono pubblicati; i moduli `mod-*` e i componenti `comp-*` sì. È la
   convenzione del file — l'atomo è materiale interno, si consuma dentro il modulo.
