// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7527-10784
// source=html kit/docs/includes/code/code-html-ui-form-generica.html
// component=comp-selection
//
// Il gruppo di radio o checkbox del kit è un `fieldset` con `legend.form-label` e i
// `.form-check` in colonna (code-html-ui-form-generica.html). Gli item arrivano dallo slot
// `options` (`.atom-radio-item` / `.atom-checkbox-item`, ognuno col suo template).
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const options = instance.getSlot('options')
// `type` escluso: radio o checkbox lo dicono gli item nello slot, non il gruppo.
// `orientation` escluso: il kit mostra solo gruppi in colonna; in orizzontale Bootstrap
// userebbe `form-check-inline` su ogni item, che il gruppo non può scrivere.

export default {
  example: figma.code`<fieldset>
    <legend class="form-label">${label}</legend>
    ${options}
</fieldset>`,
  id: 'comp-selection',
  metadata: { nestable: true },
}
