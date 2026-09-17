# Famiglia: `comp-pill-button` — e perché non ha un'ancora

Seconda famiglia del passo 2. La domanda di partenza era quale elemento del kit
modelli, perché nel kit **non esiste una classe `.btn-pill`**.

## Che cos'è in Figma

`comp-pill-button`, 21 varianti: `type` = primary · primary-accent ·
primary-transparent · secondary · **secondary-lighter** · tertiary · tertiary-ghost,
`state` = default · hover · disabled. Geometria identica su tutte:
**h 32**, raggio 32, padding 8/14, etichetta **18/Semi Bold** (`label/label-default`).
La descrizione dice: «Variante stilistica del pulsante principale. Usato nelle CTA e nei
filtri/tag interattivi».

**Chi la usa**: 49 istanze, e la provenienza è la parte interessante —
16 dentro `comp-navigazione-rail`, 9 dentro un `atom-navigazione-rail` che non sta su
nessuna page (fantasma), **24 sulla tavola «WIP - Showcase»**, cioè la tavola che
documenta il componente. Fuori dal rail e dalla propria documentazione, zero.

## Che cosa dice il kit

Il rail del kit è il provino `uiscrollablebutton0001`
(`code-html-ui-scrollablebutton-swiper.html`): una `section.swiper-scroll-buttons` con
`.button-set`, e dentro ogni slide c'è

```html
<a href="#" class="btn btn-sm btn-primary">dal 1862</a>
```

Misurato sul DOM a 414 e a 1368, identico: **h 38 · raggio 32 · padding 6/12 · bordo 2 ·
etichetta 16/600**. Cioè **il bottone standard, taglia `sm`** — non un'altra famiglia.

E il raggio spiega il resto: `.btn` nel kit ha **`border-radius: 32px`** su una scatola
alta 38 (o 46). Un raggio di 32 su 38 di altezza è già più della metà: **i bottoni del
kit sono già a pillola**. Non c'è un «bottone pill» da modellare, perché lo sono tutti.

Gli altri candidati, tutti misurati e tutti esclusi:

| candidato del kit | misura | perché no |
|---|---|---|
| `.btn-check` + `label.btn` (i filtri a scelta multipla) | `label class="btn btn-secondary btn-sm"` | è il bottone standard a `sm` |
| `.tag` / `.tag-pill` | h 32, **raggio 4**, `#e2e2e6` su `#03338f`, padding 4/6 | è un tag, non un bottone: in Figma è `atom-pill` |
| `.nav-pills .nav-link` | h 42, raggio 4 4 0 0 | sono le tab |
| `.rounded-pill` (50rem) | **un solo uso** in `dist/` (un badge) | vedi la correzione sotto |

E `secondary-lighter` (bordo 1px `#c6c6c9`) non ha nessun corrispettivo: i filtri del kit
hanno il bordo 2px `#03338f` del `btn-secondary`.

## Verdetto e proposta

`comp-pill-button` è una **famiglia parallela**: rifà il bottone standard a una taglia
che il kit non ha (32 contro 38), con un'etichetta più grande di quella che il kit
scrive (18 contro 16) e due tipi che nel kit non esistono.

La proposta, in ordine di esecuzione — **non eseguita, perché tocca un componente
pubblicato**:

