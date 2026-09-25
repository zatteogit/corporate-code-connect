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

// SLOT `cards`: le card della colonna destra, ognuna nel suo `div.col-12` come nel kit (lo slot interpolato
// intero usciva come un `<div>` JSX).
const slotCards = instance.getSlot('cards')
const cards = slotCards
  ? slotCards.connectedInstances
      .map((c) => figma.code`
          <div class="col-12">
            ${c.executeTemplate().example}
          </div>`.sections)
      .flat()
  : ''

const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// I paragrafi sono TEXT `p` senza proprietà. Il blocco «mostra altro» è quello della vetrina
// (code-html-ui-content-evidence-case-01.html:21-33): `show-more` accende il secondo paragrafo, che nel kit è
// il `div.collapse` (`show` quando è aperto), e `has-more` il bottone `btn-link` che lo apre e chiude.
const hasMore = instance.getBoolean('has-more')
const showMore = instance.getBoolean('show-more')
const paragrafi = instance.findLayers((n) => n.type === 'TEXT' && n.name === 'p')
const paragraph = paragrafi[0] && paragrafi[0].type === 'TEXT' ? paragrafi[0].textContent : ''
const altro =
  paragrafi[1] && paragrafi[1].type === 'TEXT'
    ? paragrafi[1].textContent
    : 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam quia autem, expedita quod magnam iusto possimus in mollitia, tempore ipsam, placeat eum unde harum repudiandae eaque aspernatur saepe. Ex, unde!'
const bottoneAltro = instance
  .findLayers((n) => n.type === 'INSTANCE' && n.name === '.atom-button' && n.getPropertyValue('type') === 'link')[0]
const etichettaAltro =
  bottoneAltro && bottoneAltro.type === 'INSTANCE' ? bottoneAltro.getString('label') : 'mostra altro'
const bloccoAltro = figma.code`${hasMore || showMore ? figma.code`
                <div class="collapse${showMore ? ' show' : ''}" id="collapse-content">
                  <p>${altro}</p>
                </div>` : ''}${hasMore ? figma.code`
                <div class="btn-container mt-3 mt-lg-4">
                  <button type="button" class="btn btn-sm btn-icon btn-link${showMore ? '' : ' collapsed'}" data-bs-toggle="collapse" data-bs-target="#collapse-content" aria-expanded="${showMore ? 'true' : 'false'}" aria-controls="collapse-content">
                    <span class="icon">
                      <svg focusable="false">
                        <title>Lorem ipsum</title>
                        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m" href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m"></use>
                      </svg>
                    </span>${etichettaAltro}
                  </button>
                </div>` : ''}`

// La CTA è l'`.atom-button` `primary-accent` (l'altro `.atom-button`, `link`, è il «mostra altro»).
const ctas = instance.findLayers(
  (n) => n.type === 'INSTANCE' && n.name === '.atom-button' && n.getPropertyValue('type') === 'primary-accent',
)
const ctaCode = ctas.length > 0 && ctas[0].type === 'INSTANCE' ? ctas[0].executeTemplate().example : ''

const img = figma.code`<img class="img-fluid rounded-3" src="https://picsum.photos/id/212/696/358.webp" alt="...">`

const rightCode =
  rightContent === 'cards'
    ? figma.code`
      <div class="col-12 col-md-6 d-flex flex-column justify-content-center">
        <div class="row g-4">${cards}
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
                <p>${paragraph}</p>${bloccoAltro}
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
