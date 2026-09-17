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

Altezze misurate (px) — **rifatte il 17/09 con i segnaposto attivi** (v. §7):

| forma | 360 | 414 | 744 | 834 | 1024 | 1368 |
|---|---|---|---|---|---|---|
| boxed | 424.2 | 453.3 | 494.8 | 518.8 | **454** | 454 |

Sotto lg il boxed è **più alto** che a lg, perché l'immagine si impila sotto il testo e la
sua altezza è quella della foto (larghezza × 309/575 fino a 767, × 309/720 da 768). Da lg
in su vale la regola `height: 390px` e la scatola non dipende più dalla foto.

⚠ Le altezze pubblicate qui il mattino del 17/09 (256 · 230 · 235) erano **sbagliate**:
misurate con le foto non caricate, dove l'`img` collassa alla riga di alt. Vale per ogni
misura sotto lg presa prima della rotta dei segnaposto.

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

## 5bis. Il pilota sul lg (geometria misurata, non stimata)

Le quattro varianti `breakpoint=lg` dell'atomo boxed sono state portate sulla geometria
del kit a 1024. Numeri del kit (DOM, `sub-investitori` e provino `uimoduleintro0001`):

| cosa | kit | Figma prima | Figma dopo |
|---|---|---|---|
| tela | 1024 | 1045 | **1024** |
| `.section-wrap` padding | 32 / 32 | 48 / 32 (e 48 / 0) | **32 / 32** |
| stacco sotto la briciola | 32 | 48 | **32** |
| container | 960 | 960 (pad 12/12, gap 64) | **960, pad 0, gap 24** |
| colonna testo | 320 (contenuto 296) | 296 | **296** (maxWidth 296 già lì) |
| colonna immagine | 640 | 576 | **640** |
| immagine | 640×390, raggio 16 | 893×382 (sbordava dalla colonna) | **640×390** |
| altezza totale, con briciola | 510 | 542 | **518** |
| altezza totale, senza briciola | 454 | — | — |

Il **residuo di 8px era nominato**: `.atom-breadcrumbs` alto 32 dove la briciola del kit
è alta 24 (più i suoi 32 di stacco = 56). **Chiuso lo stesso giorno** nella famiglia
briciole (`scratchpad/famiglie/briciole.md`): le due varianti `lg, has-img=true` e il
modulo `mode=default` misurano ora **1024×510**, cioè il kit al pixel. Stessa cosa per la variante `minimal`, che resta 327 contro i 266 del kit: 8
della briciola, ~30 di `.atom-main-headings`, il resto dei due CTA su una riga sola.

Due fatti del kit che reggono queste misure e vanno ricordati:
- l'altezza 390 dell'immagine boxed è **dichiarata** (`height: 390px` da lg, con l'`img`
  in `position: absolute`): non dipende dalla foto, quindi le misure restano valide
  anche dove le foto non si caricano (v. `SEGNALAZIONI-KIT.md` §7, picsum.photos);
- il raggio dell'immagine è `--bs-border-radius-lg` = `$border-radius-lg` = **1rem/16px**,
  con `!important`.

I due moduli sono passati a loro volta sulla tela 1024 (518 e 327), e la tavola è stata
rifilata: `sez-intro` a 2272, `sez-extra` a x=3764, zero sovrapposizioni.

## 6. Aperto (in ordine di peso)

1. **La tela di ogni variante di breakpoint** (decisione di convenzione, aperta).
   Censite le 19 famiglie `mod-*` della page Moduli: le larghezze vanno da 261 a 1728 e
   **nessuna** è una delle sette tele del kit; nell'atomo intro tutte le dieci varianti
   erano larghe **1045**, qualunque fosse il `breakpoint`. Finché la variante `xs` è
   disegnata a 1045, contro il kit a 360 non si può misurare niente: il testo non va a
   capo dove va a capo nel kit. Sul lg ho fatto il pilota (punto 5.10 qui sotto); per
   gli altri modi serve la decisione, perché tocca tutte le famiglie.
   **Nota**: 12 delle 19 famiglie portano ancora il nome di proprietà automatico
   («Property 1»). Si ripuliscono famiglia per famiglia, quando si sa quale asse del kit
   rappresentano — un rinomino in blocco metterebbe solo un nome diverso sul vuoto.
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


## 7. La sonda non misurava le foto (17/09, correzione di strumento)

