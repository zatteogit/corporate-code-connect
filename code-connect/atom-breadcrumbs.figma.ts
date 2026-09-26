// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2644-3487
// source=html kit/docs/includes/code/code-html-ui-paths-breadcrumb.html
// component=.atom-breadcrumbs
//
// La briciola del kit: il primo livello porta la chevron indietro (SVG in linea, come nel
// kit), i livelli II-IV sono `.atom-pill type=crumb` annidate nei frame `II`, `III`, `IV`,
// ognuna col suo template (`li > a > span`). Se un livello è `crumb-trim` la lista prende
// `breadcrumb-sm-trim-a`, come nella vetrina ui-paths e nei provini delle intro.
import figma from 'figma'

const instance = figma.selectedInstance

const root = instance.getString('Root')
const hasII = instance.getBoolean('has-level-II')
const hasIII = instance.getBoolean('has-level-III')
const hasIV = instance.getBoolean('has-level-IV')

const lvII = instance.findInstance('.atom-pill', { path: ['II'] })
const lvIII = instance.findInstance('.atom-pill', { path: ['III'] })
const lvIV = instance.findInstance('.atom-pill', { path: ['IV'] })

const accorciato = (lv: any, acceso: boolean) =>
  acceso && lv && lv.type === 'INSTANCE' && lv.getPropertyValue('type') === 'crumb-trim'
const trim = accorciato(lvII, hasII) || accorciato(lvIII, hasIII) || accorciato(lvIV, hasIV)
const olClass = trim ? 'breadcrumb d-none d-sm-block breadcrumb-sm-trim-a' : 'breadcrumb d-none d-sm-block'

export default {
  example: figma.code`<nav aria-label="breadcrumb">
    <ol class="${olClass}">
        <li>
            <a href="#" title="${root}">
                <span class="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="7" height="12" viewBox="0 0 7 12" fill="none">
                        <path d="M6.28016 11.2802C6.00555 11.5548 5.57083 11.5722 5.27625 11.3319L5.21961 11.2802L0.21961 6.28016L0.167852 6.22352C-0.0564513 5.94855 -0.0564513 5.55121 0.167852 5.27625L0.21961 5.21961L5.21961 0.219609C5.5125 -0.0732842 5.98726 -0.0732842 6.28016 0.219609C6.57305 0.512503 6.57305 0.987263 6.28016 1.28016L1.81043 5.74988L6.28016 10.2196L6.33191 10.2763C6.57222 10.5708 6.55476 11.0056 6.28016 11.2802Z" fill="#646568"/>
                    </svg>
                </span>
                <span>${root}</span>
            </a>
        </li>
        ${hasII && lvII && lvII.type === 'INSTANCE' ? lvII.executeTemplate().example : ''}
        ${hasIII && lvIII && lvIII.type === 'INSTANCE' ? lvIII.executeTemplate().example : ''}
        ${hasIV && lvIV && lvIV.type === 'INSTANCE' ? lvIV.executeTemplate().example : ''}
    </ol>
</nav>`,
  id: 'atom-breadcrumbs',
  metadata: { nestable: true },
}
