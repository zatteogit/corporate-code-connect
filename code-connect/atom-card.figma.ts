// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4428-56110
// source=html kit/docs/ui-cards.shtml
// component=comp-card-simple-text
import figma from 'figma'

const instance = figma.selectedInstance
const elevation = instance.getEnum('elevation', {
  'default': 'shadow-sm',
  'none': 'shadow-none',
})

export default {
  example: figma.code`
    <div className="card ${elevation}">
      <div className="card-body">
        <h5 className="card-title">Titolo Scheda</h5>
        <p className="card-text">Testo descrittivo per la scheda di esempio.</p>
        <a href="#" className="btn btn-primary">Scopri</a>
      </div>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'comp-card-simple-text',
  metadata: {
    nestable: true,
  },
}
