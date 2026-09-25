// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=8172-123265
// source=html kit/docs/includes/code/code-html-ui-scrollablebutton-swiper.html (provino di docs/viewer/iframe-viewer.shtml); form=filters: html kit/dist/pages/comunicati.shtml:86-121
// component=comp-navigazione-rail
//
// Il rail di bottoni scorrevoli del kit (`section.swiper-scroll-buttons`, uno Swiper con i bottoni
// `btn-sm` nelle slide). Lo slot `row` sta nella `swiper-wrapper` e rende i suoi `.atom-button`;
// nel kit ognuno è dentro una `div.swiper-slide`. L'intestazione è un frame senza template:
// `content-heading separator` del kit coi testi dei layer `caption` e `title`.
// `form=filters` è la barra filtri di comunicati: `li` con `input.btn-check` + `label.btn.btn-secondary.btn-sm`,
// la prima con l'icona (`btn-icon`, «Filtri» con 042a). `form=swiper` è il provino dei bottoni scorrevoli.
import figma from 'figma'

const instance = figma.selectedInstance

// `overflow=true`: i bottoni sfondano e servono le frecce `swiper-btn-prev/next` del kit.
const overflow = instance.getEnum('overflow', { true: true, false: false })
const filtri = instance.getEnum('form', { filters: true, swiper: false })
const hasHeadings = instance.getBoolean('has-headings')
// `row` (SLOT) non si interpola intero (usciva come JSX): ogni bottone col suo template, in una `swiper-slide`.
const slot = instance.getSlot('row')
const buttons = slot
  ? slot.connectedInstances.map((b) => figma.code`
      <div class="swiper-slide">
        ${b.executeTemplate().example}
      </div>`.sections).flat()
  : ''
// Filtri: etichetta e icona di ogni bottone; il nome dello sprite si legge dal codice del bottone stesso.
const voci = slot
  ? slot.connectedInstances.map((b, i) => {
      const etichetta = b.getString('label')
      const codice = (b.executeTemplate().example as any[]).map((x) => (x && typeof x.code === 'string' ? x.code : '')).join('')
      const m = b.getBoolean('has-leading-icon') ? codice.match(/#(\d{3}[a-z]?-[\w-]+)/) : null
      const id = i === 0 ? 'btn-check' : `btn-check-${i}`
      return figma.code`
        <li>
          <input type="checkbox" class="btn-check" id="${id}" autocomplete="off">
          <label class="btn${m ? ' btn-icon' : ''} btn-secondary btn-sm" for="${id}">${m ? figma.code`<span class="icon">
              <svg focusable="false">
                <title>${etichetta}</title>
                <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#${m[1]}" href="/dist/assets/core/images/iconset/sprite.svg#${m[1]}"></use>
              </svg>
            </span>` : ''}${etichetta}</label>
        </li>`.sections
    }).flat()
  : ''
const cap = instance.findText('caption')
const caption = cap && cap.type === 'TEXT' ? cap.textContent : ''
const tit = instance.findText('title')
const title = tit && tit.type === 'TEXT' ? tit.textContent : ''

const barraFiltri = figma.code`<fieldset>
  <legend class="visually-hidden">Filtri di ricerca</legend>
  <div class="scroll-content-x mobile-hide-scroll">
    <ul class="list-unstyled gap-2 justify-content-start justify-content-md-center mb-0 pb-3">${voci}
    </ul>
  </div>
</fieldset>`

export default {
  example: filtri ? barraFiltri : figma.code`${hasHeadings ? figma.code`<div class="content-heading separator">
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
