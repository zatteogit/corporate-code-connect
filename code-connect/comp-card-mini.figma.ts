// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7274-167329
// source=html kit/dist/includes/navigation/drilldown-menu.html (righe 28-58 = icon, 153-184 = pic-border)
// component=comp-card-mini
//
// La `.card.card-mini` esiste nel kit solo dentro il menu drilldown, in due forme che sono le due varianti:
// `icon` (titolo + testo, icona `icon-l` a destra) e `pic-border` (bordo, solo testo, foto 136×136 a destra).
// `m-n3` è del kit (il rientro nel pannello del drilldown). Il titolo esiste solo nella forma `icon`: in
// `pic-border` il suo layer è spento senza proprietà, e anche il kit non lo ha.
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('variant', { icon: 'icon', 'pic-border': 'pic-border' })
const title = instance.getString('Title')
const p = instance.getString('p')
const showImg = instance.getBoolean('show-img')
// `top-label` e `wrap` (peso del file) sono spenti nella main e non hanno proprietà: non li emetto.

// Il primo `.atom-button` del `cta-wrap` è spento nella main; quello visibile è l'ultimo.
const bottoni = instance.findConnectedInstances((n) => n.codeConnectId() === 'atom-button')
const ultimo = bottoni[bottoni.length - 1]
const cta = ultimo && ultimo.type === 'INSTANCE' ? ultimo.executeTemplate().example : ''

const conIcona = figma.code`<div class="card card-mini shadow-none m-n3">
    <div class="card-body">
        <div class="card-wrap">
            <div class="d-flex justify-content-between gap-2">
                <div class="d-flex flex-column gap-0">
                    <h3 class="card-title fw-semibold h5 mb-2">${title}</h3>
                    <p class="card-text">${p}</p>
                </div>
                ${showImg ? figma.code`<div class="d-flex">
                    <span class="icon icon-l">
                        <img src="/dist/assets/core/images/generic/icon-pilastri-experience.svg" alt="lorem ipsum"/>
                    </span>
                </div>` : ''}
            </div>
        </div>
    </div>
    <div class="card-footer">
        <div class="card-wrap">
            ${cta}
        </div>
    </div>
</div>`

const conFoto = figma.code`<div class="card card-mini shadow-none border m-n3">
    <div class="d-flex justify-content-between gap-2">
        <div class="d-flex flex-column gap-0 min-w-0">
            <div class="card-body">
                <div class="card-wrap" id="card-mini-text">
                    <p class="card-text">${p}</p>
                </div>
            </div>
            <div class="card-footer">
                <div class="card-wrap">
                    ${cta}
                </div>
            </div>
        </div>
        ${showImg ? figma.code`<div class="d-flex d-none d-sm-flex d-lg-none d-xl-flex flex-shrink-0">
            <div class="picture-wrap rounded-start-0">
                <picture>
                    <img class="" src="https://picsum.photos/id/293/136/136" alt="...">
                </picture>
            </div>
        </div>` : ''}
    </div>
</div>`

export default {
  example: variant === 'pic-border' ? conFoto : conIcona,
  id: 'comp-card-mini',
  metadata: { nestable: true },
}
