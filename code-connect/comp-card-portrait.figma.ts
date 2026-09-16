// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2722-4903
// source=html kit/docs/ui-cards.shtml
// component=comp-card-portrait
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card card-portrait overflow-hidden">
      <div className="ratio ratio-2x3">
        <img src="/assets/portrait.jpg" className="object-fit-cover" alt="..." />
      </div>
      <div className="card-img-overlay d-flex flex-column justify-content-end text-white p-4">
        <h5 className="card-title">Titolo Card Portrait</h5>
      </div>
    </div>
  `,
  imports: ['import { CardPortrait } from "corporate-ui"'],
  id: 'comp-card-portrait',
  metadata: {
    nestable: true,
  },
}
