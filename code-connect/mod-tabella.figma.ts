// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2641-2907
// source=html kit/docs/ui-tabelle.shtml
// component=mod-tabella
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-tabella py-4">
      <div className="container">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Intestazione 1</th>
                <th scope="col">Intestazione 2</th>
                <th scope="col">Intestazione 3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">1</th>
                <td>Valore A1</td>
                <td>Valore B1</td>
                <td>Valore C1</td>
              </tr>
              <tr>
                <th scope="row">2</th>
                <td>Valore A2</td>
                <td>Valore B2</td>
                <td>Valore C2</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `,
  imports: ['import { TableModule } from "corporate-ui"'],
  id: 'mod-tabella',
  metadata: {
    nestable: true,
  },
}
