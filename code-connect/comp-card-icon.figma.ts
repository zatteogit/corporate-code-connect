// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2459
// source=html kit/docs/ui-cards.shtml
// component=comp-card-icon
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card card-icon text-center p-4">
      <div className="icon-wrapper mb-3">
        <i className="bi bi-star fs-1 text-primary"></i>
      </div>
      <h4 className="card-title">Titolo Card Icona</h4>
      <p className="card-text">Descrizione breve per la card con icona.</p>
    </div>
  `,
  imports: ['import { CardIcon } from "corporate-ui"'],
  id: 'comp-card-icon',
  metadata: {
    nestable: true,
  },
}
