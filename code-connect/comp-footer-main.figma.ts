// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2641-2322
// source=knowledge/core_knowledge/02-layout/footer.md
// component=comp-footer-main
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', {
  'default': 'default',
  'mini': 'mini',
})

export default {
  example: figma.code`
    <div className="footer-main ${variant === 'mini' ? 'footer-mini' : ''}">
      <div className="container">
        <div className="row">
          <div className="col">
            <h5>Navigazione</h5>
            <ul className="list-unstyled">
              <li><a href="#">Link 1</a></li>
              <li><a href="#">Link 2</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: ['import { FooterMain } from "corporate-ui"'],
  id: 'comp-footer-main',
  metadata: {
    nestable: true,
  },
}
