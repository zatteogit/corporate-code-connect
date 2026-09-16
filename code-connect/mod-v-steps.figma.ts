// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-15808
// source=html kit/docs/ui-paths.shtml
// component=mod-v-steps
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-v-steps py-5">
      <div className="container">
        <div className="vertical-timeline position-relative">
          <div className="timeline-step mb-5">
            <h4 className="fw-bold">Fase 1: Registrazione</h4>
            <p className="text-muted">Compila i dati del tuo profilo.</p>
          </div>
          <div className="timeline-step mb-5">
            <h4 className="fw-bold">Fase 2: Verifica</h4>
            <p className="text-muted">Conferma la tua identità tramite codice OTP.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { VerticalSteps } from "corporate-ui"'],
  id: 'mod-v-steps',
  metadata: {
    nestable: true,
  },
}
