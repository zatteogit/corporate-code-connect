// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17805-2132
// source=html kit/docs/includes/code/code-html-ui-card-picture.html
// component=comp-card-picture
//
// La `.card.card-picture` del kit: `.picture-wrap.picture-wrap-base` alta 315 con la foto a misura naturale
// centrata (non `img-fluid`), poi titolo, testo e un link nel `.card-footer`.
import figma from 'figma'

const instance = figma.selectedInstance

const hasAbstract = instance.getBoolean('has-abstract')

function testo(layer: string) {
  const t = instance.findText(layer)
  return t && t.type === 'TEXT' ? t.textContent : ''
}
const title = testo('title')
const abstract = testo('p')

// Nel `cta-wrap` il primo `.atom-button` è quello visibile; gli altri due sono spenti nella main.
const bottone = instance.findConnectedInstance('atom-button')
const cta = bottone && bottone.type === 'INSTANCE' ? bottone.executeTemplate().example : ''

export default {
  example: figma.code`<div class="card card-picture">
    <div class="picture-wrap picture-wrap-base">
        <picture>
            <img class="" src="https://picsum.photos/id/112/636/315" alt="...">
        </picture>
    </div>
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium">${title}</h3>
        </div>
        ${hasAbstract ? figma.code`<div class="card-wrap">
            <p class="card-text">${abstract}</p>
        </div>` : ''}
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            ${cta}
        </div>
    </div>
</div>`,
  id: 'comp-card-picture',
  metadata: { nestable: true },
}
