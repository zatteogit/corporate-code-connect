# Evolutive — quello che la RU prevede e il kit non implementa

Voci trovate in Figma, **senza ancora nel kit HTML v1.2.2**, ma documentate nella
descrizione del componente come previste dalla RU. Non si cancellano: si portano al team.

## 1. Abstract dell'area intro (RU §4.5.6.1)

`.atom-intro-abstract` — una striscia sotto l'intro con un testo breve centrato (616 di
larghezza dentro il container 960, padding 32 sopra e sotto) e un bottone primario.

**Cercato il 17/09 in tutto il kit**: la parola «abstract» non compare in `dist` né nei 47
provini; nessuna delle dieci pagine ha una fascia del genere sotto l'intro; i due candidati
sono altra cosa — `.content` è a tutta larghezza e senza CTA, `content-evidence` è una
fascia a due colonne con immagine (ed è quella che `foglia-customerexp` mette sotto la sua
intro).

Descrizione del componente: *«Testo abstract dell'area intro (§4.5.6.1). Breve testo
introduttivo della pagina. Facoltativo, non presente di default.»*

**Spostato nella page Backup** il 17/09, con la descrizione aggiornata. Le istanze dentro le
varianti dell'intro restano (nascoste) e continuano a puntarci.

Da chiedere al team: è una funzione prevista e non ancora implementata, o un residuo di una
versione precedente del kit?

## 2. Il secondo CTA dell'intro

Il kit rende **zero o un** CTA nell'area intro (misurato sui cinque include e sui nove
provini). La descrizione di `mod-intro-boxed` però dichiara *«CTA (fino a 2)»*.

Tenuto: `.atom-main-headings` ha ora `has-CTA` (default **sì**) e `has-2nd-CTA` (default
**no**, che è il caso del kit).
