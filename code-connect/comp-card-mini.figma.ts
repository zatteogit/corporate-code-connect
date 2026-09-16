// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7274-167329
// source=html kit/docs/ui-cards.shtml
// component=comp-card-mini
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card card-mini p-3">
      <div className="d-flex align-items-center">
        <i className="bi bi-info-circle me-2"></i>
        <span>Card Mini Info</span>
      </div>
    </div>
  `,
  imports: ['import { CardMini } from "corporate-ui"'],
  id: 'comp-card-mini',
  metadata: {
    nestable: true,
  },
}
