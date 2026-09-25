// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3189-14659
// source=html kit/docs/includes/code/code-html-ui-tabelle.html (vetrina: docs/ui-tabelle.shtml)
// component=.atom-table-row
//
// Una riga del `tbody` del kit: il `th scope="row"` (layer `row-title`) e poi `col − 1` celle `td`
// (layer `cell-content`). `striped` e `has-separator` non hanno una classe sulla riga: la striscia la porta
// la tabella (`table-striped-even` sul `table`, v. mod-tabella) e il bordo inferiore è quello della cella di `.table`.
import figma from 'figma'

const instance = figma.selectedInstance

// Numero di celle, intestazione di riga compresa.
const n = instance.getEnum('col', { '3': 3, '4': 4, '5': 5, '6': 6 }) || 0

// `striped` esclusa: nel kit la striscia è `table-striped-even` sul `table` (nth-of-type), non una classe del `tr`;
// la legge mod-tabella dalle righe del suo slot.
// `has-separator` esclusa: il bordo inferiore è quello di ogni cella di `.table` (Bootstrap), nel kit ogni riga
// ce l'ha e la riga senza separatore non ha una forma nel markup.

const titolo = instance.findText('row-title')
const titoloRiga = titolo && titolo.type === 'TEXT' ? titolo.textContent : ''
const celle = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'cell-content')

function td(i: number) {
  const t = celle[i]
  if (i >= n - 1 || !t || t.type !== 'TEXT') return ''
  return figma.code`
    <td>${t.textContent}</td>`
}

export default {
  example: figma.code`<tr>
    <th scope="row">${titoloRiga}</th>${td(0)}${td(1)}${td(2)}${td(3)}${td(4)}
</tr>`,
  id: 'atom-table-row',
  metadata: { nestable: true },
}
