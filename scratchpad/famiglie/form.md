# Famiglia form — kit ⇄ Figma, 17/09

Misure: `scratchpad/famiglie/form-kit.tsv`. Nelle dieci pagine il form compare **in una
sola**, `comunicati.shtml`. Più quattro provini in vetrina (`uiform0001…0004`).

## 1. Che cosa usa la pagina

Due blocchi, in `comunicati`:

1. **campo di ricerca** — `input.form-control.form-control-lg.input-search` dentro un
   `.input-group`, con un `button.btn.btn-cta.btn-primary.rounded-5.ms-n6` che gli si
   sovrappone a destra;
2. **riga di filtri** — una `.row.g-4` con tre `col-md-4`: Tipologia (`label` + `select`),
   Dal e Al (`label` + `.input-group` con `input` e `.input-group-addon` col calendario).

## 2. L'altezza dei campi non viene dal padding: è scritta

Questa è la scoperta che spiega tutto. Il conto dal padding non tornava mai — 6 + 24 + 6 + 1
fa 37, non 40 — perché il kit la dichiara:

```scss
.form-control:not(textarea) { height: 2.5rem }            // 40, fisso
.form-control-lg.input-search {
  min-height: calc(1.5em + 1rem + var(--bs-border-width)*2 + 0.125rem);   // 50 a fs 20
}
```

Quindi **40** per select e input, **50** per la ricerca, e il padding non c'entra.

## 3. Le misure del kit a 1024

| pezzo | valore |
|---|---|
| `.form-label` | fs **14**, riga **21** (14 × 1.5), `margin-bottom` **4** |
| `.form-select` | **40**, padding 6/36/6/8, bordo **solo sotto** 1, raggio 0, fs 16 |
| `.form-control` (data) | **40**, padding 6/8, bordo solo sotto 1 |
| `.input-group-addon` | **48 × 40**, padding 6/12, col bottone da 24 |
| blocco etichetta + campo | 21 + 4 + 40 = **65** |
| `.input-search` | **50**, padding 6/48/6/16, bordo **1 tutto**, raggio **32**, fs **20** |
| colonna `col-md-4` | 216 a 834, 296 a 1024 |

Il `col` misura **67** invece di 65: i 2 in più sono il gap del baseline di un
`inline-block`, come i 4.5 fra i due bottoni della condivisione. Non è geometria.

## 4. Che cosa ha Figma: molto, e ben fatto

Nove componenti, **113 varianti**, con assi seri: `status` (default · focus · error · valid ·
warning · read-only · disabled), `content` (placeholder · value), `prefix/suffix`, più le
proprietà di testo. `comp-input-field` ha 36 varianti, `comp-select` 14, `comp-text-area` 12,
`.atom-selection-element` 20.

È la famiglia **meglio costruita** di quelle viste finora: non mancava niente, erano sbagliate
tre misure.

## 5. Corretto

| | kit | Figma prima |
|---|---|---|
| campo del `comp-select` | **40** | 36 |
| riga dell'etichetta | **21** (14 × 1.5) | 24 (`lineHeight` in PIXELS) |
| testo della ricerca | **20** (`form-control-lg`) | 16 |
| bottone della ricerca | **46** quadrato (`.btn-cta`) | 56 |

Verificato in chiamata separata:

| | Figma | kit | Δ |
|---|---|---|---|
| etichetta | **21** | 21 | **0** |
| gap etichetta → campo | **4** | 4 | **0** |
| campo select | **40** | 40 | **0** |
| campo input | **40** | 40 | **0** |
| blocco etichetta + campo | **65** | 65 | **0** |
| ricerca | **50**, testo 20 | 50, 20 | **0** |

## 6. Residui, nominati

1. **Il campo data è codificato in due modi diversi.** Il kit mette l'icona in un
   `.input-group-addon` **fuori** dall'input (input 289 + addon 48 = 337 in un gruppo da 336);
   Figma la mette **dentro** il campo come `has-trailing-icon`. Le due altezze sono identiche
   (40), ma il centro dell'icona sta 4 più dentro nel kit (24 dal bordo destro contro 20).
2. **`comp-text-area` non ha un figlio `label`** allo stesso livello degli altri: la correzione
   della riga a 21 non l'ha toccato. Da rivedere quando servirà — nelle dieci pagine non c'è.
3. Il padding orizzontale del select: il kit riserva **36** a destra per la freccia nativa,
   Figma ha `wrap` con pad-right 8 più un'icona da 24, cioè 32. Δ 4, e sono due meccanismi
   diversi (immagine di sfondo contro nodo).
4. I quattro provini della vetrina coprono checkbox, radio e textarea, che **nessuna delle
   dieci pagine usa**: la famiglia è più larga del suo uso.

## 7. Una regola da ammorbidire

In `CLAUDE.md` avevo scritto che «un `lineHeight` scritto su un TEXT che ha uno stile non
attacca». Qui i testi delle etichette **hanno** uno stile e il `lineHeight` **ha attaccato**
(24 → 21, verificato in chiamata separata). Quindi non è una legge: a volte prende, a volte
no. La regola sicura resta cambiare lo stile, e **verificare sempre in una chiamata separata**.
