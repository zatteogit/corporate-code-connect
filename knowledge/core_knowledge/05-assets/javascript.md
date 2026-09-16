---
chapter: "05-assets/javascript"
title: "JavaScript"
status: complete
priority: medium
last-updated: "2026-04-03"
user-data-source:
  - "sal-ppt-oct25-jan26-processed.md"
  - "mail-operativi-completo-processed.md"
source-files:
  - "posteit-digital-corporate/dist/assets/core/js/utilita.js"
  - "posteit-digital-corporate/dist/assets/core/js/poste-it.js"
  - "posteit-digital-corporate/dist/assets/core/js/start-script.js"
  - "posteit-digital-corporate/dist/includes/utilities/footer-tag.shtml"
  - "posteit-digital-corporate/dist/includes/utilities/head-tag.shtml"
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
---

## Sommario

> **Nota architetturale:** Questo componente è basato su Bootstrap 5. Le classi BS5 standard sono la base; il DS aggiunge override e personalizzazioni tramite `_variables.scss` e `_base-element.scss`.

Il layer JavaScript del DS Corporate è composto da tre file custom più un set di vendor. L'architettura è modulare per responsabilità: `utilita.js` contiene funzioni di utility riutilizzabili, `poste-it.js` contiene le interazioni specifiche del DS, e `start-script.js` orchestra il ciclo di vita della pagina agganciandosi agli eventi `load`, `DOMContentLoaded`, `resize` e `scroll`. Il caricamento è condizionale tramite flag SSI.

---

## Table of Contents

