// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-57149
// source=html kit/docs/ui-module.shtml
// component=mod-widget-foto
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card mod-widget-foto shadow-sm overflow-hidden">
      <img src="/assets/widget-photo.jpg" className="card-img-top object-fit-cover" alt="Foto Widget" style={{ height: '200px' }} />
      <div className="card-body">
        <p className="card-text text-muted small">Didascalia o descrizione della foto widget</p>
      </div>
    </div>
  `,
  imports: ['import { WidgetFoto } from "corporate-ui"'],
  id: 'mod-widget-foto',
  metadata: {
    nestable: true,
  },
}
