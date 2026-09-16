// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4292-50269
// source=knowledge/core_knowledge/02-layout/footer.md
// component=comp-footer-bottom
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="footer-bottom py-3 border-top">
      <div className="container d-flex justify-content-between">
        <small>© Poste Italiane 2026</small>
        <div className="legal-links">
          <small><a href="#">Privacy</a> | <a href="#">Cookie</a></small>
        </div>
      </div>
    </div>
  `,
  imports: ['import { FooterBottom } from "corporate-ui"'],
  id: 'comp-footer-bottom',
  metadata: {
    nestable: true,
  },
}
