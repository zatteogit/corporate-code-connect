// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7525-124846
// source=html kit/docs/includes/code/code-html-ui-form-state.html
// component=comp-input-field
//
// Markup da code-html-ui-form-state.html e -generica.html. Gli stati del kit sono
// classi sull'etichetta, sul campo e sull'addon (`is-valid`, `is-invalid`, `disabled`
// sull'etichetta e l'attributo `disabled` sul campo); il sola lettura è
// `form-control-plaintext` con `readonly`. Prefisso e suffisso sono l'`input-group`
// con `.input-group-text`; l'icona finale è l'`.input-group-addon` col bottone (005a-info-m).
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
const content = instance.getEnum('content', { placeholder: 'placeholder', value: 'value' })
const affix = instance.getEnum('prefix/suffix', { prefix: 'prefix', suffix: 'suffix', none: 'none' })

const label = instance.getString('label')
const placeholder = instance.getString('placeholder')
const value = instance.getString('value')
const prefix = instance.getString('prefix')
const suffix = instance.getString('suffix')
const hasSupporting = instance.getBoolean('has-supporting-text')
const supporting = instance.getString('supporting-text')
// Nelle varianti `suffix` il layer dell'icona finale non c'è; in `read-only` è una matita
// (002a-edit-m) che il campo `form-control-plaintext` del kit non ha.
const hasTrailing =
  instance.getBoolean('has-trailing-icon') && affix !== 'suffix' && status !== 'read-only'
// `has-prefix-choice` e `has-suffix-choice` (chevron dentro il prefisso/suffisso): il kit ha
// solo `.input-group-text` statico, nessuna scelta nell'addon. Esclusi.

const stateClass = status === 'error' ? ' is-invalid' : status === 'valid' ? ' is-valid' : ''
const labelClass = status === 'disabled' ? ' disabled' : stateClass
const readOnly = status === 'read-only'
const controlClass = readOnly ? 'form-control-plaintext' : `form-control${stateClass}`
const attrs = readOnly ? ' readonly' : status === 'disabled' ? ' disabled' : ''
const contentAttr = content === 'value' ? ` value="${value}"` : ` placeholder="${placeholder}"`

const input = figma.code`<input type="text" class="${controlClass}" id="form-campo"${contentAttr}${attrs}>`

const addon = figma.code`<span class="input-group-addon">
        <button type="button">
            <span class="icon">
                <svg focusable="false">
                    <title>Maggiori dettagli sui dati extra</title>
                    <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#005a-info-m" href="/dist/assets/core/images/iconset/sprite.svg#005a-info-m"></use>
                </svg>
            </span>
        </button>
    </span>`

const inGroup = affix !== 'none' || hasTrailing
const field = inGroup
  ? figma.code`<div class="input-group">
    ${affix === 'prefix' ? figma.code`<span class="input-group-text${labelClass}">${prefix}</span>` : ''}
    ${input}
    ${affix === 'suffix' ? figma.code`<span class="input-group-text${labelClass}">${suffix}</span>` : ''}
    ${hasTrailing ? addon : ''}
</div>`
  : input

// Dopo un `input-group` il kit usa `.form-text` con lo stato; accanto al campo nudo usa i feedback.
const feedbackClass = inGroup
  ? `form-text${stateClass}`
  : status === 'error'
    ? 'invalid-feedback'
    : status === 'valid'
      ? 'valid-feedback'
      : 'form-text'

export default {
  example: figma.code`<label for="form-campo" class="form-label${labelClass}">${label}</label>
${field}
${hasSupporting ? figma.code`<div class="${feedbackClass}">${supporting}</div>` : ''}`,
  id: 'comp-input-field',
  metadata: { nestable: true },
}
