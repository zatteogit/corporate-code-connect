// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4347-181549
// source=html kit/docs/ui-module.shtml
// component=mod-intro-background
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-intro-background text-center bg-image p-5" style={{ backgroundImage: "url('/assets/hero-bg.jpg')", backgroundSize: "cover" }}>
      <div className="mask style-overlay p-5">
        <div className="d-flex justify-content-center align-items-center h-100">
          <div className="text-white">
            <h1 className="mb-3">Titolo Hero con Sfondo</h1>
            <h4 className="mb-3">Sottotitolo in evidenza</h4>
            <a className="btn btn-outline-light btn-lg" href="#!" role="button">Scopri di più</a>
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { IntroBackground } from "corporate-ui"'],
  id: 'mod-intro-background',
  metadata: {
    nestable: true,
  },
}
