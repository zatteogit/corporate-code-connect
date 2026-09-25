// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186709
// source=html kit/dist/includes/object/swiper-gallery-01.html, nella fascia di dist/pages/foglia-educazione-finanziaria.shtml (vetrina: docs/includes/code/code-html-ui-carousel-swiper-gallery.html)
// component=mod-gallery
//
// La gallery del kit: `section.swiper-container.swiper-media-gallery` con l'intestazione, la
// `.swiper.swiper-preview` (foto 16:9 in `.ratio` + didascalia), le miniature `.swiper-thumbs`
// (da md) e la riga dei controlli. Il markup è ridotto a una slide.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha un'opzione sola (`default`): nessuna classe da scrivere.
const hasThumbs = instance.getBoolean('has-thumbs')
// `has-CTA` accende un `.atom-button` di sola icona (`043a-video-library-m`) sopra la foto: la
// gallery del kit non ha quel bottone (né altrove quell'icona), quindi non entra nel markup.

const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// Didascalia della prima slide (TEXT `caption`, senza proprietà).
const captionLayer = instance.findText('caption')
const caption = captionLayer && captionLayer.type === 'TEXT' ? captionLayer.textContent : ''

// Controlli: `.atom-card-carousel-controls` non ha un template, quindi si leggono le sue
// proprietà e si scrive il markup del kit. La CTA dentro è `.atom-button`.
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
          <div class="d-flex gap-2" role="region" aria-label="Controlli Carosello gallery">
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
<section id="swiper-gallery001" class="section swiper-container swiper-media-gallery position-relative" aria-roledescription="carousel" aria-label="Lorem ipsum">
  <div class="section-wrap">
    <div class="row g-4">
      <div class="col-12">
        ${headingCode}
      </div>
      <div class="col-12">
        <div class="swiper swiper-preview card-set" data-pi-position="default" thumbs-swiper=".swiper-thumbs">
          <div class="swiper-wrapper">
            <div class="swiper-slide">
              <div class="d-flex flex-column align-items-center flex-grow-1">
                <div class="ratio ratio-16x9 rounded-3 bg-neutral">
                  <div class="d-flex align-items-center justify-content-center h-100">
                    <img aria-labelledby="caption-gal-01" src="https://picsum.photos/id/1/1920/1080" class="img-fluid rounded-3 mh-100">
                  </div>
                </div>
                <span id="caption-gal-01" class="d-block text-center mt-4">${caption}</span>
              </div>
            </div>
          </div>
        </div>${hasThumbs ? figma.code`
        <div class="d-none d-md-flex swiper swiper-thumbs" data-pi-position="default">
          <div class="swiper-wrapper">
            <div class="swiper-slide">
              <div class="ratio ratio-16x9 rounded-3 bg-neutral">
                <div class="d-flex align-items-center justify-content-center rounded-3 overflow-hidden">
                  <img aria-labelledby="caption-gal-01" src="https://picsum.photos/id/1/220/120" class="rounded-3 w-100 h-100 object-fit-cover">
                </div>
              </div>
            </div>
          </div>
        </div>` : ''}
        <div class="d-flex flex-column-reverse align-content-center flex-wrap flex-md-row justify-content-between row-gap-4 position-relative">
          ${showDots ? figma.code`<div class="swiper-pagination"></div>` : ''}
          ${hasCta ? figma.code`<div class="swiper-action d-flex justify-content-center">${ctaCode}</div>` : ''}${arrowsCode}
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-gallery',
  metadata: { nestable: false },
}
