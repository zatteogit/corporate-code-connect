// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7654-84873
// source=html kit/docs/ui-form.shtml
// component=comp-input-search
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="input-group search-bar">
      <input type="text" className="form-control" placeholder="Cerca nel sito..." />
      <button className="btn btn-primary" type="button"><i className="bi bi-search"></i> Cerca</button>
    </div>
  `,
  imports: ['import { SearchInput } from "corporate-ui"'],
  id: 'comp-input-search',
  metadata: {
    nestable: true,
  },
}
