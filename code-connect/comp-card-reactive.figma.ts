// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=2637-389
// source=html kit/docs/ui-cards.shtml
// component=comp-card-simple-reactive
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="card card-reactive shadow-sm">
      <img src="/assets/card-image.jpg" className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Card Reattiva</h5>
        <p className="card-text">Card reattiva adattabile a differenti formati immagine e layout.</p>
      </div>
    </div>
  `,
  imports: ['import { CardReactive } from "corporate-ui"'],
  id: 'comp-card-simple-reactive',
  metadata: {
    nestable: true,
  },
}
