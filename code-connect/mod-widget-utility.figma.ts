// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-75748
// source=html kit/docs/includes/code/code-html-ui-contextual-object-content.html + code-html-ui-contextual-object-share.html
// component=mod-widget-utility
//
// Nessun blocco del kit ha insieme testo e bottoni: è la composizione di due `.contextual-object` nella stessa
// `.contextual-wrap` — quello di contenuto (`span.caption` + `.content.fs-base > p`) e la `.contextual-share` con
// i due `btn-link`. L'ordine è quello delle pagine (share prima, poi il contenuto: `flex-lg-column-reverse`).
// I due testi sono layer `title` senza proprietà, nell'ordine caption → p.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` esclusa: ha la sola opzione `Default`, nessuna classe.
const conCaption = instance.getBoolean('has-caption')
const conTesto = instance.getBoolean('has-p')

const testi = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'title')
const t0 = testi[0]
const t1 = testi.length > 1 ? testi[1] : testi[0]
const caption = conCaption && t0 && t0.type === 'TEXT' ? t0.textContent : ''
const testo = conTesto && t1 && t1.type === 'TEXT' ? t1.textContent : ''

const bottoni = instance.findLayers((l) => l.type === 'INSTANCE' && l.name === '.atom-button')
const b0 = bottoni[0]
const b1 = bottoni[1]
const bottone0 = b0 && b0.type === 'INSTANCE' ? b0.executeTemplate().example : ''
const bottone1 = b1 && b1.type === 'INSTANCE' ? b1.executeTemplate().example : ''

export default {
  example: figma.code`<div class="contextual-wrap d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4">
    <div class="contextual-object contextual-share">
        <p class="mb-md-4 border-bottom">
            ${bottone0}
            ${bottone1}
        </p>
    </div>
    <div class="contextual-object">
        <div class="d-flex flex-column gap-3">${conCaption ? figma.code`
            <div class="content">
                <span class="caption">${caption}</span>
            </div>` : ''}${conTesto ? figma.code`
            <div class="content fs-base">
                <p>${testo}</p>
            </div>` : ''}
        </div>
    </div>
</div>`,
  id: 'mod-widget-utility',
  metadata: { nestable: false },
}
