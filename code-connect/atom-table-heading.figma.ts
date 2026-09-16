// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4341-11664
// source=html kit/docs/ui-tabelle.shtml
// component=atom-table-heading
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <thead className="table-light">
      <tr>
        <th scope="col">Colonna 1</th>
        <th scope="col">Colonna 2</th>
        <th scope="col">Colonna 3</th>
      </tr>
    </thead>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-table-heading',
  metadata: {
    nestable: true,
  },
}
