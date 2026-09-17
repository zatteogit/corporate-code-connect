# Famiglie: header e footer

Le due che entrano in tutte e dieci le pagine. Sponda codice: gli include del kit
(`header-section-fedbar`, `navbar-section-default`, `footer-section-info`,
`footer-section-extra`, `footer-section-extra-slim`) misurati **sulle pagine vere**
(`index.shtml`, `footer.shtml`) alle sette larghezze. Sponda Figma:
`comp-header-main`, `comp-header-barra-federata`, `comp-footer-main`,
`comp-footer-bottom`, `mod-footer`.

## Header — quello che il kit rende

| | xs 360 · 414 | sm 744 | md 834 | lg 1024 | xl 1368 | xxl 1728 |
|---|--:|--:|--:|--:|--:|--:|
| `.section-fedbar-wrap` | 44 | 44 | 44 | 44 | 44 | 44 |
| `.fedbar-wrap` (le voci) | **0** (`d-none d-md-block`) | 0 | 44 | 44 | 44 | 44 |
| `.navbar` | **52** | 52 | **64** | 64 | 64 | 64 |
| `#logo` | **150 × 20,27** | 150 | **194 × 26,20** | 194 | 194 | 194 |

Il kit dichiara solo la **larghezza** del logo (`.navbar-brand { width: 9.375rem }` a
xs/sm, `width: 194px` da md, con `img { max-width: 12.125rem }`) e lascia
`height: auto`: l'altezza è il rapporto dell'SVG.

| # | Rilievo | Stato |
|---|---|---|
| H1 | `comp-header/main/container-height` = 52 a xs/sm, 64 da md | ✅ combacia col DOM |
| H2 | `logo-width` era **148 / 185**; il kit dichiara **150 / 194** | **corretto** |
| H3 | `logo-height` era 20 a xs/sm, **25 a md** e di nuovo **20 da lg**: un asse per-modo che il kit non ha, perché la sua regola `md+` è una sola | **corretto**: 20,2656 / 26,2031, con la descrizione che dice che il kit scrive `height: auto` e che in Figma il logo va vincolato alla larghezza col rapporto bloccato |
| H4 | La striscia federata è alta **44 a tutte le larghezze**, ma le sue voci sono `d-none d-md-block`: a xs la striscia c'è e il contenuto no. `comp-header-barra-federata` ha **una variante sola** (44) | **aperto**: va guardato cosa occupa quella striscia a xs prima di aggiungere una variante |
| H5 | `comp-header-main` ha `state=default` e `state=scroll` con **la stessa geometria** (543×52). Nel kit lo sticky è JS: scorrendo di 500px il gruppo header si trova a `top: −96` (xs) / `−52` (xl), cioè **scorre via** | **aperto**: la sonda ora sa scorrere (`--scorri=N`), ma lo stato vero si vede scorrendo **giù e poi su** — il kit rimostra la barra sullo scroll-up. Va misurato con quella sequenza, non con un salto |

## Footer — quello che il kit rende

Tutte e dieci le pagine compongono **info + extra**. `extra-slim` compare solo nella
pagina vetrina `footer.shtml`; `info-with-image` è usata da
`foglia-educazione-finanziaria` e **non è nel pacchetto** (SEGNALAZIONI §1).

| fascia | fondo | 414 | 834 | 1368 · 1728 |
|---|---|--:|--:|--:|
| `.section-footer-info` | **#eedc00** | 473,6 | 412,8 | 268,8 |
| `.section-footer-extra` | **#f3f3f3** | 286 | 246 | 158 |
| `.section-footer-extra` + slim | #f3f3f3 | 152 | 72 | 72 |

| # | Rilievo | Stato |
|---|---|---|
| F1 | `mod-footer` = `comp-footer-main` (giallo) + `comp-footer-bottom`: la struttura è quella del kit | ✅ |
| F2 | **La fascia bassa non aveva fondo.** Il kit dipinge `.section-footer-extra` di `#f3f3f3`; in Figma `comp-footer-bottom` non aveva fill, né lui né `mod-footer` | **corretto**: legato a `Theme/body/background/alt`, che vale `#f3f3f3` in light |
| F3 | **`variant=mini` stringe la fascia sbagliata**: in Figma accorcia il **giallo** (84 invece di 277); nel kit la forma corta è la fascia **grigia** (72 da md, 152 a xs) e il giallo resta pieno | **da decidere**: l'asse `variant` va spostato sulla fascia bassa |
| F4 | Il footer del kit cambia a **tre** bande (414 · 834 · 1368+); Figma ne ha **due**, e il suo `md` (277) corrisponde alla forma di xl/xxl (268,8), non a quella di 834 (412,8) | **da decidere**: aggiungere la banda md o dichiarare che si modella xl |
| F5 | `footer-section-info-with-image` è una terza forma del giallo che Figma non può modellare finché il kit non consegna l'include | aperto sul kit |
| F6 | Il giallo in Figma è legato a `colors/brand/giallo-poste` (library remota, pantone-3965-c) = `#eedc00` = `$color_secondary_87` del kit: **stesso valore, carrier diverso** | legittimo, ma va saputo: un cambio di quel token remoto cambia il footer |

## Una domanda aperta che si chiude qui

Nel rapporto sul tema scuro avevo scritto che `body/background/alt` in light
(`#f3f3f3`) era «un residuo da chiudere», perché `.bg-neutral` del kit è `#f5f5f7`.
**Sbagliato**: `#f3f3f3` ha la sua ancora — è la fascia bassa del footer — e
`#f5f5f7` è `.bg-neutral`. Sono due tinte di fascia diverse, entrambe vere. Quello che
manca è un token per la seconda: oggi `.bg-neutral` non ne ha uno.
