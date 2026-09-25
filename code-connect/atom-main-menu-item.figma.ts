// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3717-43652
// source=html kit/dist/includes/header/navbar-section-default.html
// component=.atom-main-menu-item
//
// Il bottone «Menu» della navbar (`button.navbar-object.navbar-object-mainmenu` con l'icona
// tonda gialla). L'etichetta non è una proprietà: si legge dal layer `label`. Nel kit
// sotto md l'etichetta è nascosta (`d-none d-md-block`).
import figma from 'figma'

const instance = figma.selectedInstance

// `state=hover` è uno stato CSS (`:hover`), non una classe.
const state = instance.getEnum('state', { default: '', hover: '' })
const t = instance.findText('label')
const label = t && t.type === 'TEXT' ? t.textContent : 'Menu'

export default {
  example: figma.code`<li>
  <button id="mn-ctrl" class="navbar-object offcanvas-toggle navbar-object-mainmenu${state}" type="button" aria-haspopup="true"
    aria-controls="menu-navigazione" aria-expanded="false" aria-label="Menu di navigazione">
    <span class="icon icon-round icon-round-yellow icon-round-xs-trasparent">
      <svg focusable="false">
        <title>Menu di navigazione</title>
        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#034a-menu-m"></use>
      </svg>
    </span>
    <span class="obj-label"><span class="d-none d-md-block">${label}</span></span>
  </button>
</li>`,
  id: 'atom-main-menu-item',
  metadata: { nestable: true },
}
