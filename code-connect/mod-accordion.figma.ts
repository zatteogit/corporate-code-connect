// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-56851
// source=html kit/docs/includes/code/code-html-ui-accordion.html (vetrina: docs/ui-accordion.shtml; nessuna pagina del kit lo usa)
// component=mod-accordion
//
// Il contenitore `.accordion` del kit; gli `.accordion-item` sono il contenuto dello slot
// `section` (istanze di `.atom-accordion-element`, una per voce: `status=open` è la voce con
// `.accordion-button` senza `collapsed` e il pannello `collapse show`). `.atom-accordion-element`
// non ha un template suo: il markup della voce è scritto come commento, dalla vetrina.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha un'opzione sola (`Default`): nessuna classe da scrivere.
// La riga con `comp-intestazione-fascia` sopra le voci è nascosta nel componente e nessuna
// proprietà la accende; la vetrina del kit non ha intestazione: non entra nel markup.

// SLOT `section`: le voci dell'accordion.
const items = instance.getSlot('section')

export default {
  example: figma.code`
<div class="accordion" id="accordionExample">
  <!-- ogni voce dello slot è un .accordion-item del kit:
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">Esiti di Gara</button>
    </h2>
    <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div class="accordion-body"><div class="content"><p>…</p></div></div>
    </div>
  </div> -->
  ${items}
</div>`,
  id: 'mod-accordion',
  metadata: { nestable: false },
}
