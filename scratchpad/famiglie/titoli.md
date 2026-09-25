# Famiglia titoli (`.module-heading`) — kit ⇄ Figma, 17/09

Misure dal DOM su `sub-investitori` e `index`, quattro larghezze:
`scratchpad/famiglie/titoli-kit.tsv`. Nel kit il blocco compare in **sei include**, tutti
intro e display (`module-intro-*`, `module-display-photo-01`): è il titolo dei moduli di
testa, non un titolo generico.

## 1. Il blocco nel kit

```html
<div class="module-heading">
  <h1 class="heading h2">…</h1>
  <div class="content mt-3"><span class="fs-9 fw-medium">…</span></div>
</div>
<div class="btn-container mt-4">…</div>
```

| pezzo | misura |
|---|---|
| `h1.heading.h2` | **28/36.4 Bold #03338f**, `margin-bottom: 8` — **32/41.6 da md** (solo dentro `.module-intro`, `_typography.scss:195`) |
| stacco titolo → sottotitolo | **16**: il `margin-bottom: 8` del titolo **collassa** col `mt-3` (16) del `.content` |
| sottotitolo (`span.fs-9.fw-medium`) | **20/26 peso 500 #46474a** (il `.content` che lo contiene è 18, ma il testo è lo span) |
| stacco sottotitolo → CTA | **24** (`btn-container.mt-4`) |
| CTA | `.btn.btn-sm` alto 38 |
| padding del blocco | **nessuno** |

## 2. Che cos'era in Figma

`.atom-main-headings`, un COMPONENT singolo con una booleana `has-subtitle`:

| cosa | prima | kit | scritto |
|---|---|---|---|
| padding | 24/0/24/0 | nessuno | **0** |
| stacco headings → CTA | 48 | 24 | **24** |
| stacco titolo → sottotitolo | 8 | 16 | **16** |
| sottotitolo | `heading/heading-3` = 24/130% | 20/26 | **`heading/heading-4`** (Medium 20/130% = 26, i numeri esatti) |
| altezza del blocco | 209 | 140.6 (a 744) | **140** |

Il titolo resta `heading/heading-2` sul componente (28 fisso, il caso generico) e le istanze
dell'intro lo sovrascrivono con `heading/intro-title`, che è responsive: è giusto così,
perché il 32 da md **vale solo dentro `.module-intro`**.

## 3. Le due scoperte del giro

**(a) Le varianti di breakpoint non risolvevano i token responsive.** La variante `xs`
dell'intro rendeva il titolo a **32**, cioè il valore di md, perché un token legato a una
variabile della collection `Layout` si risolve sul **modo della tavola**, non sulla
larghezza del frame. Appuntato il modo su ognuna delle 20 varianti
(`setExplicitVariableModeForCollection`): ora xs e sm danno 28, md e lg danno 32, come il
kit. **Vale per ogni componente con una proprietà `breakpoint`.**

**(b) Il sottotitolo era spento a xs/sm/md e acceso solo a lg.** Nel kit il `.content` c'è a
ogni larghezza: acceso ovunque. Nota di metodo: quando una booleana di istanza è `false`,
Figma **toglie il nodo dal sottoalbero dell'istanza** — `findAll` non lo trova e sembra
assente, non nascosto.

## 4. Dove siamo, contro il kit

Altezze dell'intro boxed dopo i due interventi (Figma ha la briciola, le pagine del kit no —
quindi si confronta col «kit + 56»):

| breakpoint | Figma | kit | scarto |
|---|---|---|---|
| xs 360 | 397 | 424.2 | −27.2, **tutto contenuto**: a 360 il `.content` del kit va su due righe (52.4), qui il sottotitolo è una riga (26) |
| sm 744 | **550** | 550.8 | **0.8** |
| md 834 | **575** | 574.8 | **0.2** |
| lg 1024 | **510** | 510 | **0** |

Tre breakpoint su quattro cadono al pixel, e il quarto è spiegato dal ritorno a capo del
testo segnaposto.

## 5. Aperto

1. Il blocco è anche di `module-display-photo-01`: quando si farà la famiglia **display** va
   verificato che lì il titolo resti 28 (il 32 è solo dell'intro).
2. `has-subtitle` è l'unica proprietà: mancano le booleane per il numero di CTA (il kit ne
   ha da zero a due) e per l'occhiello/caption.