1. [Architettura a tre file](#architettura-a-tre-file)
2. [Ordine di caricamento e flag SSI](#ordine-di-caricamento-e-flag-ssi)
3. [utilita.js — Libreria di utility](#utilitajs--libreria-di-utility)
4. [poste-it.js — Interazioni DS-specific](#poste-itjs--interazioni-ds-specific)
5. [start-script.js — Page lifecycle manager](#start-scriptjs--page-lifecycle-manager)
6. [Vendor: Swiper](#vendor-swiper)
7. [Vendor: Bootstrap JS](#vendor-bootstrap-js)
8. [Vendor: jQuery](#vendor-jquery)
9. [Vendor: Masonry e imagesLoaded](#vendor-masonry-e-imagesloaded)
10. [swiper_lang_it — Internazionalizzazione carousel](#swiper_lang_it--internazionalizzazione-carousel)
11. [illuminate() — Dark/light switching](#illuminate--darklight-switching)
12. [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Architettura a tre file

```
dist/assets/core/js/
├── utilita.js        — utility library (browser/device detection, MQ, logging, equalize, scroll)
├── poste-it.js       — DS interactions (piShowHide, ripple, tableIndicators, illuminate, swiper_lang_it)
└── start-script.js   — page lifecycle manager (window.load, DOMContentLoaded, resize, scroll)
```

I tre file seguono una dipendenza unidirezionale: `start-script.js` chiama funzioni definite in `utilita.js` e `poste-it.js`. Non esiste sistema di moduli ES o bundle: i file sono caricati in sequenza come script globali.

---

## Ordine di caricamento e flag SSI

Il caricamento di tutti gli script avviene nel `footer-tag.shtml` tramite SSI (Server Side Includes di Apache). Tre flag SSI condizionano il caricamento:

```html
<!-- Vendor -->
<!--#if expr='v("core_resources") = "on"' -->
<script src="/dist/assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
<!--#endif -->

<!--#if expr='v("swiper_resources") = "on"' -->
<script defer src="/dist/assets/vendor/swiper/js/swiper-bundle.min.js"></script>
<!--#endif -->

<!--#if expr='v("masonry_resources") = "on"' -->
<script src="/dist/assets/vendor/masonry/js/masonry.pkgd.min.js"></script>
<script src="/dist/assets/vendor/masonry/js/imagesloaded.pkgd.min.js"></script>
<!--#endif -->

<!-- Core DS -->
<!--#if expr='v("core_resources") = "on"' -->
<script src="/dist/assets/core/js/utilita.js"></script>
<script src="/dist/assets/core/js/poste-it.js"></script>
<script src="/dist/assets/core/js/start-script.js"></script>
<!--#endif -->
```

| Flag SSI | Risorse abilitate |
|---|---|
| `core_resources = "on"` | Bootstrap JS + tutti e tre i file core DS |
| `swiper_resources = "on"` | `swiper-bundle.min.js` (caricato con `defer`) + CSS Swiper |
| `masonry_resources = "on"` | `masonry.pkgd.min.js` + `imagesloaded.pkgd.min.js` |

L'ordine è determinante: `utilita.js` per primo (definisce funzioni globali), poi `poste-it.js` (usa funzioni di utilita), infine `start-script.js` (chiama tutto). Swiper viene caricato con `defer` per non bloccare il rendering.

Gli stili CSS condizionali corrispondenti sono in `head-tag.shtml`:

```html
<!--#if expr='v("core_resources") = "on"' -->
<link rel="stylesheet" href="/dist/assets/core/css/core.min.css">
<!--#endif -->
<!--#if expr='v("swiper_resources") = "on"' -->
<link rel="stylesheet" href="/dist/assets/vendor/swiper/css/swiper-bundle.min.css">
<link rel="stylesheet" href="/dist/assets/vendor/swiper/css/swiper-corporate.css">
<!--#endif -->
```

---

## utilita.js — Libreria di utility

Datato 2022, `utilita.js` è la fondamenta del layer JS. Contiene funzioni pure, senza dipendenze esterne. Le variabili globali di configurazione all'inizio del file controllano i vari sistemi:

```javascript
var browserCheck = true;   // abilita browser detection
var domainCheck  = true;   // abilita domain detection
var mqCheck      = true;   // abilita mediaquery detection
var debugging    = true;   // abilita log in console
```

### Funzioni di logging

```javascript
writeLog(arg)      // console.log
writeError(arg)    // console.error
writeInfo(arg)     // console.info
writeWarning(arg)  // console.warn
```

Tutte le funzioni di log sono condizionate dalla variabile `debugging`. In produzione `debugging` dovrebbe essere impostata a `false`.

### Mediaquery detection

La funzione `mqCheckDetection()` legge `window.innerWidth` e aggiunge una classe sulla radice `<html>` corrispondente al breakpoint attivo Bootstrap:

| Classe su `<html>` | Range viewport |
|---|---|
| `pi-xs` | `< 576px` |
| `pi-sm` | `576px – 767px` |
| `pi-md` | `768px – 991px` |
| `pi-lg` | `992px – 1199px` |
| `pi-xl` | `1200px – 1399px` |
| `pi-xxl` | `>= 1400px` |

Queste classi sono usate da `illuminate()` e da qualsiasi logica CSS/JS che deve reagire al breakpoint corrente. Il listener `resize` in `utilita.js` ricalcola la classe a ogni ridimensionamento.

### Browser detection

`BrowserDetection()` usa `navigator.userAgent` per aggiungere classi su `<html>`:

| Classe su `<html>` | Condizione |
|---|---|
| `pi-mobile` | Android / iOS / WebOS / BlackBerry / IEMobile / Opera Mini |
| `pi-mobile pi-android` | Android |
| `pi-mobile pi-ios` | iPhone / iPad / iPod |
| `pi-firefox` | Firefox |
| `pi-ie pi-ie10/9/8/7/6` | Internet Explorer legacy |
| `pi-ie pi-edge` | IE > 10 (Trident) |
| `pi-chrome` | Chrome |
| `pi-opera` | Opera |
| `pi-safari` | Safari |

### Domain detection

`DomainDetection()` analizza `window.location.hostname` per identificare il sottodominio e aggiunge classi su `<html>`:

| Dominio | Classe aggiunta |
|---|---|
| `*.poste.it` | `pi-domain pi-domain-posteit` |
| `business.poste.it` | `pi-domain pi-domain-business` |
| `postepay.poste.it` | `pi-domain pi-domain-postepay` |
| `postevita.poste.it` | `pi-domain pi-domain-postevita` |
| `*.posteitaliane.it` | `corporate-domain corporate-domain-posteitaliane` |

### Pixel density

```javascript
isHighDensity()   // true se dpr > 1.3
isRetina()        // true se dpr >= 2 su iOS
```

### Equalize

Il sistema di equalize sincronizza le altezze di elementi fratelli. Le funzioni principali:

```javascript
doEqualize(sel)                         // legge e imposta max-height su un set di elementi
equalize(myvar)                          // wrapper che chiama doEqualize con gestione xs
equalizeCycle(myclass, mycardclass, cb)  // cicla su gruppi (.equalize-wrap/.equalize-group)
mosaicPictureHeight()                    // specializzazione per mosaic layout
mypMixedCardHeight()                     // specializzazione per mixed card layout
```

La funzione `doEqualize` usa `getBoundingClientRect().height` per leggere le altezze effettive e imposta `min-height` su tutti gli elementi al valore massimo trovato. Su xs il comportamento è soppresso (eccetto classi `.equalize-forced` e `.equalize-height-forced`).

### Modal riposizionamento

All'interno di `utilita.js` è presente un `DOMContentLoaded` listener dedicato al riposizionamento verticale dei modal:

```javascript
function reposition(modal) {
    const dialog = modal.querySelector('.modal-dialog');
    const marginTop = Math.max(0, (window.innerHeight - dialog.offsetHeight) / 2);
    dialog.style.marginTop = marginTop + 'px';
}
```

Il modal viene ricentrato verticalmente sia all'apertura (`show.bs.modal`) sia al resize della finestra.

### Altre funzioni notevoli

```javascript
show(target)                    // aggiunge classe .show via querySelector
hide(target)                    // aggiunge classe .hide via querySelector
keepFocusIn(el, focusable, sel) // intrappola il focus in un elemento (per dialog)
focusFormMouse()                // distingue focus da mouse vs tastiera, aggiunge .focus-mouse
labelrePosition()               // riposiziona label floating dei form
animationScrollAccordion(offset)// scroll animato all'accordion aperto da URL hash
accordionOpenByUrl()            // apre l'accordion corrispondente all'hash dell'URL
anchorScrollingToFocus(el, off) // scroll animato a un elemento con focus
startScrollandFocus(el, off)    // lancia scroll+focus con easing easeInOutQuad
buttonToggle()                  // gestisce pulsanti .btn-toggle con toggle attivo/inattivo
stickyHeader(sel)               // gestione header sticky con classe .sticky
scrollTabsCentered(obj)         // centra il tab attivo nel contenitore scrollabile
collapseObjectOnMobile(sel)     // collassa elementi su xs/sm
rangeBar()                      // gestisce input[type=range] con bubble tooltip
iconScrollFading(icon)          // fa svanire l'icona di scroll su fullpage hero
```

---

## poste-it.js — Interazioni DS-specific

Datato 2025, `poste-it.js` contiene le interazioni specifiche del Design System Corporate. Non ha dipendenze su jQuery o altri framework.

### piShowHide(sOiT)

Gestisce il toggle di elementi con il pattern `pi-collapse`:

```javascript
function piShowHide(sOiT=false){
    var triggers = Array.from(
        document.querySelectorAll('[data-pi-toggle="pi-collapse"]')
    );

    window.addEventListener('mouseup', (ev) => {
        var elm = ev.target;
        if (triggers.includes(elm)) {
            if(elm.getAttribute('aria-expanded') == 'false'){
                elm.setAttribute('aria-expanded', 'true');
                elm.innerHTML = nascondi_it;   // icona expand-less + "Mostra meno"
            } else {
                elm.setAttribute('aria-expanded', 'false');
                elm.innerHTML = mostra_it;     // icona expand-more + "Mostra altro"
            }
            var selector = elm.getAttribute('data-pi-target');
            collapse(selector, 'pi-toggle');
        }
    });

    var fnmap = {
        'pi-toggle': 'toggle',
        'pi-show':   'add',
        'pi-hide':   'remove'
    };

    var collapse = (selector, cmd) => {
        Array.from(document.querySelectorAll(selector)).forEach(target => {
            target.classList[fnmap[cmd]]('pi-show');
        });
    }
}
```

Il listener è globale su `mouseup` (non `click`) per permettere l'interazione con i pulsanti che usano anche l'effetto ripple (anch'esso su `mouseup`). Il testo del pulsante viene sostituito completamente con innerHTML, inclusa l'icona SVG.

Le costanti globali per i label:
```javascript
const mostra_it   = '<span class="icon"><!-- SVG 007a-expand-more --></span>Mostra altro';
const nascondi_it = '<span class="icon"><!-- SVG 007b-expand-less --></span>Mostra meno';
```

### returnObjFromId(id)

Utility di compatibilità per ottenere un elemento tramite id anche con prefisso `#`:

```javascript
function returnObjFromId(id) {
    if (id.indexOf('#') > -1) {
        id = id.replace(/#(?=\S)/g, '');
    }
    // supporto document.getElementById / document.all / document.layers
    return document.getElementById(id);
}
```

Mantiene supporto per browser molto datati (`document.all`, `document.layers`) per ragioni di legacy.

### btnRippleAnimation()

Applica l'effetto ripple ai pulsanti `.btn` non esclusi:

```javascript
function btnRippleAnimation() {
    const excluded = [
        { class: 'btn-cta' },
        { class: 'btn-link' },
        { class: 'back-side-panel' },
        { attr: 'disabled' },
        { attr: 'readonly' },
        { attr: 'data-pi-toggle' }
    ];

    const btnRippleElements = Array.from(document.querySelectorAll('.btn'))
        .filter(button => !excluded.some(ex => {
            if (ex.class) return button.classList.contains(ex.class);
            if (ex.attr)  return button.hasAttribute(ex.attr);
        }));

    btnRippleElements.forEach(button => {
        button.addEventListener('mouseup', function(e) {
            const rect = this.getBoundingClientRect();
            const relX = e.clientX - rect.left + this.scrollLeft;
            const relY = e.clientY - rect.top + this.scrollTop;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = relX + 'px';
            ripple.style.top  = relY + 'px';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 1000);
        });
    });
}
```

L'elemento `.ripple` viene creato dinamicamente, posizionato alle coordinate del click, animato via CSS `@keyframes pulse` e rimosso dopo 1000ms.

### tableIndicators(tableRespClass)

Aggiunge indicatori visivi di overflow orizzontale ai contenitori `.table-responsive`:

```javascript
function tableIndicators(tableRespClass) {
    const tables = document.querySelectorAll(tableRespClass);

    tables.forEach(table => {
        // Stato iniziale
        if (Math.ceil(table.scrollLeft) === 0 && table.scrollWidth > table.clientWidth) {
            table.classList.add('table-overflow-end');
        }

        // Scroll listener
        table.addEventListener('scroll', function() {
            const gap = Math.ceil(table.offsetWidth) - Math.ceil(table.querySelector('table').offsetWidth);
            const scrollLeft = Math.ceil(this.scrollLeft);

            if (scrollLeft === 0) {
                this.classList.remove('table-overflow-start', 'table-overflow-end');
                this.classList.add('table-overflow-end');
            } else if (scrollLeft < (gap - 10)) {
                this.classList.add('table-overflow-start', 'table-overflow-end');
            } else if (scrollLeft >= (gap - 10)) {
                this.classList.remove('table-overflow-start', 'table-overflow-end');
                this.classList.add('table-overflow-start');
            }
        });
    });
}
```

Le classi `table-overflow-start` e `table-overflow-end` attivano via SCSS un bordo colorato sul lato corrispondente del wrapper.

### setHoffCanFixed(offCanFixedEl)

Funzione per il pannello offcanvas con sezione fissa in alto:

```javascript
function setHoffCanFixed(offCanFixedEl) {
    const nextElement = document.querySelector(
        '.side-offcanvas-content-fixed + .side-offcanvas-content'
    );
    const height = offCanFixedEl.offsetHeight;
    nextElement.style.height = `calc(100% - ${height}px)`;
}
```

Calcola l'altezza della parte fissa e imposta l'altezza della parte scrollabile come complemento. Attualmente commentata nelle chiamate di `start-script.js`.

---

## start-script.js — Page lifecycle manager

Datato 2025, `start-script.js` è il punto di coordinamento dell'intera pagina. Non definisce funzioni proprie (eccetto `globalEqualize`) ma orchestrà le chiamate alle funzioni dei due file precedenti.

### window.load

```javascript
window.addEventListener('load', function () {
    illuminate();           // dark/light switch per module-intro su xs/sm
    piShowHide();           // inizializza listener toggle pi-collapse
    globalEqualize();       // avvia equalize su tutti i selettori configurati

    // Estende equalize ai tab Bootstrap
    document.querySelectorAll('[data-toggle="tab"]').forEach(tab => {
        tab.addEventListener('shown.bs.tab', () => globalEqualize());
    });

    // Estende equalize agli elementi collapse Bootstrap
    document.querySelectorAll('.collapse').forEach(collapse => {
        collapse.addEventListener('shown.bs.collapse', function () {
            globalEqualize();
            this.removeAttribute('aria-expanded'); // fix attributo errato BS3
        });
    });

    animationScrollAccordion(65);   // offset 65px per sticky header
    accordionOpenByUrl();
});
```

### DOMContentLoaded

Il blocco `DOMContentLoaded` è il più esteso e gestisce:

- Scroll centrato dei tab `.scroll-content-x.mode-center`
- `btnRippleAnimation()` — effetto ripple sui pulsanti
- `collapseObjectOnMobile('.collapse-filter')` — collapse filtri su mobile
- `stickyHeader('header.sticky .sticky-wrap')` — header sticky
- `focusFormMouse()` — distinzione focus mouse/tastiera
- Rilevamento Retina/HighDensity display
- Soft animation sui carousel `.carousel-swipe-soft`
- `buttonToggle()` — pulsanti .btn-toggle
- Gestione `.self-select` — dropdown che controllano tab o content block
- Scroll to error su `.box-messages.box-danger`
- Fix `.no-anchor` — previene navigazione su link placeholder
- Trigger per `.date` e `.input-group-addon-info`
- Calendari su mobile (input type=date)
- Fix `.nojs-*` — rimuove classi di fallback no-JS
- Gestione `aria-hidden` su modal Bootstrap
- Gestione modal con iframe, video locale e Azure CDN
- Gestione carousel Bootstrap legacy
- Tab verticali: swap `href`/`rel` per compatibilità
- Focus `.panel-cards-opacity` su hover/focus
- `rangeBar()` — slider con bubble
- `document.body.classList.remove('no-js')` — segnala JS attivo
- `tableIndicators('.table-responsive')`

### window.resize

Il listener resize usa un debounce di 50ms tramite `clearTimeout` + `setTimeout`:

```javascript
window.addEventListener('resize', function () {
    clearTimeout(timeoutObj);
    timeoutObj = setTimeout(function () {
        scrollTabsCentered(...);
        collapseObjectOnMobile('.collapse-filter');
        stickyHeader('header.sticky .sticky-wrap');
        globalEqualize();
        illuminate();
        tableIndicators('.table-responsive');
    }, 50);

    // Chiusura popover su inizio resize (senza debounce)
    document.querySelectorAll('[data-toggle=popover]').forEach(popover => {
        popover.removeAttribute('aria-describedby');
        popover.blur();
    });
});
```

### window.scroll

```javascript
window.addEventListener('scroll', function () {
    iconScrollFading('.icon-scroll');  // icona scroll su hero fullpage
    stickyHeader('header.sticky .sticky-wrap');
});
```

### globalEqualize()

L'unica funzione definita in `start-script.js` è l'orchestratore dell'equalize:

```javascript
function globalEqualize() {
    equalize('.equalize');
    equalize('.equalize-1');
    equalize('.equalize-2');
    equalize('.equalize-3');
    equalize('.panel-cards-comparison .panel-heading');
    equalize('.panel-cards-comparison .panel-body');
    equalizeCycle('.equalize-wrap', '.obj-wrap');
    equalizeCycle('.equalize-group', '.panel-cards');
    equalizeCycle('.equalize-group', '.keybtn');
    // ... altri selettori specifici per componenti
    equalizeCycle('.equalize-mosaic-wrap', '.mosaic-wrap', mosaicPictureHeight);
    equalizeCycle('.equalize-myp-mixedcard', '.myp-mixedcard', mypMixedCardHeight);
}
```

---

## Vendor: Swiper

Il carousel del DS usa Swiper (versione bundle completa):

```
dist/assets/vendor/swiper/js/swiper-bundle.min.js
dist/assets/vendor/swiper/css/swiper-bundle.min.css
dist/assets/vendor/swiper/css/swiper-corporate.css
```

`swiper-bundle.min.js` è caricato con attributo `defer`. Il file CSS custom `swiper-corporate.css` contiene il tema DS (frecce, paginazione, pulsanti play/stop) separato dal CSS core Swiper. Le istanze Swiper nelle singole pagine vengono inizializzate inline o in script pagina usando l'oggetto `swiper_lang_it` per l'accessibilità (vedi sezione dedicata).

---

## Vendor: Bootstrap JS

```
dist/assets/vendor/bootstrap/js/bootstrap.bundle.min.js
```

Versione bundle che include Popper.js. Caricato prima di tutti gli altri script (senza `defer`) tramite il flag `core_resources`. Il DS usa componenti Bootstrap JS nativi per: modal, collapse, tab, dropdown, tooltip, popover.

---

## Vendor: jQuery

```
dist/assets/vendor/jquery/jquery.min.js
```

jQuery è presente nella cartella vendor ma non viene caricato tramite i flag SSI di `footer-tag.shtml`. Non ci sono riferimenti a `$()` o `jQuery()` nei file core del DS (`utilita.js`, `poste-it.js`, `start-script.js`). La sua presenza in vendor è probabilmente residuo legacy o disponibile per script pagina specifici che ne richiedano l'uso.

---

## Vendor: Masonry e imagesLoaded

```
dist/assets/vendor/masonry/js/masonry.pkgd.min.js
dist/assets/vendor/masonry/js/imagesloaded.pkgd.min.js
```

Caricati solo quando il flag SSI `masonry_resources = "on"` è attivo. Il flag viene impostato a livello di pagina/template quando è presente un layout a griglia con Masonry. `imagesloaded.pkgd.min.js` è necessario perché Masonry deve ricalcolare il layout dopo il caricamento delle immagini.

---

## swiper_lang_it — Internazionalizzazione carousel

`poste-it.js` definisce un oggetto globale di configurazione per l'accessibilità dei carousel Swiper:

```javascript
const swiper_lang_it = {
    enabled: true,
    prevSlideMessage: 'Slide precedente',
    nextSlideMessage: 'Slide successiva',
    firstSlideMessage: 'Prima slide',
    lastSlideMessage: 'Ultima slide',
    slideLabelMessage: '{{index}} di {{slidesLength}}',
    itemRoleDescriptionMessage: 'slide',
    slideRole: 'group',
}
```

Questo oggetto viene passato come opzione `a11y` nell'inizializzazione delle istanze Swiper nelle singole pagine:

```javascript
new Swiper('.swiper', {
    a11y: swiper_lang_it,
    // altre opzioni...
});
```

I placeholder `{{index}}` e `{{slidesLength}}` sono interpolati da Swiper per generare label tipo "2 di 5". Il campo `slideRole: 'group'` imposta il `role` ARIA di ogni slide. Centralizzare questo oggetto in `poste-it.js` garantisce uniformità delle stringhe italiane in tutti i carousel del sito.

---

## illuminate() — Dark/light switching

La funzione `illuminate()` in `poste-it.js` gestisce la commutazione automatica tra tema dark e light per i moduli `module-intro` con fotografia di sfondo:

```javascript
function illuminate(classMqBody=['pi-xs','pi-sm']){
    darkToLight = document.querySelectorAll(
        '.module-intro.concept-photo[data-pi-theme-switch="true"]'
    );

    darkToLight.forEach((light, index) => {
        isLight = light.getAttribute('data-bs-theme');

        if (classMqBody.some(classMq =>
            document.documentElement.classList.contains(classMq)
        )) {
            if (isLight != 'light') {
                light.setAttribute('data-bs-theme', 'light');
            }
        } else {
            light.setAttribute('data-bs-theme', 'dark');
        }
    });
}
```

La logica è la seguente:

- Target: elementi `.module-intro.concept-photo` con attributo `data-pi-theme-switch="true"`
- Su breakpoint **xs** e **sm** (mobile): il tema viene forzato a `light` perché su schermi piccoli il modulo intro mostra layout testuale senza sovrapposizione alla foto
- Su breakpoint **md** e superiori: il tema viene forzato a `dark` perché il testo si sovrappone all'immagine fotografica e richiede testo chiaro

Il parametro `classMqBody` è un array configurabile (default `['pi-xs','pi-sm']`) che definisce su quali breakpoint applicare il tema light. La funzione viene chiamata sia al `window.load` sia al `window.resize` (con debounce) per reagire ai cambi di viewport.

Il sistema si basa sulle classi `pi-xs`/`pi-sm` aggiunte da `mqCheckDetection()` in `utilita.js`, che devono essere già disponibili al momento della chiamata.

---

## Delta Kit ↔ Figma

| Aspetto | Comportamento JS | Figma | Azione |
|---|---|---|---|
| `swiper_lang_it` | Stringhe a11y centralizzate in IT | Non rappresentabile | Documentare nel componente Figma come nota |
| `illuminate()` | Switching dark/light automatico su xs/sm | Mostrare solo stato statico | Documentare le due varianti tema come stati Figma |
| `tableIndicators` | Bordi dinamici su overflow | Non rappresentabile | Descrivere come comportamento hover nel componente |
| `piShowHide` | Toggle con cambio innerHTML completo | Solo stato aperto/chiuso | Verificare entrambi gli stati nel componente Figma |
| `btnRippleAnimation` | Animazione a runtime | Non rappresentabile | Nota nel componente Button Figma |
| `focusFormMouse` | `.focus-mouse` distingue mouse vs tastiera | Non rappresentabile | Documentare come nota di accessibilità |
| `accordionOpenByUrl` | Accordion aperto da hash URL | Non rappresentabile | Nota comportamentale |
| jQuery | Presente in vendor, non usato dal core DS | — | Non includere nelle pagine se non necessario |
| Masonry | Opzionale via flag SSI | — | Documentare il flag nei template che lo richiedono |

---

## Apache ECharts — Libreria Grafici Interattivi

*Fonte: `sal-ppt-oct25-jan26-processed.md` — decisione tecnica adottata nov 2025*

**Libreria adottata:** [Apache ECharts](https://echarts.apache.org/) — sostituisce la libreria grafici precedente.

**Requisiti di integrazione:**
- Adeguamento stilistico alla palette corporate (colori primari e accent di Poste)
- Possibilità di sovrascrivere la palette per grafici specifici
- Accessibilità: DTO ha verificato e confermato buon esito sulla libreria

**Note architetturali:**
- La **cartina geografica** è stata **svincolata** da ECharts — componente separato con gestione autonoma
- Figma di adeguamento stilistico dei grafici fornito a DTO per il tema corporate
- ECharts viene istanziato lato CMS Hugo (non nel kit HTML statico)

---

## iframe postMessage — Auto-sizing

*Fonte: `mail-operativi-completo-processed.md` — Ulanio, 01/04/2026*

**Caso d'uso:** auto-sizing degli iframe contenenti le guide "A scuola di economia" (sezione Educazione Finanziaria). Risolve il problema di scrolling su iframe nested nel layout Hugo.

**Soluzione confermata (verificata via console JS e markup):**

```javascript
// Nel parent (pagina Hugo che ospita l'iframe)
window.addEventListener('message', (e) => {
  const height = e.data.height; // il figlio emette { height: scrollHeight }
  document.querySelector('iframe').style.height = height + 'px';
});

// Nel documento iframe (figlio) — emettere al caricamento e a ogni resize:
window.parent.postMessage({ height: document.body.scrollHeight }, '*');
```

**Note implementative:**
- Il valore `height` risiede nell'oggetto `data` dell'evento `message` (non in `e.data` direttamente)
- Emettere sia su `load` sia su `resize` per aggiornare l'altezza quando il contenuto cambia
- `'*'` come `targetOrigin` è accettabile in questo contesto (stesso dominio Poste); valutare restrizione a `https://www.posteitaliane.it` per sicurezza

✅ **Collaudo completato:** Al 25/03/2026, lo sviluppo del ricalcolo automatico dell'altezza (`iframe con calcolo automatico height`) è stato confermato Completato, superando il blocco critico richiesto per il collaudo della sezione Education.
