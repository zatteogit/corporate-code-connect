// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18344-10789
// source=html kit/dist/includes/navigation/drilldown-menu.html (in pagina: dist/pages/menu.shtml, `section.section-drilldown-menu`)
// component=mod-drilldown-menu
//
// Il menu a tre livelli del kit (`#layer-01…03`, colonne `col-md-8 col-lg-4`). Voci
// (`.atom-nav-v-li`), titoli (`.atom-nav-menu-heading`) e «Indietro» non hanno template o
// proprietà: sono il markup del kit con le etichette del kit. Le due `.card-mini` vengono dal
// template di comp-card-mini (in ordine: livello 1 e livello 3 con `columns`, solo il 3 con `single`).
import figma from 'figma'

const instance = figma.selectedInstance

// `columns` (da lg, tre livelli affiancati) e `single` (sotto lg, solo il livello attivo col
// bottone «Indietro») sono lo stesso markup: lo decidono `d-none d-lg-block` e `d-lg-none`.
const layout = instance.getEnum('layout', { columns: 'columns', single: 'single' })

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
                <ul>
                  <li class="menu-item-active"><button aria-controls="panel-azienda" aria-expanded="true" title="" id="btn-azienda">Azienda</button></li>
                  <li><button aria-expanded="false" aria-controls="" title="" id="">Investitori</button></li>
                  <li><button aria-expanded="false" aria-controls="" title="" id="">Governance</button></li>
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
        <div class="drilldown-layer-wrap drilldown-layer-wrap-visible" id="panel-azienda" aria-hidden="false" aria-labelledby="btn-azienda">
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
                  <a href="#" title="">Azienda<span class="icon">
                      <svg focusable="false">
                        <title>Azienda</title>
                        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
                      </svg>
                    </span>
                  </a>
                </h3>
                <ul>
                  <li class="menu-item-active"><button aria-expanded="true" aria-controls="panel-chisiamo" title="" id="btn-chisiamo">Chi siamo</button></li>
                  <li><a href="#" title="">Societ&agrave; del gruppo</a></li>
                  <li class=""><button aria-expanded="false" aria-controls="" title="" id="">Fornitori</button></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-8 col-lg-4 position-relative" id="layer-03">
        <div class="drilldown-layer-wrap-sronly">
          <p class="visually-hidden">Terzo livello del men&ugrave; di navigazione</p>
        </div>
        <div aria-hidden="false" aria-labelledby="btn-chisiamo" class="drilldown-layer-wrap drilldown-layer-wrap-visible drilldown-layer-wrap-active" id="panel-chisiamo">
          <div class="drilldown-section-wrap d-lg-none">
            <div class="drilldown-section drilldown-section-pinned">
              <div class="drilldown-section-obj">
                <button class="btn btn-icon btn-link btn-sm" aria-hidden="">
                  <span class="icon">
                    <svg focusable="false">
                      <title>Azienda</title>
                      <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m" href="/dist/assets/core/images/iconset/sprite.svg#008b-navigate-before-m"></use>
                    </svg>
                  </span>
                  Azienda</button>
              </div>
            </div>
          </div>
          <div class="drilldown-section-wrap">
            <div class="drilldown-section">
              <div class="drilldown-section-obj">
                <h3 class="heading h4 fw-medium">
                  <a href="#" title="">Chi siamo<span class="icon">
                      <svg focusable="false">
                        <title>Chi siamo</title>
                        <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
                      </svg>
                    </span>
                  </a>
                </h3>
                <ul>
                  <li><a href="#" title="">Organizzazione</a></li>
                  <li class="menu-item-active"><a href="#" title="">I nostri manager</a></li>
                  <li><a href="#" title="">Strategia omnicanale</a></li>
                </ul>
              </div>
            </div>
            ${card3 && card3.type === 'INSTANCE' ? figma.code`<div class="drilldown-section">
              <div class="drilldown-section-obj">
                ${card3.executeTemplate().example}
              </div>
            </div>` : ''}
          </div>
        </div>
      </div>
    </div>
  </div>
</nav>`,
  id: 'mod-drilldown-menu',
  metadata: { nestable: false },
}
