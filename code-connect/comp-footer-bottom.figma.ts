// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4292-50269
// source=html kit/dist/includes/footer/footer-section-extra.html (senza badge: footer-section-extra-slim.html)
// component=comp-footer-bottom
//
// La `section.section-footer.section-footer-extra` del kit. Il commento del kit dice che senza
// partner si toglie il blocco dei badge e si passa alla struttura «Slim»: è `has-partner-badges`.
// Gli slot `logos` e `link` stanno dove il kit ha i `li` dei badge e dei link legali. I link sono i TEXT dello
// slot `link`, ognuno un `li > a.d-block`. I badge in Figma sono immagini (rettangoli), che Code Connect non
// legge: escono i due badge del kit (webranking e top employer), gli stessi che portano le istanze.
import figma from 'figma'

const instance = figma.selectedInstance

// Il responsive lo fa il CSS (`order-lg-*`, `flex-xxl-row`, `justify-content-md-start`…).
const breakpoint = instance.getEnum('breakpoint', { xs: '', md: '', lg: '', xxl: '' })
const hasBadges = instance.getBoolean('has-partner-badges')
// `logos` e `link` (SLOT) non si interpolano interi: uscivano come JSX (`<Union />`, `<Col />`…).
const c = instance.findText('© Poste Italiane 2026')
const copyright = c && c.type === 'TEXT' ? c.textContent : '© Poste Italiane 2026'
const testiLink = instance.findLayers((l) =>
  l.type === 'TEXT' &&
  (l.__containingSlotName__
    ? l.__containingSlotName__ === 'link'
    : l.name !== '© Poste Italiane 2026' && !/Partita IVA/.test(l.textContent)),
)
const link = testiLink
  .map((t) => (t.type === 'TEXT' ? figma.code`
                        <li><a class="d-block" href="#" title="${t.textContent}">${t.textContent}</a></li>`.sections : []))
  .flat()
const logos = figma.code`<li>
                        <a href="#" title="Lorem ipsum">
                          <img class="img-fluid partner-badge w-100" alt="Lorem ipsum" src="/dist/assets/core/images/loghi/webranking-badge.webp" srcset="/dist/assets/core/images/loghi/webranking-badge.webp 1x, /dist/assets/core/images/loghi/webranking-badge@2x.webp 2x">
                        </a>
                      </li>
                      <li>
                        <a href="#" title="Lorem ipsum">
                          <img class="img-fluid partner-badge w-100" alt="Lorem ipsum" src="/dist/assets/core/images/loghi/top-employer-badge.webp" srcset="/dist/assets/core/images/loghi/top-employer-badge.webp 1x, /dist/assets/core/images/loghi/top-employer-badge@2x.webp 2x">
                        </a>
                      </li>`

export default {
  example: figma.code`<section class="section section-footer section-footer-extra${breakpoint}">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-sm-12">
          ${hasBadges ? figma.code`<div class="row my-4">
            <div class="col-12">
              <div class="row g-4">
                <div class="col-12 col-lg-6 col-xl-5 order-lg-1">
                  <div class="d-flex justify-content-center align-items-center justify-content-md-start justify-content-lg-end h-100 flex-wrap">
                    <ul class="list-unstyled d-flex align-items-center gap-3 m-0">
                      ${logos}
                    </ul>
                  </div>
                </div>
                <div class="col-12 col-lg-6 col-xl-7 order-lg-0">
                  <div class="d-flex flex-column flex-xxl-row align-items-center justify-content-center align-items-md-start align-items-xxl-center justify-content-xxl-start gap-3 gap-xxl-4 h-100">
                    <span class="d-flex">
                      <span class="text-nowrap">${copyright}</span>
                    </span>
                    <div class="d-flex base-footer">
                      <ul class="list-unstyled d-flex flex-row flex-wrap justify-content-center justify-content-md-start gap-3 gap-xl-4">${link}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>` : figma.code`<div class="row my-4">
            <div class="col-12">
              <div class="d-flex flex-column flex-md-row align-items-center justify-content-center align-items-md-start align-items-xxl-center justify-content-md-start gap-3 gap-xxl-4 h-100">
                <span class="d-flex">
                  <span class="text-nowrap">${copyright}</span>
                </span>
                <div class="d-flex base-footer">
                  <ul class="list-unstyled d-flex flex-row flex-wrap justify-content-center justify-content-md-center gap-3 gap-xl-4">${link}
                  </ul>
                </div>
              </div>
            </div>
          </div>`}
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'comp-footer-bottom',
  metadata: { nestable: true },
}
