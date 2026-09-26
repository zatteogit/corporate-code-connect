// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18445-915
// source=html kit/docs/includes/code/code-html-ui-tabelle.html; foglia-comunicati.shtml:214-266; foglia-customerexp.shtml:168-330
// component=.atom-table-cell
//
// Una cella di tabella del kit. `th-col` è il `th scope="col"` del `thead`; `th-row` e `th-row-light` sono il
// `th scope="row"` (grigio 700 in un `tbody` normale, bianco 500 in `tbody.tbody-light`: la differenza la porta la
// classe del `tbody`, che scrivono mod-tabella e comp-figure-table); `td` è la cella. Con `content=icon` è il
// `td.text-center` con `span.icon` del CdA di foglia-customerexp: `icon-success` con 010a-check-m, `icon-error` con
// 009a-close-m. `striped` non ha una classe sulla cella: la striscia la mette `table-striped-even` sul `table`.
import figma from 'figma'

const instance = figma.selectedInstance

const tipo = instance.getEnum('type', { 'th-col': 'th-col', 'th-row': 'th-row', 'th-row-light': 'th-row', td: 'td' })
const conIcona = instance.getEnum('content', { text: false, icon: true })
// `striped` esclusa: nel kit è `table-striped-even` sul `table`, non una classe della cella.
const testo = instance.getString('text')

// `icon` (INSTANCE_SWAP): il nome dello sprite si legge dallo snippet dell'icona connessa, o dall'id del
// componente per le due icone di esito del CdA.
const ID_ICONE: Record<string, string> = { '12918:125829': '010a-check-m', '12918:125871': '009a-close-m' }
function icona(): string {
  const h = instance.findInstance('icon')
  if (!h || h.type !== 'INSTANCE') return '010a-check-m'
  if (ID_ICONE[h.symbolId]) return ID_ICONE[h.symbolId]
  if (h.hasCodeConnect()) {
    for (const s of h.executeTemplate().example) {
      const m = s.type === 'CODE' ? s.code.match(/#(\d{3}[a-z]?-[\w-]+)/) : null
      if (m) return m[1]
    }
  }
  return '010a-check-m'
}
const nome = conIcona ? icona() : ''
const esito = nome === '009a-close-m' ? 'icon-error' : 'icon-success'

const cella = tipo === 'th-col'
  ? figma.code`<th scope="col">${testo}</th>`
  : tipo === 'th-row'
    ? figma.code`<th scope="row">${testo}</th>`
    : conIcona
      ? figma.code`<td class="text-center">
    <span class="icon ${esito}">
        <svg focusable="false">
            <title>lorem ipsum</title>
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#${nome}" href="/dist/assets/core/images/iconset/sprite.svg#${nome}"></use>
        </svg>
    </span>
</td>`
      : figma.code`<td>${testo}</td>`

export default {
  example: cella,
  id: 'atom-table-cell',
  metadata: { nestable: true },
}
