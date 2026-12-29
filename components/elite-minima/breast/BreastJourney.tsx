import { JOURNEY, STEPS } from "./content"

/** Section 5: the five numbered steps. */
export default function BreastJourney() {
  return (
    <section id="journey" className="b-wrap b-journey b-anchor" aria-labelledby="breast-journey-title">
      <div className="b-center">
        <p className="b-eyebrow">{JOURNEY.eyebrow}</p>
        <h2 id="breast-journey-title" className="b-h2">
          {JOURNEY.title} <em>{JOURNEY.titleEm}</em>
        </h2>
      </div>
      <ol className="b-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="b-step">
            <span aria-hidden>{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
      <div className="b-cta-row">
        <a href="#book" className="b-btn">
          {JOURNEY.cta}
        </a>
      </div>
    </section>
  )
}
