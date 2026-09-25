// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4428-56110
// source=html kit/docs/includes/code/code-html-ui-card-simple-comunicato-case-02.html (anche -case-01, -news, -eventi, -download)
// component=comp-card-simple-text
//
// La `.card` semplice del kit (news, comunicato, eventi, download sono la stessa struttura).
// `elevation=none` è `shadow-none`; `margin=none` è il `card-wrap mb-3` del footer del comunicato 02
// (32 sotto invece di 16); `cta-direction` sceglie fra la colonna del comunicato 01 e la riga del 02.
// La meta è `span.card-date` più lo slot dei tag (`.atom-pill type=tag` = `.tag.tag-dot`), come nel kit.
import figma from 'figma'

const instance = figma.selectedInstance

const elevation = instance.getEnum('elevation', { default: '', none: ' shadow-none' })
const margin = instance.getEnum('margin', { default: '', none: ' mb-3' })
const direction = instance.getEnum('cta-direction', { vertical: 'vertical', horizontal: 'horizontal' })

const hasMeta = instance.getBoolean('has-meta')
const hasAbstract = instance.getBoolean('has-abstract')
const hasCTAs = instance.getBoolean('has-CTAs')
const has2ndCTA = instance.getBoolean('has-2nd-CTA')
const hasDetails = instance.getBoolean('has-details')
const tags = instance.getSlot('tag')
// Il frame `logo` (TgPoste) dentro `top` è spento nella main e non ha proprietà: non lo emetto.

function testo(layer: string) {
  const t = instance.findText(layer)
  return t && t.type === 'TEXT' ? t.textContent : ''
}
const date = testo('19 dicembre 2025')
const title = testo('title')
const abstract = testo('p')
const details = testo('Label')

// Primo bottone = CTA principale, secondo = quello della riga download (governato da has-2nd-CTA).
const bottoni = instance.findConnectedInstances((n) => n.codeConnectId() === 'atom-button')
function bottone(i: number) {
  const b = bottoni[i]
  return b && b.type === 'INSTANCE' ? b.executeTemplate().example : ''
}
const cta1 = bottone(0)
const cta2 = bottone(1)

const peso = hasDetails ? figma.code`<span class="text-secondary fw-semibold">${details}</span>` : ''

const ctaVerticali = figma.code`<div class="d-flex flex-column gap-2">
                <div class="d-flex">
                    ${cta1}
                </div>
                ${has2ndCTA ? figma.code`<div class="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                    ${cta2}
                    ${peso}
                </div>` : ''}
            </div>`

const ctaOrizzontali = figma.code`<div class="d-flex flex-row flex-wrap gap-2">
                <div class="d-flex me-2">
                    ${cta1}
                </div>
                ${has2ndCTA ? figma.code`<div class="d-flex flex-row flex-wrap gap-4 justify-content-between align-items-center">
                    ${cta2}
                    ${peso}
                </div>` : ''}
            </div>`

export default {
  example: figma.code`<div class="card${elevation}">
    <div class="card-body">
        ${hasMeta ? figma.code`<div class="card-wrap">
            <div class="mb-3">
                <span class="card-date">${date}</span>
                ${tags || ''}
            </div>
        </div>` : ''}
        <div class="card-wrap">
            <h3 class="card-title h4 fw-medium">${title}</h3>
        </div>
        ${hasAbstract ? figma.code`<div class="card-wrap">
            <p class="card-text">${abstract}</p>
        </div>` : ''}
    </div>
    ${hasCTAs ? figma.code`<div class="card-footer">
        <div class="card-wrap${margin}">
            ${direction === 'horizontal' ? ctaOrizzontali : ctaVerticali}
        </div>
    </div>` : ''}
</div>`,
  id: 'comp-card-simple-text',
  metadata: { nestable: true },
}
