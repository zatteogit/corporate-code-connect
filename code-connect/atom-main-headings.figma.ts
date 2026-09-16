// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4317-94020
// source=knowledge/core_knowledge/01-foundations/typography.md
// component=atom-main-headings
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="main-heading mb-4">
      <h1 className="display-4 fw-bold">Titolo Principale della Pagina</h1>
      <p className="lead text-muted">Sottotitolo introduttivo per la pagina.</p>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-main-headings',
  metadata: {
    nestable: true,
  },
}
