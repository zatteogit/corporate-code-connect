// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4408-11912
// source=html kit/docs/ui-button.shtml
// component=comp-standard-button
import figma from 'figma'

const instance = figma.selectedInstance
const type = instance.getEnum('type', {
  'primary': 'primary',
  'primary-accent': 'primary-accent',
  'primary-transparent': 'primary-transparent',
  'secondary': 'secondary',
  'tertiary-ghost': 'tertiary-ghost',
  'tertiary': 'tertiary',
})
const size = instance.getEnum('size', {
  'default': 'default',
  'large': 'lg',
})
const state = instance.getEnum('state', {
  'default': 'default',
  'hover': 'hover',
  'disabled': 'disabled',
})

export default {
  example: figma.code`
    <button
      type="button"
      className="btn btn-${type} ${size === 'lg' ? 'btn-lg' : ''}"
      ${state === 'disabled' ? 'disabled' : ''}
    >
      Pulsante
    </button>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-standard-button',
  metadata: {
    nestable: true,
  },
}
