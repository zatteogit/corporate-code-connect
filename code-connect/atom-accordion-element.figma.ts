// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186748
// source=html kit/docs/includes/code/code-html-ui-accordion.html (vetrina: docs/ui-accordion.shtml)
// component=.atom-accordion-element
//
// Una voce `.accordion-item` del kit. `status=open` è il bottone senza `collapsed` con `aria-expanded="true"`
// e il pannello `collapse show`; `closed` il contrario. L'etichetta è il TEXT del `label` (senza proprietà);
// l'icona +/− è il `::after` di `.accordion-button`, senza markup. Il corpo viene dallo slot `content`: i TEXT
// `p` diventano i `p` del `.content`, i bottoni escono col loro template. L'id del pannello si ricava
// dall'etichetta, perché in un `.accordion` ogni voce deve avere il suo; `data-bs-parent` è l'id che scrive
// mod-accordion.
import figma from 'figma'

const instance = figma.selectedInstance

const aperta = instance.getEnum('status', { closed: false, open: true })

const etichette = instance.findLayers((l) => l.type === 'TEXT' && l.name !== 'p')
const label = etichette[0] && etichette[0].type === 'TEXT' ? etichette[0].textContent : ''
const id =
  'collapse-' +
  (label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'voce')

// SLOT `content`: i paragrafi (TEXT `p`) e i bottoni connessi. Da chiusa il pannello in Figma non c'è: resta il
// paragrafo segnaposto della vetrina, perché nel kit il corpo sta nel DOM anche a voce chiusa.
const testi = instance
  .findLayers((l) => l.type === 'TEXT' && l.name === 'p')
  .map((t) => (t.type === 'TEXT' ? figma.code`
          <p>${t.textContent}</p>`.sections : []))
  .flat()
const paragrafi = testi.length
  ? testi
  : figma.code`
          <p><strong>Lorem ipsum, dolor sit amet</strong> consectetur adipisicing elit.</p>`
const slot = instance.getSlot('content')
const bottoni = slot
  ? slot.connectedInstances.map((b) => figma.code`
        ${b.executeTemplate().example}`.sections).flat()
  : ''

export default {
  example: figma.code`<div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button${aperta ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}" aria-expanded="${aperta ? 'true' : 'false'}" aria-controls="${id}">
        ${label}
      </button>
    </h2>
    <div id="${id}" class="accordion-collapse collapse${aperta ? ' show' : ''}" data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <div class="content">${paragrafi}
        </div>${bottoni}
      </div>
    </div>
  </div>`,
  id: 'atom-accordion-element',
  metadata: { nestable: true },
}
