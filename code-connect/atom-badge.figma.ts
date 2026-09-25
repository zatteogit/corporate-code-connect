// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186252
// source=html kit/docs/includes/code/code-html-ui-box-rack.html
// component=.atom-badge
//
// Non è un `.badge` di Bootstrap: è il bollino tondo del kit, «box-rack - bollino» di
// code-html-ui-box-rack.html (lo stesso di module-display-photo-01.html), con illustrazione,
// titolo e link «Scopri». Stili in linea e immagine sono quelli del kit. Testi dalle proprietà
// `label` e `link`.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const link = instance.getString('link')

export default {
  example: figma.code`<div class="box-rack d-inline-flex rounded-circle shadow" style="width: 168px; height: 168px;">
    <div class="box-wrap d-flex flex-column align-items-center justify-content-center gap-1" style="aspect-ratio: 1/1;">
        <div class="box-wrap d-flex align-items-center flex-shrink-0">
            <img class="img-fluid" alt="${label}"
                src="/dist/assets/core/images/generic/icon-pilastri-green.svg" style="width: 3rem; height: 3rem;">
        </div>
        <div class="box-wrap d-flex align-items-center">
            <span class="h4 m-0 text-center text_neutral_40">${label}</span>
        </div>
        <div class="box-wrap d-flex align-items-center flex-shrink-0">
            <a href="#" class="stretched-link" title="lorem ipsum">
                ${link}
            </a>
        </div>
    </div>
</div>`,
  id: 'atom-badge',
  metadata: { nestable: true },
}
