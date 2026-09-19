// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4408-11912
// source=html kit/docs/includes/code/code-html-ui-button.html (vetrina: docs/ui-button.shtml)
// component=.atom-button
//
// I valori delle varianti sono i selettori del kit: `type` dà la classe `btn-*`,
// `size` dà `btn-sm` (il default del kit non ha classe), `state=disabled` dà
// l'attributo. Rinominati il 17/09 — prima Figma diceva `tertiary-ghost`,
// `primary-transparent` e `large`, e il template generava classi che nel kit non
// esistono. Rinominato `.atom-button` il 19/09: il bottone è un atomo.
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
const size = instance.getEnum('size', { default: '', sm: 'btn-sm' })

const state = instance.getEnum('state', { default: '', hover: '', disabled: 'disabled' })

// `btn-icon` è un modificatore del kit, non un tipo: lo porta la presenza dell'icona.
const conIcona = instance.getBoolean('has-leading-icon') || instance.getBoolean('has-trailing-icon')
const etichetta = instance.getString('label')

export default {
  example: figma.code`
    <button
      type="button"
      class="btn${size ? ' ' + size : ''}${conIcona ? ' btn-icon' : ''} ${type}"
      ${state === 'disabled' ? 'disabled="disabled"' : ''}
    >
      ${conIcona ? '<span class="icon"><svg focusable="false"><title>…</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>' : ''}${etichetta}
    </button>
  `,
  id: 'comp-standard-button',
  metadata: {
    nestable: true,
  },
}
