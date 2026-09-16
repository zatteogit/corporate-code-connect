// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3717-43630
// source=knowledge/core_knowledge/02-layout/navigation.md
// component=atom-top-menu-item
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <a className="nav-link px-3 py-2 fw-medium" href="#">Voce Menu Top</a>
  `,
  imports: ['import { TopMenuItem } from "corporate-ui"'],
  id: 'atom-top-menu-item',
  metadata: {
    nestable: true,
  },
}
