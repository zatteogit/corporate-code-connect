// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4383-9046
// source=html kit/dist/includes/object/content-evidence-01.html (right-content=cards) e content-evidence-dark-01.html (right-content=image), nelle section di dist/pages/sub-sostenibilita.shtml e index.shtml
// component=mod-lancio
//
// Il `content-evidence` del kit: a sinistra intestazione, `.content.content-evidence` e CTA
// `btn-primary-accent`; a destra le card (`cards`) o la foto (`image`). Il fondo della section è
// una scelta di pagina (`bg-neutral` in sub-sostenibilita, `bg-primary` con `data-bs-theme="dark"`
// in index): il componente non ha fondo, e si scrive quello chiaro.
import figma from 'figma'

const instance = figma.selectedInstance

const rightContent = instance.getEnum('right-content', { cards: 'cards', image: 'image' })
// Nel kit la colonna col `content-evidence` va a fianco da md con le card, da lg con la foto.
const colClass = instance.getEnum('right-content', {
  cards: 'col-12 col-md-6',
  image: 'col-12 col-lg-6',
})
// Foto in linea (sotto lg, fra titolo e testo) e foto a lato (da lg): nel kit ci sono tutte e due,
// in Figma sono due booleane. Esistono solo nella variante `image`.
const hasImgInline = instance.getBoolean('has-img-inline')
const hasImgSide = instance.getBoolean('has-img-side')

// SLOT `cards`: le card della colonna destra (una per `col-12` nel kit).
const cards = instance.getSlot('cards')

const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// Il paragrafo (TEXT `p` senza proprietà). Il secondo `text` e il bottone «mostra altro» del
// `block-element` sono nascosti nel componente senza proprietà: non entrano nel markup.
const pLayer = instance.findText('p')
const paragraph = pLayer && pLayer.type === 'TEXT' ? pLayer.textContent : ''

// La CTA è l'`.atom-button` `primary-accent` (l'altro `.atom-button` è il «mostra altro» spento).
const ctas = instance.findLayers(
  (n) => n.type === 'INSTANCE' && n.name === '.atom-button' && n.getPropertyValue('type') === 'primary-accent',
)
const ctaCode = ctas.length > 0 && ctas[0].type === 'INSTANCE' ? ctas[0].executeTemplate().example : ''

const img = figma.code`<img class="img-fluid rounded-3" src="https://picsum.photos/id/212/696/358.webp" alt="...">`

const rightCode =
  rightContent === 'cards'
    ? figma.code`
      <div class="col-12 col-md-6 d-flex flex-column justify-content-center">
        <div class="row g-4">
          <!-- ogni card dello slot va in un <div class="col-12"> -->
          ${cards}
        </div>
      </div>`
    : hasImgSide
      ? figma.code`
      <div class="col-12 col-lg-6 d-none d-lg-flex flex-column justify-content-center">
        <div class="d-flex align-items-center h-100">
          ${img}
        </div>
      </div>`
      : ''

export default {
  example: figma.code`
<section class="section section-bg section-spit bg-neutral">
  <div class="section-wrap">
    <div class="container">
      <div class="row g-4">
        <div class="${colClass} d-flex flex-column justify-content-center">
          <div class="row g-4">
            <div class="col-12">
              ${headingCode}
            </div>${rightContent === 'image' && hasImgInline ? figma.code`
            <div class="col-12 d-lg-none">
              ${img}
            </div>` : ''}
            <div class="col-12">
              <div class="content content-evidence">
                <p>${paragraph}</p>
              </div>
            </div>
            <div class="col-12">
              <div class="btn-container">${ctaCode}</div>
            </div>
          </div>
        </div>${rightCode}
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-lancio',
  metadata: { nestable: false },
}
