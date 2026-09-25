// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2641-2907
// source=html kit/dist/includes/object/tabelle.html (stesse classi della vetrina docs/includes/code/code-html-ui-tabelle.html)
// component=mod-tabella
//
// Il blocco `tabelle.html` del kit: `.content-heading` (l'istanza comp-intestazione-fascia), `.table-wrap
// .table-responsive` con la `caption` e la tabella, poi il bottone «Mostra altro» (`x/atom-more`, sempre visibile).
// Le righe vengono dallo slot `rows` (.atom-table-heading = `thead`, .atom-table-row = `tr`); la classe
// `table-striped-even` (la riga pari, `core.css:17884`, vetrina ui-tabelle) si mette sul `table` quando le righe dello slot sono `striped=true`.
import figma from 'figma'

const instance = figma.selectedInstance

// `col` esclusa: il numero di celle lo portano le righe dello slot, il `table` del kit non ha classi per colonne.

const conIntestazione = instance.getBoolean('show-section-heading')
const conCaption = instance.getBoolean('has-table-caption')
const caption = instance.getString('Caption')
const righe = instance.getSlot('rows')

const fascia = instance.findInstance('comp-intestazione-fascia')
const intestazione = fascia && fascia.type === 'INSTANCE' ? fascia.executeTemplate().example : ''

// `striped` è una proprietà di .atom-table-row, non di questo modulo: si legge sulle righe dello slot.
const PROP_RIGA_STRIPED = 'striped'
const striped = righe && righe.connectedInstances.some((r) => String(r.getPropertyValue(PROP_RIGA_STRIPED)) === 'true')

export default {
  example: figma.code`${conIntestazione ? intestazione : ''}
<div class="table-wrap table-responsive">
    <table class="table table-hover mb-0${striped ? ' table-striped-even' : ''}">${conCaption ? figma.code`
        <caption class="caption-top">${caption}</caption>` : ''}
        ${righe}
    </table>
</div>
<div class="text-center border-top border-2">
    <button class="btn btn-icon btn-sm btn-tertiary fs-9" type="button" data-pi-toggle="pi-collapse" data-pi-target=".pi-multi-collapse" aria-expanded="false"><span class="icon">
        <svg focusable="false">
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
        </svg>
    </span>Mostra altro</button>
</div>`,
  id: 'mod-tabella',
  metadata: { nestable: false },
}
