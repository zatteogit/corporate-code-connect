// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2641-2322
// source=html kit/dist/includes/footer/footer-section-info.html
// component=comp-footer-main
//
// La `section.section-footer.section-footer-info` del kit: marchio e social, poi
// «Informazioni societarie» e «Sede legale». I testi non sono proprietà: sono quelli del kit.
// `variant=mini` (solo il marchio) non ha un corrispettivo nel kit: si tiene la sola colonna
// del marchio, con le classi del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// Il responsive lo fa il CSS (`col-lg-4 col-xl-3`, `align-items-md-start`…): nessuna classe.
const breakpoint = instance.getEnum('breakpoint', { xs: '', md: '', lg: '', xxl: '' })
const variant = instance.getEnum('variant', { default: 'default', mini: 'mini' })

export default {
  example: figma.code`<section class="section section-footer section-footer-info${breakpoint}">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          <h2 class="visually-hidden">Footer</h2>
          <div class="row my-4 my-md-3 py-md-4">
            <div class="col-12">
              <div class="row g-4">
                <div class="col-12 col-lg-4 col-xl-3 d-flex flex-column align-items-center align-items-md-start justify-content-lg-start gap-3 gap-md-4 mb-md-3">
                  <div class="footer-media-area">
                    <img src="/dist/assets/core/images/loghi/logo-poste-italiane-medium.png"
                      srcset="/dist/assets/core/images/loghi/logo-poste-italiane-medium@2x.png 2x" alt="Poste Italiane"
                      class="img-fluid">
                  </div>
                  ${variant === 'default' ? figma.code`<div class="footer-media-area">
                    <ul class="social-bar">
                      <li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale FaceBook, in una nuova finestra del browser" href="#" target="_blank">
                        <svg focusable="false"><title>Facebook</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#503a-facebook-c"></use></svg>
                        <span class="visually-hidden">Facebook</span></a></span></li>
                      <li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale Twitter, in una nuova finestra del browser" href="#" target="_blank">
                        <svg focusable="false"><title>Twitter</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#505a-twitter-c"></use></svg>
                        <span class="visually-hidden">Twitter</span></a></span></li>
                      <li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale Linkedin, in una nuova finestra del browser" href="#" target="_blank">
                        <svg focusable="false"><title>Linkedin</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#507a-linkedin-c"></use></svg>
                        <span class="visually-hidden">Linkedin</span></a></span></li>
                      <li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale Youtube, in una nuova finestra del browser" href="#" target="_blank">
                        <svg focusable="false"><title>Youtube</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#506a-youtube-c"></use></svg>
                        <span class="visually-hidden">Youtube</span></a></span></li>
                      <li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale Instagram, in una nuova finestra del browser" href="#" target="_blank">
                        <svg focusable="false"><title>Instagram</title><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#504a-Instagram-c"></use></svg>
                        <span class="visually-hidden">Instagram</span></a></span></li>
                    </ul>
                  </div>` : ''}
                </div>
                ${variant === 'default' ? figma.code`<div class="col-12 col-md-6 col-lg-4 col-xl-5">
                  <h3 class="h6 d-block">Informazioni societarie</h3>
                  <ul class="footer-column list-unstyled">
                    <li>Poste Italiane S.p.A.</li>
                    <li>Capitale Sociale: 1.306.110.000 euro i.v.</li>
                    <li>Codice Fiscale e Registro Imprese Roma 97103880585</li>
                    <li>N. Iscrizione al REA 842633</li>
                    <li>Partita IVA 01114601006</li>
                  </ul>
                </div>
                <div class="col-12 col-md-6 col-lg-4">
                  <h3 class="h6 d-block">Sede legale</h3>
                  <ul class="footer-column list-unstyled">
                    <li>Viale Europa, 190 - 00144 Roma</li>
                    <li>Tel. +39 06 5958.1</li>
                  </ul>
                </div>` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'comp-footer-main',
  metadata: { nestable: true },
}
