// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3866-39417
// source=html kit/docs/ui-visual.shtml
// component=mod-infografica
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-infografica py-5 bg-light">
      <div className="container">
        <div className="row text-center">
          <div className="col-md-4">
            <h2 className="display-4 fw-bold text-primary">85%</h2>
            <p className="lead">Soddisfazione Clienti</p>
          </div>
          <div className="col-md-4">
            <h2 className="display-4 fw-bold text-primary">12M+</h2>
            <p className="lead">Utenti Attivi</p>
          </div>
          <div className="col-md-4">
            <h2 className="display-4 fw-bold text-primary">24/7</h2>
            <p className="lead">Supporto Operativo</p>
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { Infografica } from "corporate-ui"'],
  id: 'mod-infografica',
  metadata: {
    nestable: true,
  },
}
