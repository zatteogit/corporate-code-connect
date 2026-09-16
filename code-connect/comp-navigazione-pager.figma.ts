// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7868-153607
// source=html kit/docs/ui-paths.shtml
// component=comp-navigazione-pager
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <nav aria-label="Paginazione">
      <ul className="pagination justify-content-center">
        <li className="page-item disabled"><a className="page-link" href="#">Precedente</a></li>
        <li className="page-item active"><a className="page-link" href="#">1</a></li>
        <li className="page-item"><a className="page-link" href="#">2</a></li>
        <li className="page-item"><a className="page-link" href="#">Successivo</a></li>
      </ul>
    </nav>
  `,
  imports: ['import { Pagination } from "corporate-ui"'],
  id: 'comp-navigazione-pager',
  metadata: {
    nestable: true,
  },
}
