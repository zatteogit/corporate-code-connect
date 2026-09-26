# Buchi della library esterna (icone, illustrazioni, loghi)

Regola del progetto: icone, illustrazioni e loghi arrivano **sempre** dalla library
esterna, come istanze di main remoti — non si ridisegnano e non si importano asset nel
file di libreria. Quando l'asset giusto non c'è si usa l'equivalente più vicina, **alla
scatola del kit**, si scrive la scelta nel nome del nodo e si apre una voce qui. Un
equivalente rende la pagina leggibile: non colma il buco.

## 1. Il logo del footer non è quello dell'header

Nel kit il footer usa `logo-poste-italiane-medium.png` con `.img-fluid`, misurato
**128 × 16** a 414, 834 e 1368 (rapporto **8:1**). L'header usa
`posteitaliane.svg`, 150 × 20,27 a xs/sm e 194 × 26,20 da md (rapporto **~7,4:1**).

In Figma il footer monta l'istanza del logo di library con `constrainProportions`
attivo: portandola all'altezza giusta (16) rende **118,4 × 16** invece di 128 × 16.
La differenza è dell'8% in larghezza. Tenuta l'altezza del kit e lasciato il rapporto
dell'asset, perché un logo non si deforma — ma la resa non è quella del kit.

**Serve**: la variante del logo che il footer del kit usa davvero (rapporto 8:1), come
main remoto nella library. Rilevato il 17/09 misurando `dist/pages/index.shtml` e
`comp-footer-main`.

## 2. I badge dei riconoscimenti non sono nella library esterna

L'intro fotografica del kit mette sopra la foto una card con un badge: `top-employers` (logo raster del kit,
`logo-top-employers@2x`) e, nel carosello dei riconoscimenti, `webranking-badge@2x.webp` (220 × 110). Nessuno dei
due è nella library esterna di icone e illustrazioni: nel file sono **raster locali** caricati dal pacchetto del kit
(CODA 4.49), che è un'eccezione alla regola «solo istanze remote».

**Serve**: i due badge (e in generale i loghi dei riconoscimenti) come main remoti nella library esterna, oppure
una decisione esplicita che i loghi di terzi restano asset di pagina. Rilevato il 18/09, riscritto qui il 26/09.

