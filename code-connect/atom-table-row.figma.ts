// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18445-86857
// source=html kit/docs/includes/code/code-html-ui-tabelle.html (vetrina: docs/ui-tabelle.shtml)
// component=.atom-table-row
//
// Una `tr` del kit. Le celle sono le istanze di `.atom-table-cell` dello slot `cells`, nell'ordine: ognuna scrive
// il suo `th`/`td`. La riga non sa se sta nel `thead` o nel `tbody`: lo decidono mod-tabella e comp-figure-table
// guardando le celle (una riga di `th-col` è l'intestazione).
import figma from 'figma'

const instance = figma.selectedInstance

// `cells` (SLOT) non si interpola intero: le celle si leggono una per una.
const slot = instance.getSlot('cells')
const celle = slot ? slot.connectedInstances : []
const td = celle
  .filter((c) => c.codeConnectId() === 'atom-table-cell')
  .map((c) => figma.code`
    ${c.executeTemplate().example}`.sections)
  .flat()

export default {
  example: figma.code`<tr>${td}
</tr>`,
  id: 'atom-table-row',
  metadata: { nestable: true },
}
