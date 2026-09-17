# Famiglia contextual — kit ⇄ Figma, 17/09

Misure: `scratchpad/famiglie/contextual-kit.tsv`. Pagine: `foglia-educazione-finanziaria`,
`foglia-manager`, `menu`. Vetrina: `docs/ui-contextual.shtml`, tre provini.

## 1. Che cos'è

La colonna di spalla delle pagine foglia: `col col-12 col-lg-4` dentro una
`.row.gx-lg-6`, con dentro un `.contextual-wrap` e uno o più `.contextual-object`.

```html
<div class="contextual-wrap d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4">
  <div class="contextual-object …">…</div>
</div>
```

Il wrapper fa tre cose che contano:
- **colonna**, sempre;
- **ordine invertito da lg** (`flex-lg-column-reverse`): sotto lg la condivisione sta in
  cima, da lg va in fondo;
- **gap 8 sotto lg, 24 da lg** (`gap-2` / `gap-lg-4`).

Verificato sul DOM: a 360 e 834 il primo oggetto è alto 71 e il secondo 127; a 1024 il
primo è 482 e il secondo 127 — invertiti, e il menu si è aperto.

## 2. Tre tipi, e il quarto che non c'è

| classe | che cos'è | dove |
|---|---|---|
| `.contextual-object` | blocco di testo: caption + paragrafi | vetrina, `foglia-manager` |
| `.contextual-object.contextual-menu-items` | menu di sezione | `foglia-educazione-finanziaria`, `menu` |
| `.contextual-object.contextual-share` | due bottoni link con bordo sotto | tutte e tre |

Il CSS della famiglia è **solo colore**: `.contextual-object` a `#46474a`, la sua
`.caption` a `#5d5e61`, i link del menu a `#46474a` e la voce attiva a `#0047bb` (bordo
sinistro e testo). Tutto il resto è utility Bootstrap.

## 3. Il menu di sezione, misurato a 1024

| pezzo | valore |
|---|---|
| colonna (`col-lg-4` in `gx-lg-6`) | **280** a 1024, **400** a 1728 |
| intestazione `h2.h4` | 20/26, peso 500, alta **26**, con **24** sotto (`.mb-4`) |
| voce `li` | 16/24, peso 400, alta **24** |
| passo fra le voci | **48** (margin 24 sopra e sotto, che collassano) |
| `padding-left` della voce | **16** |
| bordo sinistro | **2px** (non 3, malgrado `border-3`) |
| voce attiva | bordo e testo `#0047bb` |
| oggetto intero, 9 voci | **482** = 26 + 24 + 408 + 24 |

Sotto lg il menu è un `collapse` chiuso: l'oggetto misura **71**, cioè il solo bottone.

## 4. Che cosa ha Figma

**Solo il menu.** `mod-nav-v` («Navigazione verticale, §4.5.7.1») è il
`.contextual-menu-items` del kit, con `.atom-nav-v-element` → `.atom-nav-v-heading` +
uno slot di `.atom-nav-v-li`.

**Non esistono** né il `.contextual-object` di testo né il `.contextual-share`, né il
`.contextual-wrap` che li impila e li inverte. Sono da costruire.

## 5. Corretto adesso

