// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-77441
// source=html kit/docs/ui-paths.shtml
// component=mod-nav-v
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <nav className="mod-nav-v flex-column nav nav-pills">
      <a className="nav-link active" aria-current="page" href="#">Voce 1 Navigazione</a>
      <a className="nav-link" href="#">Voce 2 Navigazione</a>
      <a className="nav-link" href="#">Voce 3 Navigazione</a>
      <a className="nav-link disabled" href="#" tabIndex={-1} aria-disabled="true">Disabilitato</a>
    </nav>
  `,
  imports: ['import { NavVertical } from "corporate-ui"'],
  id: 'mod-nav-v',
  metadata: {
    nestable: true,
  },
}
