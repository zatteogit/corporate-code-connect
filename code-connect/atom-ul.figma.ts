// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=5704-55767
// source=knowledge/core_knowledge/01-foundations/typography.md
// component=atom-ul
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <ul className="list-group list-group-flush">
      <li className="list-group-item">Elemento della lista 1</li>
      <li className="list-group-item">Elemento della lista 2</li>
      <li className="list-group-item">Elemento della lista 3</li>
    </ul>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-ul',
  metadata: {
    nestable: true,
  },
}
