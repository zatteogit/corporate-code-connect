// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-16334
// source=html kit/dist/includes/object/module-display-photo-01.html, nella section di dist/pages/foglia-customerexp.shtml:510-513 (vetrina: docs/includes/code/code-html-ui-module-display-concept-photo-*.html)
// component=mod-visual-accent
//
// Il pannello giallo con il bollino è il `section.section-module.module-display.concept-photo.module-overlay`
// del kit con `data-pi-overlay="primary-accent" data-bs-theme="light"` (la CODA 4.14 lo dava senza àncora: falso).
// Titolo in `col-md-5 col-xxl-4` (`.module-heading.px-3`, `h2.heading.fw-medium`), foto in `col-md-7 col-xxl-8`,
// bollino in `.rack-module.mode-center` (`box-rack` tondo da 168 con icona, `span.h4` e `a.stretched-link`).
// Le varianti `breakpoint` sono le sei tele della fascia 08 di foglia-customerexp: il responsive lo fa il CSS.
import figma from 'figma'

const instance = figma.selectedInstance

// `breakpoint`: una variante per tela, nessuna classe (il responsive lo fa il CSS del kit).
const bp = instance.getEnum('breakpoint', { xs: '', sm: '', md: '', lg: '', xl: '', xxl: '' })
const title = instance.getString('title')
const label = instance.getString('label')
const link = instance.getString('link')

export default {
  example: figma.code`<section class="section section-module module-display concept-photo module-overlay${bp}" data-pi-overlay="primary-accent" data-bs-theme="light">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-md-5 col-xxl-4">
          <div class="module-wrap pb-5 pb-md-0">
            <div class="module">
              <div class="row">
                <div class="col-12">
                  <div class="module-heading px-3">
                    <h2 class="heading fw-medium">${title}</h2>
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
        </div>
        <div class="col-12 position-relative">
          <div class="rack-module mode-center">
            <div class="rack-wrap">
              <div class="box-rack d-inline-flex rounded-circle shadow" style="width: 168px; height: 168px;">
                <div class="box-wrap d-flex flex-column align-items-center justify-content-center gap-1" style="aspect-ratio: 1/1;">
                  <div class="box-wrap d-flex align-items-center flex-shrink-0">
                    <img class="img-fluid" alt="${label}" src="/dist/assets/core/images/generic/icon-pilastri-green.svg" style="width: 3rem; height: 3rem;">
                  </div>
                  <div class="box-wrap d-flex align-items-center">
                    <span class="h4 m-0 text-center text_neutral_40">${label}</span>
                  </div>
                  <div class="box-wrap d-flex align-items-center flex-shrink-0">
                    <a href="#" class="stretched-link" title="${label}">${link}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-visual-accent',
  metadata: { nestable: false },
}
