// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4292-50148
// source=knowledge/core_knowledge/02-layout/header.md
// component=mod-header
import figma from 'figma'

const instance = figma.selectedInstance
const state = instance.getEnum('state', {
  'Default': 'default',
  'Scroll': 'scroll',
})

export default {
  example: figma.code`
    <header className="header-corporate ${state === 'scroll' ? 'header-sticky-active' : ''}">
      <div className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src="/assets/logo.svg" alt="Poste Italiane" height="40" />
          </a>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Servizi</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Chi Siamo</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  `,
  imports: ['import { Header } from "corporate-ui"'],
  id: 'mod-header',
  metadata: {
    nestable: true,
  },
}
