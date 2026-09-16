// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-56851
// source=html kit/docs/ui-accordion.shtml
// component=mod-accordion
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`
    <div className="mod-accordion">
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
              Accordion Item #1
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne">
            <div className="accordion-body">
              Contenuto dell'accordion item #1
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  imports: ['import "bootstrap/dist/css/bootstrap.min.css"'],
  id: 'mod-accordion',
  metadata: {
    nestable: true,
  },
}
