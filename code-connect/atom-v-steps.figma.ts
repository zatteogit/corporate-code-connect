// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4838-141375
// source=html kit/docs/includes/code/code-html-ui-timeline.html + dist/includes/object/card-simple-evento-01.shtml
// component=.atom-v-steps
//
// Un `li.row` della `.timeline-tree`: due colonne `tl-left`/`tl-right`, la card evento in una e l'altra vuota
// (`h-position`). Il pallino e la linea (.atom-v-steps-indicator) sono pseudo-elementi del CSS, senza markup.
// La card evento del kit ha solo data, titolo e CTA («Salva in agenda», 013a-today-m, dal template del bottone).
import figma from 'figma'

const instance = figma.selectedInstance

const lato = instance.getEnum('h-position', { right: 'right', left: 'left' })
// `breakpoint` esclusa: non ha classe, `col-12 col-md-6` impila da sé sotto md.

const conData = instance.getBoolean('has-date')
const data = instance.getString('date')
const titolo = instance.getString('title')
const conCTA = instance.getBoolean('has-CTA')

const bottone = instance.findInstance('.atom-button')
const cta = bottone && bottone.type === 'INSTANCE' ? bottone.executeTemplate().example : ''

const card = figma.code`<div class="card h-100 shadow-none">
                <div class="card-body">${conData ? figma.code`
                    <div class="card-wrap">
                        <div class="mb-3">
                            <span class="card-date">${data}</span>
                        </div>
                    </div>` : ''}
                    <div class="card-wrap">
                        <h3 class="card-title h4 fw-medium">${titolo}</h3>
                    </div>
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
