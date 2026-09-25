// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4366-187632
// source=html kit/dist/pages/foglia-educazione-finanziaria.shtml (fascia «I lorem ipsum TG»: `.card-set.same-height` > `.row.g-4.row-cols-*`)
// component=mod-cardset-rows
//
// La griglia di card del kit: intestazione in `col-12`, card in una `.row g-4 row-cols-1
// row-cols-md-2` dentro `.card-set.same-height`, CTA in un `.btn-container`. Le righe di Figma
// (frame `wrap` dentro lo slot `rows`) sono solo impaginazione: nel kit le card sono `col` in fila.
// Il kit mette due card per riga da md; Figma ne disegna tre, e `row-cols-lg-3` (utility del
// `core.css`) è l'unica aggiunta al markup della pagina.
import figma from 'figma'

const instance = figma.selectedInstance

const hasHeadings = instance.getBoolean('has-headings')
const hasBottomRow = instance.getBoolean('has-bottom-row')
// `Property 1` ha un'opzione sola (`rows`): nessuna classe da scrivere.

// SLOT `rows`: le card della griglia, ognuna nel suo `div.col`. Nello slot stanno dentro i frame `wrap`
// (righe di impaginazione), quindi non sono istanze dirette: si prendono le card connesse del modulo.
const rows = instance
  .findConnectedInstances((n) => /^comp-card-/.test(n.codeConnectId() || ''))
  .map((c) => (c.type === 'INSTANCE' ? figma.code`
            <div class="col">
              ${c.executeTemplate().example}
            </div>`.sections : []))
  .flat()

const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// Riga sotto: `.atom-card-carousel-controls` non ha un template; se mostra solo la CTA è il
// `.btn-container` del kit, se mostra anche pallini o frecce è la riga dei controlli Swiper.
const controls = instance.findInstance('.atom-card-carousel-controls')
let hasCta = false
let hasArrows = false
let showDots = false
let ctaCode: any = ''
if (controls && controls.type === 'INSTANCE') {
  hasCta = controls.getEnum('has-CTA', { true: true, false: false }) === true
  hasArrows = controls.getEnum('has-carousel-controls', { true: true, false: false }) === true
  showDots = controls.getBoolean('show-dots')
  const cta = controls.findInstance('.atom-button')
  if (cta && cta.type === 'INSTANCE') ctaCode = cta.executeTemplate().example
}

const arrowsCode = hasArrows
  ? figma.code`
          <div class="swiper-action d-flex justify-content-end gap-2">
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

const bottomCode =
  hasArrows || showDots
    ? figma.code`
        <div class="col-12">
          <div class="d-flex flex-column-reverse align-content-center flex-wrap flex-md-row justify-content-between row-gap-4 position-relative">
            ${showDots ? figma.code`<div class="swiper-pagination"></div>` : ''}
            ${hasCta ? figma.code`<div class="swiper-action d-flex justify-content-center">${ctaCode}</div>` : ''}${arrowsCode}
          </div>
        </div>`
    : hasCta
      ? figma.code`
        <div class="col-12">
          <div class="btn-container">${ctaCode}</div>
        </div>`
      : ''

export default {
  example: figma.code`
<section class="section">
  <div class="section-wrap">
    <div class="container">
      <div class="row g-4">
        ${hasHeadings ? figma.code`<div class="col-12">${headingCode}</div>` : ''}
        <div class="col-12 card-set same-height">
          <div class="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3">${rows}
          </div>
        </div>${hasBottomRow ? bottomCode : ''}
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-cardset-rows',
  metadata: { nestable: false },
}
