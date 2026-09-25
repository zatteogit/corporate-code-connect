// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-77441
// source=html kit/docs/includes/code/code-html-ui-contextual-object-menu.html (vetrina: docs/ui-contextual.shtml)
// component=mod-nav-v
//
// Il menu contestuale del kit (`contextual-object contextual-menu-items`): toggle sotto lg,
// `h2.h4` da lg, poi `nav > ul` di voci. Tutto sta nell'istanza `.atom-nav-v-element` (senza
// template): titolo dalla `.atom-nav-v-heading`, voci dallo slot `ul` (le `.atom-contextual-menu-item`
// del kit sono `li … fs-11`), condivisione dalla `.atom-contextual-share` se `has-share`.
// Il `contextual-wrap` lo aggiunge mod-contextual.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha una sola opzione: nessuna classe.
const variant = instance.getEnum('Property 1', { Default: '' })

const el = instance.findInstance('.atom-nav-v-element')
const ok = el && el.type === 'INSTANCE'
// `state` dell'elemento (`always-open`) è il comportamento del collapse del kit, non markup.
const items = ok ? el.getSlot('ul') : undefined
const hasShare = ok ? el.getBoolean('has-share') : false
const head = ok ? el.findInstance('.atom-nav-v-heading') : null
const title = head && head.type === 'INSTANCE' ? head.getString('label') : ''
const share = ok ? el.findInstance('.atom-contextual-share') : null
const shareOk = share && share.type === 'INSTANCE'
const links = shareOk ? share.getSlot('links') : undefined
const hasCaption = shareOk ? share.getBoolean('has-caption') : false
const cap = shareOk ? share.findText("Tempo di lettura: 2'") : null
const caption = cap && cap.type === 'TEXT' ? cap.textContent : ''

export default {
  example: figma.code`<div class="contextual-object contextual-menu-items${variant}">
  <div class="mb-4">
    <span class="visually-hidden">Menu della sezione</span>
    <div class="d-lg-none border-bottom border-lg-none">
      <button class="btn btn-icon btn-link collapsed" type="button" aria-controls="collapse-menu-01" data-bs-toggle="collapse" data-bs-target="#collapse-menu-01" aria-expanded="true">
        ${title}
        <span class="icon">
          <svg focusable="false">
            <title>${title}</title>
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m" href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m"></use>
          </svg>
        </span>
      </button>
    </div>
    <h2 class="h4 fw-medium d-none d-lg-block">${title}</h2>
    <span class="visually-hidden">:</span>
  </div>
  <nav aria-label="${title}">
    <ul id="collapse-menu-01" class="collapse d-lg-block list-unstyled w-100 m-0">
      ${items}
    </ul>
  </nav>
</div>
${hasShare && shareOk ? figma.code`<div class="contextual-object contextual-share">
  ${hasCaption ? figma.code`<div class="py-2"><span class="caption">${caption}</span></div>` : ''}
  <p class="${hasCaption ? 'my-4' : 'mb-md-4'} border-bottom">
    ${links}
  </p>
</div>` : ''}`,
  id: 'mod-nav-v',
  metadata: { nestable: false },
}
