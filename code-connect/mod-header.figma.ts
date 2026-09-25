// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4292-50148
// source=html kit/dist/pages/index.shtml (header: include header/header-section-fedbar.html e header/navbar-section-default.html)
// component=mod-header
//
// L'`header.sticky` delle pagine del kit: barra federata (che in Figma segue la produzione,
// v. comp-header-barra-federata) e navbar, dai loro template.
import figma from 'figma'

const instance = figma.selectedInstance

// `Scroll` è lo stato che `stickyHeader()` (utilita.js) scrive in pagina: `.sticky-mid` sulla
// `.sticky-wrap`, che fa salire la barra federata fuori vista.
const state = instance.getEnum('state', { Default: '', Scroll: ' sticky-mid' })

const fedbar = instance.findConnectedInstance('comp-header-barra-federata')
const navbar = instance.findConnectedInstance('comp-header-main')

export default {
  example: figma.code`<header class="sticky">
  <div class="sticky-wrap${state}">
    ${fedbar && fedbar.type === 'INSTANCE' ? fedbar.executeTemplate().example : ''}
    ${navbar && navbar.type === 'INSTANCE' ? navbar.executeTemplate().example : ''}
  </div>
</header>`,
  id: 'mod-header',
  metadata: { nestable: false },
}
