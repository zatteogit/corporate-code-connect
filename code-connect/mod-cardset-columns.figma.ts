// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4485-10327
// source=html kit/docs/ui-cards.shtml
// component=mod-cardset-columns
import figma from 'figma'

const instance = figma.selectedInstance
const hasHeadings = instance.getBoolean('has-headings')
const hasBottomRow = instance.getBoolean('has-bottom-row')

export default {
  example: figma.code`
    <section className="mod-cardset-columns py-5">
      <div className="container">
        ${hasHeadings ? figma.code`
          <div className="text-center mb-5">
            <h2 className="display-6">Titolo Modulo Colonne</h2>
            <p className="lead text-muted">Sottotitolo descrittivo per la griglia a colonne.</p>
          </div>
        ` : ''}
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h3 className="card-title h5">Colonna 1</h3>
                <p className="card-text">Contenuto descrittivo per la prima colonna.</p>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h3 className="card-title h5">Colonna 2</h3>
                <p className="card-text">Contenuto descrittivo per la seconda colonna.</p>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h3 className="card-title h5">Colonna 3</h3>
                <p className="card-text">Contenuto descrittivo per la terza colonna.</p>
              </div>
            </div>
          </div>
        </div>
        ${hasBottomRow ? figma.code`
          <div className="text-center mt-4">
            <button className="btn btn-primary">Carica Altri</button>
          </div>
        ` : ''}
      </div>
    </section>
  `,
  imports: ['import { CardsetColumns } from "corporate-ui"'],
  id: 'mod-cardset-columns',
  metadata: {
    nestable: true,
  },
}
