// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17645-2244
// source=html kit/dist/pages/foglia-comunicati.shtml (tabella «Target finanziari», righe 214-224)
// component=.atom-table-heading — foglia-comunicati (colonne non uguali)
//
// Main dedicata della riga d'intestazione della tabella di foglia-comunicati (quattro colonne non uguali:
// la larghezza delle celle è una variabile per modo, nel kit la decide il browser). È il `thead` del kit con
// quattro `th scope="col"` senza classi; i testi si leggono dai layer `title`, nell'ordine. Nessuna proprietà.
import figma from 'figma'

const instance = figma.selectedInstance

const titoli = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'title')
function th(i: number) {
  const t = titoli[i]
  if (!t || t.type !== 'TEXT') return ''
  return figma.code`
            <th scope="col">${t.textContent.trim()}</th>`
}

export default {
  example: figma.code`<thead>
        <tr>${th(0)}${th(1)}${th(2)}${th(3)}
        </tr>
    </thead>`,
  id: 'atom-table-heading-comunicati',
  metadata: { nestable: true },
}