Tutte le foto editoriali del kit arrivano da `picsum.photos`. `misura_elementi.mjs`
chiamava `attendiImmagini()` e **buttava via il valore di ritorno**: le immagini restavano
a 0×0, l'`img` collassava alla riga di alt e la sonda restituiva comunque numeri dal DOM.
Da lg in su non si vedeva (la scatola è dichiarata: `height: 390px`); sotto lg l'altezza
dell'immagine *è* l'altezza del blocco, quindi ogni misura xs/sm/md era falsa.

Risolto in `tools/gate/eager.mjs`: la rotta dei segnaposto ora copre anche
`picsum.photos`, che dichiara la misura nell'URL (`/id/<id>/<w>/<h>[.webp]`), e serve un
PNG grigio di quelle dimensioni — come già faceva per `fakeimg.pl`. E la sonda **si
rifiuta** se resta un'immagine a 0×0, salvo `--consenti-immagini-vuote`.

Da rifare con la rotta attiva: `scratchpad/ciclo-schermate/kit-altezze.tsv` (le altezze di
pagina misurate prima di oggi) e ogni misura sotto lg presa dalle sonde finora.


## 8. Le tele del kit su tutta la famiglia (17/09, dopo la decisione)

Decisione dell'utente: **ogni variante di breakpoint va sulla tela vera del kit**. Fatto
sull'atomo boxed, che ora ha 13 varianti tutte su una tela dichiarata:

| variante | tela | container | wrap | briciola | immagine | altezza |
|---|---|---|---|---|---|---|
| xs, img | **360** | fluido | 32/0 | **nascosta** (`d-none`) | 360×193.45 | 433.5 |
| sm, img | **744** | 540 | 32/0 | visibile | 540×290.19 | 586.2 |
| md, img | **834** | 720 | 32/0 | visibile | 720×309 | 605 |
| lg, img (default e alt) | **1024** | 960 | 32/32 | visibile | 640×390 | **510 = kit** |
| xs/sm/md/lg, senza img (default e alt) | 360 · 744 · 834 · 1024 | — | 32/32 | nascosta a xs | — | 240 · 296 · 296 · 296 |

Numeri presi dal DOM (`scratchpad/famiglie/intro-kit-boxed.tsv`):

- lo stacco fra testo e immagine è **32** (il `margin-top: 2rem` di `.img-module`), non i
  64 disegnati;
- sotto lg il `.section-wrap` ha padding **32 sopra e 0 sotto** (l'immagine arriva al bordo);
  nella forma piana e da lg in su è 32/32;
- l'altezza dell'immagine è quella della **sorgente** del `<picture>`: `575×309` fino a
  767 (quindi larghezza × 0.5374) e `720×309` da 768;
- l'immagine è larga come la **scatola della colonna** (i margini negativi di `.img-module`
  annullano il padding del `col`): 360 · 540 · 720 · 640;
- a xs la briciola non c'è: `d-none d-sm-block`, misurato `display: none` a 360 su due
  pagine. In Figma la variante xs con immagine la mostrava: nascosta.

⚠ **Trappola nuova, e il motivo per cui lo scatto serve**: la colonna del testo aveva
`minWidth: 960`. Portata la tela a 360, la colonna è rimasta larga 960 e il contenuto è
finito **fuori dal frame** — mentre l'altezza tornava giusta al pixel. I numeri dicevano
che andava bene, lo scatto ha mostrato una variante vuota con un'immagine. Da qui in
avanti: quando si riduce una tela, si azzerano `minWidth`/`maxWidth` delle colonne e si
guarda lo scatto, non solo l'altezza.

### `mode-minimal` non è «senza immagine» sotto lg

Rimisurato `foglia-manager` coi segnaposto: `mode-minimal` mostra l'immagine a 360
(360×193.45), a 744 (540×290.19) e a 834 (720×309), e la nasconde **solo da lg**
(`display: none`, altezza 203.78). Quindi sotto lg minimal e boxed sono la stessa cosa, e
le varianti `has-img=false` a xs/sm/md non rappresentano il minimal: rappresentano la
**forma piana** (`.module-intro` senza concept), che nel kit misura 108.4 · 164.4 · 169.6 ·
169.6 e ha la fascia #f5f5f7 a ogni larghezza. Per questo sono state create le tre varianti
`has-img=false, bg-color=alt` a xs/sm/md, legate a `body/background/neutral`: con quelle la
forma piana si può comporre a ogni breakpoint.

