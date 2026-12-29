import { ChevronDown } from "lucide-react"
import { FAQS } from "./content"

/** Section 9. Native <details>, so it works without JavaScript. */
export default function BreastFaq() {
  return (
    <section id="faq" className="b-wrap b-faq b-anchor" aria-labelledby="breast-faq-title">
      <div className="b-center">
        <h2 id="breast-faq-title" className="b-h2">
          Frequently Asked <em>Questions</em>
        </h2>
      </div>
      <div className="b-faq-list">
        {FAQS.map((f, i) => (
          <details key={f.q} name="breast-faq" open={i === 0}>
            <summary>
              {f.q}
              <ChevronDown size={20} aria-hidden />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
