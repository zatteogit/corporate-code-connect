// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-75748
// source=html kit/docs/ui-contextual.shtml
// component=mod-widget-utility
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card mod-widget-utility p-3 bg-light border-0">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h6 className="mb-0 fw-bold">Strumento Utilità</h6>
          <small className="text-muted">Calcola tariffe o tempi di spedizione</small>
        </div>
        <button className="btn btn-sm btn-primary">Apri</button>
      </div>
    </div>
  `,
  imports: ['import { WidgetUtility } from "corporate-ui"'],
  id: 'mod-widget-utility',
  metadata: {
    nestable: true,
  },
}
