# Difetti del kit Corporate da segnalare al team HTML

Kit v1.2.2 (27/04/2026). Ogni voce: che cosa, dove, come si è misurato.

## 1. Include mancante in `foglia-educazione-finanziaria`

`dist/pages/foglia-educazione-finanziaria.shtml:360` include
`/dist/includes/footer/footer-section-info-with-image.html`, che **non è nel pacchetto**
(`html-kit-corporate_1.2.2.tar.gz` contiene solo `footer-section-extra`,
`footer-section-extra-slim` e `footer-section-info`). Il file esisteva nella copia
precedente del kit. Rilevato da `tools/ssi_inline.mjs` il 17/09: la pagina rende senza
quel blocco di footer.
