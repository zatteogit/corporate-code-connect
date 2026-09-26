// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18460-107
// source=html kit/docs/includes/code/code-html-ui-modal-basic.html (vetrina: docs/ui-modal.shtml)
// component=mod-modal
//
// Le due modali della vetrina: `type=content` (#exampleModal: intestazione con caption e separatore, corpo di
// prosa, footer con la CTA, dentro `col-12 col-lg-10 offset-lg-1`) e `type=image` (#exampleModal2: titolo
// centrato senza separatore, immagine e didascalia, `col-12`, niente footer). L'intestazione si legge dalla
// comp-intestazione-fascia annidata; il corpo (`.modal-body`) è lo slot `body` (il nodo di uno slot porta il nome
// della proprietà, non quello del selettore): i componenti connessi che contiene scrivono il
// loro markup, il testo libero resta da scrivere a mano. Il bottone che apre la modale non fa parte del componente.
import figma from 'figma'

const instance = figma.selectedInstance

const tipo = instance.getEnum('type', { content: 'content', image: 'image' })
const conFooter = tipo === 'content' && instance.getBoolean('has-footer')

const vero = (v: unknown) => v === true || v === 'true'
const int = instance.findInstance('comp-intestazione-fascia')
const leggi = (k: string) => (int && int.type === 'INSTANCE' ? int.getPropertyValue(k) : undefined)
const titolo = String(leggi('section-title') ?? '')
const caption = String(leggi('section-caption') ?? '')
const conCaption = vero(leggi('has-caption'))
const conSeparatore = vero(leggi('has-separator'))

const headingClass =
  tipo === 'image' ? 'content-heading text-center w-100' : `content-heading${conSeparatore ? ' separator' : ''} w-100`
const colClass = tipo === 'image' ? 'col-12' : 'col-12 col-lg-10 offset-lg-1'

const slot = instance.getSlot('body')
const blocchi = (slot ? slot.connectedInstances : []).map(
  (c) => figma.code`
                    ${c.executeTemplate().example}`,
)
const corpo = blocchi.length
  ? blocchi
  : figma.code`
                    <div class="content">
                        <p>…</p>
                    </div>`

const bottone = conFooter ? instance.findInstance('.atom-button', { path: ['col', '.modal-footer'] }) : null
const footer =
  conFooter && bottone && bottone.type === 'INSTANCE'
    ? figma.code`
                <div class="modal-footer">
                    ${bottone.executeTemplate().example}
                </div>`
    : ''

export default {
  example: figma.code`<div class="modal fade" id="modale" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-xl">
        <div class="modal-content">
            <div class="row">
                <div class="${colClass}">
                    <div class="modal-header">
                        <div class="${headingClass}">${conCaption ? figma.code`
                            <span class="caption">${caption}</span>` : ''}
                            <h2 class="heading fw-medium">${titolo}</h2>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">${corpo}
                    </div>${footer}
                </div>
            </div>
        </div>
    </div>
</div>`,
  id: 'mod-modal',
}
