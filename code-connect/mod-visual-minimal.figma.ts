// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186591
// source=html kit/docs/ui-visual.shtml
// component=mod-visual-minimal
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-visual-minimal py-4 border-top border-bottom">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h3>Visual Minimal</h3>
            <p className="text-muted">Layout essenziale per testo e immagini.</p>
          </div>
          <div className="col-md-6">
            <img src="/assets/minimal-photo.jpg" className="img-fluid rounded" alt="..." />
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { VisualMinimal } from "corporate-ui"'],
  id: 'mod-visual-minimal',
  metadata: {
    nestable: true,
  },
}
