// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3189-14659
// source=html kit/docs/ui-tabelle.shtml
// component=atom-table-row
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <tr>
      <td>Dato 1</td>
      <td>Dato 2</td>
      <td>Dato 3</td>
    </tr>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'atom-table-row',
  metadata: {
    nestable: true,
  },
}
