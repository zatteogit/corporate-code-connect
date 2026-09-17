// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=8172-123265
// source=html kit/docs/includes/code/code-html-ui-scrollablebutton-swiper.html
// component=comp-navigazione-rail
//
// Riscritto il 17/09 sul markup del kit. Prima generava `nav-rail`,
// `btn-outline-secondary` e `me-2` — tre classi che nel kit non esistono — e importava
// da un pacchetto `corporate-ui` inesistente. Il rail del kit è uno Swiper con le chip
// dentro le slide, e la chip è il bottone standard a `sm`.
import figma from 'figma'

const instance = figma.selectedInstance

// `overflow` in Figma dice se le chip sfondano il contenitore: nel kit è lo Swiper a
// gestirlo, quindi il markup è lo stesso e cambia solo la presenza dei controlli.
const overflow = instance.getEnum('overflow', { true: true, false: false })

export default {
  example: figma.code`
    <section class="swiper-container position-relative swiper-scroll-buttons"
             aria-roledescription="carousel" aria-label="Lorem ipsum">
      <div class="swiper button-set">
        <div class="swiper-wrapper">
          <div class="swiper-slide"><a href="#" title="Lorem ipsum" class="btn btn-sm btn-secondary">chip</a></div>
          <div class="swiper-slide"><button type="button" class="btn btn-sm btn-secondary">chip</button></div>
        </div>
      </div>
      ${overflow ? '<div class="swiper-button-prev"></div><div class="swiper-button-next"></div>' : ''}
    </section>
  `,
  id: 'comp-navigazione-rail',
  metadata: {
    nestable: true,
  },
}
