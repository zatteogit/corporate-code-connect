// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7527-10681
// source=html kit/docs/includes/code/code-html-ui-form-state.html
// component=.atom-radio-item
//
// Un `.form-check` del kit (code-html-ui-form-state.html): `selected` è `checked`, gli stati
// sono `is-invalid`/`is-valid` sull'input e l'attributo `disabled`. L'id è d'esempio: nel kit
// ogni input ha il suo, legato al `for` dell'etichetta.
import figma from 'figma'

const instance = figma.selectedInstance

const checked = instance.getEnum('selected', { false: '', true: ' checked' })
// `warning` nel kit non esiste (niente `is-warning` in core.css): resta senza classe.
const stateClass = instance.getEnum('status', {
  default: '',
  error: ' is-invalid',
  warning: '',
  valid: ' is-valid',
  disabled: '',
})
const disabled = instance.getEnum('status', {
  default: '',
  error: '',
  warning: '',
  valid: '',
  disabled: ' disabled',
})
const value = instance.getString('value')

export default {
  example: figma.code`<div class="form-check">
    <input class="form-check-input${stateClass}" type="radio" name="flexRadioDefault" id="form-radio-01"${checked}${disabled}>
    <label class="form-check-label" for="form-radio-01">
        ${value}
    </label>
</div>`,
  id: 'atom-radio-item',
  metadata: { nestable: true },
}
