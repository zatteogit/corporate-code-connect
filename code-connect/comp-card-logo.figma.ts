// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4428-56153
// source=html kit/docs/includes/code/code-html-ui-card-simple-news.html (il logo `img-fluid` dentro una `.card`)
// component=comp-card-logo
//
// ⚠ Il kit non ha una card-logo: non c'è `.card-logo` né in core.css né nel markup. Il componente è una
// scatola bianca a raggio 16 con 16 di padding e un logo, cioè una `.card` senza ombra col solo `.card-body`;
// il logo si scrive come quello TgPoste della card news. Il file del logo (Dow Jones) non è nel pacchetto.
import figma from 'figma'

const instance = figma.selectedInstance

// `variant` ha la sola opzione `default`: nessuna classe.
const variant = instance.getEnum('variant', { default: '' })

export default {
  example: figma.code`<div class="card shadow-none${variant}">
    <div class="card-body">
        <img class="img-fluid" alt="Dow Jones Sustainability Indices" src="dow_jones_logo.png"/>
    </div>
</div>`,
  id: 'comp-card-logo',
  metadata: { nestable: true },
}
