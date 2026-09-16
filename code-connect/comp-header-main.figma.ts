// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4292-49005
// source=knowledge/core_knowledge/02-layout/header.md
// component=comp-header-main
import figma from 'figma'

const instance = figma.selectedInstance
const state = instance.getEnum('state', {
  'default': 'default',
  'scroll': 'scroll',
})

export default {
  example: figma.code`
    <div className="header-main ${state === 'scroll' ? 'is-sticky' : ''}">
      <div className="container">
        <a href="/" className="logo">Poste Italiane</a>
      </div>
    </div>
  `,
  imports: ['import { HeaderMain } from "corporate-ui"'],
  id: 'comp-header-main',
  metadata: {
    nestable: true,
  },
}
