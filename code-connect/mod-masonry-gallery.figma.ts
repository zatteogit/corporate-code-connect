// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-17378
// source=html kit/docs/includes/code/code-html-ui-masonry.html + code-js-ui-masonry.html (vetrina: docs/ui-masonry.shtml; nessuna pagina del kit la usa)
// component=mod-masonry-gallery
//
// Nel kit la masonry è una `.row.masonry.gap-1` di elementi `col-sm-6 col-lg-4 mb-4`, e sono
// Masonry.js e le larghezze `col-*` a disporli in colonne. In Figma le tre colonne sono tre slot
// (`imgs`, `imgs 2`, `imgs 3`) di immagini nude come nel kit: layer `img.img-fluid.rounded-3 (<rapporto>)`, ognuna
// nel suo `col-sm-6 col-lg-4 mb-4`, nell'ordine degli slot. Il rapporto dal nome dà le misure picsum del kit.
// Intestazione (`.content-heading`) e bottone «Vedi altre» sono del modulo Figma: la vetrina non
// li ha, e si scrivono con la griglia delle fasce del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha un'opzione sola (`Default`): nessuna classe da scrivere.

// Slot `imgs`, `imgs 2`, `imgs 3`: non si interpolano (uscivano come JSX).
// Le immagini non hanno Code Connect: si leggono per nome di layer (i tre slot, in ordine).
const MISURE: Record<string, string> = { '16:9': '518/291', '4:3': '518/388', '3:4': '518/690', '1:1': '518/518' }
const immagini = instance
  .findLayers((l) => l.type === 'INSTANCE' && /^img\.img-fluid/.test(l.name))
  .map((l, i) => {
    const r = (l.name.match(/\(([\d:]+)\)/) || [])[1] || '16:9'
    return figma.code`
            <div class="col-sm-6 col-lg-4 mb-4">
              <img class="img-fluid rounded-3" src="https://picsum.photos/id/${String(100 + i)}/${MISURE[r] || '518/291'}" />
            </div>`.sections
  })
  .flat()

// `has-headings` e `has-CTA` (spente di default): intestazione e bottone non sono nella vetrina del kit.
const hasHeadings = instance.getBoolean('has-headings')
const hasCTA = instance.getBoolean('has-CTA')
const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// Il bottone sotto la griglia (`.atom-button`, fuori dagli slot).
const button = instance.findInstance('.atom-button')
const buttonCode = button && button.type === 'INSTANCE' ? button.executeTemplate().example : ''

export default {
  example: figma.code`
<section class="section">
  <div class="section-wrap">
    <div class="container">
      <div class="row g-4">
        ${hasHeadings ? figma.code`<div class="col-12">
          ${headingCode}
        </div>` : ''}
        <div class="col-12">
          <div class="row masonry gap-1">${immagini}
          </div>
        </div>
        ${hasCTA ? figma.code`<div class="col-12">
          <div class="btn-container btn-container-center">${buttonCode}</div>
        </div>` : ''}
      </div>
    </div>
  </div>
</section>
<script>
  document.addEventListener("DOMContentLoaded", function() {
    var masonry = document.querySelector('.masonry');
    var gallery = new Masonry(masonry, { percentPosition: true });
    imagesLoaded(masonry).on('progress', function() { gallery.layout(); });
  });
</script>`,
  id: 'mod-masonry-gallery',
  metadata: { nestable: false },
}
