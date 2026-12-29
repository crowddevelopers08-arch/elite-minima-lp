import Image from "next/image"
import { CARE, CONDITIONS } from "./content"

/** Section 3: the four numbered condition cards. */
export default function BreastConditions() {
  return (
    <section id="care" className="b-care b-anchor" aria-labelledby="breast-care-title">
      <div className="b-wrap">
        <div className="b-head-split">
          <div>
            <p className="b-eyebrow">{CARE.eyebrow}</p>
            <h2 id="breast-care-title" className="b-h2">
              {CARE.title} <em>{CARE.titleEm}</em>
            </h2>
            <p className="b-lead">{CARE.lead}</p>
          </div>
          <a href="#treatments" className="b-btn">
            {CARE.cta}
          </a>
        </div>
        <div className="b-cards4">
          {CONDITIONS.map((c, i) => (
            <article key={c.title} className="b-card4">
              <Image src={c.img} alt="" width={800} height={600} />
              <div className="b-card4-body">
                <span className="b-num" aria-hidden>
                  0{i + 1}
                </span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
