// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2644-3487
// source=html kit/docs/ui-paths.shtml
// component=atom-breadcrumbs
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        <li className="breadcrumb-item"><a href="#">Home</a></li>
        <li className="breadcrumb-item"><a href="#">Sezione</a></li>
        <li className="breadcrumb-item active" aria-current="page">Pagina Corrente</li>
      </ol>
    </nav>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-breadcrumbs',
  metadata: {
    nestable: true,
  },
}