| | kit | Figma prima |
|---|---|---|
| intestazione a lg | 26 (l'`h2`, senza padding) | 42 (`item-wrap` con padding 8/8) |
| intestazione → lista | 24 (`.mb-4`) | 0 |
| passo fra le voci | 24 | 8 (e 16 sull'atomo) |
| padding della lista | 0 sopra, 24 sotto (il margin dell'ultimo `li`) | 32/32 e 48/48 |

Fatte tutte e quattro. Il gap 8 era un **override sull'istanza** dentro `mod-nav-v`, non
sull'atomo: l'atomo diceva 16, l'istanza 8, il kit vuole 24.

## 6. Il nodo: `.atom-nav-v-li` serve due cose diverse, e non va bene per nessuna

L'atomo è alto **34**. Ma nel kit:

| | altezza voce | passo |
|---|---|---|
| menu contestuale (`.contextual-menu-items li`) | **24** | 48 |
| menu drilldown (`.drilldown-menu li`) | **32** (link con padding 4/4) | ~42 |

E l'atomo ha **785 istanze sulla page «Menu»**, cioè il drilldown. I 34 vengono da un
`minHeight: 34` su `item-wrap` — un pavimento senza àncora nel kit, che non è né 24 né 32.

Dopo le correzioni del punto 5, **tutto il residuo del menu contestuale è concentrato lì**:
`mod-nav-v` con 11 voci misura 848 dove il kit ne farebbe 738 — **+110, cioè 10 per voce**,
esattamente la differenza fra 34 e 24.

Non l'ho toccato: con 785 istanze dall'altra parte è una decisione, non un'esecuzione.
Tre strade, in ordine di costo:

1. **`minHeight` a 32** sull'atomo: il drilldown diventa esatto, il menu contestuale resta
   a +8 per voce. Una riga, nessuna istanza rotta.
2. **Un asse in più** sull'atomo (`density = comfortable | compact`, 18 → 36 varianti):
   entrambi esatti, ma raddoppia il set.
3. **Un atomo nuovo** `.atom-contextual-menu-item` per questa famiglia, e `.atom-nav-v-li`
   lasciato al drilldown con `minHeight 32`: entrambi esatti, i due elementi restano
   distinti come nel kit — ma `mod-nav-v` va ricomposto.

## 7. Altri rilievi

1. **`.atom-widget-allegati` — mi ero sbagliato, e la sua descrizione me l'ha detto.**
   Avevo scritto che non ha àncora nel kit, perché cercando `allegat`, `download` e
   `attach` in `dist/` non trovo niente. Ma la descrizione del componente dice:
   «Widget allegati / **Link condivisione-download (§4.5.7.3)**. Mostra il link di
   condivisione della pagina (share intent o menu social…)».
   Cioè **è il `.contextual-share` del kit**, con il nome e il contenuto sbagliati:
   in Figma ha un'intestazione «Allegati» e due bottoni di download, nel kit ha una
   caption («Tempo di lettura: 2'») e due `btn btn-icon btn-sm btn-link`, Condividi e Leggi.
   Vale la regola: leggere la descrizione prima di chiamare indocumentato qualcosa.
2. **`atom-nav-v-li` senza il punto davanti**: 39 istanze sulla page «Menu», accanto alle
   785 di `.atom-nav-v-li`. Doppione di nome, come fu per `.comp-pill-button`.
3. Il bordo sinistro del kit è **2px** malgrado la classe sia `border-3`: il kit
   ridefinisce `--bs-border-width`. In Figma è già 2 ✓.

## 8. Fatto, dopo le decisioni dell'utente

- **`.atom-nav-v-li` a 32**: è la misura del drilldown del kit (link con padding 4/4 su una
  riga di 24). 18 varianti, 785 istanze che si accorciano di 2 verso il valore giusto.
- **Creato `.atom-contextual-menu-item`**: alto **24**, `padding-left 16`, bordo sinistro 2,
  stati `default` (bordo bianco, testo `base-text/default`) e `active` (bordo
  `comp-nav-v/active-indicator`, testo `base-text/link`). Sono i numeri del kit.
- **`mod-nav-v` ricomposto** con la voce nuova, una attiva come nel kit, e `has-attachments`
  spento — nel kit il blocco di condivisione è un **fratello** del menu dentro la colonna,
  non un figlio del menu.

Risultato a 1024, menu con 11 voci: **578 contro 578**.
26 (intestazione) + 24 (`.mb-4`) + 528 (11×24 + 10×24 + 24 dell'ultimo margine).

## 9. `.atom-contextual-share`: rinominato e ripopolato

`.atom-widget-allegati` **è diventato** `.atom-contextual-share` — non un componente nuovo,
lo stesso con il nome e il contenuto giusti (v. §7.1).

Struttura, e da dove viene ogni numero:

| pezzo | Figma | kit |
|---|---|---|
| blocco caption | 40 | `.py-2`: 8 + riga da **24** + 8 |
| caption → riga | 24 | `my-4` del `p` |
| riga dei bottoni | 39 | 38 del bottone + **1 di bordo sotto**, border-box |
| sotto la riga | 24 | `my-4` del `p` |
| **totale** | **127** | **127** |

Dettagli:
- la caption usa lo stile **`label/caption`** (16, maiuscolo): il kit mette
  `text-transform: uppercase`, `font-weight: 600` e `letter-spacing: 0.16px`, quindi il
  maiuscolo **è giusto**, non un refuso della libreria;
- il testo sta in una riga da **24** e non da 20 perché 24 è il `line-height` del `div` che
  lo contiene, non quello della caption. È il valore *reso*, che è il criterio;
- la riga ha `strokesIncludedInLayout: true` — la ricetta del border-box: 38 + 1 = 39;
- bottoni `btn btn-icon btn-sm btn-link`, già `type=link, size=sm` nella libreria;
  etichette **Condividi** e **Leggi**, icone `077a-share-m` e `056a-play-arrow-m`,
  allineati a **sinistra**, distanti **16** (`me-3`).

Residui: i bottoni misurano 102 e 71 contro 101.28 e 70.73 (arrotondamento del testo), e
distano 16 contro i **20.5** del kit — quei 4.5 sono lo spazio bianco fra due `inline-block`
nel markup, non una scelta di disegno.

## 10. `.atom-contextual-object`: il blocco di testo

Misurato sul provino `uicontextual0003`, e la struttura è tutta in due numeri:

- fra un `.content` e l'altro **24** — non è un `gap` solo: è il `gap-3` (16) del wrapper
  **più** il `margin-bottom: .5rem` che il kit mette su ogni `.content` tranne l'ultimo;
- dentro un `.content`, ogni `p` ha **20 sopra**: in Figma è `paddingTop 20` sul blocco e
  `gap 20` fra i paragrafi.

Il paragrafo è `body/body-small` (16/24) a `base-text/default`; la caption è `label/caption`
a `#5d5e61`, dentro una riga da **25.2** — che è il `line-height` del `.content` (18 × 1.4),
non quello della caption. Figma arrotonda la scatola del TEXT a intero: 26 contro 25.19.

Le altezze totali dipendono da dove va a capo il testo: il provino rende a 936, la colonna
vera è 280 a 1024.

## 11. `mod-contextual`: la colonna, e l'inversione

`.contextual-wrap` è `d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4`. Due utility
sullo stesso `div` che cambiano **due cose insieme** a lg: il gap (8 → 24) e **l'ordine**.

| `breakpoint` | tela | gap | ordine |
|---|---|---|---|
| `xs` | 336 | **8** | menu · testo · condivisione (l'ordine del markup) |
| `lg` | 280 | **24** | condivisione · testo · menu (**invertito**) |

Legato a `mod-contextual/breakpoint` (xs·xs·xs·lg·lg·lg), come i controlli del carosello e la
slide-griglia. Tre booleane — `has-menu`, `has-text`, `has-share` — perché nel kit la colonna
ne porta uno, due o tre.

A xs il menu è il **collapse chiuso**: 71, cioè il bottone da 46 (20/30 più 2 di bordi) col
bordo sotto da 1 e il `mb-4` da 24. L'istanza dell'elemento è ora **esposta** su `mod-nav-v`,
quindi lo stato si sceglie dal pannello.

## 12. Il conto finale

Contro le due combinazioni che il kit usa davvero:

| | Figma | kit | Δ |
|---|---|---|---|
| colonna a **360**, menu chiuso + condivisione | **206** | 206 | **0** |
| colonna a **1024**, condivisione + menu aperto (9 voci) | **633** | 633 | **0** |
| menu aperto a 1024, 11 voci | 578 | 578 | **0** |
| condivisione | 127 | 127 | **0** |

## 13. Due trappole nuove

1. **Un `lineHeight` scritto su un TEXT che ha uno stile non attacca**: lo stile vince, in
   silenzio. Il toggle del collapse restava a 26 invece di 30 finché non gli ho messo lo
   stile giusto (`label/button-default`, 20/150%) invece di forzare il valore.
2. **`isExposedInstance` funziona solo sulle istanze primarie**: per arrivare a una nested
   bisogna esporla sul componente che la contiene, non dall'istanza in cui la si vede.
   E dopo aver corretto un atomo, l'istanza può restare indietro per un override vecchio:
   `resetOverrides()` sull'istanza, poi si rimettono le proprietà che servono.

## 14. Resta in coda

Due pulizie: la booleana che inserisce la condivisione dentro `.atom-nav-v-element` si
chiama ancora `has-attachments` (è spenta, ma il nome mente), e `.atom-contextual-share` sta
nel frame `nav` della page Componenti invece che con gli altri atomi della sua famiglia.
