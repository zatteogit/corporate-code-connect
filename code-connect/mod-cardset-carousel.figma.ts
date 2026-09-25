// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4486-17502
// source=html kit/dist/includes/object/carousel-swiper-03a.html + carousel-swiper-03-opt.html (fascia in dist/pages/index.shtml; vetrina: docs/includes/code/code-html-ui-carousel-swiper.html + code-js-ui-carousel-opt-swiper.html)
// component=mod-cardset-carousel
//
// La fascia carosello del kit: `section.swiper-container` con l'intestazione, la `.swiper card-set`
// e la riga dei controlli. `pi-position` è `data-pi-position` sulla `.swiper` (con le classi
// `bg-track`/`bg-track-over` che il kit gli accompagna: è la traccia grigia che in Figma è
// `.atom-cardset-bg`). Il kit v1.2.2 non ha attributi `data-slides-per-view*` (sono della
// produzione): `slidesPerView` sta nelle opzioni Swiper, e il template scrive lì il profilo del kit.
import figma from 'figma'

const instance = figma.selectedInstance

const piPosition = instance.getEnum('pi-position', {
  track: 'track',
  default: 'default',
  'track-over': 'track-over',
})
const swiperClass = instance.getEnum('pi-position', {
  track: 'swiper bg-track card-set',
  default: 'swiper card-set',
  'track-over': 'swiper bg-track bg-track-over card-set',
})

// `slides` in Figma è quante slide si vedono alla larghezza del frame (legata a una variabile
// `Responsive`). Nel kit è `slidesPerView` per breakpoint Swiper (768 · 992 · 1400): si scrive il
// profilo del kit di cui `slides` è il massimo — 4 → 00/02/03, 3 → 01/05/06, 2 → 04, 1 → nessun
// breakpoint. Su un frame sotto xl il profilo vero va letto dalla pagina.
const breakpoints = instance.getEnum('slides', {
  '1': '',
  '2': '768: { slidesPerView: 2 }, 992: { slidesPerView: 2 }, 1400: { slidesPerView: 2 }',
  '3': '768: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1400: { slidesPerView: 3 }',
  '4': '768: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1400: { slidesPerView: 4 }',
})

// SLOT `cards`: le card del carosello, una per `div.swiper-slide` come nel kit (lo slot interpolato intero
// usciva come un `<div>` JSX). `mod-swiper-slide-grid` scrive già la sua `swiper-slide` e va in linea così
// com'è. Nella griglia del 06 le card stanno in righe dentro un frame dello slot, quindi non sono istanze
// dirette dello slot: in quel caso si prendono le card connesse del modulo, nell'ordine.
const slotCards = instance.getSlot('cards')
const dirette = slotCards ? slotCards.connectedInstances : []
const elenco = dirette.length
  ? dirette
  : instance.findConnectedInstances((n) => /^comp-card-/.test(n.codeConnectId() || ''))
const cards = elenco
  .map((c) => {
    if (c.type !== 'INSTANCE') return []
    return (c.codeConnectId() === 'mod-swiper-slide-grid'
      ? figma.code`
              ${c.executeTemplate().example}`
      : figma.code`
              <div class="swiper-slide">
                ${c.executeTemplate().example}
              </div>`).sections
  })
  .flat()

// Intestazione di fascia: istanza annidata con il proprio template.
const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// Controlli: `.atom-card-carousel-controls` non ha un template, quindi si leggono le sue
// proprietà e si scrive il markup del kit. La CTA dentro è `.atom-button`, che il template ce l'ha.
const controls = instance.findInstance('.atom-card-carousel-controls')
let hasCta = false
let hasArrows = false
let showDots = false
let showAutoplay = false
let ctaCode: any = ''
if (controls && controls.type === 'INSTANCE') {
  hasCta = controls.getEnum('has-CTA', { true: true, false: false }) === true
  hasArrows = controls.getEnum('has-carousel-controls', { true: true, false: false }) === true
  showDots = controls.getBoolean('show-dots')
  const rail = controls.findInstance('.atom-rail-controls')
  if (rail && rail.type === 'INSTANCE') showAutoplay = rail.getBoolean('show-autoplay-control')
  const cta = controls.findInstance('.atom-button')
  if (cta && cta.type === 'INSTANCE') ctaCode = cta.executeTemplate().example
}

const autoplayCode = showAutoplay
  ? figma.code`
          <div class="d-flex swiper-autoplay-controls">
            <button class="swiper-btn swiper-btn-autoplay btn btn-cta btn-sm btn-tertiary" type="button">
              <span class="d-none swiper-btn-play">
                <span class="icon"><svg focusable="false"><title>Play</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#056a-play-arrow-m" href="/dist/assets/core/images/iconset/sprite.svg#056a-play-arrow-m"></use></svg></span>
              </span>
              <span class="d-flex swiper-btn-pause">
                <span class="icon"><svg focusable="false"><title>Pausa</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#057a-pause-m" href="/dist/assets/core/images/iconset/sprite.svg#057a-pause-m"></use></svg></span>
              </span>
            </button>
          </div>`
  : ''

const arrowsCode = hasArrows
  ? figma.code`
        <div class="swiper-action d-flex justify-content-${showAutoplay ? 'between' : 'end'} gap-2">${autoplayCode}
          <div class="d-flex gap-2" role="region" aria-label="Controlli Carosello">
            <button class="swiper-btn swiper-btn-prev btn btn-cta btn-sm btn-primary-accent" aria-label="Slide precendente">
              <span class="icon"><svg focusable="false"><title>Slide precendente</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001a-arrow-back-m" href="/dist/assets/core/images/iconset/sprite.svg#001a-arrow-back-m"></use></svg></span>
            </button>
            <button class="swiper-btn swiper-btn-next btn btn-cta btn-sm btn-primary-accent" aria-label="Slide successiva">
              <span class="icon"><svg focusable="false"><title>Slide successiva</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>
            </button>
          </div>
        </div>`
  : ''

export default {
  example: figma.code`
<section class="section swiper-container position-relative" id="swiper003" aria-roledescription="carousel" aria-label="Lorem ipsum">
  <div class="section-wrap">
    <div class="container">
      <div class="row g-4">
        <div class="col-12">
          ${headingCode}
        </div>
        <div class="col-12">
          <div class="${swiperClass}" data-pi-position="${piPosition}">
            <div class="swiper-wrapper">${cards}
            </div>
          </div>
          <div class="d-flex flex-column-reverse align-content-center flex-wrap flex-md-row justify-content-between row-gap-4 position-relative">
            ${showDots ? figma.code`<div class="swiper-pagination"></div>` : ''}
            ${hasCta ? figma.code`<div class="swiper-action d-flex justify-content-center">${ctaCode}</div>` : ''}${arrowsCode}
          </div>
          <script>
            document.addEventListener("DOMContentLoaded", function () {
              mySwiperId = "#swiper003";
              const swiper = new Swiper(mySwiperId + ' .swiper', {
                spaceBetween: 24,
                watchSlidesProgress: true,
                a11y: swiper_lang_it,
                keyboard: { enabled: true },
                pagination: { el: mySwiperId + ' .swiper-pagination', clickable: false, dynamicBullets: true },
                navigation: { nextEl: mySwiperId + ' .swiper-btn-next', prevEl: mySwiperId + ' .swiper-btn-prev' },
                slidesPerView: 1,
                breakpoints: { ${breakpoints} }
              });
            });
          </script>
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-cardset-carousel',
  metadata: { nestable: false },
}
