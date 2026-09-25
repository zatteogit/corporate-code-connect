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

// In `Scroll` la barra federata in Figma è spenta e `findConnectedInstance` non la trova; nel kit resta nel
// DOM (`.sticky-mid` la sposta soltanto), quindi si scrive la stessa section che esce in `Default`.
const fedbarKit = figma.code`<section class="section section-fedbar">
      <div class="section-wrap">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <div class="section-fedbar-wrap">
                <div class="fedbar-wrap">
                  <ul class="nav fedbar-nav">
                    <li>
                      <button class="offcanvas-toggle pi-targetarea" aria-label="I nostri siti" type="button" aria-haspopup="true" aria-controls="siti-navigazione" aria-expanded="false">I nostri siti</button>
                    </li>
                    <li>
                      <a class="pi-targetarea" href="#" title="TgPoste">
                        <img alt="TG Poste" src="/dist/assets/core/images/loghi/logo-tg-poste@2x.png" srcset="/dist/assets/core/images/loghi/logo-tg-poste@2x.png 2x" class="logo-tgposte">
                      </a>
                    </li>
                  </ul>
                </div>
                <div class="fedbar-wrap">
                  <ul class="nav fedbar-nav">
                    <li class="d-none d-lg-flex fedbar-object">PST 9,12€ <span class="badge rounded-pill text-bg-success">+1,46</span></li>
                    <li>
                      <a href="#" lang="en" class="fedbar-object" aria-label="English">
                        <span class="icon">
                          <svg focusable="false">
                            <title>English</title>
                            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#042a-panorama-m" href="/dist/assets/core/images/iconset/sprite.svg#042a-panorama-m"></use>
                          </svg>
                        </span>English
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`

export default {
  example: figma.code`<header class="sticky">
  <div class="sticky-wrap${state}">
    ${fedbar && fedbar.type === 'INSTANCE' ? fedbar.executeTemplate().example : fedbarKit}
    ${navbar && navbar.type === 'INSTANCE' ? navbar.executeTemplate().example : ''}
  </div>
</header>`,
  id: 'mod-header',
  metadata: { nestable: false },
}
