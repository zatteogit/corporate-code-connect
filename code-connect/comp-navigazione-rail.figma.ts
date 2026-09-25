// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=8172-123265
// source=html kit/docs/includes/code/code-html-ui-scrollablebutton-swiper.html (provino di docs/viewer/iframe-viewer.shtml)
// component=comp-navigazione-rail
//
// Il rail di bottoni scorrevoli del kit (`section.swiper-scroll-buttons`, uno Swiper con i bottoni
// `btn-sm` nelle slide). Lo slot `row` sta nella `swiper-wrapper` e rende i suoi `.atom-button`;
// nel kit ognuno è dentro una `div.swiper-slide`. L'intestazione è un frame senza template:
// `content-heading separator` del kit coi testi dei layer `caption` e `title`.
import figma from 'figma'

const instance = figma.selectedInstance

// `overflow=true`: i bottoni sfondano e servono le frecce `swiper-btn-prev/next` del kit.
const overflow = instance.getEnum('overflow', { true: true, false: false })
const hasHeadings = instance.getBoolean('has-headings')
// `row` (SLOT) non si interpola intero (usciva come JSX): ogni bottone col suo template, in una `swiper-slide`.
const slot = instance.getSlot('row')
const buttons = slot
  ? slot.connectedInstances.map((b) => figma.code`
      <div class="swiper-slide">
        ${b.executeTemplate().example}
      </div>`.sections).flat()
  : ''
const cap = instance.findText('caption')
const caption = cap && cap.type === 'TEXT' ? cap.textContent : ''
const tit = instance.findText('title')
const title = tit && tit.type === 'TEXT' ? tit.textContent : ''

export default {
  example: figma.code`${hasHeadings ? figma.code`<div class="content-heading separator">
  <span class="caption">${caption}</span>
  <h2 class="heading fw-medium">${title}</h2>
</div>` : ''}
<section class="swiper-container position-relative swiper-scroll-buttons" aria-roledescription="carousel" aria-label="${title}">
  <div class="swiper button-set">
    <div class="swiper-wrapper">${buttons}
    </div>
  </div>
  ${overflow ? figma.code`<div class="d-flex flex-column-reverse align-content-center flex-wrap flex-md-row justify-content-between row-gap-4">
    <div class="swiper-action d-flex justify-content-between gap-2">
      <div class="d-flex gap-2" role="region" aria-label="Controlli Carosello">
        <button class="swiper-btn swiper-btn-prev btn btn-cta btn-primary-accent" aria-label="Slide precendente">
          <span class="icon">
            <svg focusable="false">
              <title>Slide precendente</title>
              <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m" href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m"></use>
            </svg>
          </span>
        </button>
        <button class="swiper-btn swiper-btn-next btn btn-cta btn-primary-accent" aria-label="Slide successiva">
          <span class="icon">
            <svg focusable="false">
              <title>Slide successiva</title>
              <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008a-navigate-next-m" href="/dist/assets/core/images/iconset/sprite.svg#008a-navigate-next-m"></use>
            </svg>
          </span>
        </button>
      </div>
    </div>
  </div>` : ''}
</section>`,
  id: 'comp-navigazione-rail',
  metadata: { nestable: true },
}