1. sulle 16 istanze dentro `comp-navigazione-rail`, `swapComponent` verso
   `comp-standard-button` con `size=sm`, mappando i tipi:
   `primary`→`primary`, `primary-accent`→`primary-accent`,
   `primary-transparent`→`primary-basic`, `secondary`→`secondary`,
   `tertiary-ghost`→`tertiary`, `tertiary`→`link`, e `secondary-lighter`→**da decidere**
   (nel kit non c'è);
2. verificare che il rail regga: dopo lo swap le chip passano da 32 a 38 di altezza, e
   il rail è auto-layout, quindi cresce di 6px. Va misurato, non dedotto;
3. il fantasma `atom-navigazione-rail` con 9 istanze **non si riesuma**: si lascia morire
   dopo lo swap delle istanze vive;
4. `comp-pill-button` si ritira — e «deprecata» nel metodo di Poste.it vuol dire
   cancellata, non messa in una sezione a parte;
5. le 24 istanze su «WIP - Showcase» documentano il componente che si ritira: se ne vanno
   con lui.

⚠ Due trappole dello swap, da rispettare: `swapComponent` **conserva la modalità di
sizing** (va rimesso l'HUG dopo) e **rigenera gli id dei nodi annidati**, quindi nessun
riferimento preso prima dello swap è valido dopo; e la taglia va impostata
esplicitamente, perché il default del bottone standard è `default` (h 46), non `sm`.

## Eseguito (decisione dell'utente: ritira e fai lo swap)

| Passo | Esito |
|---|---|
| swap delle 16 istanze nel rail | tutte su `comp-standard-button`, `size=sm`, `state=default`. Tipi: `secondary` → `secondary`; **`secondary-lighter` → `secondary`**, perché nel kit non esiste (11 chip su 16) |
| altezza | ⚠ la verifica le ha trovate a **40**, non 38: avevo messo `HUG`, e il contenuto del bottone piccolo chiede 40. **Il kit dichiara `height: 2.375rem` su `.btn.btn-sm`** (`_base-element.scss:1470`), cioè comprime di 2px quello che il suo stesso box chiederebbe. Rimesse a **38 fisse**: è un'altezza dichiarata, non derivata |
| il rail | `overflow=false` passa da 96 a **102** di altezza, `overflow=true` resta 110: le chip sono 6px più alte, ed è giusto così |
| il set | rinominato **`.comp-pill-button`**: il punto iniziale lo tiene fuori dalla libreria pubblicata, ed è la forma reversibile del ritiro. La descrizione dice perché, e che lo sostituisce `comp-standard-button` a `size=sm` |
| Code Connect | cancellato `code-connect/comp-pill-button.figma.ts` (generava `btn btn-primary rounded-pill px-4`, che nel kit non esiste); riscritto `comp-navigazione-rail.figma.ts`, che generava `nav-rail`, `btn-outline-secondary` e `me-2` — tre classi inesistenti — e importava da un pacchetto `corporate-ui` che non c'è |

**Cosa resta**, e perché non l'ho fatto:

1. **La cancellazione vera del set va fatta dall'interfaccia.** `remove()` via API non cancella un COMPONENT: lo stacca, e resta risolvibile per id con `parent: null` (misurato su Poste.it). Con zero istanze vive è inerte, ma il file non si pulisce da solo.
2. **Le 19 istanze sulla tavola «WIP - Showcase»** (in «Componenti base» e «Tipi / Varianti») documentano il componente che si ritira. Quella page **non era nella lista della pulizia** che mi hai dato, quindi non l'ho toccata: la sua documentazione del pill button è però da adesso obsoleta — tienila, rifalla o togli la page, è una tua chiamata.
3. Il fantasma `atom-navigazione-rail` con 9 istanze si lascia morire: non si riesuma un ghost per lavorarci.

## Correzione a una voce delle fondamenta

Il rilievo R1 diceva che `.rounded-pill` è «in 18 file del kit». **Era gonfiato**:
quei file sono in gran parte `docs/*.shtml`, cioè le pagine della vetrina, che usano
`docs/assets/core/css/core-docs.css` — la **pelle del sito di documentazione**, non il
design system (è lì che vivono le classi `main-pills*`, 82 occorrenze, che nel CSS del
kit non esistono affatto).

Con l'ancora cercata dove va cercata — `dist/` più il markup dei provini — `.rounded-pill`
ha **un solo uso**: `<span class="badge rounded-pill text-bg-success">`. Il token
`radius/pill` resta legittimo (il kit dichiara `--bs-border-radius-pill: 50rem` e mette
la classe di utilità a disposizione di chi compone), ma il peso del rilievo era un altro.

`tools/figma/join_colori.py` ora cerca l'ancora solo in `dist/` e in
`docs/includes/code/`. Sui colori il verdetto non cambia — i tre valori che risultavano
ancorati lo erano in `dist/` — ma il metodo era sbagliato e l'avrebbe cambiato al primo
colore che vive solo nella vetrina.
