// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4317-94020
// source=html kit/dist/includes/object/module-intro-boxed-01.html
// component=.atom-main-headings
//
// L'intestazione dei moduli intro del kit: `.module-heading` con `h1.heading.h2` e il
// sottotitolo `span.fs-9.fw-medium` in `.content.mt-3`, poi il `.btn-container.mt-4` coi
// bottoni. Titolo e sottotitolo non sono proprietà: si leggono dai layer `Title` e `sub`;
// i bottoni sono le `.atom-button` annidate, col loro template.
import figma from 'figma'

const instance = figma.selectedInstance

const hasSubtitle = instance.getBoolean('has-subtitle')
const hasCTA = instance.getBoolean('has-CTA')
const has2ndCTA = instance.getBoolean('has-2nd-CTA')

const titleNode = instance.findText('Title')
const title = titleNode && titleNode.type === 'TEXT' ? titleNode.textContent : ''
const subNode = instance.findText('sub')
const sub = subNode && subNode.type === 'TEXT' ? subNode.textContent : ''

const buttons = instance.findConnectedInstances((n) => n.codeConnectId() === 'atom-button')
const cta1 = buttons[0]
const cta2 = buttons[1]

export default {
  example: figma.code`<div class="module-heading">
    <h1 class="heading h2">${title}</h1>${hasSubtitle ? figma.code`
    <div class="content mt-3">
        <span class="fs-9 fw-medium">${sub}</span>
    </div>` : ''}
</div>
${hasCTA ? figma.code`<div class="btn-container mt-4">
    ${cta1 && cta1.type === 'INSTANCE' ? cta1.executeTemplate().example : ''}${has2ndCTA && cta2 && cta2.type === 'INSTANCE' ? figma.code`
    ${cta2.executeTemplate().example}` : ''}
</div>` : ''}`,
  id: 'atom-main-headings',
  metadata: { nestable: true },
}
