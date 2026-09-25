// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17677-2250
// source=html kit/dist/pages/foglia-customerexp.shtml (tabella del CdA, righe 169-177)
// component=.atom-table-heading — foglia-customerexp CdA (cinque colonne non uguali)
//
// Main dedicata della riga d'intestazione della tabella del CdA di foglia-customerexp. Il kit dà a ogni `th`
// `text-center`, e `w-25` alle tre colonne larghe (Componente, Carica, Comitati): le classi stanno per posizione,
// come nel kit. I testi si leggono dai layer `title`, nell'ordine. Nessuna proprietà.
import figma from 'figma'

const instance = figma.selectedInstance

const CLASSI = ['text-center w-25', 'text-center w-25', 'text-center', 'text-center', 'text-center w-25']
const titoli = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'title')
function th(i: number) {
  const t = titoli[i]
  if (!t || t.type !== 'TEXT') return ''
  return figma.code`
            <th scope="col" class="${CLASSI[i]}">${t.textContent.trim()}</th>`
}

export default {
  example: figma.code`<thead>
        <tr>${th(0)}${th(1)}${th(2)}${th(3)}${th(4)}
        </tr>
    </thead>`,
  id: 'atom-table-heading-cda',
  metadata: { nestable: true },
}
