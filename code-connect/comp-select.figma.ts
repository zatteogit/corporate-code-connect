// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7530-43279
// source=html kit/docs/includes/code/code-html-ui-form-state.html
// component=comp-select
//
// Markup da code-html-ui-form-state.html e -generica.html: `form-select` con gli stati
// sull'etichetta e sulla select (`is-valid`, `is-invalid`, `disabled`), e sotto il messaggio
// `valid-feedback`/`invalid-feedback` come accanto a ogni campo nudo del kit (form-state.html:18,25).
// Il kit non ha una select in sola lettura: si usa il suo campo `readonly` (`form-control-plaintext`).
// La chevron (layer `base/007a-expand-more-m`) è lo sfondo SVG di `.form-select`: nessun markup.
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

const label = instance.getString('label')
const value = instance.getString('value')
const hasSupporting = instance.getBoolean('has-supporting-text')
const supporting = instance.getString('supporting-text')

const stateClass = status === 'error' ? ' is-invalid' : status === 'valid' ? ' is-valid' : ''
const labelClass = status === 'disabled' ? ' disabled' : stateClass

const control =
  status === 'read-only'
    ? figma.code`<input type="text" readonly class="form-control-plaintext" id="form-select" value="${value}">`
    : figma.code`<select class="form-select${stateClass}" aria-label="${label}" id="form-select"${status === 'disabled' ? ' disabled' : ''}>
    <option>Seleziona</option>
    <option value="1" selected>${value}</option>
</select>`

const feedbackClass = status === 'error' ? 'invalid-feedback' : status === 'valid' ? 'valid-feedback' : 'form-text'

export default {
  example: figma.code`<label for="form-select" class="form-label${labelClass}">${label}</label>
${control}${hasSupporting ? figma.code`
<div class="${feedbackClass}">${supporting}</div>` : ''}`,
  id: 'comp-select',
  metadata: { nestable: true },
}
