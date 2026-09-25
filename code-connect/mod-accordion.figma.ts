// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-56851
// source=html kit/docs/includes/code/code-html-ui-accordion.html (vetrina: docs/ui-accordion.shtml; nessuna pagina del kit lo usa)
// component=mod-accordion
//
// Il contenitore `.accordion` del kit; gli `.accordion-item` sono il contenuto dello slot
// `section` (istanze di `.atom-accordion-element`, una per voce: `status=open` è la voce con
// `.accordion-button` senza `collapsed` e il pannello `collapse show`). Ogni voce esce dal template di
// `.atom-accordion-element` (atom-accordion-element.figma.ts), che scrive `data-bs-parent="#accordionExample"`.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha un'opzione sola (`Default`): nessuna classe da scrivere.
// La riga con `comp-intestazione-fascia` sopra le voci è nascosta nel componente e nessuna
// proprietà la accende; la vetrina del kit non ha intestazione: non entra nel markup.

// SLOT `section`: le voci dell'accordion, una per una (lo slot interpolato intero usciva come JSX).
const slot = instance.getSlot('section')
const items = slot
  ? slot.connectedInstances.map((v) => figma.code`
  ${v.executeTemplate().example}`.sections).flat()
  : ''

export default {
  example: figma.code`
<div class="accordion" id="accordionExample">${items}
</div>`,
  id: 'mod-accordion',
  metadata: { nestable: false },
}
