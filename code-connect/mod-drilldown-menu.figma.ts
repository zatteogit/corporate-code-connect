// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18344-10789
// source=html kit/dist/includes/navigation/drilldown-menu.html (in pagina: dist/pages/menu.shtml, `section.section-drilldown-menu`)
// component=mod-drilldown-menu
//
// Il menu a tre livelli del kit (`#layer-01…03`, colonne `col-md-8 col-lg-4`). Le voci si generano dalle
// `.atom-nav-v-li` (senza template): `label` è l'etichetta, `has-son=true` dà il `button` che apre il livello
// dopo e `false` il link, `state=open|active` dà `li.menu-item-active` (`open` anche `aria-expanded="true"`),
// `level` dice in quale lista va. Con `layout=single` in Figma c'è solo il livello III: per I e II restano le
// voci del kit (drilldown-menu.html:16-22, 99-107), perché il markup è lo stesso a ogni larghezza.
// Dal 26/09 i livelli sono slot (`layer-1`, `layer-2`, `layer-3` con `columns`, `panel` con `single`) e
// `has-layer-2`/`has-layer-3` dicono quali colonne sono aperte: una colonna spenta resta nel markup senza pannello
// visibile, come nel kit prima del clic. I titoli dei livelli si leggono dagli `.atom-nav-menu-heading` negli slot
// (in ordine di livello); l'«Indietro» del terzo livello porta il titolo del secondo, come nel kit.
// Le due `.card-mini` vengono dal template di comp-card-mini (in ordine: livello 1 e livello 3 con `columns`, solo
// il 3 con `single`); dove lo slot non ne ha, non si scrivono (la produzione non ne ha nessuna).
import figma from 'figma'

const instance = figma.selectedInstance

// `columns` (da lg, tre livelli affiancati) e `single` (sotto lg, solo il livello attivo col
// bottone «Indietro») sono lo stesso markup: lo decidono `d-none d-lg-block` e `d-lg-none`.
const layout = instance.getEnum('layout', { columns: 'columns', single: 'single' })
const apre2 = layout === 'columns' ? instance.getBoolean('has-layer-2') : true
const apre3 = layout === 'columns' ? instance.getBoolean('has-layer-3') : true

// titoli dei livelli, nell'ordine degli slot
const titoli = instance
  .findLayers((l) => l.type === 'INSTANCE' && l.name === '.atom-nav-menu-heading', { traverseInstances: true })
  .map((h) => {
    const t = h.type === 'INSTANCE' ? h.findLayers((l) => l.type === 'TEXT')[0] : undefined
    return t && t.type === 'TEXT' ? t.textContent : ''
  })
const titolo2 = (layout === 'columns' ? titoli[1] : undefined) || 'Azienda'
const titolo3 = (layout === 'columns' ? titoli[2] : titoli[0]) || 'Chi siamo'
const slug = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '')
const p2 = slug(titolo2)
const p3 = slug(titolo3)

type Voce = { label: string; son: boolean; stato: string }
const voci = instance.findLayers((l) => l.type === 'INSTANCE' && l.name === '.atom-nav-v-li', {
  traverseInstances: true,
})
function daFigma(livello: string): Voce[] {
  const out: Voce[] = []
  for (const v of voci) {
    if (v.type !== 'INSTANCE') continue
    if (v.getEnum('level', { I: 'I', II: 'II', III: 'III' }) !== livello) continue
    out.push({
      label: v.getString('label'),
      son: v.getEnum('has-son', { true: true, false: false }) === true,
      // `hover` è uno stato CSS; `linked-back` è la voce «Indietro», che il kit scrive a parte.
      stato: v.getEnum('state', { default: '', active: 'active', hover: '', open: 'open', 'linked-back': '' }) || '',
    })
  }
  return out
}
const KIT_I: Voce[] = ['Azienda', 'Investitori', 'Governance', 'Media', 'Contratti trasparenti', 'Sostenibilità', 'Carriere'].map(
  (label, i) => ({ label, son: true, stato: i === 0 ? 'open' : '' }),
)
const KIT_II: Voce[] = [
  ['Chi siamo', true],
  ['Società del gruppo', false],
  ['Modello di Business', false],
  ['Area di Business', false],
  ['Fornitori', true],
  ['Vetrina immobiliare', true],
  ['Progetto Polis', false],
  ['La nostra storia', false],
  ['Casina', true],
].map(([label, son], i) => ({ label: label as string, son: son as boolean, stato: i === 0 ? 'open' : '' }))

// Gli id del kit restano sulla voce aperta, perché i pannelli `#panel-azienda`/`#panel-chisiamo` li citano.
function lista(elenco: Voce[], pannello: string) {
  return elenco
    .map((v) => {
      const attiva = v.stato === 'open' || v.stato === 'active'
      const cls = attiva ? ' class="menu-item-active"' : ''
      return (v.son
        ? v.stato === 'open'
          ? figma.code`
                  <li${cls}><button aria-controls="panel-${pannello}" aria-expanded="true" title="" id="btn-${pannello}">${v.label}</button></li>`
          : figma.code`
                  <li${cls}><button aria-expanded="false" aria-controls="" title="" id="">${v.label}</button></li>`
        : figma.code`
                  <li${cls}><a href="#" title="">${v.label}</a></li>`).sections
    })
    .flat()
}
const figI = daFigma('I')
const figII = daFigma('II')
const livello1 = lista(figI.length ? figI : KIT_I, p2)
const livello2 = lista(figII.length ? figII : KIT_II, p3)
const livello3 = lista(daFigma('III'), '')

