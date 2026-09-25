// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=5704-55767
// source=html kit/dist/pages/foglia-customerexp.shtml
// component=.atom-ul
//
// L'elenco puntato della prosa del kit: una `ul` semplice dentro `.content` (il quadratino
// è il marker del CSS, non un carattere). Le voci arrivano dallo slot `ul`.
import figma from 'figma'

const instance = figma.selectedInstance

const items = instance.getSlot('ul')
// `element`, `marker` e `content` esclusi: hanno una sola opzione ciascuno (`list`, `bullet`, `item`).

export default {
  example: figma.code`<div class="content">
    <ul>
        ${items}
    </ul>
</div>`,
  id: 'atom-ul',
  metadata: { nestable: true },
}
