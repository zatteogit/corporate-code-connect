// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4383-9046
// source=html kit/docs/ui-module.shtml
// component=mod-lancio
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-lancio py-5 bg-primary text-white">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h2 className="display-5 fw-bold mb-3">Titolo Modulo Lancio</h2>
            <p className="lead mb-4">Descrizione in evidenza per il lancio del servizio o della promozione.</p>
            <a href="#" className="btn btn-light btn-lg">Scopri la promo</a>
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { ModuloLancio } from "corporate-ui"'],
  id: 'mod-lancio',
  metadata: {
    nestable: true,
  },
}
