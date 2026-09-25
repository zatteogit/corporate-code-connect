// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=17406-24298
// source=html kit/docs/includes/code/code-html-ui-contextual-object-{menu,content,share}.html (vetrina: docs/ui-contextual.shtml; composto in dist/pages/foglia-educazione-finanziaria.shtml)
// component=mod-contextual
//
// La colonna laterale del kit: `contextual-wrap` con i tre `contextual-object` (menu, testo,
// condivisione). Il kit li scrive in ordine inverso e li gira da lg con `flex-lg-column-reverse`:
// in Figma (lg) sono condivisione · testo · menu, nel markup menu · testo · condivisione.
// Il menu è mod-nav-v (template annidato); testo e condivisione sono atomi senza template.
import figma from 'figma'

const instance = figma.selectedInstance

// Il cambio di ordine e di stacco fra xs e lg lo fanno `flex-lg-column-reverse gap-2 gap-lg-4`.
const breakpoint = instance.getEnum('breakpoint', { lg: '', xs: '' })
const hasMenu = instance.getBoolean('has-menu')
const hasText = instance.getBoolean('has-text')
const hasShare = instance.getBoolean('has-share')

const menu = instance.findInstance('menu')
const share = instance.findInstance('share')
const shareOk = share && share.type === 'INSTANCE'
// Lo slot `links` non si interpola intero (usciva come JSX): ogni bottone col suo template.
const slotLinks = shareOk ? share.getSlot('links') : undefined
const links = slotLinks
  ? slotLinks.connectedInstances.map((b) => figma.code`
      ${b.executeTemplate().example}`.sections).flat()
  : ''
const hasCaption = shareOk ? share.getBoolean('has-caption') : false
const cap = shareOk ? share.findText("Tempo di lettura: 2'") : null
const caption = cap && cap.type === 'TEXT' ? cap.textContent : ''

export default {
  example: figma.code`<div class="contextual-wrap d-flex flex-column flex-lg-column-reverse gap-2 gap-lg-4${breakpoint}">
  ${hasMenu && menu && menu.type === 'INSTANCE' ? menu.executeTemplate().example : ''}
  ${hasText ? figma.code`<div class="contextual-object">
    <div class="d-flex flex-column gap-3">
      <div class="content">
        <span class="caption">Per maggiori informazioni:</span>
      </div>
      <div class="content fs-base">
        <p>Poste Italiane S.p.A. Investor Relations</p>
        <p>Tel. +39 06 5958 4716</p>
        <p>Mail: <a href="mailto:investor.relations@posteitaliane.it" title="scrivi a investor.relations@posteitaliane.it">investor.relations@posteitaliane.it</a></p>
      </div>
      <div class="content fs-base">
        <p>Poste Italiane - Media Relations</p>
        <p>Mail: <a href="mailto:ufficiostampa@posteitaliane.it" title="scrivi a ufficiostampa@posteitaliane.it">ufficiostampa@posteitaliane.it</a></p>
      </div>
    </div>
  </div>` : ''}
  ${hasShare && shareOk ? figma.code`<div class="contextual-object contextual-share">
    ${hasCaption ? figma.code`<div class="py-2"><span class="caption">${caption}</span></div>` : ''}
    <p class="${hasCaption ? 'my-4' : 'mb-md-4'} border-bottom">${links}
    </p>
  </div>` : ''}
</div>`,
  id: 'mod-contextual',
  metadata: { nestable: false },
}
