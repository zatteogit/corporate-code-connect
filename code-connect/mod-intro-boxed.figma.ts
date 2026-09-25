// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4347-181241
// source=html kit/docs/includes/code/code-html-ui-module-intro-concept-boxed.html + dist/includes/object/module-intro-boxed-01.html (mode=minimal: module-intro-boxed-minimal-01.html in dist/pages/foglia-manager.shtml)
// component=mod-intro-boxed
//
// `section.section-module.module-intro.concept-boxed`; `mode=minimal` aggiunge `mode-minimal`
// e nel kit impila titolo e foto in due `col-12`, invece di `col-lg-4` + `col-lg-8`. In `minimal` la foto
// (picsum 669, senza la sorgente da lg) c'è sempre nel markup: da lg la nasconde il CSS (`core.css:18907`),
// quindi si scrive anche quando in Figma, da lg, non si vede. Il modulo
// Figma contiene solo `.atom-intro-boxed-element`, che non ha un template: si leggono le sue
// proprietà e si scrivono i pezzi del kit; briciole, titoli e CTA hanno template propri.
import figma from 'figma'

const instance = figma.selectedInstance

const mode = instance.getEnum('mode', { default: '', minimal: ' mode-minimal' })
const minimal = instance.getEnum('mode', { default: false, minimal: true })

const el = instance.findInstance('.atom-intro-boxed-element')
let hasBreadcrumbs = false
let hasImg = true
// `breakpoint`, `bg-color`, `is-carousel` e `has-abstract` dell'elemento non si leggono: il
// breakpoint lo fa il CSS; il fondo `alt` è quello di `concept-boxed`; il carosello e l'abstract
// sotto la foto non hanno un corrispettivo nell'intro boxed del kit.
let crumbsCode: any = ''
let headingsCode: any = ''
if (el && el.type === 'INSTANCE') {
  hasBreadcrumbs = el.getBoolean('has-breadcrumbs')
  hasImg = el.getEnum('has-img', { true: true, false: false }) === true
  const crumbs = el.findInstance('.atom-breadcrumbs')
  if (crumbs && crumbs.type === 'INSTANCE') crumbsCode = crumbs.executeTemplate().example
  const headings = el.findInstance('.atom-main-headings')
  if (headings && headings.type === 'INSTANCE') headingsCode = headings.executeTemplate().example
}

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
        </div>` : hasImg ? figma.code`
        <div class="col-lg-8">${picture}
        </div>` : ''}
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-intro-boxed',
  metadata: { nestable: false },
}
