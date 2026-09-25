// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17645-25937
// source=html kit/dist/pages/foglia-comunicati.shtml (tabella «Target finanziari», righe 225-260)
// component=.atom-table-row — foglia-comunicati (colonne non uguali)
//
// Main dedicata di una riga del `tbody` della tabella di foglia-comunicati: `th scope="row"` (layer `row-title`)
// e tre `td` (layer `cell-content`), senza classi. I `<strong>` della colonna 2025 del kit sono un peso del
// testo, che in Figma non è una proprietà: non si scrivono. Nessuna proprietà.
import figma from 'figma'

const instance = figma.selectedInstance

const titolo = instance.findText('row-title')
const titoloRiga = titolo && titolo.type === 'TEXT' ? titolo.textContent : ''
const celle = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'cell-content')
function td(i: number) {
  const t = celle[i]
  if (!t || t.type !== 'TEXT') return ''
  return figma.code`
    <td>${t.textContent}</td>`
}

export default {
  example: figma.code`<tr>
    <th scope="row">${titoloRiga}</th>${td(0)}${td(1)}${td(2)}
</tr>`,
  id: 'atom-table-row-comunicati',
  metadata: { nestable: true },
}
