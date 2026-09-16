// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4366-187632
// source=html kit/docs/ui-cards.shtml
// component=mod-cardset-rows
import figma from 'figma'

const instance = figma.selectedInstance
const hasHeadings = instance.getBoolean('has-headings')
const hasBottomRow = instance.getBoolean('has-bottom-row')

export default {
  example: figma.code`
    <section className="mod-cardset-rows py-4">
      <div className="container">
        ${hasHeadings ? figma.code`
          <div className="section-header mb-4">
            <h2 className="section-title">Titolo Sezione</h2>
            <p className="section-caption">Descrizione breve della sezione</p>
          </div>
        ` : ''}
        <div className="row g-4">
          <div className="col-12">
            <div className="card card-row">
              <div className="card-body d-flex flex-column flex-md-row align-items-center justify-between">
                <div className="card-content">
                  <h3 className="card-title">Titolo Scheda</h3>
                  <p className="card-text">Testo di esempio per la scheda orizzontale.</p>
                </div>
                <a href="#" className="btn btn-primary mt-3 mt-md-0">Scopri di più</a>
              </div>
            </div>
          </div>
        </div>
        ${hasBottomRow ? figma.code`
          <div className="section-footer mt-4 text-center">
            <a href="#" className="btn btn-outline-primary">Vedi tutti</a>
          </div>
        ` : ''}
      </div>
    </section>
  `,
  imports: ['import { CardsetRows } from "corporate-ui"'],
  id: 'mod-cardset-rows',
  metadata: {
    nestable: true,
  },
}
