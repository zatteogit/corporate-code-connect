// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18443-9644
// source=html kit/docs/includes/code/code-html-ui-paths-pagination.html (vetrina: docs/ui-paths.shtml)
// component=.atom-page-item
//
// Il `li.page-item` della paginazione del kit con il suo tondo `btn btn-cta btn-sm` e il numero. `active=true` è la
// pagina corrente (`li.active` con `aria-current`, `span.btn-primary`), le altre sono `a.btn-tertiary`.
import figma from 'figma'

const instance = figma.selectedInstance

const attiva = instance.getEnum('active', { true: true, false: false })
const n = instance.getString('label')

export default {
  example: attiva
    ? figma.code`<li class="page-item active" aria-current="page"><span class="btn btn-cta btn-sm btn-primary">${n}</span></li>`
    : figma.code`<li class="page-item"><a class="btn btn-cta btn-sm btn-tertiary" href="#">${n}</a></li>`,
  id: 'atom-page-item',
  metadata: { nestable: true },
}
