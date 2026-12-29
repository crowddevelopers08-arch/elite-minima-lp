import BreastPhones from "./BreastPhones"
import { FINAL } from "./content"

/** Section 10: the closing banner. */
export default function BreastFinalCta() {
  return (
    <section className="b-wrap b-final" aria-labelledby="breast-final-title">
      <div className="b-final-card">
        <span aria-hidden className="b-blob1" />
        <span aria-hidden className="b-blob2" />
        <div className="b-final-copy">
          <h2 id="breast-final-title" className="b-h2">
            {FINAL.title} <em>{FINAL.titleEm}</em>
          </h2>
          <p>{FINAL.lead}</p>
        </div>
        <div className="b-final-side">
          <a href="#book" className="b-btn b-btn-white">
            {FINAL.cta}
          </a>
          <span className="b-final-tel">
            <BreastPhones section="final" />
          </span>
          <address>{FINAL.address}</address>
        </div>
      </div>
    </section>
  )
}
