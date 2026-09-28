// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7527-10784
// source=html kit/docs/includes/code/code-html-ui-form-generica.html
// component=comp-selection
//
// Il gruppo di radio o checkbox del kit è un `fieldset` con `legend.form-label` e i
// `.form-check` in colonna (code-html-ui-form-generica.html), o in riga con `form-check-inline`. Gli item arrivano dallo slot
// `options` (`.atom-radio-item` / `.atom-checkbox-item`, ognuno col suo template).
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
// In orizzontale il kit mette `form-check-inline` su ogni `.form-check` (margin-right 16 più il glifo spazio fra due
// inline-block: i 20,5 della variante, CODA 4.405). Il gruppo aggiunge la classe al codice che gli item producono.
const inline = instance.getEnum('orientation', { vertical: false, horizontal: true })
// Gli item dello slot uno per uno, col loro template: lo slot interpolato intero usciva come JSX.
const slot = instance.getSlot('options')
const options = slot
  ? slot.connectedInstances.map((o) => {
      const example = o.executeTemplate().example.map((s) =>
        inline && s.type === 'CODE'
          ? { ...s, code: s.code.replace('class="form-check"', 'class="form-check form-check-inline"') }
          : s)
      return figma.code`
    ${example}`.sections
    }).flat()
  : ''
// `type` escluso: radio o checkbox lo dicono gli item nello slot, non il gruppo.

export default {
  example: figma.code`<fieldset>
    <legend class="form-label">${label}</legend>${options}
</fieldset>`,
  id: 'comp-selection',
  metadata: { nestable: true },
}