Resta orfana la coppia `has-img=false, bg-color=default` a xs/sm/md (testo solo, fondo
bianco): nel kit non esiste — la piana ha sempre la fascia. Da decidere se si cancellano o
si tengono come «blocco di testo su pagina bianca» per altri usi.

### Residuo nominato, e a chi appartiene

Il blocco di testo in Figma è alto **176 a ogni breakpoint**; nel kit varia col ritorno a
capo: 166.8 (xs) · 140.6 (sm) · 145.8 (md) · 110.0 (lg). È `.atom-main-headings` con il suo
testo segnaposto, non l'intro: si chiude nella famiglia dei titoli. Le altezze dell'intro
in Figma sono quindi giuste nella **struttura** (padding, stacchi, immagine, container) e
lunghe di quel tanto nel **contenuto**.


## 9. La forma fotografica (17/09)

Misure dal DOM su `index` (che usa `data-pi-overlay="dark"`) e sul provino
`uimoduleintro0005`: `scratchpad/famiglie/intro-kit-photo.tsv`.

### Due impaginazioni diverse, non una responsive

| larghezza | come rende |
|---|---|
| 360 · 414 · 744 | testo in alto, **foto sotto** come fascia dentro il container: 336 · 390 · 516 di larghezza, **220** di altezza (sorgente `768×220`). Sezione 461 · 424.6 · 424.6 |
| 834 · 1024 · 1368 · 1728 | foto **in `position: absolute` a tutta sezione** (`991×470`, poi `2000×470`, `object-fit: cover`), testo sopra. Sezione **470 dichiarata** (`height: 29.375rem`), `.module-wrap` **406** (`25.375rem`), padding 32/32 |

Da md in su la colonna del testo è `col-md-5` (400 nel container 960) e diventa `col-xxl-4`
solo da 1400. Il `.rack-module` (la striscia di loghi partner) è `position: absolute` a
`bottom: .5rem`, largo `calc(100% - 1rem)`.

### L'asse vero è `data-pi-overlay`, non il tema

Cinque casi nel kit, contati sulle occorrenze: **dark 16 · "" 10 · light 4 ·
primary-accent 4 · gradient 2**. Le regole (tutte dentro `@media (min-width: 768px)`):

| valore | che cosa dipinge |
|---|---|
| `""` e `gradient` | velo sul `.section-wrap`: `linear-gradient(270deg, transparent 0%, rgba(0,0,0,.75) 70%)` |
| `light` | `::before` dietro al testo: **#fff al 70%** |
| `dark` | `::before`: **#000 al 70%** |
| `primary-accent` | `::before`: **#eedc00 pieno** |

Il `::before` ha `top:-2rem; left:-1.5rem; width:calc(100% + 3rem); height:calc(100% + 4rem);
min-height:25rem` — cioè, a lg, **424×470 a 20px dal bordo sinistro della sezione**. E il
tema **segue** l'overlay: `dark` e `gradient` portano `data-bs-theme="dark"` (testo bianco),
`light` e `primary-accent` no.

### Scritto

- `breakpoint=xs` → tela **360**, container fluido (tolto il `minWidth: 960`), foto
  **336×220** dentro il container, e spento il fondo `#f3f3f3` che la sezione non ha.
- `breakpoint=lg` → tela **1024**, container 960 (tolto il `minWidth`), colonna del testo
  **400** con padding 32/12/32/12 (il `py-md-5` del kit rende 32, non 48). Era 320 nella
  variante chiara e **936** nella scura: due larghezze diverse per lo stesso breakpoint.
- Proprietà **`theme` → `overlay`**, coi valori del kit: `none` a xs (sotto md non c'è
  overlay), `light` · `dark` · `gradient` · `primary-accent` a lg.
- `gradient` e `primary-accent` **create**; `gradient` è clonata dalla scura perché nel kit
  porta sempre il tema scuro.
