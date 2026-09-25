// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17910-48833
// source=html kit/docs/includes/code/code-html-ui-tabelle.html (Tabella 02; vetrina: docs/ui-tabelle.shtml)
// component=comp-figure-table
//
// La `figure.figure-table` del kit: `figcaption`, `p.figure-description`, `.table-wrap.table-responsive` con la
// tabella, la nota `.figure-extra.figure-extra-bordered` e le note a piè `.figure-extra > ul`. Lo slot `table`
// contiene un mod-tabella: se c'è se ne prendono le righe (slot `rows`) e il `table` si scrive qui, perché il
// wrapper `.table-responsive` deve portare `table-overflow-end`; altrimenti si rende lo slot com'è.
import figma from 'figma'

const instance = figma.selectedInstance

const conCaption = instance.getBoolean('has-caption')
const caption = instance.getString('caption')
const conDescrizione = instance.getBoolean('has-description')
const descrizione = instance.getString('description')
// `is-scrolling` è la classe che il JS del kit (`tableIndicators()`) aggiunge quando la tabella scorre.
const scorre = instance.getBoolean('is-scrolling')
const conNota = instance.getBoolean('has-note')
const nota = instance.getString('note')
const conNoteAPie = instance.getBoolean('has-footnotes')
const noteAPie = instance.getSlot('footnotes')
const tabella = instance.getSlot('table')

// `rows` è lo slot del mod-tabella annidato, non di questo componente.
const SLOT_RIGHE = 'rows'
const modTabella = tabella && tabella.connectedInstances[0]
const righe = modTabella && modTabella.type === 'INSTANCE' ? modTabella.getSlot(SLOT_RIGHE) : undefined

export default {
  example: figma.code`<figure class="figure-table figure-table-bordered">${conCaption ? figma.code`
    <figcaption id="fig-cap-01">${caption}</figcaption>` : ''}${conDescrizione ? figma.code`
    <p class="figure-description" id="fig-desc-01">${descrizione}</p>` : ''}
    <div class="table-wrap table-responsive table-hover${scorre ? ' table-overflow-end' : ''}">${righe ? figma.code`
        <table aria-labelledby="fig-cap-01" aria-describedby="fig-desc-01" class="table table-bordered">
            ${righe}
        </table>` : figma.code`
        ${tabella}`}
    </div>${conNota ? figma.code`
    <div class="figure-extra figure-extra-bordered">
        <p>${nota}</p>
    </div>` : ''}${conNoteAPie ? figma.code`
    <div class="figure-extra">
        <ul class="fs-extrasmall list-unstyled">
            ${noteAPie}
        </ul>
    </div>` : ''}
</figure>`,
  id: 'comp-figure-table',
  metadata: { nestable: true },
}
