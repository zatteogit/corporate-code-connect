// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17383-2132
// source=html kit/dist/includes/object/carousel-swiper-04a.html (anche 04b; pagine index e sub-investitori)
// component=mod-swiper-slide-grid
//
// Una slide del carosello 04: `.swiper-slide > .row.g-4` con tre card evento, `col-12 col-xxl-6`
// · `col-12 col-xxl-6` · `col-12`. Non è il 06 (quello usa `grid.rows` di Swiper e le card-icon):
// qui la griglia è markup. Va nello slot `cards` di `mod-cardset-carousel` (varianti `track-over`),
// per questo è `nestable` anche se è un `mod-`: il carosello deve poterla scrivere in linea.
import figma from 'figma'

const instance = figma.selectedInstance

// `breakpoint` (xs · xxl) sceglie la disposizione in Figma; nel kit la fanno le classi
// `col-xxl-6`, che sono le stesse a ogni larghezza: nessun valore da scrivere.
instance.getEnum('breakpoint', { xs: '', xxl: '' })

// Le tre card sono istanze dirette (non uno slot): si prendono in ordine e si scrive il loro template.
const cards = instance.findLayers((n) => n.type === 'INSTANCE' && n.name === 'comp-card-simple-text')
const c1 = cards.length > 0 && cards[0].type === 'INSTANCE' ? cards[0].executeTemplate().example : ''
const c2 = cards.length > 1 && cards[1].type === 'INSTANCE' ? cards[1].executeTemplate().example : ''
const c3 = cards.length > 2 && cards[2].type === 'INSTANCE' ? cards[2].executeTemplate().example : ''

export default {
  example: figma.code`
<div class="swiper-slide">
  <div class="row g-4">
    <div class="col-12 col-xxl-6">${c1}</div>
    <div class="col-12 col-xxl-6">${c2}</div>
    <div class="col-12">${c3}</div>
  </div>
</div>`,
  id: 'mod-swiper-slide-grid',
  metadata: { nestable: true },
}
