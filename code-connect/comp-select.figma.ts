// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7530-43279
// source=html kit/docs/includes/code/code-html-ui-form-state.html
// component=comp-select
//
// Markup da code-html-ui-form-state.html e -generica.html: `form-select` con gli stati
// sull'etichetta e sulla select (`is-valid`, `is-invalid`, `disabled`). Il kit non ha una
// select in sola lettura: si usa il suo campo `readonly` (`form-control-plaintext`). Il
// prefisso usa l'`input-group` del kit, che però lo mostra solo davanti a un `input`.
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
const hasPrefix = instance.getEnum('has-prefix', { true: true, false: false })

const label = instance.getString('label')
const value = instance.getString('value')
const prefix = instance.getString('prefix')
const hasSupporting = instance.getBoolean('has-supporting-text')
const supporting = instance.getString('supporting-text')
// `has-trailing-icon` esclusa: è puntata solo sulle varianti `disabled` (chevron) e `read-only`
// (matita 002a-edit-m); nel kit la chevron è lo sfondo SVG di `.form-select` e la matita non c'è.

const stateClass = status === 'error' ? ' is-invalid' : status === 'valid' ? ' is-valid' : ''
const labelClass = status === 'disabled' ? ' disabled' : stateClass

const control =
  status === 'read-only'
    ? figma.code`<input type="text" readonly class="form-control-plaintext" id="form-select" value="${value}">`
    : figma.code`<select class="form-select${stateClass}" aria-label="${label}" id="form-select"${status === 'disabled' ? ' disabled' : ''}>
    <option>Seleziona</option>
    <option value="1" selected>${value}</option>
</select>`

const field = hasPrefix
  ? figma.code`<div class="input-group">
    <span class="input-group-text${labelClass}">${prefix}</span>
    ${control}
</div>`
  : control

export default {
  example: figma.code`<label for="form-select" class="form-label${labelClass}">${label}</label>
${field}
${hasSupporting ? figma.code`<div class="form-text${stateClass}">${supporting}</div>` : ''}`,
  id: 'comp-select',
  metadata: { nestable: true },
}
