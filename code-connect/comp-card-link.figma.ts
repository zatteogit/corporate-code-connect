// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7654-128781
// source=html kit/docs/includes/code/code-html-ui-card-simple-download.html (anche dist/includes/object/card-download-01.shtml)
// component=comp-card-link
//
// È la card download del kit: `.card-footer` con il link a sinistra e il peso del file a destra
// (`d-flex … justify-content-between`), qui le due colonne-slot `column-1` e `column-2`.
// La testa viene dalle sorelle: logo come la card news, etichetta + icona come il comunicato 01
// (`span.card-category` + icona), didascalia come `.caption` (lo stile Figma è `label/caption`).
// `title-level` è la classe visiva del titolo; il tag resta `h3` come in tutte le card del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `variant` ha la sola opzione `Default`: nessuna classe.
const variant = instance.getEnum('variant', { Default: '' })
const titleLevel = instance.getEnum('title-level', { h3: 'h3', h4: 'h4' })

const hasTop = instance.getBoolean('has-top')
const hasLogo = instance.getBoolean('has-logo')
const hasTopLabel = instance.getBoolean('has-top-label')
const hasTopIcon = instance.getBoolean('has-top-icon')
const hasTopCaption = instance.getBoolean('has-top-caption')
const hasTopCaptionIcon = instance.getBoolean('has-top-caption-icon')
const hasAbstract = instance.getBoolean('has-abstract')
const has1stCol = instance.getBoolean('has-1st-col')
const has2ndCol = instance.getBoolean('has-2nd-col')
const column1 = instance.getSlot('column-1')
const column2 = instance.getSlot('column-2')

function testo(layer: string) {
  const t = instance.findText(layer)
  return t && t.type === 'TEXT' ? t.textContent : ''
}
const topLabel = testo('Top title or date')
const caption = testo('caption')
const title = testo('title')
const abstract = testo('p')

// Le icone vengono da una library esterna senza Code Connect: il nome dello sprite si legge dal layer
// scambiato. Se non è un'icona dello sprite del kit (es. `icon-inline/price-sensitive`) lo dico in un commento.
const SPRITE = '/dist/assets/core/images/iconset/sprite.svg'
function icona(swap: ReturnType<typeof instance.getInstanceSwap>) {
  const nome = swap && swap.type === 'INSTANCE' ? swap.name : ''
  const trovato = nome.match(/\d{3}[a-z]-[a-z0-9-]+/)
  return trovato
    ? figma.code`<span class="icon">
                    <svg focusable="false"><use href="${SPRITE}#${trovato[0]}"></use></svg>
                </span>`
    : figma.code`<!-- icona ${nome}: fuori dallo sprite del kit -->`
}
const topIcon = icona(instance.getInstanceSwap('top-icon-type'))
const captionIcon = icona(instance.getInstanceSwap('caption-icon-type'))

export default {
  example: figma.code`<div class="card${variant}">
    <div class="card-body">
        ${hasTop ? figma.code`<div class="card-wrap">
            ${hasLogo ? figma.code`<div class="mb-3">
                <img alt="TgPoste" class="img-fluid" src="/dist/assets/core/images/loghi/logo-tg-poste.png" srcset="/dist/assets/core/images/loghi/logo-tg-poste@2x.png 2x"/>
            </div>` : ''}
            ${hasTopLabel || hasTopIcon ? figma.code`<div class="d-flex gap-2 mb-3 justify-content-between">
                ${hasTopLabel ? figma.code`<span class="card-category">${topLabel}</span>` : ''}
                ${hasTopIcon ? topIcon : ''}
            </div>` : ''}
        </div>` : ''}
        ${hasTopCaption ? figma.code`<div class="card-wrap">
            <div class="d-flex gap-2 mb-3">
                ${hasTopCaptionIcon ? captionIcon : ''}
                <span class="caption">${caption}</span>
            </div>
        </div>` : ''}
        <div class="card-wrap">
            <h3 class="card-title ${titleLevel} fw-medium">${title}</h3>
        </div>
        ${hasAbstract ? figma.code`<div class="card-wrap">
            <p class="card-text">${abstract}</p>
        </div>` : ''}
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            <div class="d-flex flex-column gap-2">
                <div class="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                    ${has1stCol ? column1 || '' : ''}
                    ${has2ndCol ? column2 || '' : ''}
                </div>
            </div>
        </div>
    </div>
</div>`,
  id: 'comp-card-link',
  metadata: { nestable: true },
}
