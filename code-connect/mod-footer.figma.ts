// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-57031
// source=knowledge/core_knowledge/02-layout/footer.md
// component=mod-footer
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', {
  'default': 'default',
  'mini': 'mini',
})

export default {
  example: figma.code`
    <footer className="footer-corporate ${variant === 'mini' ? 'footer-mini' : 'footer-default'}">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-4">
            <img src="/assets/logo-poste-italiane.svg" alt="Poste Italiane" className="footer-logo" />
            <p className="footer-copyright">© Poste Italiane 2026 - Tutti i diritti riservati</p>
          </div>
          ${variant === 'default' ? figma.code`
            <div className="col-12 col-md-8">
              <nav className="footer-links">
                <a href="#privacy">Privacy Policy</a>
                <a href="#note-legali">Note Legali</a>
                <a href="#accessibilita">Accessibilità</a>
              </nav>
            </div>
          ` : ''}
        </div>
      </div>
    </footer>
  `,
  imports: ['import { Footer } from "corporate-ui"'],
  id: 'mod-footer',
  metadata: {
    nestable: true,
  },
}
