// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186061
// source=html kit/dist/includes/header/header-section-fedbar.html
// component=comp-header-barra-federata
//
// La `section.section-fedbar` del kit. Qui Figma segue la PRODUZIONE (decisione del 24/09):
// a sinistra «I nostri siti ⌄» + logo TG al posto di Privati · Business · Premium · Chi siamo;
// il markup resta quello del kit (`fedbar-wrap`, `fedbar-nav`, `pi-targetarea`, `fedbar-object`).
// Il PST non è una proprietà (layer spento sulla main): si scrive sempre, come fa il kit.
import figma from 'figma'

const instance = figma.selectedInstance

const hasSitesMenu = instance.getBoolean('has-sites-menu')
const hasTgposte = instance.getBoolean('has-tgposte')
// `variant` ha una sola opzione: nessuna classe.
const variant = instance.getEnum('variant', { default: '' })

const sites = instance.findConnectedInstance('atom-top-menu-item')
const action = instance.findConnectedInstance('atom-top-menu-action')

const pstText = instance.findText('value')
const pst = pstText && pstText.type === 'TEXT' ? pstText.textContent : 'PST 9,12€'
const pill = instance.findInstance('.atom-stock-pill')
// Il kit ha solo `text-bg-success`; il negativo è il grigio `.bg-neutral-30` del kit (segnalato).
const pillClass = pill && pill.type === 'INSTANCE'
  ? pill.getEnum('status', { positive: 'text-bg-success', negative: 'bg-neutral-30 text-white' }) || 'text-bg-success'
  : 'text-bg-success'
const pillText = pill && pill.type === 'INSTANCE' ? pill.findText('value') : null
const pillValue = pillText && pillText.type === 'TEXT' ? pillText.textContent : '+1,46'

export default {
  example: figma.code`<section class="section section-fedbar${variant}">
  <div class="section-wrap">
    <div class="container">
      <div class="row">
        <div class="col-12">
          <div class="section-fedbar-wrap">
            <div class="fedbar-wrap">
              <ul class="nav fedbar-nav">
                ${hasSitesMenu && sites && sites.type === 'INSTANCE' ? sites.executeTemplate().example : ''}
                ${hasTgposte ? figma.code`<li>
                  <a class="pi-targetarea" href="#" title="TgPoste">
                    <img alt="TG Poste" src="/dist/assets/core/images/loghi/logo-tg-poste@2x.png" srcset="/dist/assets/core/images/loghi/logo-tg-poste@2x.png 2x" class="logo-tgposte">
                  </a>
                </li>` : ''}
              </ul>
            </div>
            <div class="fedbar-wrap">
              <ul class="nav fedbar-nav">
                <li class="d-none d-lg-flex fedbar-object">${pst} <span class="badge rounded-pill ${pillClass}">${pillValue}</span></li>
                ${action && action.type === 'INSTANCE' ? action.executeTemplate().example : ''}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'comp-header-barra-federata',
  metadata: { nestable: true },
}
