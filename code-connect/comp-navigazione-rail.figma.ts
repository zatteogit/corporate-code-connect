// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=8172-123265
// source=html kit/docs/ui-paths.shtml
// component=comp-navigazione-rail
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="nav-rail d-flex flex-row overflow-x-auto py-2">
      <button className="btn btn-outline-secondary me-2 active">Tutti</button>
      <button className="btn btn-outline-secondary me-2">Categoria 1</button>
      <button className="btn btn-outline-secondary me-2">Categoria 2</button>
    </div>
  `,
  imports: ['import { NavRail } from "corporate-ui"'],
  id: 'comp-navigazione-rail',
  metadata: {
    nestable: true,
  },
}
