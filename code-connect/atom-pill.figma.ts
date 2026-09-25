// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=9943-162287
// source=html kit/dist/includes/object/card-simple-comunicato-01.shtml
// component=.atom-pill
//
// Tre forme del kit: `type=tag` è `.tag.tag-dot` (card-simple-comunicato-01.shtml), `default` è
// il `.tag` pieno (code-html-ui-card-simple-comunicato-case-02.html), `crumb` è il `li` della
// briciola (code-html-ui-paths-breadcrumb.html). L'etichetta è la proprietà `label`.
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', {
  crumb: 'crumb',
  default: 'default',
  tag: 'tag',
})

const label = instance.getString('label')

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