- Il pannello: **non l'ho creato, esisteva già** — si chiama `bg`, sta dentro la colonna,
  è 424×470 a `x=-24` e portava `#fafcfe` all'88%. Ora prende il valore del kit per ogni
  overlay (#fff 70% · #000 70% · #eedc00 pieno) e sparisce nel caso `gradient`, dove
  invece si accende il velo sul frame.

⚠ **Errore mio, e come si è visto**: avevo aggiunto quattro rettangoli `overlay` dentro
`intro` senza accorgermi del `bg` che c'era già dentro la colonna — stavano *sotto* di lui
e non si vedevano. Tre scatti di fila sono usciti «bianchi» e li avevo letti come un
problema di rendering; era un duplicato coperto. I rettangoli sono stati rimossi. La
lezione è la solita, al contrario: **quando lo scatto contraddice i numeri, il torto è dei
numeri che non hanno guardato abbastanza in profondità** — l'albero letto a profondità 3
non mostrava il `bg`, che sta a profondità 4.

### Completata (secondo giro)

- **`sm` (744)** e **`md` (834)** create: la prima impilata come il kit sotto md (container
  540, foto **516×220**), la seconda con la foto a tutta sezione (container 720, colonna
  **300** = col-md-5 di 720, pannello **324**). Numeri verificati contro il kit uno per uno:
  container 720@57 · col 300@57 · testo@69 · pannello 324@45.
- **Le due booleane** `is-carousel` e `has-card-overlay` passano a default **false**: nel
  kit l'intro fotografica normale non è un carosello e non ha card sovrapposte.
- **Il padding del container**: in Bootstrap la `.row` annulla coi margini negativi il
  padding del `.container`, quindi la colonna comincia a **32** (a lg) e il suo contenuto a
  **44**. In Figma il container teneva il padding 12 e la colonna partiva da 44, col testo a
  56: dodici pixel a destra per tutta la famiglia. Corretto sulle quattro varianti lg, e il
  pannello `bg` riportato a `x=-12` perché continui a cadere a 20 come nel kit. È la stessa
  correzione fatta sull'atomo boxed col gap 24: **il padding del container non si modella
  due volte**.

### Aperto, per questa forma

1. Le varianti `md` esistono per il solo overlay `dark` (il caso più usato del kit, 16 su
   36): gli altri tre a md si fanno con la stessa ricetta, se servono.
2. Il `.rack-module` del kit (la striscia di loghi in basso) non c'è in Figma; in compenso
   c'è un `.atom-card-overlay` che nel kit, dentro l'intro, non esiste — `card-overlay` nel
   kit è roba della card-portrait. Le due booleane `is-carousel` e `has-card-overlay` hanno
   **default `true`**: nel kit il caso normale è senza carosello e senza card.
3. La foto usata come riempimento ha una **sfumatura bianca incorporata** a sinistra: con
   il modello del kit la foto è piena e il velo lo mette l'overlay. È contenuto, non
   struttura, ma va cambiata quando si fa la passata sugli asset.
4. `col-xxl-4` da 1400: la colonna del testo passa da 5/12 a 4/12. Nessuna variante xxl.


## 10. Chiusura della famiglia (17/09)

- **`mod-intro-background`** passa a `overlay=dark` sulla tela 1024: nel kit tre pagine su
  quattro usano `data-pi-overlay="dark"` (la quarta, `foglia-customerexp`,
  `primary-accent`). Il set teneva ancora la vecchia larghezza 1728 con dentro una variante
  da 1024: messo a HUG, e la `sez-intro` rifilata (margine destro 100).
- **`.atom-intro-abstract`**: cercata l'ancora in tutto il kit (`dist` + provini), la parola
  «abstract» **non compare da nessuna parte** e non esiste un blocco corrispondente. Ma la
  descrizione del componente lo dichiara: *«Testo abstract dell'area intro (§4.5.6.1). Breve
  testo introduttivo della pagina. Facoltativo, non presente di default»*. Non è materiale
  vagante: è un elemento **previsto dalla RU e non implementato nel kit**. Resta, e va nella
  lista delle cose da chiedere — non fra le cancellazioni.

### Stato della famiglia

| pezzo | stato |
|---|---|
| `.atom-intro-boxed-element` | 13 varianti sulle tele del kit ✔ |
| `.atom-intro-photo-element` | 7 varianti (xs · sm · md-dark · lg×4 overlay) ✔ |
| `.atom-intro-abstract` | previsto dalla RU, assente nel kit — da chiedere |
| `mod-intro-boxed` | `mode=default|minimal`, tela 1024 ✔ |
| `mod-intro-background` | `overlay=dark`, tela 1024 ✔ |
| forma piana | componibile con `has-img=false, bg-color=alt` ✔ |
| residuo aperto | il blocco di testo è 176 a ogni breakpoint (kit: 166.8 · 140.6 · 145.8 · 110.0) → famiglia **titoli** |
