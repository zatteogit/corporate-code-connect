// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-17378
// source=html kit/docs/ui-masonry.shtml
// component=mod-masonry-gallery
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-masonry-gallery py-5">
      <div className="container">
        <div className="row g-4" data-masonry='{"percentPosition": true }'>
          <div className="col-sm-6 col-lg-4 mb-4">
            <div className="card">
              <img src="/assets/gallery-1.jpg" className="card-img-top" alt="..." />
            </div>
          </div>
          <div className="col-sm-6 col-lg-4 mb-4">
            <div className="card">
              <img src="/assets/gallery-2.jpg" className="card-img-top" alt="..." />
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  imports: ['import { MasonryGallery } from "corporate-ui"'],
  id: 'mod-masonry-gallery',
  metadata: {
    nestable: true,
  },
}
