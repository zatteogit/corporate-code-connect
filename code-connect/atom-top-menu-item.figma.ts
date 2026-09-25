// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3717-43630
// source=html kit/dist/includes/header/header-section-fedbar.html
// component=.atom-top-menu-item
//
// Voce della barra federata (`ul.nav.fedbar-nav > li`). Con la tendina è il
// `button.offcanvas-toggle.pi-targetarea` del kit (in Figma «I nostri siti», la forma della
// produzione); senza è il link `a.pi-targetarea`. Il chevron nel kit non è nel markup.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const hasDropdown = instance.getBoolean('has-dropdown')
// `active` è la classe `active`, come «Privati» nel kit: vale anche per la voce con la tendina.
const active = instance.getEnum('active', { false: '', true: ' active' })
// `state=hover` è uno stato CSS (`:hover`), non una classe.
const state = instance.getEnum('state', { default: '', hover: '' })

export default {
  example: figma.code`<li>
  ${hasDropdown
    ? figma.code`<button class="offcanvas-toggle pi-targetarea${active}${state}" aria-label="${label}" type="button" aria-haspopup="true" aria-controls="siti-navigazione" aria-expanded="false">${label}</button>`
    : figma.code`<a class="pi-targetarea${active}${state}" href="#" title="${label}">
    <span>${label}</span>
  </a>`}
</li>`,
  id: 'atom-top-menu-item',
  metadata: { nestable: true },
}
