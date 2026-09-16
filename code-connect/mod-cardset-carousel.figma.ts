// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4486-17502
// source=html kit/docs/ui-carousel.shtml
// component=mod-cardset-carousel
import figma from 'figma'

const instance = figma.selectedInstance
const showDots = instance.getBoolean('show-dots')
const hasCTA = instance.getBoolean('has-CTA')

export default {
  example: figma.code`
    <section className="mod-cardset-carousel py-4">
      <div className="container">
        <div className="swiper carousel-container">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="card">
                <div className="card-body">
                  <h3 className="card-title">Elemento Carosello 1</h3>
                  <p className="card-text">Descrizione dell'elemento nel carosello.</p>
                  ${hasCTA ? figma.code`<a href="#" className="btn btn-secondary">Azione</a>` : ''}
                </div>
              </div>
            </div>
          </div>
          ${showDots ? figma.code`<div className="swiper-pagination"></div>` : ''}
        </div>
      </div>
    </section>
  `,
  imports: ['import { CardsetCarousel } from "corporate-ui"'],
  id: 'mod-cardset-carousel',
  metadata: {
    nestable: true,
  },
}
