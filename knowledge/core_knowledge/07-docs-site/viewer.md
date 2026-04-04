---
chapter: "07-docs-site/viewer"
title: "Component Viewer"
status: complete
priority: low
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/docs/viewer/iframe-viewer.shtml
  - posteit-digital-corporate/docs/includes/code/
  - posteit-digital-corporate/dist/assets/core/images/iconset/sprite-viewer.html
figma-source: "N/A"
---

## Sommario

Il Component Viewer è un sistema basato su iframe e SSI che permette di visualizzare i componenti del DS in un contesto isolato. Ogni pagina docs include un iframe che punta a `iframe-viewer.shtml?include-id=[ID]`; il viewer usa SSI `<!--#if-->` per selezionare e renderizzare il frammento HTML corretto. Il viewer carica i CSS/JS di produzione da `/dist/`, quindi ogni preview è identica a come il componente appare nel sito reale.

---

## Table of Contents

- [Architettura del viewer](#architettura-del-viewer)
- [Come funziona iframe-viewer.shtml](#come-funziona-iframe-viewershtml)
- [Registry dei component ID](#registry-dei-component-id)
- [Snippet di codice (includes/code/)](#snippet-di-codice-includescode)
- [Sprite Viewer](#sprite-viewer)
- [Come aggiungere un nuovo componente al viewer](#come-aggiungere-un-nuovo-componente-al-viewer)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Architettura del viewer

```
Pagina docs (es. ui-cards.shtml)
    │
    └── <iframe src="/docs/viewer/iframe-viewer.shtml?include-id=uicard0001">
            │
            └── iframe-viewer.shtml
                    ├── Carica: /dist/includes/utilities/head-tag.shtml (CSS/JS produzione)
                    ├── SSI if/elif: matcha include-id dalla query string
                    └── <!--#include virtual="/docs/includes/code/code-html-[componente].html" -->
```

**Caratteristiche chiave:**
- Il viewer carica `head-tag.shtml` con tutti e 3 i flag a `"on"` (`core_resources`, `swiper_resources`, `masonry_resources`) per garantire che qualsiasi componente sia utilizzabile
- Ogni componente ha un ID univoco nel formato `[categoria][progressivo]` (es. `uicard0001`, `uicarousel0001`)
- L'SSI usa `v('QUERY_STRING')` per estrarre il parametro `include-id` con regex `=~ /include-id=([a-zA-Z0-9]+)/`
- Due blocchi `<!--#if-->`: uno con `.container` (componenti a larghezza fissa) e uno con `.container-fluid` (componenti a larghezza piena come i module)

---

## Come funziona iframe-viewer.shtml

```html
<!--#set var="data-iframe" value="" -->
<!--#if expr="v('QUERY_STRING') =~ /include-id=([a-zA-Z0-9]+)/" -->
<!--#set var="data-iframe" value="$0" -->
<!--#endif -->
```

Il parametro `include-id` viene estratto dalla QUERY_STRING via regex SSI e memorizzato in `data-iframe`. Poi:

```html
<!--#if expr="v('data-iframe') == 'include-id=uicard0001'" -->
    <!--#include virtual="/docs/includes/code/code-html-ui-card-simple.html" -->

<!--#elif expr="v('data-iframe') == 'include-id=uicarousel0001'" -->
    <!--#include virtual="/docs/includes/code/code-html-ui-carousel-swiper.html" -->
    <!--#echo encoding="none" var="script-opn" -->
    <!--#include virtual="/docs/includes/code/code-js-ui-carousel-opt-swiper.html" -->
    <!--#echo encoding="none" var="script-cls" -->

<!--#endif -->
```

**Nota sui componenti con JavaScript:** Per i componenti che richiedono JS (Swiper, Masonry), il viewer usa un pattern speciale per iniettare il tag `<script>`:

```html
<!--#set var="script-opn" value="<script>" -->
<!--#set var="script-cls" value="</script>" -->
<!-- ... poi nel corpo ... -->
<!--#echo encoding="none" var="script-opn" -->
<!--#include virtual="/docs/includes/code/code-js-[componente].html" -->
<!--#echo encoding="none" var="script-cls" -->
```

Questo workaround è necessario perché i server SSI di solito non permettono di iniettare tag `<script>` come valori di variabili direttamente.

---

## Registry dei component ID

### Container standard (`.container`)

| include-id | Componente | File HTML |
|-----------|-----------|-----------|
| `uipaths0001` | Breadcrumb | `code-html-ui-paths-breadcrumb.html` |
| `uipaths0002` | Pagination | `code-html-ui-paths-pagination.html` |
| `uimodal0001` | Modal base | `code-html-ui-modal-basic.html` |
| `uibutton0001` | Button standard | `code-html-ui-button.html` |
| `uibutton0002` | Button CTA | `code-html-ui-button-cta.html` |
| `uibutton0003` | Button small | `code-html-ui-button-sm.html` |
| `uibutton0004` | Button icon | `code-html-ui-button-icon.html` |
| `uibutton0005` | Button dark theme | `code-html-ui-button-theme-dark.html` |
| `uicard0001` | Card simple | `code-html-ui-card-simple.html` |
| `uicard0003` | Card comunicato | `code-html-ui-card-simple-comunicato.html` |
| `uicard0004` | Card news | `code-html-ui-card-simple-news.html` |
| `uicard0005` | Card eventi | `code-html-ui-card-simple-eventi.html` |
| `uicard0006` | Card download | `code-html-ui-card-simple-download.html` |
| `uicard0007` | Card reactive | `code-html-ui-card-simple-reactive.html` |
| `uicard0008` | Card picture | `code-html-ui-card-picture.html` |
| `uicard0009` | Card portrait | `code-html-ui-card-portrait.html` |
| `uicard0010` | Card icon | `code-html-ui-card-icon.html` |
| `uibox0001` | Box rack | `code-html-ui-box-rack.html` |
| `uicontextual0001` | Contextual menu | `code-html-ui-contextual-object-menu.html` |
| `uicontextual0002` | Contextual share | `code-html-ui-contextual-object-share.html` |
| `uicontextual0003` | Contextual content | `code-html-ui-contextual-object-content.html` |
| `uicontent0004` | Blockquote | `code-html-ui-content-blockquote.html` |
| `uicarousel0001` | Swiper carousel | `code-html-ui-carousel-swiper.html` + JS |
| `uicarousel0002` | Swiper gallery | `code-html-ui-carousel-swiper-gallery.html` + JS |
| `uiscrollablebutton0001` | Scrollable button | `code-html-ui-scrollablebutton-swiper.html` + JS |
| `uiaccordion0001` | Accordion | `code-html-ui-accordion.html` |
| `uitimeline0001` | Timeline | `code-html-ui-timeline.html` |
| `uiform0001` | Form generica | `code-html-ui-form-generica.html` |
| `uiform0002` | Form inline | `code-html-ui-form-inline.html` |
| `uiform0003` | Form stati | `code-html-ui-form-state.html` |
| `uiform0004` | Form switch | `code-html-ui-form-switch.html` |
| `uitabs0001` | Tabs | `code-html-ui-tabs.html` |
| `uitabs0002` | Tabs button toggle | `code-html-ui-tabs-button-toggle.html` |
| `uimasonry0001` | Masonry | `code-html-ui-masonry.html` + JS |

### Container fluid (`.container-fluid`)

| include-id | Componente | File HTML |
|-----------|-----------|-----------|
| `uivisual0001` | Visual object | `code-html-ui-visual-object.html` |
| `uivisual0002` | Visual object multi | `code-html-ui-visual-object-multi.html` |
| `uimoduleintro0001` | Module intro concept-boxed | `code-html-ui-module-intro-concept-boxed.html` |
| `uimoduleintro0002` | Module intro concept-photo | `code-html-ui-module-intro-concept-photo.html` |
| `uimoduleintro0003` | Module intro concept-photo dark | `code-html-ui-module-intro-concept-photo-dark.html` |
| `uimoduleintro0004` | Module intro concept-photo light | `code-html-ui-module-intro-concept-photo-light.html` |
| `uimoduleintro0005` | Module intro carousel | `code-html-ui-module-intro-concept-photo-carousel.html` + JS |
| `uimoduleintro0006` | Module intro standard | `code-html-ui-module-intro.html` |
| `uimoduledisplay0001` | Module display | `code-html-ui-module-display-concept-photo-light.html` |
| `uicontent0001` | Content standard | `code-html-ui-content.html` |
| `uicontent0002` | Content evidence dark | `code-html-ui-content-evidence-dark.html` |
| `uicontent0003` | Content evidence light | `code-html-ui-content-evidence-light.html` |
| `uitabelle0001` | Tabella | `code-html-ui-tabelle.html` |

---

## Snippet di codice (includes/code/)

La directory `/docs/includes/code/` contiene due tipi di file:

**File `code-html-*.html`** — markup HTML del componente (standalone, senza `<html>/<head>/<body>`). Sono gli stessi snippet mostrati nella pagina docs come "codice da copiare" E usati nel viewer.

**File `code-js-*.html`** — JavaScript di inizializzazione (solo per componenti che richiedono JS, come Swiper, Masonry). Contengono solo il body dello `<script>`, iniettato via `script-opn`/`script-cls`.

> **Nota:** I file in `includes/code/` NON sono gli stessi di `dist/includes/object/`. Quelli della docs hanno il markup "pulito" per la documentazione; quelli in dist hanno il markup con SSI `<!--#set-->` per l'uso in pagina.

---

## Sprite Viewer

Separato dal viewer della docs, il kit include uno strumento per navigare l'iconset:

```
posteit-digital-corporate/dist/assets/core/images/iconset/sprite-viewer.html
```

Questa pagina standalone:
- Carica `sprite.svg` e itera su tutti i simboli (`<symbol>`)
- Renderizza ogni icona con il suo ID/nome
- Permette di cercare le icone per nome
- Non richiede il server SSI (è una pagina HTML standard con JavaScript)

Accesso diretto: aprire `sprite-viewer.html` nel browser (funziona anche da `file://`).

---

## Come aggiungere un nuovo componente al viewer

Per aggiungere una nuova preview al viewer:

1. **Creare il file HTML** in `docs/includes/code/code-html-[categoria]-[nome].html` con solo il markup del componente.

2. **Creare il file JS** (se necessario) in `docs/includes/code/code-js-[categoria]-[nome].html` con il JavaScript di inizializzazione.

3. **Scegliere un include-id univoco** seguendo la naming convention: `ui[categoria][NNNN]` (es. `uicards0011`).

4. **Aggiungere il blocco SSI** in `iframe-viewer.shtml`:

```html
<!--#elif expr="v('data-iframe') == 'include-id=uicards0011'" -->
<div class="row">
    <div class="col-12 col-md-6">
        <!--#include virtual="/docs/includes/code/code-html-ui-card-nuovo.html" -->
    </div>
</div>
```

5. **Aggiungere la chiamata all'iframe** nella pagina docs corrispondente (es. `ui-cards.shtml`).

6. **Aggiornare `search-index.json`** con la nuova voce se il componente deve essere ricercabile.

---

## Delta Kit ↔ Figma

| # | Area | Kit (Viewer) | Figma | Direzione fix | Priorità |
|---|------|-------------|-------|---------------|----------|
| 1 | Include ID `uicard0002` | Mancante nel viewer (il registry salta da 0001 a 0003) | Non applicabile | Verificare se esiste un componente card rimosso o da aggiungere | 🟡 media |
| 2 | Viewer vs Figma | Il viewer mostra componenti live con CSS/JS reali | Figma mostra static frames | Nessun allineamento possibile — sono tools diversi | 🟢 bassa |
| 3 | Sprite viewer | Standalone `sprite-viewer.html` per iconset | Figma ha pannello componenti con le icone | Verificare parità di icone tra sprite e libreria Figma | 🟡 media |
| 4 | Changelog | `docs/changelog.txt` documentato | Non presente in Figma | Aggiungere "What's new" page in Figma per versioning | 🟢 bassa |
