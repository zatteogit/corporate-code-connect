// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2641-2907
// source=html kit/dist/includes/object/tabelle.html (stesse classi della vetrina docs/includes/code/code-html-ui-tabelle.html)
// component=mod-tabella
//
// Il blocco `tabelle.html` del kit: `.content-heading` (l'istanza comp-intestazione-fascia), `.table-wrap
// .table-responsive` con la `caption` e la tabella, poi il bottone «Mostra altro» (`x/atom-more`).
// Le righe vengono dallo slot `rows`, tutte `.atom-table-row` con le celle `.atom-table-cell` nel loro slot: la riga
// fatta di celle `th-col` scrive il `thead`, le altre vanno nel `tbody`, come nel kit. La classe `table-striped-even`
// (la riga pari, `core.css:17884`, vetrina ui-tabelle) si mette sul `table` quando ci sono celle `striped=true`;
// `tbody-light` sul `tbody` quando le `th` di riga sono `th-row-light` (bianche, 500).
// «Mostra altro» esce solo se `x/atom-more` è visibile nell'istanza, con l'icona 007a-expand-more-m della
// vetrina (`tabelle.html` ha 001b; Figma e la vetrina hanno 007a).
import figma from 'figma'

const instance = figma.selectedInstance

// `col` esclusa: il numero di celle lo portano le righe dello slot, il `table` del kit non ha classi per colonne.

const conIntestazione = instance.getBoolean('show-section-heading')
const conCaption = instance.getBoolean('has-table-caption')
const caption = instance.getString('Caption')
const slotRighe = instance.getSlot('rows')
const righe = slotRighe ? slotRighe.connectedInstances : []

const fascia = instance.findInstance('comp-intestazione-fascia')
const intestazione = fascia && fascia.type === 'INSTANCE' ? fascia.executeTemplate().example : ''

// Le celle di una riga: le istanze di `.atom-table-cell` nello slot `cells` della riga (proprietà della cella).
const SLOT_CELLE = 'cells'
const PROP_TIPO = 'type'
const PROP_STRIPED = 'striped'
const celle = (r: (typeof righe)[number]) => {
  if (r.type !== 'INSTANCE') return []
  const s = r.getSlot(SLOT_CELLE)
  return s ? s.connectedInstances.filter((c) => c.codeConnectId() === 'atom-table-cell') : []
}
const eIntestazione = (r: (typeof righe)[number]) => {
  const c = celle(r)
  return c.length > 0 && c.every((x) => String(x.getPropertyValue(PROP_TIPO)) === 'th-col')
}
const thead = righe
  .filter((r) => eIntestazione(r))
  .map((r) => figma.code`
        ${r.executeTemplate().example}`.sections)
  .flat()
const tbody = righe
  .filter((r) => !eIntestazione(r))
  .map((r) => figma.code`
            ${r.executeTemplate().example}`.sections)
  .flat()

const striped = righe.some((r) => celle(r).some((c) => String(c.getPropertyValue(PROP_STRIPED)) === 'true'))
const light = righe.some((r) => celle(r).some((c) => String(c.getPropertyValue(PROP_TIPO)) === 'th-row-light'))

const altro = instance.findInstance('x/atom-more')
const conAltro = altro && altro.type === 'INSTANCE'

export default {
  example: figma.code`${conIntestazione ? intestazione : ''}
<div class="table-wrap table-responsive">
    <table class="table table-hover mb-0${striped ? ' table-striped-even' : ''}">${conCaption ? figma.code`
        <caption class="caption-top">${caption}</caption>` : ''}${thead.length ? figma.code`
        <thead>${thead}
        </thead>` : ''}
        <tbody${light ? ' class="tbody-light"' : ''}>${tbody}
        </tbody>
    </table>
</div>${conAltro ? figma.code`
<div class="text-center border-top border-2">
    <button class="btn btn-icon btn-sm btn-tertiary fs-9" type="button" data-pi-toggle="pi-collapse" data-pi-target=".pi-multi-collapse" aria-expanded="false"><span class="icon">
        <svg focusable="false">
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m" href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m"></use>
        </svg>
    </span>Mostra altro</button>
</div>` : ''}`,
  id: 'mod-tabella',
  metadata: { nestable: false },
}
