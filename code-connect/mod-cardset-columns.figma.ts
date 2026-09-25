// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4485-10327
// source=html kit/dist/pages/foglia-educazione-finanziaria.shtml + foglia-manager.shtml (`.row g-4` con `col col-12 col-lg-4`); nessuna pagina del kit ha colonne di card con un titolo ciascuna
// component=mod-cardset-columns
//
// Il kit non ha questo modulo come blocco: lo si compone con la griglia del kit — intestazione
// di fascia in `col-12`, poi una colonna `col-12 col-lg-4` per slot, con la sua intestazione
// (`comp-intestazione-fascia` type=mini, h3) e le card impilate in una `.row g-4`.
import figma from 'figma'

const instance = figma.selectedInstance

const hasHeadings = instance.getBoolean('has-headings')
const hasBottomRow = instance.getBoolean('has-bottom-row')
// `Property 1` ha un'opzione sola (`columns`): nessuna classe da scrivere.
// La fascia grigia (`bg-wrap` › `.atom-cardset-bg`) è la traccia dei caroselli: una griglia del
// kit non la porta, quindi non entra nel markup.

// SLOT delle quattro colonne. La quarta nel componente è spenta (frame nascosto senza proprietà).
// Ogni card dello slot va nel suo `div.col-12` (lo slot interpolato intero usciva come un `<div>` JSX).
function colonna(nome: string) {
  const slot = instance.getSlot(nome)
  return slot
    ? slot.connectedInstances
        .map((c) => figma.code`
            <div class="col-12">
              ${c.executeTemplate().example}
            </div>`.sections)
        .flat()
    : ''
}
const col1 = colonna('column')
const col2 = colonna('2nd column')
const col3 = colonna('3rd column')
const col4 = colonna('4th column')

// Intestazioni: quella di fascia (type=tabs/full, h2) e quelle di colonna (type=mini, h3). Si
// distinguono per variante, non per posizione, perché `has-headings` spegne la prima.
const headings = instance.findLayers(
  (n) => n.type === 'INSTANCE' && n.name === 'comp-intestazione-fascia',
)
let top: any = ''
const minis: any[] = []
for (const h of headings) {
  if (h.type !== 'INSTANCE') continue
  if (h.getPropertyValue('type') === 'mini') minis.push(h.executeTemplate().example)
  else if (top === '') top = h.executeTemplate().example
}
const head1 = minis.length > 0 ? minis[0] : ''
const head2 = minis.length > 1 ? minis[1] : ''
const head3 = minis.length > 2 ? minis[2] : ''
const head4 = minis.length > 3 ? minis[3] : ''
// La quarta colonna si scrive solo se la sua intestazione è visibile nell'istanza.
const hasCol4 = minis.length > 3
const colClass = hasCol4 ? 'col-12 col-lg-3' : 'col-12 col-lg-4'

// Riga sotto: `.atom-card-carousel-controls` non ha un template; se mostra solo la CTA è il
// `.btn-container` del kit, se mostra anche pallini o frecce è la riga dei controlli Swiper.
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
        ${hasHeadings ? figma.code`<div class="col-12">${top}</div>` : ''}
        <div class="${colClass}">
          ${head1}
          <div class="row g-4">${col1}
          </div>
        </div>
        <div class="${colClass}">
          ${head2}
          <div class="row g-4">${col2}
          </div>
        </div>
        <div class="${colClass}">
          ${head3}
          <div class="row g-4">${col3}
          </div>
        </div>${hasCol4 ? figma.code`
        <div class="${colClass}">
          ${head4}
          <div class="row g-4">${col4}
          </div>
        </div>` : ''}${hasBottomRow ? bottomCode : ''}
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-cardset-columns',
  metadata: { nestable: false },
}
