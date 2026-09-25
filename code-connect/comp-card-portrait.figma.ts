// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2722-4903
// source=html kit/docs/includes/code/code-html-ui-card-portrait-case-01.html (overlay), -case-04.html (CTA tonda in alto), -case-03.html (minimal)
// component=comp-card-portrait
//
// `img-ratio` è la classe `ratio-*` del kit (tutte e sei esistono in core.css). `content=default` è la
// `.card-overlay` col nome-link e il testo, e `has-top-cta` aggiunge il `.card-header` con la CTA tonda in alto a
// sinistra (case-04); `content=minimal` è la sola CTA tonda nel `.card-footer`, in basso a destra (case-03).
// La CTA tonda del kit è `a.btn.btn-cta.btn-primary.opacity-75` (`opacity-75` non esiste su `.atom-button`),
// quindi la scrive questo template leggendo solo l'icona; i bottoni si scelgono per `icon-only`, non per indice.
import figma from 'figma'

const instance = figma.selectedInstance

const ratio = instance.getEnum('img-ratio', {
  '4:5': 'ratio-4x5',
  '2:3': 'ratio-2x3',
  '4:3': 'ratio-4x3',
  '1:1': 'ratio-1x1',
  '16:9': 'ratio-16x9',
  '9:10': 'ratio-9x10',
})
// Misure della foto d'esempio (picsum 669, come nel kit) coerenti con la proporzione.
const foto = instance.getEnum('img-ratio', {
  '4:5': '800/1000',
  '2:3': '800/1200',
  '4:3': '800/600',
  '1:1': '800/800',
  '16:9': '800/450',
  '9:10': '900/1000',
})
const content = instance.getEnum('content', { default: 'default', minimal: 'minimal', quote: 'quote' })
// `content=quote`: la citazione nell'overlay (portrait-case-04/06), testi dalle proprietà `quote` e `author`.
const quote = instance.getString('quote')
const author = instance.getString('author')
const hasTopCta = instance.getBoolean('has-top-cta')

const p = instance.findText('p')
const testo = p && p.type === 'TEXT' ? p.textContent : ''

const bottoni = instance.findConnectedInstances((n) => n.codeConnectId() === 'atom-button')
const link = bottoni.find((b) => b.type === 'INSTANCE' && b.getPropertyValue('icon-only') === 'false')
const tonda = bottoni.find((b) => b.type === 'INSTANCE' && b.getPropertyValue('icon-only') === 'true')
const nomeLink = link && link.type === 'INSTANCE' ? link.executeTemplate().example : ''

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
const livello =
  tonda && tonda.type === 'INSTANCE'
    ? tonda.findLayers((l) => l.type === 'INSTANCE' && /^(base|dettaglio|icon-inline|illustrazione|pilastri)\//.test(l.name))[0]
    : undefined
const connessaTonda = spriteDa(tonda)
const iconaTonda =
  (connessaTonda && connessaTonda.nome) || (livello && livello.type === 'INSTANCE' ? livello.name.split('/').pop() : '001b-arrow-forward-m')
function ctaTonda(stretched: boolean) {
  return figma.code`<a class="btn btn-cta btn-primary opacity-75${stretched ? ' stretched-link' : ''}" href="#" aria-label="lorem ipsum">
                <span class="icon">
                    <svg focusable="false">
                        <title>Lorem ipsum</title>
                        <use xlink:href="${SPRITE}#${iconaTonda}" href="${SPRITE}#${iconaTonda}"></use>
                    </svg>
                </span>
            </a>`
}

const conOverlay = figma.code`<div class="card card-portrait ratio ${ratio} m-auto" style="background-image: url(https://picsum.photos/id/669/${foto});">
    ${hasTopCta ? figma.code`<div class="card-header" data-bs-theme="dark">
        <div class="card-wrap">
            ${ctaTonda(true)}
        </div>
    </div>` : ''}
    <div class="card-overlay">
        <div class="card-body">
            ${nomeLink ? figma.code`<div class="card-wrap">
                ${nomeLink}
            </div>` : ''}
            <div class="card-wrap">
                <p class="card-text fs-base">${testo}</p>
            </div>
        </div>
    </div>
</div>`

const conCitazione = figma.code`<div class="card card-portrait ratio ${ratio} m-auto" style="background-image: url(https://picsum.photos/id/669/${foto});">
    <div class="card-header" data-bs-theme="dark">
        <div class="card-wrap">
            ${ctaTonda(true)}
        </div>
    </div>
    <div class="card-overlay">
        <div class="card-body">
            <div class="card-wrap">
                <div class="card-text fs-base">
                    <figure class="text-start">
                        <blockquote class="blockquote card-text fs-base">
                            <p>${quote}</p>
                        </blockquote>
                        <figcaption class="blockquote-footer">
                            <cite title="${author}">${author}</cite>
                        </figcaption>
                    </figure>
                </div>
            </div>
        </div>
    </div>
</div>`

const minimal = figma.code`<div class="card card-portrait ratio ${ratio} m-auto" style="background-image: url(https://picsum.photos/id/669/${foto});">
    <div class="card-footer" data-bs-theme="dark">
        <div class="card-wrap">
            ${ctaTonda(false)}
        </div>
    </div>
</div>`

export default {
  example: content === 'minimal' ? minimal : content === 'quote' ? conCitazione : conOverlay,
  id: 'comp-card-portrait',
  metadata: { nestable: true },
}
