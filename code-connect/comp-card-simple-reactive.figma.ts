// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2637-389
// source=html kit/docs/includes/code/code-html-ui-card-simple-reactive-case-01.html (CTA in fondo) e -case-02.html (titolo-CTA)
// component=comp-card-simple-reactive
//
// La card reattiva del kit è una `.card` con `.picture-wrap` in testa. Il kit non mette una classe `ratio-*`
// sulla foto (e `ratio-3x2` in core.css non esiste): la proporzione la dà l'`img` a misura naturale, quindi
// `img-ratio` sceglie le misure dell'immagine d'esempio. `CTA-position=title` è la case-02: il titolo stesso è
// il bottone-link e non c'è `.card-footer`.
import figma from 'figma'

const instance = figma.selectedInstance

const img = instance.getEnum('img-ratio', {
  '16:9': '636/358',
  '1:1': '636/636',
  '9:10': '636/707',
  '4:3': '636/477',
  '3:2': '636/424',
})
// `layout` ha la sola opzione `v`: nel kit c'è una forma sola, nessuna classe.
const layout = instance.getEnum('layout', { v: '' })
const ctaPosition = instance.getEnum('CTA-position', { bottom: 'bottom', title: 'title' })
const hasAbstract = instance.getBoolean('has-abstract')
// `tags` (SLOT) è dentro il frame `top`, spento nella main senza proprietà che lo accenda, e la card reattiva
// del kit non ha meta: non lo emetto.

function testo(layer: string) {
  const t = instance.findText(layer)
  return t && t.type === 'TEXT' ? t.textContent : ''
}
const title = testo('title')
const abstract = testo('p')

// Il primo `.atom-button` è la CTA in fondo (bottom) o il titolo-CTA (title); gli altri due sono spenti.
const bottone = instance.findConnectedInstance('atom-button')
const cta = bottone && bottone.type === 'INSTANCE' ? bottone.executeTemplate().example : ''

const testoCard = hasAbstract
  ? figma.code`<div class="card-wrap">
            <p class="card-text">${abstract}</p>
        </div>`
  : ''

const conCtaInFondo = figma.code`<div class="card${layout}">
    <div class="picture-wrap">
        <picture>
            <img class="img-fluid" src="https://picsum.photos/id/109/${img}" alt="...">
        </picture>
    </div>
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium">${title}</h3>
        </div>
        ${testoCard}
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            ${cta}
        </div>
    </div>
</div>`

const conTitoloCta = figma.code`<div class="card${layout}">
    <div class="picture-wrap">
        <picture>
            <img class="img-fluid" src="https://picsum.photos/id/109/${img}" alt="...">
        </picture>
    </div>
    <div class="card-body">
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium">
                ${cta}
            </h3>
        </div>
        ${testoCard}
    </div>
</div>`

export default {
  example: ctaPosition === 'title' ? conTitoloCta : conCtaInFondo,
  id: 'comp-card-simple-reactive',
  metadata: { nestable: true },
}
