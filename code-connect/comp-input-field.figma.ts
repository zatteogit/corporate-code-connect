// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7525-124846
// source=html kit/docs/includes/code/code-html-ui-form-state.html
// component=comp-input-field
//
// Markup da code-html-ui-form-state.html e -generica.html. Gli stati del kit sono
// classi sull'etichetta, sul campo e sull'addon (`is-valid`, `is-invalid`, `disabled`
// sull'etichetta e l'attributo `disabled` sul campo); il sola lettura è
// `form-control-plaintext` con `readonly`. Prefisso e suffisso sono l'`input-group`
// con `.input-group-text`; l'icona finale è l'`.input-group-addon` col bottone: 005a-info-m nella vetrina,
// 012a-calendar-month-m nei campi data di comunicati.shtml. Il nome si legge dal layer dell'icona scelta in
// `trailing-icon` (INSTANCE_SWAP), non dal nome dello scambio.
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
// (002a-edit-m, non legata allo scambio) che il campo `form-control-plaintext` del kit non ha.
const hasTrailing =
  instance.getBoolean('has-trailing-icon') && affix !== 'suffix' && status !== 'read-only'
// `trailing-icon`: prima dallo snippet dell'icona connessa, poi dal layer
// Le icone della library esterna hanno un Code Connect loro: per il runtime sono istanze connesse, non layer.
// Il nome dello sprite si legge dal loro snippet (`#001b-arrow-forward-m`).
function spriteDa(radice: any): { nome?: string; codice: string; layer: string } | undefined {
  if (!radice || radice.type !== 'INSTANCE') return undefined
  for (const c of radice.findConnectedInstances((n: any) => n.codeConnectId() !== 'atom-button', { traverseInstances: true })) {
    if (!c || c.type !== 'INSTANCE') continue
    const codice = (c.executeTemplate().example as any[]).map((x) => (x && typeof x.code === 'string' ? x.code : '')).join('')
    const m = codice.match(/#(\d{3}[a-z]?-[\w-]+)/)
    return { nome: m ? m[1] : undefined, codice, layer: c.name || '' }
  }
  return undefined
}
// `trailing-icon` si legge dal layer che governa (il primo layer d'icona del campo).
const livelloIcona = instance.findLayers(
  (l) => l.type === 'INSTANCE' && /^(base|dettaglio|icon-inline|illustrazione|pilastri)\//.test(l.name),
)[0]
const connessa = spriteDa(instance)
const icona =
  (connessa && connessa.nome) || (livelloIcona && livelloIcona.type === 'INSTANCE' ? livelloIcona.name.split('/').pop() : '005a-info-m')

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
                    <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#${icona}" href="/dist/assets/core/images/iconset/sprite.svg#${icona}"></use>
                </svg>
            </span>
        </button>
    </span>`

const inGroup = affix !== 'none' || hasTrailing
const field = inGroup
  ? figma.code`<div class="input-group">${affix === 'prefix' ? figma.code`
    <span class="input-group-text${labelClass}">${prefix}</span>` : ''}
    ${input}${affix === 'suffix' ? figma.code`
    <span class="input-group-text${labelClass}">${suffix}</span>` : ''}${hasTrailing ? figma.code`
    ${addon}` : ''}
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
${field}${hasSupporting ? figma.code`
<div class="${feedbackClass}">${supporting}</div>` : ''}`,
  id: 'comp-input-field',
  metadata: { nestable: true },
}
