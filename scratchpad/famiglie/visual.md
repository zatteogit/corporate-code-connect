# Famiglia visual — kit ⇄ Figma, 17/09

Misure: `scratchpad/famiglie/visual-kit.tsv` (le due istanze nelle dieci pagine) e il
provino `uivisual0002` della vetrina per il caso a tre pannelli.

## 1. Il peso in coda era sbagliato di dieci volte

`CODA.md` dava «72 usi». Ma di quelle 72 occorrenze di `visual`, **47 sono
`visually-hidden`** — un'utility di accessibilità che non c'entra niente. Delle 25 rimaste,
quasi tutte sono le *parti interne* dello stesso blocco (`visual-wrap`, `visual-title`,
`visual-body`, `visual-object`).

I blocchi veri nelle dieci pagine sono **due**: uno in `index` e uno in
`foglia-educazione-finanziaria`. Più due provini in vetrina.

Un censimento che conta le classi conta il proprio predicato, non la popolazione.

## 2. I nomi in Figma sono invertiti

| kit | Figma |
|---|---|
| `.visual.mode-minimal` — un pannello, `min-height: 17rem`, corpo centrato, con `.container` dentro | `mod-visual-minimal` **`type=single`** |
| `.visual` con due `col-md-6` — pannelli alti 400, corpo in basso | `mod-visual-minimal` **`type=double`** |
| `.visual` con `col-md-6 · col-md-6 · col-12` → tre `col-xl-4` da 1200 | `mod-visual-minimal` **`type=triple`** |
| — **niente** | `mod-visual-accent` |

Cioè: `single` è il `mode-minimal` del kit, e `double`/`triple` sono il `.visual` nudo.
Il set si chiama «minimal» ma due varianti su tre non lo sono.

## 3. Il CSS, che spiega tutto

```scss
.visual .visual-object {
  height: 25rem;            // 400
  display: flex; align-items: end;        // corpo in basso
  .visual-body { padding: 1.5rem 3rem;    // 24 / 48
    .visual-title { margin-bottom: 1rem } // 16
  }
}
.visual.mode-minimal .visual-object {
  height: auto; min-height: 17rem;        // 272
  align-items: center;                    // corpo centrato
  .visual-body { flex-grow: 1 }           // a tutta larghezza
}
```

E l'overlay: `data-pi-overlay="dark"` è **nero al 40%**, `"light"` bianco al 60%
(0.5 / 0.7 in hover).

Una conseguenza che non si vede leggendo: nel `.visual` (non minimal) il `.visual-body`
**non** ha `flex-grow`, quindi da xl in su si restringe al contenuto — a 1728 misura
745.70 e 666.33 invece di 864.

## 4. Quello che era sbagliato in Figma

| | kit | Figma prima |
|---|---|---|
| overlay scuro | nero **0.4** | `0.8` sull'atomo, `0.5` sul single |
| `.visual-object` | `height: 25rem` / `min-height: 17rem` | `minH 320`, e il single senza minimo |
| padding esterno dell'object | 0 | 32/32 |
| `.visual-body` | 24 / **48** | 16 / **64** (double, triple) · 64 / 12 (single) |
| titolo → CTA | **16** | 32 |
| sotto la CTA | 16 (`mb-3`) | 0 |
| `col-md-6` impila sotto | **768** | `minWidth 360` → impilava sotto 720 |
| colonna di testo del single | `col-md-9 col-lg-7 col-xl-6` | assente: titolo a tutta larghezza |
| CTA | una | due |
| `type=triple` | 800 a lg (2+1) | **FIXED a 400: il terzo pannello sbordava fuori dal frame** |

## 5. Quello che è stato fatto

- overlay a **0.4** su `.atom-visual-multiple-element` e su `type=single`;
- `.visual-object` senza padding e con `minHeight 400` (`height: 25rem`);
- `.visual-body` a **24/48**, con il `40` in basso che somma i 24 del body e i 16 del `mb-3`;
- gap titolo → CTA a **16**;
- `minWidth` delle colonne da 360 a **384**, che è `768/2`: impilano esattamente dove
  impila `col-md-6`;
- `type=single` ricostruito: aggiunto il livello `.visual-body` che mancava, e la colonna
  di testo legata alla variabile nuova **`mod-visual/minimal/text-width`**, che alias-a
  `BS/col-inner/12 · 12 · 9 · 7 · 6 · 6` — cioè `col-12 · col-md-9 · col-lg-7 · col-xl-6`;
- una sola CTA;
- `type=triple` a HUG: **800** a lg, con 2+1, come il kit;
- le tre varianti sulla tela **1024** col modo **lg** appuntato.

Risultato, contro il kit a 1024:

| variante | Figma | kit | Δ |
|---|---|---|---|
| `single` (oggetto) | 272 | 272 | **0** |
| `single` (corpo) | 190 | 190.81 | −0.81 (arrotondamento del titolo) |
| `double` (pannelli) | 512 × 400 | 512 × 400 | **0** |
| `triple` | 800, 2+1 | 800, 2+1 | **0** |

## 6. Residui, nominati

1. **`mod-visual-accent` non ha àncora nel kit**: nessun badge sopra un visual esiste in
   `dist/` né in `docs/`. Ma ha **cinque istanze vive** — una su «RFA 2025» e quattro su
   «Backup». Non si cancella senza una decisione: è roba di progetto, non del kit.
2. **`.visual.mode-multi`** (provino `uivisual0002`) **non ha CSS**: cercata in tutto
   `core.css` e `_base-element.scss`, non esiste. Rende come `.visual` nudo. Classe inerte,
   come `.swiper-wrap-controls`.
3. **Colonna di testo a lg: 536 contro 517.33** (+18.67). Non è un errore della variabile:
   a 1024 il padding 48 del `.visual-body` stringe il `.container` a **928** invece di 960,
   e la colonna è il 7/12 di 928. Figma non ha percentuali, e la variabile porta il valore
   nominale. Succede solo fra 992 e 1055 — e la tela 1024 ci cade dentro.
4. **`type=triple` fra 1152 e 1199**: `minWidth 384` fa stare tre colonne da 1152 in su,
   il kit passa a `col-xl-4` solo da 1200. Nessuna delle sette tele del kit cade lì.
5. **`overlay = light`** (bianco 60%) esiste nel kit, usato una volta nella vetrina.
   Non è ancora un asse.
6. Il `.visual-body` che **si restringe al contenuto da xl** nel caso non-minimal: in Figma
   è FILL. Da verificare quando si comporrà `index` a 1368 e 1728.
