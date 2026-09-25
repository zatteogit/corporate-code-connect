// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4829-123025
// source=html kit/docs/includes/code/code-html-ui-carousel-swiper-gallery.html (`.swiper-thumbs`)
// component=.atom-thumbnail
//
// La miniatura della gallery è una `.swiper-slide` della `.swiper-thumbs`. `state=active` è la classe
// `swiper-slide-thumb-active` che il modulo thumbs di Swiper mette sulla slide corrente (regola in
// swiper-corporate.css); `hover` è la pseudo-classe `:hover`, senza classe.
import figma from 'figma'

const instance = figma.selectedInstance

const state = instance.getEnum('state', { active: ' swiper-slide-thumb-active', hover: '', default: '' })

export default {
  example: figma.code`<div class="swiper-slide${state}">
    <div class="ratio ratio-16x9 rounded-3 bg-neutral">
        <div class="d-flex align-items-center justify-content-center rounded-3 overflow-hidden">
            <img src="https://picsum.photos/id/1/220/120" class="rounded-3 w-100 h-100 object-fit-cover"/>
        </div>
    </div>
</div>`,
  id: 'atom-thumbnail',
  metadata: { nestable: true },
}
