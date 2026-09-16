// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4428-56153
// source=html kit/docs/ui-cards.shtml
// component=comp-card-logo
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card card-logo p-4 text-center">
      <img src="/assets/partner-logo.svg" alt="Partner Logo" className="img-fluid mx-auto" style={{ maxHeight: '60px' }} />
    </div>
  `,
  imports: ['import { CardLogo } from "corporate-ui"'],
  id: 'comp-card-logo',
  metadata: {
    nestable: true,
  },
}
