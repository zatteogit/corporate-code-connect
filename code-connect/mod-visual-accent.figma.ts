// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-16334
// source=html kit/dist/includes/object/module-display-photo-01.html, nella section di dist/pages/foglia-customerexp.shtml:510-513 (vetrina: docs/includes/code/code-html-ui-module-display-concept-photo-*.html)
// component=mod-visual-accent
//
// Il pannello giallo con il bollino è il `section.section-module.module-display.concept-photo.module-overlay`
// del kit con `data-pi-overlay="primary-accent" data-bs-theme="light"` (la CODA 4.14 lo dava senza àncora: falso).
// Titolo in `col-md-5 col-xxl-4` (`.module-heading.px-3`, `h2.heading.fw-medium`), foto in `col-md-7 col-xxl-8`,
// bollino in `.rack-module.mode-center` dal template di `.atom-badge`. Titolo e bollino si leggono dalla
// `.atom-visual-accent-element` annidata (`Text`, `has-badge`).
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` esclusa: ha la sola opzione `Default`, nessuna classe.

// Le proprietà sono della .atom-visual-accent-element, non di questo modulo. `breakpoint` dell'elemento non si
// legge (lo fa il CSS); `has-CTA` nemmeno: il `module-display` del kit non ha CTA, e il bottone non entra.
const PROP_TESTO = 'Text'
const PROP_BADGE = 'has-badge'

const el = instance.findInstance('.atom-visual-accent-element')
const ok = el && el.type === 'INSTANCE'
const titolo = ok ? el.getPropertyValue(PROP_TESTO) : ''
const vero = (v: unknown) => v === true || v === 'true'
const conBadge = ok ? vero(el.getPropertyValue(PROP_BADGE)) : false

const bd = ok ? el.findInstance('.atom-badge') : null
const badge = bd && bd.type === 'INSTANCE' ? bd.executeTemplate().example : ''

export default {
  example: figma.code`<section class="section section-module module-display concept-photo module-overlay" data-pi-overlay="primary-accent" data-bs-theme="light">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-md-5 col-xxl-4">
          <div class="module-wrap pb-5 pb-md-0">
            <div class="module">
              <div class="row">
                <div class="col-12">
                  <div class="module-heading px-3">
                    <h2 class="heading fw-medium">${typeof titolo === 'string' ? titolo : ''}</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-7 col-xxl-8">
          <div class="img-module">
            <div class="picture-wrap">
              <picture>
                <source media="(min-width: 992px)" srcset="https://picsum.photos/id/476/2000/400.webp" type="image/webp">
                <source media="(min-width: 768px)" srcset="https://picsum.photos/id/476/991/400.webp" type="image/webp">
                <source media="(max-width: 767px)" srcset="https://picsum.photos/id/476/768/300.webp" type="image/webp">
                <img loading="lazy" src="https://picsum.photos/id/476/991/400.webp" alt="Lorem ipsum">
              </picture>
            </div>
          </div>
        </div>${conBadge ? figma.code`
        <div class="col-12 position-relative">
          <div class="rack-module mode-center">
            <div class="rack-wrap">
              ${badge}
            </div>
          </div>
        </div>` : ''}
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-visual-accent',
  metadata: { nestable: false },
}
