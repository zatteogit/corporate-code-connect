// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4408-11912
// source=html kit/docs/includes/code/code-html-ui-button.html
// component=.atom-button
//
// Markup da code-html-ui-button{,-sm,-icon,-cta}.html. I valori delle varianti sono i selettori del kit: `type` dà la classe `btn-*`,
// `size` dà `btn-sm` (il default del kit non ha classe), `state=disabled` dà
// l'attributo, `icon-only=true` è il tondo `btn-cta` del kit. Con un'icona e
// l'etichetta il kit aggiunge `btn-icon`; l'icona iniziale sta prima del testo,
// la finale dopo (come «Approfondisci» nei caroselli). Il nome dell'icona si
// ricava dal nome dell'istanza scelta in `icon-type` (`base/001b-arrow-forward-m`
// → `#001b-arrow-forward-m`, gli id dello sprite coincidono con i nomi della library).
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', {
  primary: 'btn-primary',
  'primary-accent': 'btn-primary-accent',
  'primary-basic': 'btn-primary-basic',
  secondary: 'btn-secondary',
  tertiary: 'btn-tertiary',
  link: 'btn-link',
})

// Nel kit la taglia grande è il default e non porta classe; la piccola è `btn-sm`.
const size = instance.getEnum('size', { default: '', sm: ' btn-sm' })

// `hover` è uno stato CSS (`:hover`), non ha markup.
const disabled = instance.getEnum('state', { default: false, hover: false, disabled: true })

const iconOnly = instance.getEnum('icon-only', { false: false, true: true })

const leading = instance.getBoolean('has-leading-icon')
const trailing = instance.getBoolean('has-trailing-icon')
const showLabel = instance.getBoolean('show-label')
const label = instance.getString('label')

const iconSwap = instance.getInstanceSwap('icon-type')
const iconName =
  iconSwap && iconSwap.type === 'INSTANCE' && iconSwap.name
    ? iconSwap.name.split('/').pop()
    : '001b-arrow-forward-m'

const icon = figma.code`<span class="icon">
        <svg focusable="false">
            <title>${label}</title>
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#${iconName}" href="/dist/assets/core/images/iconset/sprite.svg#${iconName}"></use>
        </svg>
    </span>`

const withIcon = !iconOnly && (leading || trailing)
const shape = iconOnly ? ' btn-cta' : withIcon ? ' btn-icon' : ''
const text = !iconOnly && showLabel ? label : ''

export default {
  example: figma.code`<button type="button" class="btn${shape}${size} ${type}"${disabled ? ' disabled="disabled"' : ''}>
    ${iconOnly || leading ? icon : ''}${text}${!iconOnly && trailing ? icon : ''}
</button>`,
  id: 'atom-button',
  metadata: { nestable: true },
}
