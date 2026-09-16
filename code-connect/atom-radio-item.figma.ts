// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7527-10681
// source=html kit/docs/ui-form.shtml
// component=atom-radio-item
import figma from 'figma'

const instance = figma.selectedInstance
const selected = instance.getBoolean('selected')

export default {
  example: figma.code`
    <div className="form-check">
      <input className="form-check-input" type="radio" name="radioOptions" ${selected ? 'checked' : ''} />
      <label className="form-check-label">Opzione Radio</label>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-radio-item',
  metadata: {
    nestable: true,
  },
}
