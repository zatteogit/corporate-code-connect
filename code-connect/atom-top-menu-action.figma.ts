// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3717-43643
// source=html kit/dist/includes/header/header-section-fedbar.html
// component=.atom-top-menu-action
//
// Azione a destra della barra federata: il link «English» del kit (`a.fedbar-object`
// con icona). L'icona resta `042a-panorama-m` del kit; la library usa il globo
// (`base/083-language`) come la produzione, differenza segnalata in SEGNALAZIONI-KIT.md.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
// `state=hover` è uno stato CSS (`:hover`), non una classe.
const state = instance.getEnum('state', { default: '', hover: '' })

export default {
  example: figma.code`<li>
  <a href="#" lang="en" class="fedbar-object${state}" aria-label="${label}">
    <span class="icon">
      <svg focusable="false">
        <title>${label}</title>
        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#042a-panorama-m" href="/dist/assets/core/images/iconset/sprite.svg#042a-panorama-m"></use>
      </svg>
    </span>${label}
  </a>
</li>`,
  id: 'atom-top-menu-action',
  metadata: { nestable: true },
}
