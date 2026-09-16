// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4838-141375
// source=knowledge/core_knowledge/03-components/timeline.md
// component=atom-v-steps
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="v-step-item border-start ps-4 pb-4 position-relative">
      <div className="step-badge rounded-circle bg-primary position-absolute top-0 start-0 translate-middle p-2"></div>
      <h5 className="step-title">Passo 1</h5>
      <p className="step-desc text-muted">Descrizione del passaggio del processo verticale.</p>
    </div>
  `,
  imports: ['import { VerticalStep } from "corporate-ui"'],
  id: 'atom-v-steps',
  metadata: {
    nestable: true,
  },
}
