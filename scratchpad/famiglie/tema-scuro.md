# Il tema scuro: che cos'è nel kit, e che cos'era in Figma

Decisione dell'utente: **il dark è una fascia invertita, come il kit** — non un tema di
pagina. Questo documento tiene la misura da cui discende.

## Come funziona nel kit (misurato, non letto)

`data-bs-theme="dark"` **non sta mai sulla pagina**. Sta su una section o su un oggetto
che dipinge da sé, e i casi sono tre (`dist/pages/index.shtml`):

| dove | che cosa dipinge |
|---|---|
| `section.section-bg.section-spit.bg-primary` | `.bg-primary` = `$color_primary_25` = **`#03338f`** |
| `section.module-intro.concept-photo.module-overlay` con `data-pi-overlay="dark"` | una **foto** più un overlay scuro |
| `.visual-object.visual-overlay` con `background-image` | una **foto** più un overlay scuro |

Le altre fasce del DLS sono chiare e non portano l'attributo: `.bg-neutral` =
`#f5f5f7`, `.bg-primary-light` = `#eef0ff`, `.bg-primary-accent` = `#eedc00`.

Dentro la fascia, misurato a 1368 coi due temi sullo stesso provino
(`misura_elementi.mjs --temi=light,dark`, che mette l'attributo sul documento):

| elemento | light | dark |
|---|---|---|
| `h2`, `.heading` | `#03338f` / `#1a1c1e` | **`#ffffff`** |
| `.content` | `#46474a` | **`#ffffff`** |
| `.visual-title` | — | **`#ffffff`** |
| `.btn-secondary` (testo e bordo) | `#03338f` | **`#ffffff`** |
| `.btn-primary` | fondo `#03338f`, testo `#fff` | fondo **`#fff`**, testo **`#03338f`** |
| `.btn-primary-accent` | giallo, testo `#03338f` | **identico** |
| `.card` | `#ffffff` | **`#ffffff`** (resta bianca) |
| `.card-text` | `#46474a` | **`#46474a`** (non cambia: non è un heading) |
| `.caption`, `.card-category` | `#46474a` / `#5d5e61` | **`#e2e2e6`** |
| `a` (link di testo) | `#0047bb` | **`#0047bb`** — il DLS non lo ridefinisce (§5 delle segnalazioni) |

## Com'era in Figma

Su 131 variabili di `Theme`, **71 cambiavano** fra i due modi, e il dark era costruito
su quattro blu che **non stanno né fra i primitivi né nel kit**: `#001133` (fondo
pagina), `#142850` (fasce alternative), `#0d1d3d` (card), più le versioni trasparenti.
Cioè un **tema di pagina scuro**, che il codice non ha.

## Eseguito

| Token | prima (dark) | dopo | perché |
|---|---|---|---|
| `body/background/default` | `#001133` | → `Semantic/colors/primary/30` (**#03338f**) | è la fascia che il kit dipinge |
| `body/background/alt` | `#142850` | → `#03338f` | nel kit non esiste una seconda fascia scura |
| `body/background/alt-2` | `#142850` | → `#03338f` | idem |
| `body/background/default-transparent` | `#00113300` | `#03338f` a 0 | stessa tinta, alfa 0 |
| `comp-card/surface/default` | `#0d1d3d` | → `Semantic/colors/neutral/100` (**bianco**) | `[data-bs-theme=dark] .card { --bs-card-bg: #fff }` |
| `base-text/default` | `#fdfdfd` (neutral/99) | → `neutral/100` (**#ffffff**) | il kit dà `#fff`, non `#fdfdfd` |

E le descrizioni dei cinque token dicono adesso che cosa rappresenta il modo dark, dove
si è misurato, e dove Figma è **dichiaratamente avanti al codice** (il link giallo).

Già corretti: `base-text/darker` e `/primary` in dark sono `#ffffff` ✓,
`base-text/lighter` è `#e2e2e6` ✓ come il kit, `atom-button/*` in dark è giusto dopo la
correzione del blu.

## Cosa resta

1. **Le altre 65 variabili che cambiano fra i modi** vanno passate con lo stesso metro:
   per ognuna, il kit ha una regola `[data-bs-theme=dark]` per quell'elemento o no? Se
   no, il valore dark **deve essere uguale al light**, perché il kit non lo cambia. È un
   giro lungo e meccanico: si fa con la sonda a due temi, famiglia per famiglia, insieme
   alle famiglie del passo 2.
2. **Due letterali restano fuori da `Primitive`** e non hanno un primitivo che li porti:
   `comp-card/surface/background-transparent` (`#fafcfe` all'88% in light,
   `#0d1d3d` all'88% in dark — il secondo è uno dei blu inventati, e va rifatto) e
   `comp-intro/headings-col/surface` (`#fafcfe` all'88% nei due modi). `#fafcfe` non è
   nella palette del kit: va trovata l'ancora o dichiarato che è un'invenzione.
3. ~~**`body/background/alt` in light** è `#f3f3f3` dove `.bg-neutral` è `#f5f5f7`:
   residuo da chiudere.~~ **Chiuso il 17/09 misurando il footer**: `#f3f3f3` è la fascia
   bassa del footer (`.section-footer-extra`), e `alt` la modella correttamente.
   `#f5f5f7` è `.bg-neutral`, una **seconda** tinta di fascia — quella, invece, non ha
   ancora un token (v. `header-footer.md`).
