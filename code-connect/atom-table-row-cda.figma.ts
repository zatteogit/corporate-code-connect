// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17677-2261
// source=html kit/dist/pages/foglia-customerexp.shtml (tabella del CdA, righe 179-203)
// component=.atom-table-row — foglia-customerexp CdA (cinque colonne non uguali)
//
// Main dedicata di una riga della tabella del CdA: `th scope="row"` (nome), `td` (carica), due `td.text-center`
// con l'icona (indipendente, esecutivo) e `td` (comitati). L'icona è `span.icon.icon-success` con 010a-check-m
// oppure `span.icon.icon-error` con 009a-close-m, come nel kit. Si sceglie dall'icona messa negli scambi
// `icon-indip` e `icon-esec`: i layer si chiamano `icona indipendenza`/`icona esecutivo` a ogni scambio, quindi
// il nome del layer non dice quale icona c'è; lo dice il componente dell'istanza (`symbolId`, i due id della
// library in questo file) e, in mancanza, il nome dello sprite nel codice dell'icona.
import figma from 'figma'

const instance = figma.selectedInstance

const titolo = instance.findText('row-title')
const titoloRiga = titolo && titolo.type === 'TEXT' ? titolo.textContent : ''
const celle = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'cell-content')
function testo(i: number) {
  const t = celle[i]
  return t && t.type === 'TEXT' ? t.textContent : ''
}

// `icon-indip` e `icon-esec` (INSTANCE_SWAP) si leggono dai due layer che governano.
const ID_ICONE: Record<string, string> = { '12918:125829': '010a-check-m', '12918:125871': '009a-close-m' }
function icona(layer: string, ripiego: string) {
  const h = instance.findInstance(layer)
  if (!h || h.type !== 'INSTANCE') return ripiego
  if (ID_ICONE[h.symbolId]) return ID_ICONE[h.symbolId]
  if (h.hasCodeConnect()) {
    for (const s of h.executeTemplate().example) {
      const m = s.type === 'CODE' ? s.code.match(/(010a-check-m|009a-close-m)/) : null
      if (m) return m[1]
    }
  }
  return ripiego
}
function cella(nome: string) {
  const esito = nome === '010a-check-m' ? 'icon-success' : 'icon-error'
  return figma.code`<td class="text-center">
        <span class="icon ${esito}">
            <svg focusable="false">
                <title>lorem ipsum</title>
                <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#${nome}" href="/dist/assets/core/images/iconset/sprite.svg#${nome}"></use>
            </svg>
        </span>
    </td>`
}

export default {
  example: figma.code`<tr>
    <th scope="row">${titoloRiga}</th>
    <td>${testo(0)}</td>
    ${cella(icona('icona indipendenza', '010a-check-m'))}
    ${cella(icona('icona esecutivo', '009a-close-m'))}
    <td>${testo(1)}</td>
</tr>`,
  id: 'atom-table-row-cda',
  metadata: { nestable: true },
}
