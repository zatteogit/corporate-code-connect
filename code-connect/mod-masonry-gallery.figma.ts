// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-17378
// source=html kit/docs/includes/code/code-html-ui-masonry.html + code-js-ui-masonry.html (vetrina: docs/ui-masonry.shtml; nessuna pagina del kit la usa)
// component=mod-masonry-gallery
//
// Nel kit la masonry è una `.row.masonry.gap-1` di elementi `col-sm-6 col-lg-4 mb-4`, e sono
// Masonry.js e le larghezze `col-*` a disporli in colonne. In Figma le tre colonne sono tre slot
// (`imgs`, `imgs 2`, `imgs 3`): lo slot non si può avvolgere elemento per elemento, quindi ogni
// elemento di ogni slot va messo nel suo `col-sm-6 col-lg-4 mb-4` (v. commento nel markup).
// Intestazione (`.content-heading`) e bottone «Vedi altre» sono del modulo Figma: la vetrina non
// li ha, e si scrivono con la griglia delle fasce del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha un'opzione sola (`Default`): nessuna classe da scrivere.

// SLOT delle tre colonne.
const imgs1 = instance.getSlot('imgs')
const imgs2 = instance.getSlot('imgs 2')
const imgs3 = instance.getSlot('imgs 3')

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
        <div class="col-12">
          ${headingCode}
        </div>
        <div class="col-12">
          <div class="row masonry gap-1">
            <!-- nel kit ogni elemento degli slot è un <div class="col-sm-6 col-lg-4 mb-4"> con dentro <img class="img-fluid rounded-3" src="…"> -->
            ${imgs1}
            ${imgs2}
            ${imgs3}
          </div>
        </div>
        <div class="col-12">
          <div class="btn-container btn-container-center">${buttonCode}</div>
        </div>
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
