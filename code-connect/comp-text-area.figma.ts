// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7530-4212
// source=html kit/docs/ui-form.shtml
// component=comp-text-area
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="mb-3">
      <label htmlFor="exampleTextarea" className="form-label">Area di Testo</label>
      <textarea className="form-control" id="exampleTextarea" rows={4} placeholder="Scrivi qui il messaggio..."></textarea>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-text-area',
  metadata: {
    nestable: true,
  },
}
