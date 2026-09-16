// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4347-181241
// source=html kit/docs/ui-module.shtml
// component=mod-intro-boxed
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-intro-boxed py-5 bg-light rounded-3">
      <div className="container">
        <div className="p-4 p-md-5 mb-4 text-white rounded bg-primary">
          <div className="col-md-8 px-0">
            <h1 className="display-4 fst-italic">Titolo Introduzione Boxed</h1>
            <p className="lead my-3">Testo introduttivo contenuto all'interno di un modulo in evidenza.</p>
            <p className="lead mb-0"><a href="#" className="text-white fw-bold">Continua a leggere...</a></p>
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { IntroBoxed } from "corporate-ui"'],
  id: 'mod-intro-boxed',
  metadata: {
    nestable: true,
  },
}
