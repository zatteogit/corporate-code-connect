// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4829-123025
// source=html kit/docs/ui-carousel.shtml
// component=atom-thumbnail
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="carousel-thumbnail img-thumbnail me-2" style={{ width: '80px', height: '60px', overflow: 'hidden' }}>
      <img src="/assets/thumb.jpg" alt="Miniatura" className="w-100 h-100 object-fit-cover" />
    </div>
  `,
  imports: ['import { CarouselThumbnail } from "corporate-ui"'],
  id: 'atom-thumbnail',
  metadata: {
    nestable: true,
  },
}
