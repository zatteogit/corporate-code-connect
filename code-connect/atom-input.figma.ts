// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7525-124846
// source=html kit/docs/ui-form.shtml
// component=comp-input-field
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
      <label htmlFor="exampleInput" className="form-label">Etichetta Campo</label>
      <input
        type="text"
        className="form-control ${status === 'is-invalid' ? 'is-invalid' : status === 'is-valid' ? 'is-valid' : ''}"
        id="exampleInput"
        placeholder="Inserisci testo..."
        ${status === 'disabled' ? 'disabled' : ''}
        ${status === 'read-only' ? 'readOnly' : ''}
      />
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-input-field',
  metadata: {
    nestable: true,
  },
}
