// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7527-10784
// source=html kit/docs/ui-form.shtml
// component=comp-selection
import figma from 'figma'

const instance = figma.selectedInstance
const type = instance.getEnum('type', {
  'radio': 'radio',
  'checkboxes': 'checkbox',
})

export default {
  example: figma.code`
    <div className="form-check">
      <input className="form-check-input" type="${type === 'radio' ? 'radio' : 'checkbox'}" id="flexCheckDefault" />
      <label className="form-check-label" htmlFor="flexCheckDefault">
        Opzione di selezione
      </label>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-selection',
  metadata: {
    nestable: true,
  },
}
