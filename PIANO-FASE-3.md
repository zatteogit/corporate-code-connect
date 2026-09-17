# Fase 3 — le dieci pagine del kit ricomposte da istanze

Aperta il 17/09. Page Figma: **«Pagine del kit»**.

## Metodo

1. **La pila delle fasce si misura dal DOM**, pagina per pagina e larghezza per larghezza
   (`misura_elementi.mjs` su `body > header`, `body > main > section`, `body > footer`).
   È la stessa sonda delle famiglie, con selettori di primo livello.
2. **Si compone da istanze**, mai da frame disegnati: un modulo per fascia, nell'ordine del
   kit, dentro un frame auto-layout verticale largo quanto la tela.
3. **Dove il modulo non c'è ancora**, si mette un **segnaposto giallo** con la misura del kit
   nel nome: il frame resta confrontabile e il buco è visibile.
4. **Il cancello è `scratchpad/ciclo-schermate/kit-altezze.tsv`**: l'altezza del frame contro
   l'altezza della pagina del kit, alla stessa larghezza. Lo scarto si attribuisce **fascia
   per fascia**, non in totale.

### Il file delle altezze, rigenerato e confermato

Rigenerato il 17/09 con la rotta dei segnaposto attiva: **70 misure, zero differenze**
rispetto al file del 16/09. Vuol dire due cose: quelle altezze erano già giuste (in quella
sessione la rete c'era e le foto di `picsum` caricavano davvero), e i PNG grigi che la sonda
serve oggi **impaginano esattamente come le foto vere**. Il metro è valido e ora è anche
riproducibile senza rete.

## Copertura: quali pagine si possono comporre oggi

Inventario degli include delle dieci pagine, incrociato coi moduli esistenti in Figma:

| pagina | fasce | si compone oggi? |
|---|---|---|
| **foglia-manager** | header · intro boxed minimal · una section in linea · footer | **sì** (pilota) |
| **comunicati** | header · intro fotografica · contenuto in linea · footer | sì, con un segnaposto |
| **menu** | header · intro minimal · drilldown menu · footer | quasi: manca il drilldown (famiglia nav) |
| foglia-comunicati · index · sub-investitori · sub-sostenibilita · foglia-customerexp · foglia-educazione-finanziaria | header · intro · **da 2 a 6 caroselli** · card · footer | no: aspettano la famiglia **swiper** (P1.1) |
| footer.shtml | solo footer | sì |

Cioè: **la fase 3 può cominciare da due pagine**, e le altre sette dipendono dai caroselli.
Questo conferma l'ordine della coda, non lo contraddice.

## Il pilota — `foglia-manager`

Due frame, a 1024 e a 360, composti da `mod-header` + `mod-intro-boxed` + segnaposto +
`mod-footer`.

| fascia | Figma @1024 | kit @1024 | scarto |
|---|---|---|---|
| header | 108.00 | 108 | **0** |
| intro (minimal) | 204.00 | 203.78 | **+0.22** |
| section in linea | 773.31 | 773.31 | segnaposto |
| footer | **643.50** | **450.80** | **+192.70** |
| **pagina** | 1728.81 | 1631.89 | +96.92 |

| fascia | Figma @360 | kit @360 | scarto |
|---|---|---|---|
| header | 96.00 | 96 | **0** |
| intro | 397.45 | 336.05 | +61.40 (contenuto: qui c'è il sottotitolo e ci sono due CTA) |
| section in linea | 1332.19 | 1332.19 | segnaposto |
| footer | 707.50 | 744.72 | −37.22 |
| **pagina** | 2533.14 | 2572.95 | −39.81 |

### Due cose che il pilota ha trovato subito

**1. Il footer non regge la larghezza di pagina.** A 1024 è alto **643.50** dove il kit dà
**450.80**: +192.70, cioè quasi il 43% in più. Allineato a suo tempo alla propria larghezza
(1199), a 1024 non si ricompone. È la prima voce della famiglia footer da riaprire.
Nel frame si vede: la fascia gialla non arriva ai bordi, resta una card centrata.

**2. I moduli non portano il breakpoint, lo portano gli atomi.** `mod-intro-boxed` ha solo
`mode=default|minimal`; il breakpoint sta dentro, sull'atomo. Per comporre a 360 bisogna
scendere nell'istanza e scegliere la variante dell'atomo — e nel caso `minimal` anche
`has-img`, perché **sotto lg il kit mostra l'immagine** (il `mode-minimal` la nasconde solo
da 992 in su). Finché resta così, ogni pagina a ogni larghezza richiede una regolazione a
mano dentro ogni modulo.

**Decisione da prendere** (in coda, 4.10): o i moduli prendono un asse `breakpoint` come gli
atomi — coerente, ma raddoppia o quadruplica le varianti di ogni famiglia — oppure la
composizione delle pagine passa direttamente dagli atomi, lasciando i moduli come vetrina.

## Prossimi passi

1. Riaprire il **footer** alla larghezza di pagina (P1 immediato: è nella pila di tutte e
   dieci le pagine).
2. Decidere il punto 4.10 (breakpoint sui moduli o composizione da atomi).
3. Comporre **comunicati** con un segnaposto per il contenuto in linea.
4. Poi la famiglia **swiper**, che sblocca le altre sette pagine.
