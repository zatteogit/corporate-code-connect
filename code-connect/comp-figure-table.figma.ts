// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17910-48833
// source=html kit/docs/includes/code/code-html-ui-tabelle.html (Tabella 02; vetrina: docs/ui-tabelle.shtml)
// component=comp-figure-table
//
// La `figure.figure-table` del kit: `figcaption`, `p.figure-description`, `.table-wrap.table-responsive` con la
// tabella, la nota `.figure-extra.figure-extra-bordered` e le note a piè `.figure-extra > ul`. Lo slot `table`
// contiene un mod-tabella: se c'è se ne prendono le righe (slot `rows`) e il `table` si scrive qui, perché il
// wrapper `.table-responsive` deve portare `table-overflow-end`; altrimenti si rende lo slot com'è.
// Le righe dei telai vengono dalle main dedicate (atom-table-{heading,row}-{cda,comunicati}): l'intestazione va
// nel `thead`, le altre nel `tbody`. Le due tabelle del kit non hanno lo stesso markup, e Figma non ha una
// proprietà che lo dica: lo si ricava dalla main delle righe. Il CdA di foglia-customerexp ha `table-hover` sul
// wrapper, gli `aria-*` sul `table`, `tbody-light` e note `fs-extrasmall`; la tabella di foglia-comunicati ha
// `table table-hover table-bordered`, `tbody` nudo e note `list-unstyled fs-small`. Le note a piè sono i TEXT
// `li` dello slot `footnotes`, ognuno un `li`.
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
// `footnotes` (SLOT) non si interpola intero (usciva come `<p>` in un `<div>`): se ne leggono i TEXT `li`.
const noteAPie = instance
  .findLayers((l) => l.type === 'TEXT' && l.name === 'li')
  .map((t) => (t.type === 'TEXT' ? figma.code`
            <li>${t.textContent}</li>`.sections : []))
  .flat()
const tabella = instance.getSlot('table')

// `rows` è lo slot del mod-tabella annidato, non di questo componente.
const SLOT_RIGHE = 'rows'
const modTabella = tabella && tabella.connectedInstances[0]
const slotRighe = modTabella && modTabella.type === 'INSTANCE' ? modTabella.getSlot(SLOT_RIGHE) : undefined
const righe = slotRighe ? slotRighe.connectedInstances : []
const eIntestazione = (r: (typeof righe)[number]) => /^atom-table-heading/.test(r.codeConnectId() || '')
const thead = righe
  .filter((r) => eIntestazione(r))
  .map((r) => figma.code`
            ${r.executeTemplate().example}`.sections)
  .flat()
const tbody = righe
  .filter((r) => !eIntestazione(r))
  .map((r) => figma.code`
                ${r.executeTemplate().example}`.sections)
  .flat()
const comunicati = righe.some((r) => /-comunicati$/.test(r.codeConnectId() || ''))
const tbodyClass = comunicati ? '' : ' class="tbody-light"'
const noteClass = comunicati ? 'list-unstyled fs-small' : 'fs-extrasmall list-unstyled'

export default {
  example: figma.code`<figure class="figure-table figure-table-bordered">${conCaption ? figma.code`
    <figcaption id="fig-cap-01">${caption}</figcaption>` : ''}${conDescrizione ? figma.code`
    <p class="figure-description" id="fig-desc-01">${descrizione}</p>` : ''}
    <div class="table-wrap table-responsive${comunicati ? '' : ' table-hover'}${scorre ? ' table-overflow-end' : ''}">${righe.length ? figma.code`
        ${comunicati
          ? figma.code`<table class="table table-hover table-bordered">`
          : figma.code`<table aria-labelledby="fig-cap-01" aria-describedby="fig-desc-01" class="table table-bordered">`}${thead}
            <tbody${tbodyClass}>${tbody}
            </tbody>
        </table>` : figma.code`
        ${tabella}`}
    </div>${conNota ? figma.code`
    <div class="figure-extra figure-extra-bordered">
        <p>${nota}</p>
    </div>` : ''}${conNoteAPie ? figma.code`
    <div class="figure-extra">
        <ul class="${noteClass}">${noteAPie}
        </ul>
    </div>` : ''}
</figure>`,
  id: 'comp-figure-table',
  metadata: { nestable: true },
}
