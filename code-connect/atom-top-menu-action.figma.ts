// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3717-43643
// source=knowledge/core_knowledge/02-layout/navigation.md
// component=atom-top-menu-action
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <button className="btn btn-sm btn-outline-primary me-2">Azione Top Bar</button>
  `,
  imports: ['import { TopMenuAction } from "corporate-ui"'],
  id: 'atom-top-menu-action',
  metadata: {
    nestable: true,
  },
}
