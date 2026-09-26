// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18501-10453
// source=posteitaliane.it, `section#menu-business.side-offcanvas` (DOM del 26/09: nel kit c'è solo il bottone che lo
// apre, `header-section-fedbar.html:30`, `aria-controls="siti-navigazione"`)
// component=mod-side-offcanvas
//
// Il pannello «I nostri siti» della barra federata. Lo slot `panel` porta un livello: il primo («I nostri siti»,
// `#panel-default-sites`) o il secondo («Business», `#panel-business`, col bottone `.btn-return-siti` in testa).
// Le voci si generano dalle `.atom-nav-v-li` dello slot: `label` è il testo del link, `has-son=true` dà il link che
// apre il secondo livello (con la freccia), `state=active|open` dà `li.active`. Il titolo è l'`.atom-nav-menu-heading`.
import figma from 'figma'

const instance = figma.selectedInstance

const voci = instance
  .findLayers((l) => l.type === 'INSTANCE' && l.name === '.atom-nav-v-li', { traverseInstances: true })
  .filter((v) => v.type === 'INSTANCE')
  .map((v) =>
    v.type === 'INSTANCE'
      ? {
          label: v.getString('label'),
          son: v.getEnum('has-son', { true: true, false: false }) === true,
          attiva: ['active', 'open'].includes(
            v.getEnum('state', { default: '', active: 'active', hover: '', open: 'open', 'linked-back': '' }) || '',
          ),
        }
      : { label: '', son: false, attiva: false },
  )
const titoli = instance
  .findLayers((l) => l.type === 'INSTANCE' && l.name === '.atom-nav-menu-heading', { traverseInstances: true })
  .map((h) => {
    const t = h.type === 'INSTANCE' ? h.findLayers((l) => l.type === 'TEXT')[0] : undefined
    return t && t.type === 'TEXT' ? t.textContent : ''
  })
const secondo = instance.findLayers((l) => l.name === '.btn-return-siti', { traverseInstances: true }).length > 0
const titolo = titoli[0] || (secondo ? 'Business' : 'I nostri siti')

const primo = (voci.length ? voci : [{ label: 'Chi siamo', son: false, attiva: true }]).map(
  (v) =>
    (v.son
      ? figma.code`
                <li class="aligned my-3${v.attiva ? ' active' : ''}"><a href="#" aria-controls="panel-business" title="${v.label}" data-menu-ctrl="panel-business">${v.label} <span class="icon"><svg focusable="false"><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008a-navigate-next-m" href="/dist/assets/core/images/iconset/sprite.svg#008a-navigate-next-m"></use></svg></span></a></li>`
      : figma.code`
                <li class="aligned my-3${v.attiva ? ' active' : ''}"><a href="#" title="${v.label}">${v.label}</a></li>`).sections,
).flat()
const sotto = voci
  .map(
    (v) => figma.code`
                <li class="my-3"><a class="ps-4" href="#" title="${v.label}" role="button">${v.label}</a></li>`.sections,
  )
  .flat()

const pannello = secondo
  ? figma.code`<div id="panel-business" class="offcanvas-panel offcanvas-panel-show" data-menu-name="business" data-menu-lv="1">
      <div class="drilldown-section-wrap">
        <div class="drilldown-section">
          <div class="drilldown-section-obj menu-business">
            <div class="menu-section">
              <button class="btn btn-default btn-xs btn-icon btn-return-siti ps-0 ms-n1" data-menu-back="panel-default-sites">
                <span class="icon"><svg focusable="false"><use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m" href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m"></use></svg></span>I nostri siti</button>
              <ul class="mt-2 mb-4 p-0">${sotto}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>`
  : figma.code`<div id="panel-default-sites" class="offcanvas-panel offcanvas-panel-show" data-menu-name="default" data-menu-lv="0">
      <div class="drilldown-section-wrap">
        <div class="drilldown-section">
          <div class="drilldown-section-obj menu-business">
            <h3 class="heading h4 fw-medium">${titolo}</h3>
            <div class="side-offcanvas-obj">
              <div class="menu-section">
                <ul class="my-4 p-0">${primo}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`

export default {
  example: figma.code`<section id="menu-business" class="section side-offcanvas left-side-offcanvas" role="navigation">
  <button type="button" class="btn-close btn-close-menu-business" aria-label="Close" aria-controls="menu-business"><span class="visually-hidden">Chiudi</span></button>
  <div class="side-offcanvas-content menu-content d-block">
    <div class="drilldown-layer-wrap-sronly">
      <h2 class="visually-hidden">Menu PosteItaliane</h2>
    </div>
    ${pannello}
  </div>
</section>`,
  id: 'mod-side-offcanvas',
  metadata: { nestable: false },
}
