# Famiglia tabelle — kit ⇄ `mod-tabella`

Kit: `.table-wrap.table-responsive > table.table.table-bordered`, dentro
`figure.figure-table.figure-table-bordered`. 2 blocchi in 2 pagine
(`foglia-customerexp`, `foglia-comunicati`) + la vetrina `docs/ui-tabelle.shtml`
(3 provini). **Tutte le tabelle del kit sono `table-bordered`**: non c'è una
tabella senza bordi né nelle pagine né nelle vetrine.

Figma: `mod-tabella` (`2641:2907`, 0 istanze) → `.atom-table-heading` (`4341:11664`,
8 istanze) + `.atom-table-row` (`3189:14659`, 40 istanze).

## Il contratto del kit (`core.css` 17822-17900 + DOM)

```
.table-wrap .table > * > tr > th, … > td { line-height: 1.5; font-size: 1.125rem;
                                           padding: .75rem; color: #1a1c1e; border-top: none }
.table-wrap .table > * > tr > th         { background-color: #f3f3f3 }
.table-wrap .table > tbody.tbody-light > tr > th { background-color: #fff; font-weight: 500 }
.table-wrap .table-bordered, … > th, … > td      { border: 1px solid #c6c6c9 }
.table-wrap .table-striped-even > tbody > tr:nth-of-type(even) > * { background-color: #f3f3f3 }
.table-wrap .table-hover > tbody > tr:hover > *  { --bs-table-bg-state: #e2e2e6 }
.table-wrap .table caption { color:#1a1c1e; font-weight:600; font-size:1rem; line-height:1.3; padding:0 0 1rem }
.table-wrap.table-responsive.table-overflow-end  { border-right: 2px solid #E47701 !important }
.table-wrap { margin-top: 1rem }
```

Da cui, misurato sul DOM:

- **la cella è alta 52, e il conto torna**: 12 + 27 + 12 + 1 = 52. Non è il padding
  da solo: è padding + interlinea + **un** bordo, perché `border-collapse: collapse`
  fa condividere il bordo fra celle adiacenti. Due righe di testo → 79.
- **il peso cambia tre volte**: `thead th` **700** (default del browser, il kit non
  lo dichiara), `tbody.tbody-light th` **500**, `td` **400**. Tutti a 18/150%.
- **la tabella è alta `1 + n×52`**: 313 a 6 righe (`foglia-comunicati` a 1024),
  417 a 8 righe (primo provino della vetrina).
- **la larghezza della cella è `contenuto + 24 + 1`**: a 1024 le tre `th` di
  `comunicati` fanno 375.41 + 161.45 + 165.36 = 702.22, più i contenuti = 936.
- **il rientro della figura**: figcaption 18/130% peso 600 (23.39 alto), poi **8**,
  `.figure-description` 18/150% peso 400, poi **16**, il `.table-wrap`.
- **a 360 la tabella non si stringe: scorre**. `foglia-comunicati` a 360 ha la
  tabella larga 445.19 in un wrap da 336, e il wrap prende
  `border-right: 2px #E47701` (`table-overflow-end`): l'arancio è l'indicatore di
  scorrimento, non una decorazione.
- **niente regole `[data-bs-theme=dark]` per le tabelle**: 0 su 39. Il tema scuro
  della tabella, in Figma, è una scelta di libreria senza ancora nel kit.

## Quello che Figma aveva

| | Figma prima | kit | esito |
|---|---|---|---|
| celle | nessun padding, nessun bordo, nessuno sfondo; colonne distanziate da un `gap: 24` | padding 12, bordo 1px #c6c6c9, sfondo #f3f3f3/#fff, celle adiacenti | celle rifatte, affiancate con gap **-1** (il bordo condiviso) |
| altezza riga | 32 (intestazione 37) | **52** di passo su celle da 53 | esatta |
| testo intestazione | `body/body-default` 18/140% peso 600 | 18/150% peso **700** | nuovo stile `asset-specific/table/heading` |
| testo prima colonna | `body/body-extrasmall-strong` **fs 14** | 18/150% peso **500** | nuovo stile `asset-specific/table/row-header` |
| testo celle | `body/body-small` **fs 16** | 18/150% peso **400** | nuovo stile `asset-specific/table/cell` |
| passo fra righe | `gap: 32` sulla pila | righe contigue | `itemSpacing: -1` |
| colori | fill diretti | 5 ruoli | nuove variabili `Theme/atom-table/*` (surface heading/default/striped, border, text) |
| didascalia | un paragrafo con padding 16 | figcaption 18/130% 600, poi 8, descrizione, poi 16 | stile `asset-specific/table/figcaption`, padding 0, gap 8/16 |
| nome della proprietà | `Property 1` | — | rinominata **`col`** |

## Verifica (istanza a 936, la larghezza del kit a 1024)

| grandezza | kit | Figma |
|---|---|---|
| griglia (1 intestazione + 5 righe) | **313** | **313** ✓ |
| passo fra righe | **52** | **52** ✓ |
| altezza cella | 53 (52 di passo) | 53 ✓ |
| interlinea del testo | **27** | **27** ✓ |
| somma delle celle | 936 | 936 ✓ |

## Residui nominati

1. **Le colonne di Figma sono uguali, quelle del kit no.** Il kit usa
   `table-layout: auto`: a 1024 le tre colonne di `comunicati` fanno 375.41 /
   161.45 / 165.36, dettate dal contenuto, e le utility `w-25` forzano i quarti
   dove serve. In Figma le celle sono `FILL` e vengono 312 / 312 / 312. Non è
   riproducibile con l'auto-layout: una colonna si fissa a mano quando la si compone.
2. **Le righe alternate (`table-striped-even`) non ci sono.** Una booleana non può
   cambiare il fill delle celle: servirebbe raddoppiare le varianti di
   `.atom-table-row` (8 → 16). Lo sfondo è già pronto
   (`Theme/atom-table/surface/striped`). → decisione aperta.
3. **`has-separator` cambia significato**: adesso `true` sono i bordi di
   `table-bordered` (l'unica resa del kit) ed è il valore di riferimento, `false`
   è il caso `table-borderless`, che nel kit esiste **solo come regola CSS**
   (`core.css:2127`) e in nessuna pagina. Il nome resta perché le 40 istanze lo usano.
4. **`intestazione=int+2col`** era una riga di intestazione che conteneva una
   `comp-intestazione-fascia`, cioè il titolo di sezione dentro il `thead`: nel kit
   la didascalia sta **sopra** la tabella. Rifatta come intestazione a 3 celle con
   la prima senza titolo (il caso della colonna-etichetta senza testo).
5. **Il tema scuro della tabella non ha ancora**: le variabili `Theme/atom-table/*`
   hanno un valore `dark` scelto sulla rampa dei neutri, e la loro descrizione lo dice.
6. Manca il modo di dire «questa tabella scorre»: il bordo destro arancione
   (`#E47701`, `colors/orange/outline-onlight` esiste già fra le primitive) non è
   modellato. Serve quando si comporrà una pagina a 360. → decisione aperta.
