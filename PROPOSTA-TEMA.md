# Proposta — `Theme` deve contenere solo ciò che cambia col tema

Decisione dell'utente (17/09): *«in Theme metterei solo i colori che hanno effettivamente
light e dark»*, col metodo già usato su Poste.it. Questo documento porta il censimento, il
criterio e il percorso. **Niente è ancora stato migrato.**

## Il criterio, preso da Poste.it e non re-inventato

`posteit-code-connect/MEDIAZIONE-FIGMA.md` proponeva di dividere `Theme` **per tipo** (i
numeri da una parte, i colori dall'altra) e si corregge da sé: il taglio giusto è **per
comportamento** — cosa cambia col tema e cosa no. Le due ragioni, verificate lì e valide
qui:

1. **La tendina dei modi appare su un nodo solo se quel nodo consuma *direttamente* una
   collection multi-modo** — non basta arrivarci per alias. Se `Theme` resta piccola, la
   tendina compare solo dove serve (una fascia, una card, un bottone) e non su qualunque
   cosa abbia un raggio.
2. **Il grosso non sono i numeri.** Anche la maggior parte dei colori non cambia col tema.

## Il censimento, misurato il 17/09

`Theme` ha **132 variabili** e due modi (`light`, `dark`).

| | quante |
|---|---|
| **identiche nei due modi** | **62** |
| cambiano fra light e dark | 70 |

Fra le 62 identiche ci sono anche **cinque numeriche** — `atom-button/border/corner` (32),
`atom-button/border/width` (1), `atom-tab/active-indicator/width` (1),
`comp-card/text/paragraph-spacing` (4), `comp-intestazione/paragraph-spacing` (16) — più
`comp-card/border/corner` (16) e `comp-card/border/width` (0): sette in tutto. Sono
esattamente il caso che su Poste.it aveva fatto scattare l'allarme: un numero duplicato in
due modi è una trappola, perché si cambia in `light` e `dark` resta indietro.

### Il perimetro vero: 70 variabili, 34 coppie

Le 70 che cambiano si riducono a **34 coppie distinte** di valori, e le prime quattro ne
coprono 33:

| coppia light → dark | quante | esempi |
|---|---|---|
| `#03338f → #ffffff` | **13** | `base-text/primary`, `atom-button/surface/primary`, `atom-icon/default` |
| `#1a1c1e → #ffffff` | **11** | `base-text/darker`, `atom-label/default`, `comp-header/text/default` |
| `#0047bb → #eedc00` | **5** | `base-text/link`, `comp-card/text/link`, `comp-nav-v/active-indicator` |
| `#4270e4 → #c5cee1` | **4** | `atom-button/icon/hover`, `atom-label/hover` |
| altre 30 coppie | 37 | una o due variabili ciascuna |

È la stessa forma trovata su Poste.it («dodici variabili, ~3.800 binding, che collassano in
sei»): **il tema non è una tabella di 70 decisioni, sono quattro regole più una coda**.

### Il modello del kit regge il taglio

Nel kit `data-bs-theme="dark"` non sta sulla pagina: sta su una **section o un oggetto che
dipinge da sé** (`.bg-primary`, una foto con overlay). Un modo di collection applicato **per
sottoalbero** è la stessa identica forma — si mette su un nodo e scende ai figli. È
l'argomento che su Poste.it ha deciso la questione, e qui vale letteralmente.

Due conferme già in cassa, dal lavoro del 17/09: `comp-card/surface/default` è **#ffffff in
tutti e due i modi** (nel kit la card in dark resta bianca) e `body/background/default` in
dark è **#03338f**, cioè la fascia `.bg-primary` — non un blu di pagina inventato.

## La meccanica, che non è meccanica

**La Plugin API non sa spostare una variabile fra collection.** Ogni variabile va:

1. **ricreata** nella collection di destinazione (stesso nome, tipo, valore, descrizione,
   scopes);
2. **ribindata** su ogni consumatore — nodi (fills, strokes, proprietà numeriche, proprietà
   di testo) *e* alias di altre variabili;
3. **cancellata** dall'originale, **solo dopo** aver verificato che i consumatori siano zero.

Con 62 variabili e otto page da scandire, è una migrazione a passi, non un'operazione
singola. Su Poste.it ha richiesto cinque passi e più sessioni.

## Percorso proposto, in quattro passi

1. **Creare la collection senza modi** (nome proposto: `Component`, un solo modo) e
   ricrearci le 62 identiche, cominciando dalle sette numeriche.
2. **Ribindare**, una page per volta, con un censimento dei consumatori prima e dopo:
   il conto dei binding per variabile è il criterio di riuscita.
3. **Cancellare** le 62 da `Theme` solo a consumatori zero, verificando sui figli e non
   rileggendo l'id.
4. **Rivedere le 70 rimaste** contro le quattro coppie dominanti: dove due variabili hanno
   la stessa coppia e lo stesso ruolo, valutare se collassano in una.

## Cosa resta da decidere

- Il nome della collection di destinazione (`Component`? `Semantic` esiste già ma è la
  rampa semantica dei colori: mettere lì `comp-card/border/corner` la sporca).
- I due blu inventati che restano: `comp-card/surface/background-transparent` in dark
  (`#0d1d3de0`) e `comp-intro/abstract/surface` (`#fafafa → #03338f`). Il secondo è
  dell'abstract, che è in Backup fra le evolutive.
- Se `body/background/alt` e `alt-2` debbano davvero diventare `#03338f` in dark (oggi lo
  sono): nel kit non esiste una seconda fascia scura, quindi il valore è coerente, ma
  significa che tre token diversi collassano sullo stesso colore.
