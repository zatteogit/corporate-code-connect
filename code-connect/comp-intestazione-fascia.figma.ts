// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2491
// source=html kit/dist/pages/index.shtml (`.content-heading`, righe 163-167; `.nav-tabs`, righe 286-300); mini = foglia-customerexp.shtml:363-364
// component=comp-intestazione-fascia
//
// `type=full` è la `.content-heading` del kit: `.caption` facoltativa, titolo `heading fw-medium`,
// `separator` (la barretta gialla è un `::after`) e `text-center` per l'allineamento centrato; il sottotitolo è
// l'`h3` che sub-sostenibilita.shtml mette sotto il titolo. `type=mini` è la forma di foglia-customerexp.shtml
// righe 363-364 (`h3.fw-medium`, separatore sempre); anche `full` con `title-level=h3` scrive `h3.fw-medium`,
// senza `heading`. `type=tabs` è la barra `.nav-tabs` di code-html-ui-tabs.html, con le etichette lette dai
// `.atom-intestazione-tab-item` (senza Code Connect).
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', { full: 'full', mini: 'mini', tabs: 'tabs' })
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

// Voci della barra a tab: tre, come nella variante. La prima è quella attiva.
const voci = instance.findLayers((n) => n.type === 'INSTANCE' && n.name === '.atom-intestazione-tab-item')
function voce(i: number, attiva: boolean) {
  const v = voci[i]
  if (!v || v.type !== 'INSTANCE') return ''
  const t = v.findText('label')
  const etichetta = t && t.type === 'TEXT' ? t.textContent : ''
  return figma.code`<li class="nav-item" role="presentation">
            <button class="nav-link${attiva ? ' active' : ''}" data-bs-toggle="tab" type="button" role="tab" aria-selected="${attiva ? 'true' : 'false'}">${etichetta}</button>
        </li>`
}

const barra = figma.code`<div class="scroll-content-x mode-center mobile-hide-scroll">
    <ul class="nav nav-tabs" role="tablist">
        ${voce(0, true)}
        ${voce(1, false)}
        ${voce(2, false)}
    </ul>
</div>`

const mini = figma.code`<div class="content-heading separator">${hasTitle ? figma.code`
    <h3 class="fw-medium">${title}</h3>` : ''}${hasSub ? figma.code`
    <h3>${sub}</h3>` : ''}
</div>`

const full = figma.code`<div class="content-heading${hasSeparator ? ' separator' : ''}${alignment}">${hasCaption ? figma.code`
    <span class="caption">${caption}</span>` : ''}${hasTitle ? figma.code`
    <${titleLevel} class="${titleLevel === 'h2' ? 'heading ' : ''}fw-medium">${title}</${titleLevel}>` : ''}${hasSub ? figma.code`
    <h3>${sub}</h3>` : ''}
</div>`

export default {
  example: type === 'tabs' ? barra : type === 'mini' ? mini : full,
  id: 'comp-intestazione-fascia',
  metadata: { nestable: true },
}
