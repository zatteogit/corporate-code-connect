// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-16334
// source=html kit/docs/ui-visual.shtml
// component=mod-visual-accent
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <section className="mod-visual-accent py-5 bg-dark text-white">
      <div className="container text-center">
        <h2 className="display-6">Elemento Visual Accent</h2>
        <p className="lead">Sezione ad alto impatto visivo per risaltare contenuti chiave.</p>
      </div>
    </section>
  `,
  imports: ['import { VisualAccent } from "corporate-ui"'],
  id: 'mod-visual-accent',
  metadata: {
    nestable: true,
  },
}
