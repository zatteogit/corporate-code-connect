// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7654-128781
// source=html kit/dist/includes/object/card-download-01.shtml (anche docs/includes/code/code-html-ui-card-simple-download.html)
// component=comp-card-link
//
// È la card download del kit: titolo `h3.card-title.h4` e `.card-footer` con il link a sinistra e il peso del
// file a destra (`d-flex … justify-content-between`), qui le due colonne-slot `column-1` e `column-2`.
// La colonna 1 porta i bottoni (uno per uno, con il loro template); la colonna 2 nei telai è un TEXT `size`,
// che diventa lo `span.text-secondary.fw-semibold` del kit; se lo slot porta invece istanze connesse, escono quelle.
import figma from 'figma'

const instance = figma.selectedInstance

// `variant` ha la sola opzione `Default`: nessuna classe.
const variant = instance.getEnum('variant', { Default: '' })

const has1stCol = instance.getBoolean('has-1st-col')
const has2ndCol = instance.getBoolean('has-2nd-col')
const column1 = instance.getSlot('column-1')
const column2 = instance.getSlot('column-2')

const t = instance.findText('title')
const title = t && t.type === 'TEXT' ? t.textContent : ''

const bottoni = column1 ? column1.connectedInstances.map((b) => b.executeTemplate().example).flat() : ''

const peso = instance.findText('size')
const altri = column2 ? column2.connectedInstances.map((b) => b.executeTemplate().example).flat() : []
const colonna2 =
  peso && peso.type === 'TEXT'
    ? figma.code`<span class="text-secondary fw-semibold">${peso.textContent}</span>`
    : altri

export default {
  example: figma.code`<div class="card${variant}">
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium">${title}</h3>
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <div class="d-flex flex-column gap-2">
                <div class="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                    ${has1stCol ? bottoni : ''}
                    ${has2ndCol ? colonna2 : ''}
                </div>
            </div>
        </div>
    </div>
</div>`,
  id: 'comp-card-link',
  metadata: { nestable: true },
}
