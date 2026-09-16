// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186061
// source=knowledge/core_knowledge/02-layout/header.md
// component=comp-header-barra-federata
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="barra-federata bg-primary text-white py-1">
      <div className="container d-flex justify-content-between">
        <span>Poste Italiane - Gruppo</span>
        <a href="#" className="text-white">Accedi</a>
      </div>
    </div>
  `,
  imports: ['import { BarraFederata } from "corporate-ui"'],
  id: 'comp-header-barra-federata',
  metadata: {
    nestable: true,
  },
}
