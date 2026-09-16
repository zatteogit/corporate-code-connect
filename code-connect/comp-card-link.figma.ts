// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7654-128781
// source=html kit/docs/ui-cards.shtml
// component=comp-card-link
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <a href="#" className="card card-link text-decoration-none text-dark p-3 border hover-shadow">
      <div className="d-flex justify-content-between align-items-center">
        <span>Link utili e risorse</span>
        <i className="bi bi-chevron-right"></i>
      </div>
    </a>
  `,
  imports: ['import { CardLink } from "corporate-ui"'],
  id: 'comp-card-link',
  metadata: {
    nestable: true,
  },
}
