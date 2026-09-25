// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4292-49005
// source=html kit/dist/includes/header/navbar-section-default.html
// component=comp-header-main
//
// La `section.section-navbar` del kit: menu a sinistra, logo al centro, ricerca a destra.
// Il bottone menu è `.atom-main-menu-item` (template annidato); la ricerca in Figma è la stessa
// istanza con l'icona scambiata, quindi si scrive il link di ricerca del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `state=scroll` in Figma segue la produzione (niente logo, etichetta = sezione); nel kit lo
// scorrimento è `.sticky-wrap.sticky-mid` su `mod-header` e la navbar non cambia markup.
const state = instance.getEnum('state', { default: '', scroll: '' })

const menu = instance.findConnectedInstance('atom-main-menu-item')

export default {
  example: figma.code`<section class="section section-navbar${state}">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-12">
          <div class="section-navbar-wrap">
            <div class="row">
              <div class="col-12">
                <nav class="navbar navbar-default" id="nav-def-pi" aria-label="barra di navigazione: menu e ricerca del sito">
                  <div class="navbar-header">
                    <div class="navbar-wrap w-100 justify-content-start">
                      <ul class="nav navbar-nav">
                        ${menu && menu.type === 'INSTANCE' ? menu.executeTemplate().example : ''}
                      </ul>
                    </div>
                    <div class="navbar-wrap">
                      <a class="navbar-brand" href="/" title="Torna a Poste.it">
                        <img id="logo" alt="Logo PosteItaliane" src="/dist/assets/core/images/loghi/posteitaliane.svg">
                      </a>
                    </div>
                    <div class="navbar-wrap w-100 justify-content-end">
                      <ul class="nav navbar-nav">
                        <li>
                          <a class="navbar-object" href="#" title="Cerca nel sito">
                            <span class="icon icon-round icon-round-yellow">
                              <svg focusable="false">
                                <title>Cerca nel sito</title>
                                <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#025a-search-m"></use>
                              </svg>
                            </span>
                            <span class="obj-label"><span class="visually-hidden">Cerca</span></span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'comp-header-main',
  metadata: { nestable: true },
}
