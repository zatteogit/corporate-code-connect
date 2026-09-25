// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=5704-55767
// source=html kit/dist/pages/foglia-customerexp.shtml
// component=.atom-ul
//
// L'elenco puntato della prosa del kit: una `ul` semplice dentro `.content` (il quadratino
// è il marker del CSS, non un carattere). Le voci sono i TEXT dello slot `ul`, ognuno un `li`; il «■» che
// Figma scrive come testo è il marker e non entra.
import figma from 'figma'

const instance = figma.selectedInstance

// `ul` (SLOT) non si interpola intero (usciva come JSX): se ne leggono i testi.
const voci = instance.findLayers((l) => l.type === 'TEXT' && l.textContent.trim() !== '■')
const items = voci
  .map((t) => (t.type === 'TEXT' ? figma.code`
        <li>${t.textContent.trim()}</li>`.sections : []))
  .flat()
// `element`, `marker` e `content` esclusi: hanno una sola opzione ciascuno (`list`, `bullet`, `item`).

export default {
  example: figma.code`<div class="content">
    <ul>${items}
    </ul>
</div>`,
  id: 'atom-ul',
  metadata: { nestable: true },
}
