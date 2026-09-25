// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-15808
// source=html kit/dist/pages/sub-investitori.shtml (fascia «Calendario Finanziario»; vetrina: docs/includes/code/code-html-ui-timeline.html)
// component=mod-v-steps
//
// La fascia timeline di `sub-investitori`: `.content-heading` (l'istanza comp-intestazione-fascia), poi
// `.timeline > ul.timeline-tree` nella `col-12 col-xl-10 offset-xl-1`; i `li.row` vengono dallo slot `steps`
// (.atom-v-steps). La CTA sotto la timeline il kit non ce l'ha: si usa il `.btn-container-center` della vetrina.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` esclusa: ha la sola opzione `Default`, nessuna classe.

// Lo slot `steps` si scrive passo per passo col template di `.atom-v-steps`, così i `li` stanno direttamente
// nella `ul` (interpolato intero usciva dentro un `<div>` JSX).
const slotPassi = instance.getSlot('steps')
const passi = slotPassi
  ? slotPassi.connectedInstances.map((p) => figma.code`
                            ${p.executeTemplate().example}`.sections).flat()
  : ''
const conCTA = instance.getBoolean('has-CTA')

const fascia = instance.findInstance('comp-intestazione-fascia')
const intestazione = fascia && fascia.type === 'INSTANCE' ? fascia.executeTemplate().example : ''
const bottone = instance.findInstance('.atom-button')
const cta = bottone && bottone.type === 'INSTANCE' ? bottone.executeTemplate().example : ''

export default {
  example: figma.code`<section class="section">
    <div class="section-wrap">
        <div class="container">
            <div class="row g-4">
                <div class="col-12">
                    ${intestazione}
                </div>
                <div class="col-12 col-xl-10 offset-xl-1">
                    <div class="timeline mt-3 mt-xl-4">
                        <ul class="timeline-tree">${passi}
                        </ul>
                    </div>
                </div>${conCTA ? figma.code`
                <div class="col-12">
                    <div class="btn-container btn-container-center">
                        ${cta}
                    </div>
                </div>` : ''}
            </div>
        </div>
    </div>
</section>`,
  id: 'mod-v-steps',
  metadata: { nestable: false },
}
