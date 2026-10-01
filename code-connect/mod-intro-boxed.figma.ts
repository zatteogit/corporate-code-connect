// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4347-179983
// source=html kit/docs/includes/code/code-html-ui-module-intro-concept-boxed.html + dist/includes/object/module-intro-boxed-01.html (mode=minimal: module-intro-boxed-minimal-01.html in dist/pages/foglia-manager.shtml)
// component=mod-intro-boxed
//
// `section.section-module.module-intro.concept-boxed`; `mode-minimal` quando `has-img=false` (da lg il kit
// nasconde la foto della minimal col CSS, `core.css:18907`, e in Figma la variante lg senza foto è la minimal; sotto
// lg il kit impila titolo e foto in entrambe le forme). Dal 30/09 (CODA 4.433) è il modulo stesso: l'involucro che
// conteneva `.atom-intro-boxed-element` è stato tolto e l'elemento promosso a `mod-intro-boxed`, per i tier
// (`.atom-` ⊂ `mod-`) e per il kit, dove il modulo è la `section`. Briciole, titoli e CTA hanno template propri.
import figma from 'figma'

const instance = figma.selectedInstance

// `breakpoint` non si legge: lo fa il CSS, e il fondo (grigio da lg con la foto e sempre nella `mode-minimal`) viene
// dalla variante, non da un asse, come nel kit dove lo decide `concept-boxed`;
// `is-carousel` non ha un corrispettivo nell'intro boxed del kit.
const hasBreadcrumbs = instance.getBoolean('has-breadcrumbs')
const hasImg = instance.getEnum('has-img', { true: true, false: false }) === true
const minimal = !hasImg
const mode = minimal ? ' mode-minimal' : ''
let crumbsCode: any = ''
let headingsCode: any = ''
const crumbs = instance.findInstance('.atom-breadcrumbs')
if (crumbs && crumbs.type === 'INSTANCE') crumbsCode = crumbs.executeTemplate().example
const headings = instance.findInstance('.atom-main-headings')
if (headings && headings.type === 'INSTANCE') headingsCode = headings.executeTemplate().example

const pictureMinimal = figma.code`
          <div class="img-module">
            <div class="picture-wrap">
              <picture>
                <source media="(min-width: 768px)" srcset="https://picsum.photos/id/669/720/309.webp" type="image/webp">
                <source media="(max-width: 767px)" srcset="https://picsum.photos/id/669/575/309.webp" type="image/webp">
                <img fetchpriority="high" src="https://picsum.photos/id/669/912/390.webp" class="" alt="Lorem ipsum">
              </picture>
            </div>
          </div>`

const picture = figma.code`
          <div class="img-module">
            <div class="picture-wrap">
              <picture>
                <source media="(min-width: 992px)" srcset="https://picsum.photos/id/737/912/390.webp" type="image/webp">
                <source media="(min-width: 768px)" srcset="https://picsum.photos/id/737/720/309.webp" type="image/webp">
                <source media="(max-width: 767px)" srcset="https://picsum.photos/id/737/575/309.webp" type="image/webp">
                <img fetchpriority="high" src="https://picsum.photos/id/737/912/390.webp" class="" alt="Lorem ipsum">
              </picture>
            </div>
          </div>`

export default {
  example: figma.code`
<section class="section section-module module-intro concept-boxed${mode}">
  <div class="section-wrap">
    <div class="container">${hasBreadcrumbs ? figma.code`
      <div class="row">
        <div class="col-12">
          ${crumbsCode}
        </div>
      </div>` : ''}
      <div class="row">
        <div class="${minimal ? 'col-12' : 'col-lg-4'}">
          <div class="module-wrap">
            <div class="module">
              <div class="row">
                <div class="col-12">
                  ${headingsCode}
                </div>
              </div>
            </div>
          </div>
        </div>${minimal ? figma.code`
        <div class="col-12">${pictureMinimal}
        </div>` : figma.code`
        <div class="col-lg-8">${picture}
        </div>`}
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-intro-boxed',
  metadata: { nestable: false },
}
