// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=5704-55767
// source=html kit/dist/pages/foglia-customerexp.shtml
// component=.atom-ul
//
// L'elenco puntato della prosa del kit: una `ul` semplice dentro `.content` (il quadratino
// è il `li::before` del CSS, in Figma un rettangolo 12×12). Le voci sono i TEXT dello slot `ul`, ognuno un `li`.
import figma from 'figma'

const instance = figma.selectedInstance

// `ul` (SLOT) non si interpola intero (usciva come JSX): se ne leggono i testi.
const voci = instance.findLayers((l) => l.type === 'TEXT')
const items = voci
  .map((t) => (t.type === 'TEXT' ? figma.code`
        <li>${t.textContent.trim()}</li>`.sections : []))
  .flat()
// `element` escluso: ha una sola opzione (`list`).

export default {
  example: figma.code`<div class="content">
    <ul>${items}
    </ul>
</div>`,
  id: 'atom-ul',
  metadata: { nestable: true },
}
