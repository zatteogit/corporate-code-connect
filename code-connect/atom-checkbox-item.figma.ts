// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7527-10771
// source=html kit/docs/ui-form.shtml
// component=atom-checkbox-item
import figma from 'figma'

const instance = figma.selectedInstance
const selected = instance.getBoolean('selected')

export default {
  example: figma.code`
    <div className="form-check">
      <input className="form-check-input" type="checkbox" ${selected ? 'checked' : ''} />
      <label className="form-check-label">Opzione Checkbox</label>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-checkbox-item',
  metadata: {
    nestable: true,
  },
}
