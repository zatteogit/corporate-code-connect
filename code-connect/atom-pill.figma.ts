// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=9943-162287
// source=html kit/docs/ui-contextual.shtml
// component=atom-pill
import figma from 'figma'

const instance = figma.selectedInstance
const type = instance.getEnum('type', {
  'default': 'default',
  'badge': 'badge',
  'tag': 'tag',
  'crumb': 'crumb',
})

export default {
  example: figma.code`
    <span className="badge rounded-pill ${type === 'badge' ? 'bg-primary' : 'bg-secondary'}">
      Etichetta
    </span>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-pill',
  metadata: {
    nestable: true,
  },
}
