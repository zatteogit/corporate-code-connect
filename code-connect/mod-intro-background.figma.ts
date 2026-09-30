// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4345-178879
// source=html kit/dist/includes/object/module-intro-photo-01.html, nella section di dist/pages/index.shtml (vetrine: docs/includes/code/code-html-ui-module-intro-concept-photo*.html)
// component=mod-intro-background
//
// `section.section-module.module-intro.concept-photo.module-overlay` con `data-pi-overlay`: il
// titolo sta in `col-md-5 col-xxl-4`, la foto in `col-md-7 col-xxl-8`, il box del riconoscimento
// in `.rack-module`. Dal 30/09 (CODA 4.433) è il modulo stesso: l'involucro che conteneva
// `.atom-intro-photo-element` è stato tolto e l'elemento promosso a `mod-intro-background`. Titoli e CTA li
// scrive `.atom-main-headings`.
import figma from 'figma'

const instance = figma.selectedInstance

// `overlay`: `light` è `data-pi-overlay="light" data-bs-theme="light"` (vetrina …-concept-photo-light.html:1),
// `gradient` è la vetrina …-case-gradient; `dark` porta anche il tema scuro e l'interruttore. `none` è la forma
// sotto md, senza velo, che nel markup resta la `section` di serie (`dark`). `primary-accent` non ha un'àncora
// sull'intro del kit: ripiega su `dark`.
const overlay = instance.getEnum('overlay', {
  none: 'data-pi-overlay="dark" data-pi-theme-switch="true" data-bs-theme="dark"',
  dark: 'data-pi-overlay="dark" data-pi-theme-switch="true" data-bs-theme="dark"',
  light: 'data-pi-overlay="light" data-bs-theme="light"',
  gradient: 'data-pi-overlay="gradient" data-pi-theme-switch="true" data-bs-theme="dark"',
  'primary-accent': 'data-pi-overlay="dark" data-pi-theme-switch="true" data-bs-theme="dark"',
})
// `breakpoint` non si legge: il breakpoint lo fa il CSS.
const hasCardOverlay = instance.getBoolean('has-card-overlay')
const isCarousel = instance.getBoolean('is-carousel')
let headingsCode: any = ''
const headings = instance.findInstance('.atom-main-headings')
if (headings && headings.type === 'INSTANCE') headingsCode = headings.executeTemplate().example

// `.atom-card-overlay` (logo + testo + freccia) è il `.rack-module` del kit.
const rackCode = hasCardOverlay
  ? figma.code`
      <div class="col-12 position-relative">
        <div class="rack-module">
          <div class="rack-wrap">
            <div class="box-rack d-flex flex-row gap-2">
              <div class="box-wrap d-flex align-items-center flex-shrink-0">
                <img class="img-fluid" alt="Top Employers" src="/dist/assets/core/images/loghi/logo-top-employers.png" srcset="/dist/assets/core/images/loghi/logo-top-employers@2x.png 2x" />
              </div>
              <div class="box-wrap d-flex align-items-center">
                <span>Ipsum dolor sit amet, consectetur adipiscing sed menere turi</span>
              </div>
              <div class="box-wrap d-flex align-items-end flex-shrink-0">
                <a href="#" class="stretched-link" title="lorem ipsum">
                  <span class="icon icon-blue"><svg focusable="false"><title>Lorem ipsum</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>`
  : ''

const wrap = figma.code`
<div class="section-wrap">
  <div class="container">
    <div class="row">
      <div class="col-md-5 col-xxl-4">
        <div class="module-wrap pb-5 py-md-5">
          <div class="module">
            <div class="row">
              <div class="col-12">
                ${headingsCode}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-7 col-xxl-8">
        <div class="img-module">
          <div class="picture-wrap">
            <picture>
              <source media="(min-width: 992px)" srcset="https://picsum.photos/id/476/2000/470.webp" type="image/webp">
              <source media="(min-width: 768px)" srcset="https://picsum.photos/id/476/991/470.webp" type="image/webp">
              <source media="(max-width: 767px)" srcset="https://picsum.photos/id/476/768/220.webp" type="image/webp">
              <img loading="lazy" fetchpriority="high" src="https://picsum.photos/id/476/991/470.webp" class="" alt="Lorem ipsum">
            </picture>
          </div>
        </div>
      </div>${rackCode}
    </div>
  </div>
</div>`

// `is-carousel`: la forma a carosello del kit (vetrina `…-concept-photo-carousel`), con le
// slide dentro una `.swiper` e i controlli in `.swiper-wrap-controls`. Ridotta a una slide.
const carouselCode = figma.code`
<section id="intro-carousel" class="section section-module module-intro concept-photo swiper-container module-overlay" aria-roledescription="carousel" aria-label="Lorem ipsum" ${overlay}>
  <div class="swiper">
    <div class="swiper-wrapper">
      <div class="swiper-slide">${wrap}
      </div>
    </div>
  </div>
  <div class="swiper-wrap-controls">
    <div class="container">
      <div class="row">
        <div class="col-md-5 col-xxl-4">
          <div class="d-flex flex-column-reverse align-content-center flex-wrap flex-md-row justify-content-between row-gap-4 position-relative my-2 mt-md-n7 z-1">
            <div class="swiper-pagination"></div>
            <div class="swiper-action d-flex justify-content-between gap-2 w-100">
              <div class="d-flex swiper-autoplay-controls">
                <button class="swiper-btn swiper-btn-autoplay btn btn-cta btn-sm btn-tertiary" type="button">
                  <span class="d-none swiper-btn-play"><span class="icon"><svg focusable="false"><title>Play</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#056a-play-arrow-m" href="/dist/assets/core/images/iconset/sprite.svg#056a-play-arrow-m"></use></svg></span></span>
                  <span class="d-flex swiper-btn-pause"><span class="icon"><svg focusable="false"><title>Pausa</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#057a-pause-m" href="/dist/assets/core/images/iconset/sprite.svg#057a-pause-m"></use></svg></span></span>
                </button>
              </div>
              <div class="d-flex gap-2" role="region" aria-label="Controlli Carosello">
                <button class="swiper-btn swiper-btn-prev btn btn-cta btn-sm btn-primary-accent" aria-label="Slide precendente">
                  <span class="icon"><svg focusable="false"><title>Slide precendente</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001a-arrow-back-m" href="/dist/assets/core/images/iconset/sprite.svg#001a-arrow-back-m"></use></svg></span>
                </button>
                <button class="swiper-btn swiper-btn-next btn btn-cta btn-sm btn-primary-accent" aria-label="Slide successiva">
                  <span class="icon"><svg focusable="false"><title>Slide successiva</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`

export default {
  example: isCarousel
    ? carouselCode
    : figma.code`
<section class="section section-module module-intro concept-photo module-overlay" ${overlay}>${wrap}
</section>`,
  id: 'mod-intro-background',
  metadata: { nestable: false },
}
