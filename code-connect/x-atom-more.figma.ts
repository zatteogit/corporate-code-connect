// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4452-84971
// source=html kit/dist/includes/object/tabelle.html (vetrina docs/includes/code/code-html-ui-tabelle.html)
// component=x/atom-more
//
// Il «Mostra altro» sotto una tabella del kit: un `.btn-tertiary` piccolo dentro un blocco centrato col filo sopra, che
// apre le righe `pi-collapse`. Stesso markup che scrive `mod-tabella` quando il bottone è acceso; l'icona è
// 007a-expand-more-m della vetrina (`tabelle.html` ha 001b). `style` escluso: ha una sola opzione (`default`).
// Il bottone dentro è `.atom-button type=tertiary, size=sm` come il kit (portato da `link` il 28/09, CODA 4.416).
import figma from 'figma'

export default {
  example: figma.code`<div class="text-center border-top border-2">
    <button class="btn btn-icon btn-sm btn-tertiary fs-9" type="button" data-pi-toggle="pi-collapse" data-pi-target=".pi-multi-collapse" aria-expanded="false"><span class="icon">
        <svg focusable="false">
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m" href="/dist/assets/core/images/iconset/sprite.svg#007a-expand-more-m"></use>
        </svg>
    </span>Mostra altro</button>
</div>`,
  id: 'x-atom-more',
  metadata: { nestable: true },
}
