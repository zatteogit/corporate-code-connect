// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2491
// source=html kit/dist/pages/index.shtml (`.content-heading`, righe 163-167; `.nav-tabs`, righe 286-300)
// component=comp-intestazione-fascia
//
// `type=full` è la `.content-heading` del kit: `.caption` facoltativa, titolo `heading fw-medium`,
// `separator` (la barretta gialla è un `::after`) e `text-center` per l'allineamento centrato; il sottotitolo è
// l'`h3` che sub-sostenibilita.shtml mette sotto il titolo. `type=mini` è la forma di sub-sostenibilita.shtml
// riga 363 (`h3.fw-medium`, separatore sempre). `type=tabs`/`dropdown` sono la barra `.nav-tabs` di
// code-html-ui-tabs.html, con le etichette lette dai `.atom-intestazione-tab-item` (senza Code Connect).
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', { full: 'full', mini: 'mini', tabs: 'tabs', dropdown: 'dropdown' })
const alignment = instance.getEnum('alignment', { left: '', center: ' text-center' })
const titleLevel = instance.getEnum('title-level', { h2: 'h2', h3: 'h3' })
// `has-background=true` è il fondo bianco della fascia: nel kit lo porta la `section` che contiene
// l'intestazione, non la `.content-heading`, quindi nessuna classe qui.
const hasBackground = instance.getEnum('has-background', { true: '', false: '' })

const hasSeparator = instance.getBoolean('has-separator')
const hasCaption = instance.getBoolean('has-caption')
const hasTitle = instance.getBoolean('has-title')
const hasSub = instance.getBoolean('has-sub')
const hasLogo = instance.getBoolean('has-logo')
const caption = instance.getString('section-caption')
const title = instance.getString('section-title')

const subLayer = instance.findText('sub')
const sub = subLayer && subLayer.type === 'TEXT' ? subLayer.textContent : ''

// Il logo è uno scambio d'istanza (TgPoste di default), senza Code Connect: se il componente scelto ne ha
// uno lo uso, altrimenti scrivo il logo come lo scrive la card news del kit.
const logoSwap = instance.getInstanceSwap('logo-type')
const logo =
  logoSwap && logoSwap.type === 'INSTANCE' && logoSwap.hasCodeConnect()
    ? logoSwap.executeTemplate().example
    : figma.code`<img alt="TgPoste" class="img-fluid" src="/dist/assets/core/images/loghi/logo-tg-poste.png" srcset="/dist/assets/core/images/loghi/logo-tg-poste@2x.png 2x"/>`

// Voci della barra a tab: tre in `tabs`, una in `dropdown`, come nelle varianti. La prima è quella attiva.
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
        ${type === 'tabs' ? voce(1, false) : ''}
        ${type === 'tabs' ? voce(2, false) : ''}
    </ul>
</div>`

const mini = figma.code`<div class="content-heading separator">
    ${hasTitle ? figma.code`<h3 class="fw-medium">${title}</h3>` : ''}
    ${hasLogo ? figma.code`<div class="mb-3">${logo}</div>` : ''}
    ${hasSub ? figma.code`<h3>${sub}</h3>` : ''}
</div>`

const full = figma.code`<div class="content-heading${hasSeparator ? ' separator' : ''}${alignment}${hasBackground}">
    ${hasCaption ? figma.code`<span class="caption">${caption}</span>` : ''}
    ${hasTitle ? figma.code`<${titleLevel} class="heading fw-medium">${title}</${titleLevel}>` : ''}
    ${hasLogo ? figma.code`<div class="mb-3">${logo}</div>` : ''}
    ${hasSub ? figma.code`<h3>${sub}</h3>` : ''}
</div>`

export default {
  example: type === 'tabs' || type === 'dropdown' ? barra : type === 'mini' ? mini : full,
  id: 'comp-intestazione-fascia',
  metadata: { nestable: true },
}
