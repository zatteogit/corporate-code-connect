// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=8209-87193
// source=html kit/docs/ui-button.shtml
// component=comp-pill-button
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <button type="button" className="btn btn-primary rounded-pill px-4">
      Pulsante Pill
    </button>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-pill-button',
  metadata: {
    nestable: true,
  },
}
