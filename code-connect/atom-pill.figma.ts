// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=9943-162287
// source=html kit/dist/includes/object/card-simple-comunicato-01.shtml
// component=.atom-pill
//
// Tre forme del kit: `type=tag` è `.tag.tag-dot` (card-simple-comunicato-01.shtml), `default` è
// il `.tag` pieno (code-html-ui-card-simple-comunicato-case-02.html), `crumb` è il `li` della
// briciola (code-html-ui-paths-breadcrumb.html). `badge` (icona + testo, fondo trasparente) nel kit
// non c'è: il più vicino è `.tag.tag-dot`, con il pallino al posto dell'icona.
// L'etichetta non è una proprietà: si legge dal layer, che ha un nome diverso per variante.
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', {
  crumb: 'crumb',
  badge: 'badge',
  default: 'default',
  tag: 'tag',
})

const layer = type === 'badge' ? 'caption' : type === 'default' ? 'Label' : 'label'
const node = instance.findText(layer)
const label = node && node.type === 'TEXT' ? node.textContent : ''

const example =
  type === 'crumb'
    ? figma.code`<li>
    <a href="#" title="${label}">
        <span>${label}</span>
    </a>
</li>`
    : type === 'default'
      ? figma.code`<span class="tag">${label}</span>`
      : figma.code`<span class="tag tag-dot">${label}</span>`

export default {
  example,
  id: 'atom-pill',
  metadata: { nestable: true },
}
