// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4838-141375
// source=html kit/docs/includes/code/code-html-ui-timeline.html + dist/includes/object/card-simple-evento-01.shtml
// component=.atom-v-steps
//
// Un `li.row` della `.timeline-tree`: due colonne `tl-left`/`tl-right`, la card evento in una e l'altra vuota
// (`h-position`). Il pallino e la linea (.atom-v-steps-indicator) sono pseudo-elementi del CSS, senza markup.
// La card evento del kit non ha immagine né testo: `has-image` usa la `.picture-wrap` della card reattiva
// (card-simple-reactive-01) e `has-p` il suo `p.card-text`.
import figma from 'figma'

const instance = figma.selectedInstance

const lato = instance.getEnum('h-position', { right: 'right', left: 'left' })
// Il rapporto della foto non è una classe nel kit: cambia solo la misura del segnaposto picsum.
const misuraFoto = instance.getEnum('img-ratio', { '16:9': '636/358', '1:1': '636/636' })
// `breakpoint` esclusa: non ha classe, `col-12 col-md-6` impila da sé sotto md.

const conData = instance.getBoolean('has-date')
const data = instance.getString('date')
const titolo = instance.getString('title')
const conFoto = instance.getBoolean('has-image')
const conTesto = instance.getBoolean('has-p')
const testo = instance.getString('p')
const conCTA = instance.getBoolean('has-CTA')

const bottone = instance.findInstance('.atom-button')
const cta = bottone && bottone.type === 'INSTANCE' ? bottone.executeTemplate().example : ''

const card = figma.code`<div class="card h-100 shadow-none">${conFoto ? figma.code`
                <div class="picture-wrap">
                    <picture>
                        <img class="img-fluid" src="https://picsum.photos/id/109/${misuraFoto}" alt="lorem ipsum">
                    </picture>
                </div>` : ''}
                <div class="card-body">${conData ? figma.code`
                    <div class="card-wrap">
                        <div class="mb-3">
                            <span class="card-date">${data}</span>
                        </div>
                    </div>` : ''}
                    <div class="card-wrap">
                        <h3 class="card-title h4 fw-medium">${titolo}</h3>
                    </div>${conTesto ? figma.code`
                    <div class="card-wrap">
                        <p class="card-text">${testo}</p>
                    </div>` : ''}
                </div>${conCTA ? figma.code`
                <div class="card-footer">
                    <div class="card-wrap">
                        <div class="d-flex flex-column gap-2">
                            <div class="d-flex">
                                ${cta}
                            </div>
                        </div>
                    </div>
                </div>` : ''}
            </div>`

export default {
  example: figma.code`<li class="row">
    <div class="col-12 col-md-6 mb-4 tl-element tl-left">${lato === 'left' ? figma.code`
        ${card}` : ''}
    </div>
    <div class="col-12 col-md-6 mb-4 tl-element tl-right">${lato === 'right' ? figma.code`
        ${card}` : ''}
    </div>
</li>`,
  id: 'atom-v-steps',
  metadata: { nestable: true },
}
