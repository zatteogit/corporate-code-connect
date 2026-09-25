// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2722-4903
// source=html kit/docs/includes/code/code-html-ui-card-portrait-case-01.html (overlay), -case-04.html (CTA tonda in alto), -case-03.html (minimal)
// component=comp-card-portrait
//
// `img-ratio` è la classe `ratio-*` del kit (tutte e sei esistono in core.css). `content=default` è la
// `.card-overlay` col nome-link e il testo, e `has-top-cta` aggiunge il `.card-header` con la CTA tonda in alto a
// sinistra (case-04); `content=minimal` è la sola CTA tonda nel `.card-footer`, in basso a destra (case-03).
import figma from 'figma'

const instance = figma.selectedInstance

const ratio = instance.getEnum('img-ratio', {
  '4:5': 'ratio-4x5',
  '2:3': 'ratio-2x3',
  '4:3': 'ratio-4x3',
  '1:1': 'ratio-1x1',
  '16:9': 'ratio-16x9',
  '9:10': 'ratio-9x10',
})
// Misure della foto d'esempio (picsum 669, come nel kit) coerenti con la proporzione.
const foto = instance.getEnum('img-ratio', {
  '4:5': '800/1000',
  '2:3': '800/1200',
  '4:3': '800/600',
  '1:1': '800/800',
  '16:9': '800/450',
  '9:10': '900/1000',
})
const content = instance.getEnum('content', { default: 'default', minimal: 'minimal' })
const hasTopCta = instance.getBoolean('has-top-cta')

const p = instance.findText('p')
const testo = p && p.type === 'TEXT' ? p.textContent : ''

// default: [0] = nome-link dell'overlay, [1] = CTA tonda in alto; minimal: [0] = CTA tonda del footer.
const bottoni = instance.findConnectedInstances((n) => n.codeConnectId() === 'atom-button')
function bottone(i: number) {
  const b = bottoni[i]
  return b && b.type === 'INSTANCE' ? b.executeTemplate().example : ''
}

const conOverlay = figma.code`<div class="card card-portrait ratio ${ratio} m-auto" style="background-image: url(https://picsum.photos/id/669/${foto});">
    ${hasTopCta ? figma.code`<div class="card-header" data-bs-theme="dark">
        <div class="card-wrap">
            ${bottone(1)}
        </div>
    </div>` : ''}
    <div class="card-overlay">
        <div class="card-body">
            <div class="card-wrap">
                ${bottone(0)}
            </div>
            <div class="card-wrap">
                <p class="card-text fs-base">${testo}</p>
            </div>
        </div>
    </div>
</div>`

const minimal = figma.code`<div class="card card-portrait ratio ${ratio} m-auto" style="background-image: url(https://picsum.photos/id/669/${foto});">
    <div class="card-footer" data-bs-theme="dark">
        <div class="card-wrap">
            ${bottone(0)}
        </div>
    </div>
</div>`

export default {
  example: content === 'minimal' ? minimal : conOverlay,
  id: 'comp-card-portrait',
  metadata: { nestable: true },
}
