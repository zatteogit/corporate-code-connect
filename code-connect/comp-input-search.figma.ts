// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7654-84873
// source=html kit/dist/pages/comunicati.shtml
// component=comp-input-search
//
// Markup dall'unica ricerca del kit (comunicati.shtml): `input-search` con le utility che
// la fanno pillola (`border border-1 border-secondary rounded-5 ps-3 pe-6`) e il `btn-cta`
// dentro il bordo (`rounded-5 ms-n6`). Il bottone è scritto qui e non preso dall'istanza
// `.atom-button` annidata, perché le utility della ricerca il template del bottone non le ha.
import figma from 'figma'

const instance = figma.selectedInstance

// `status` escluso: `focus` è uno stato CSS (a fuoco il kit mostra solo l'anello di `:focus-visible`).
const content = instance.getEnum('content', { placeholder: 'placeholder', value: 'value' })
// `prefix/suffix` escluso: ha una sola opzione (`none`), nessun markup.

const placeholder = instance.getString('placeholder')
const value = instance.getString('value')
const hasSupporting = instance.getBoolean('has-supporting-text')
const supporting = instance.getString('supporting-text')
// `has-trailing-icon` esclusa: nelle varianti `value` accende una crocetta di cancellazione
// (009a-close-small) che la ricerca del kit non ha.

const valueAttr = content === 'value' ? ` value="${value}"` : ''

export default {
  example: figma.code`<div class="input-group align-items-center">
    <input name="input-search" type="text"
        class="form-control form-control-lg input-search border border-1 border-secondary rounded-5 ps-3 pe-6"
        placeholder="${placeholder}"
        aria-label="${placeholder}"${valueAttr}>
    <button type="button" class="btn btn-cta btn-primary rounded-5 ms-n6">
        <span class="icon">
            <svg focusable="false">
                <title>Lorem ipsum</title>
                <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
            </svg>
        </span>
    </button>
</div>
${hasSupporting ? figma.code`<div class="form-text">${supporting}</div>` : ''}`,
  id: 'comp-input-search',
  metadata: { nestable: true },
}
