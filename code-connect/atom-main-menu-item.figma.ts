// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3717-43652
// source=knowledge/core_knowledge/02-layout/navigation.md
// component=atom-main-menu-item
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <li className="nav-item">
      <a className="nav-link fs-5 fw-bold" href="#">Voce Menu Principale</a>
    </li>
  `,
  imports: ['import { MainMenuItem } from "corporate-ui"'],
  id: 'atom-main-menu-item',
  metadata: {
    nestable: true,
  },
}
