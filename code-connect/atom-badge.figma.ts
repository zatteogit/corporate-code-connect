// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186252
// source=html kit/docs/ui-contextual.shtml
// component=atom-badge
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <span className="badge bg-primary">Nuovo</span>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-badge',
  metadata: {
    nestable: true,
  },
}
