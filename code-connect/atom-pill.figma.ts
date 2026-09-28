// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=9943-162287
// source=html kit/dist/includes/object/card-simple-comunicato-01.shtml
// component=.atom-pill
//
// Quattro forme del kit: `type=tag` è `.tag.tag-dot` (card-simple-comunicato-01.shtml), `default` è
// il `.tag` pieno (code-html-ui-card-simple-comunicato-case-02.html), `crumb` è il `li` della
// briciola (code-html-ui-paths-breadcrumb.html), `crumb-trim` è lo stesso `li` accorciato a «...»
// (`span data-trim="trim"`, stessa vetrina: la lista porta `breadcrumb-sm-trim-a`, e al passaggio
// l'etichetta torna piena). L'etichetta è la proprietà `label`.
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', {
  crumb: 'crumb',
  'crumb-trim': 'crumb-trim',
  default: 'default',
  tag: 'tag',
})

const label = instance.getString('label')

const example =
  type === 'crumb-trim'
    ? figma.code`<li>
    <a href="#" title="${label}">
        <span data-trim="trim">${label}</span>
    </a>
</li>`
    : type === 'crumb'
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
