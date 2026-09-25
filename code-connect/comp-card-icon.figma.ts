// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2572-2459
// source=html kit/docs/includes/code/code-html-ui-card-icon-case-01.html (large) e -case-02.html (medium); small = dist/includes/object/card-icon-02.html
// component=comp-card-icon
//
// `size` porta tre cose insieme, come nel kit: large = `icon-xl` + `span.h2` + corpo `.caption` (maiuscolo),
// medium = `icon-l` + `span.h3` + corpo `.fst-italic`, small = icona senza taglia + `span.h3` + `.card-text`.
// L'icona viene da una library esterna senza Code Connect: il nome si legge dal layer dell'istanza d'icona
// annidata nello scambio `icon` (il default è il segnaposto `.atom-1_1ico-placeholder`, che la contiene).
// Un'illustrazione (`illustrazione/…`) è l'SVG scritto nell'HTML di dist/includes/object/card-icon-03.shtml
// (`icon icon-xl`, senza `icon-blue`), non un'icona dello sprite.
import figma from 'figma'

const instance = figma.selectedInstance

const iconSize = instance.getEnum('size', { medium: ' icon-l', large: ' icon-xl', small: '' })
const titleClass = instance.getEnum('size', { medium: 'h3', large: 'h2', small: 'h3' })
const bodyClass = instance.getEnum('size', { medium: 'fst-italic', large: 'caption', small: 'card-text' })

// `icon` (INSTANCE_SWAP) non si legge col suo nome: si cerca il layer d'icona dentro lo scambio.
const SPRITE = '/dist/assets/core/images/iconset/sprite.svg'
// Le icone della library esterna hanno un Code Connect loro: per il runtime sono istanze connesse, non layer.
// Il nome dello sprite si legge dal loro snippet (`#001b-arrow-forward-m`).
function spriteDa(radice: any): { nome?: string; codice: string; layer: string } | undefined {
  if (!radice || radice.type !== 'INSTANCE') return undefined
  for (const c of radice.findConnectedInstances((n: any) => n.codeConnectId() !== 'atom-button', { traverseInstances: true })) {
    if (!c || c.type !== 'INSTANCE') continue
    const codice = (c.executeTemplate().example as any[]).map((x) => (x && typeof x.code === 'string' ? x.code : '')).join('')
    const m = codice.match(/#(\d{3}[a-z]?-[\w-]+)/)
    return { nome: m ? m[1] : undefined, codice, layer: c.name || '' }
  }
  return undefined
}
const livello = instance.findLayers(
  (l) => l.type === 'INSTANCE' && /^(base|dettaglio|icon-inline|illustrazione|pilastri)\//.test(l.name),
  { traverseInstances: true },
)[0]
const connessa = spriteDa(instance)
const nomeLivello = livello && livello.type === 'INSTANCE' ? livello.name : connessa ? connessa.layer : ''
// Le illustrazioni del kit (SVG inline, card-icon-03.shtml) sono componenti locali senza Code Connect: il runtime non
// le vede come layer, si riconoscono dal componente dello scambio `icon` (id o key).
const ILLUSTRAZIONI: Record<string, string> = {
  '17844:2152': 'pilastri-sostenibilita',
  '2798b3aac00daa2490194d2172367c602c9ece2c': 'pilastri-sostenibilita',
}
const scambioIcon = instance.getInstanceSwap('icon')
const illDaScambio =
  scambioIcon && scambioIcon.type === 'INSTANCE'
    ? ILLUSTRAZIONI[scambioIcon.symbolId] || (/^illustrazione\//.test(scambioIcon.name || '') ? scambioIcon.name.split('/').pop() : '')
    : ''
const illustrazione =
  !!illDaScambio ||
  nomeLivello.startsWith('illustrazione/') || (!!connessa && !connessa.nome && /illustra|pilastri/i.test(connessa.codice + connessa.layer))
const icona = illDaScambio || (connessa && connessa.nome) || (nomeLivello ? nomeLivello.split('/').pop() : '042a-panorama-m')

function testo(layer: string) {
  const t = instance.findText(layer)
  return t && t.type === 'TEXT' ? t.textContent : ''
}
const title = testo('title')
const body = testo('p')

const immagine = illustrazione
  ? figma.code`<span class="icon${iconSize}">
                <svg xmlns="http://www.w3.org/2000/svg" width="97" height="96" viewBox="0 0 97 96" fill="none" aria-hidden="true"><!-- ${icona}: illustrazione inline, v. card-icon-03.shtml --></svg>
            </span>`
  : figma.code`<span class="icon icon-blue${iconSize}">
                <svg focusable="false">
                    <title>${title}</title>
                    <use xlink:href="${SPRITE}#${icona}" href="${SPRITE}#${icona}"></use>
                </svg>
            </span>`

export default {
  example: figma.code`<div class="card card-icon m-auto">
    <div class="card-body text-center">
        <div class="picture-wrap mb-3">
            ${immagine}
        </div>
        <div class="card-wrap mb-3">
            <span class="${titleClass} card-title fw-semibold">${title}</span>
        </div>
        <div class="card-wrap">
            <span class="${bodyClass}">${body}</span>
        </div>
    </div>
</div>`,
  id: 'comp-card-icon',
  metadata: { nestable: true },
}
