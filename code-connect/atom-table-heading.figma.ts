// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4341-11664
// source=html kit/docs/includes/code/code-html-ui-tabelle.html (vetrina: docs/ui-tabelle.shtml)
// component=.atom-table-heading
//
// È il `thead` delle tabelle del kit: una riga di `th scope="col"`. `intestazione` dà solo il numero di
// celle; `int+2col` è la riga con l'angolo vuoto sopra le intestazioni di riga (il primo `title` è uno spazio).
// I testi delle celle non sono proprietà: si leggono dai layer `title`, nell'ordine.
import figma from 'figma'

const instance = figma.selectedInstance

// Numero di celle della riga (nel kit non c'è una classe: è il markup).
const n = instance.getEnum('intestazione', {
  'int+2col': 3,
  '3col': 3,
  '4col': 4,
  '5col': 5,
  '6col': 6,
}) || 0

const titoli = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'title')

function th(i: number) {
  const t = titoli[i]
  if (i >= n || !t || t.type !== 'TEXT') return ''
  return figma.code`
            <th scope="col">${t.textContent.trim()}</th>`
}

export default {
  example: figma.code`<thead>
        <tr>${th(0)}${th(1)}${th(2)}${th(3)}${th(4)}${th(5)}
        </tr>
    </thead>`,
  id: 'atom-table-heading',
  metadata: { nestable: true },
}
