// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7530-4212
// source=html kit/docs/includes/code/code-html-ui-form-generica.html
// component=comp-text-area
//
// Markup dalla textarea «Note» di code-html-ui-form-generica.html (`form-control`, rows 3).
// Gli stati seguono il resto del form del kit (code-html-ui-form-state.html): classi
// `is-valid`/`is-invalid` su etichetta e campo, `disabled`; sola lettura = `readonly`
// con `form-control-plaintext`, come il campo «Paese».
import figma from 'figma'

const instance = figma.selectedInstance

// `focus` è uno stato CSS; `warning` nel kit non esiste (niente `is-warning` in core.css): resta senza classe.
const status = instance.getEnum('status', {
  default: 'default',
  focus: 'default',
  error: 'error',
  valid: 'valid',
  warning: 'default',
  'read-only': 'read-only',
  disabled: 'disabled',
})
const content = instance.getEnum('content', { value: 'value', placeholder: 'placeholder' })

const label = instance.getString('label')
const value = instance.getString('value')
const placeholder = instance.getString('placeholder')
const hasSupporting = instance.getBoolean('has-supporting.text')
// Il testo di supporto non ha una proprietà TEXT: si legge dal layer.
const supportingNode = instance.findText('Supporting text')
const supporting = supportingNode && supportingNode.type === 'TEXT' ? supportingNode.textContent : ''

const stateClass = status === 'error' ? ' is-invalid' : status === 'valid' ? ' is-valid' : ''
const labelClass = status === 'disabled' ? ' disabled' : stateClass
const readOnly = status === 'read-only'
const controlClass = readOnly ? 'form-control-plaintext' : `form-control${stateClass}`
const attrs = readOnly ? ' readonly' : status === 'disabled' ? ' disabled' : ''
const placeholderAttr = content === 'placeholder' ? ` placeholder="${placeholder}"` : ''
const body = content === 'value' ? value : ''
const feedbackClass =
  status === 'error' ? 'invalid-feedback' : status === 'valid' ? 'valid-feedback' : 'form-text'

export default {
  example: figma.code`<label for="form-note" class="form-label${labelClass}">${label}</label>
<textarea class="${controlClass}" id="form-note" rows="3"${placeholderAttr}${attrs}>${body}</textarea>
${hasSupporting ? figma.code`<div class="${feedbackClass}">${supporting}</div>` : ''}`,
  id: 'comp-text-area',
  metadata: { nestable: true },
}