const cards = instance.findConnectedInstances((n) => n.codeConnectId() === 'comp-card-mini')
const card1 = layout === 'columns' ? cards[0] : undefined
const card3 = layout === 'columns' ? cards[1] : cards[0]

export default {
  example: figma.code`<nav aria-label="Menu principale">
  <div class="drilldown-menu drilldown-menu-opened" aria-describedby="tit-menu subtit-menu">
    <div class="row">
      <div class="col-md-8 col-lg-4 position-relative d-none d-lg-block" id="layer-01">
        <div class="drilldown-layer-wrap-sronly">
          <h2 id="tit-menu" class="visually-hidden">Menu di navigazione</h2>
          <p id="subtit-menu" class="visually-hidden">Primo livello del men&ugrave; di navigazione</p>
        </div>
        <div class="drilldown-layer-wrap drilldown-layer-wrap-visible">
          <div class="drilldown-section-wrap">
            <div class="drilldown-section">
              <div class="drilldown-section-obj">
                <h3 class="heading h4 fw-medium d-none d-lg-block">Poste Italiane</h3>
                <ul>${livello1}
                </ul>
              </div>
            </div>
            ${card1 && card1.type === 'INSTANCE' ? figma.code`<div class="drilldown-section">
              <div class="drilldown-section-obj">
                ${card1.executeTemplate().example}
              </div>
            </div>` : ''}
          </div>
        </div>
      </div>
      <div class="col-md-8 col-lg-4 position-relative d-none d-lg-block" id="layer-02">
        <div class="drilldown-layer-wrap-sronly">
          <p class="visually-hidden">Secondo livello del men&ugrave; di navigazione</p>
        </div>
        ${apre2 ? figma.code`<div class="drilldown-layer-wrap drilldown-layer-wrap-visible" id="panel-${p2}" aria-hidden="false" aria-labelledby="btn-${p2}">
          <div class="drilldown-section-wrap d-lg-none">
            <div class="drilldown-section drilldown-section-pinned">
              <div class="drilldown-section-obj">
                <button class="btn btn-icon btn-link btn-sm">
                  <span class="icon">
                    <svg focusable="false">
                      <title>Indietro</title>
                      <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m" href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m"></use>
                    </svg>
                  </span>
                  Indietro</button>
              </div>
            </div>
          </div>
          <div class="drilldown-section-wrap">
            <div class="drilldown-section">
              <div class="drilldown-section-obj">
                <h3 class="heading h4 fw-medium">
                  <a href="#" title="">${titolo2}<span class="icon">
                      <svg focusable="false">
                        <title>${titolo2}</title>
                        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
                      </svg>
                    </span>
                  </a>
                </h3>
                <ul>${livello2}
                </ul>
              </div>
            </div>
          </div>
        </div>` : figma.code`<div class="drilldown-layer-wrap" aria-hidden="true"></div>`}
      </div>
      <div class="col-md-8 col-lg-4 position-relative" id="layer-03">
        <div class="drilldown-layer-wrap-sronly">
          <p class="visually-hidden">Terzo livello del men&ugrave; di navigazione</p>
        </div>
        ${apre3 ? figma.code`<div aria-hidden="false" aria-labelledby="btn-${p3}" class="drilldown-layer-wrap drilldown-layer-wrap-visible drilldown-layer-wrap-active" id="panel-${p3}">
          <div class="drilldown-section-wrap d-lg-none">
            <div class="drilldown-section drilldown-section-pinned">
              <div class="drilldown-section-obj">
                <button class="btn btn-icon btn-link btn-sm" aria-hidden="">
                  <span class="icon">
                    <svg focusable="false">
                      <title>${titolo2}</title>
                      <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m" href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m"></use>
                    </svg>
                  </span>
                  ${titolo2}</button>
              </div>
            </div>
          </div>
          <div class="drilldown-section-wrap">
            <div class="drilldown-section">
              <div class="drilldown-section-obj">
                <h3 class="heading h4 fw-medium">
                  <a href="#" title="">${titolo3}<span class="icon">
                      <svg focusable="false">
                        <title>${titolo3}</title>
                        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
                      </svg>
                    </span>
                  </a>
                </h3>
                <ul>${livello3}
                </ul>
              </div>
            </div>
            ${card3 && card3.type === 'INSTANCE' ? figma.code`<div class="drilldown-section">
              <div class="drilldown-section-obj">
                ${card3.executeTemplate().example}
              </div>
            </div>` : ''}
          </div>
        </div>` : figma.code`<div class="drilldown-layer-wrap" aria-hidden="true"></div>`}
      </div>
    </div>
  </div>
</nav>`,
  id: 'mod-drilldown-menu',
  metadata: { nestable: false },
}
