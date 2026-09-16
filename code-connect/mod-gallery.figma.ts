// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186709
// source=html kit/docs/ui-visual.shtml
// component=mod-gallery
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-gallery py-5">
      <div className="container">
        <div className="row g-3">
          <div className="col-6 col-md-4">
            <img src="/assets/gallery-item-1.jpg" className="img-fluid rounded shadow-sm" alt="..." />
          </div>
          <div className="col-6 col-md-4">
            <img src="/assets/gallery-item-2.jpg" className="img-fluid rounded shadow-sm" alt="..." />
          </div>
          <div className="col-6 col-md-4">
            <img src="/assets/gallery-item-3.jpg" className="img-fluid rounded shadow-sm" alt="..." />
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { Gallery } from "corporate-ui"'],
  id: 'mod-gallery',
  metadata: {
    nestable: true,
  },
}
