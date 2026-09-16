// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7530-43279
// source=html kit/docs/ui-form.shtml
// component=comp-select
import figma from 'figma'

const instance = figma.selectedInstance
const status = instance.getEnum('status', {
  'default': 'default',
  'focus': 'focus',
  'error': 'is-invalid',
  'valid': 'is-valid',
  'warning': 'is-warning',
  'disabled': 'disabled',
  'read-only': 'read-only',
})

export default {
  example: figma.code`
    <div className="mb-3">
      <label className="form-label">Selezione Opzione</label>
      <select
        className="form-select ${status === 'is-invalid' ? 'is-invalid' : status === 'is-valid' ? 'is-valid' : ''}"
        ${status === 'disabled' ? 'disabled' : ''}
      >
        <option value="">Seleziona...</option>
        <option value="1">Opzione 1</option>
        <option value="2">Opzione 2</option>
      </select>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-select',
  metadata: {
    nestable: true,
  },
}
