// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2459
// source=html kit/docs/includes/code/code-html-ui-card-icon-case-01.html (large) e -case-02.html (medium); small = dist/includes/object/card-icon-02.html
// component=comp-card-icon
//
// `size` porta tre cose insieme, come nel kit: large = `icon-xl` + `span.h2` + corpo `.caption` (maiuscolo),
// medium = `icon-l` + `span.h3` + corpo `.fst-italic`, small = icona senza taglia + `span.h3` + `.card-text`.
// `img type=image bg` è l'illustrazione SVG scritta nell'HTML (dist/includes/object/card-icon-03.shtml), non
// un'icona dello sprite. L'icona viene da una library esterna senza Code Connect: ne leggo il nome dello
// sprite dal nome del layer scambiato, e se non è un'icona dello sprite resta quella del kit.
import figma from 'figma'

const instance = figma.selectedInstance

const iconSize = instance.getEnum('size', { medium: ' icon-l', large: ' icon-xl', small: '' })
const titleClass = instance.getEnum('size', { medium: 'h3', large: 'h2', small: 'h3' })
const bodyClass = instance.getEnum('size', { medium: 'fst-italic', large: 'caption', small: 'card-text' })
const imgType = instance.getEnum('img type', { icon: 'icon', 'image bg': 'image' })
const hasCTA = instance.getBoolean('has-CTA')

const SPRITE = '/dist/assets/core/images/iconset/sprite.svg'
const scambio = instance.getInstanceSwap('icon')
const nomeScambio = scambio && scambio.type === 'INSTANCE' ? scambio.name : ''
const trovato = nomeScambio.match(/\d{3}[a-z]-[a-z0-9-]+/)
const icona = trovato ? trovato[0] : '042a-panorama-m'

function testo(layer: string) {
  const t = instance.findText(layer)
  return t && t.type === 'TEXT' ? t.textContent : ''
}
const title = testo('title')
const body = testo('p')

const bottone = instance.findConnectedInstance('atom-button')
const cta = bottone && bottone.type === 'INSTANCE' ? bottone.executeTemplate().example : ''

const immagine =
  imgType === 'image'
    ? figma.code`<span class="icon icon-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="97" height="96" viewBox="0 0 97 96" fill="none" aria-hidden="true"><!-- illustrazione inline, v. card-icon-03.shtml --></svg>
            </span>`
    : figma.code`<span class="icon icon-blue${iconSize}">
                <svg focusable="false"><use href="${SPRITE}#${icona}"></use></svg>
            </span>`

export default {
  example: figma.code`<div class="card card-icon m-auto">
    <div class="card-body text-center">
        <div class="picture-wrap mb-3">
            ${immagine}
        </div>
        <div class="card-wrap mb-3">
            <span class="${titleClass} card-title fw-semibold">${title}</span>
        </div>
        <div class="card-wrap">
            <span class="${bodyClass}">${body}</span>
        </div>
    </div>
    ${hasCTA ? figma.code`<div class="card-footer">
        <div class="card-wrap">
            ${cta}
        </div>
    </div>` : ''}
</div>`,
  id: 'comp-card-icon',
  metadata: { nestable: true },
}
