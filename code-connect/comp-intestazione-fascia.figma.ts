// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2491
// source=knowledge/core_knowledge/03-components/intestazione-fascia.md
// component=comp-intestazione-fascia
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="intestazione-fascia bg-light py-4 border-bottom">
      <div className="container">
        <h2 className="mb-1">Titolo Fascia Intestazione</h2>
        <p className="text-muted mb-0">Descrizione o categoria della sezione corrente.</p>
      </div>
    </div>
  `,
  imports: ['import { IntestazioneFascia } from "corporate-ui"'],
  id: 'comp-intestazione-fascia',
  metadata: {
    nestable: true,
  },
}
