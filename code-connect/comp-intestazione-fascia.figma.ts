// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2491
// source=html kit/dist/pages/index.shtml (`.content-heading`, righe 163-167; `.nav-tabs`, righe 286-300); h3 = foglia-customerexp.shtml:363-364
// component=comp-intestazione-fascia
//
// La `.content-heading` del kit: `.caption` facoltativa, titolo `heading fw-medium` (`h3.fw-medium` senza
// `heading` con `title-level=h3`, come foglia-customerexp.shtml:363-364), `separator` (la barretta gialla è un
// `::after`) e `text-center` per l'allineamento centrato; il sottotitolo è l'`h3` che sub-sostenibilita.shtml
// mette sotto il titolo. Le forme `mini` e `tabs` non ci sono più (la barra a tab è `.atom-nav-tabs`).
import figma from 'figma'

const instance = figma.selectedInstance

const alignment = instance.getEnum('alignment', { left: '', center: ' text-center' })
const titleLevel = instance.getEnum('title-level', { h2: 'h2', h3: 'h3' })

const hasSeparator = instance.getBoolean('has-separator')
const hasCaption = instance.getBoolean('has-caption')
const hasTitle = instance.getBoolean('has-title')
const hasSub = instance.getBoolean('has-sub')
const caption = instance.getString('section-caption')
const title = instance.getString('section-title')

const subLayer = instance.findText('sub')
const sub = subLayer && subLayer.type === 'TEXT' ? subLayer.textContent : ''

const full = figma.code`<div class="content-heading${hasSeparator ? ' separator' : ''}${alignment}">${hasCaption ? figma.code`
    <span class="caption">${caption}</span>` : ''}${hasTitle ? figma.code`
    <${titleLevel} class="${titleLevel === 'h2' ? 'heading ' : ''}fw-medium">${title}</${titleLevel}>` : ''}${hasSub ? figma.code`
    <h3>${sub}</h3>` : ''}
</div>`

export default {
  example: full,
  id: 'comp-intestazione-fascia',
  metadata: { nestable: true },
}
