// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-57149
// source=html kit/dist/pages/menu.shtml (il `.contextual-object` con la foto del rail; in foglia-manager è commentato)
// component=mod-widget-foto
//
// La «card persona» del rail contestuale: foto, nome in `.caption`, ruolo. Nel kit la foto è un `img` nudo
// (`img-fluid rounded-3`), non una card: l'istanza comp-card-portrait del componente non si rende come card.
// Nome e ruolo sono due layer TEXT chiamati entrambi `name` (nei frame `name` e `detail`), nell'ordine.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` esclusa: ha la sola opzione `Default`, nessuna classe.

const testi = instance.findLayers((l) => l.type === 'TEXT' && l.name === 'name')
const t0 = testi[0]
const t1 = testi[1]
const nome = t0 && t0.type === 'TEXT' ? t0.textContent : ''
const ruolo = t1 && t1.type === 'TEXT' ? t1.textContent : ''

export default {
  example: figma.code`<div class="contextual-object d-none d-lg-block">
    <img class="img-fluid rounded-3 mb-3" loading="lazy" alt="${nome}" src="https://picsum.photos/id/669/800/1000">
    <div class="d-flex flex-column gap-2">
        <span class="caption">${nome}</span>
        <span>${ruolo}</span>
    </div>
</div>`,
  id: 'mod-widget-foto',
  metadata: { nestable: false },
}
