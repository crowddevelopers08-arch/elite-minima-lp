import { ClipboardCheck, HeartPulse, MapPin, Microscope, ShieldCheck, UsersRound } from "lucide-react"
import { BOOK_CTA, WHY } from "./content"

/* One icon per WHY.points entry, in order. */
const ICONS = [UsersRound, ClipboardCheck, Microscope, ShieldCheck, HeartPulse, MapPin]

/** Section 7: why Elite Minima. Six matching cards under a centred heading. */
export default function BreastWhy() {
  return (
    <section id="why" className="b-wrap b-why b-anchor" aria-labelledby="breast-why-title">
      <div className="b-center">
        <p className="b-eyebrow">{WHY.eyebrow}</p>
        <h2 id="breast-why-title" className="b-h2">
          {WHY.title} <em>{WHY.titleEm}</em>
        </h2>
      </div>
      <ul className="b-points">
        {WHY.points.map((p, i) => {
          const Icon = ICONS[i]
          return (
            <li key={p}>
              <span>
                <Icon size={24} aria-hidden />
              </span>
              {p}
            </li>
          )
        })}
      </ul>
      <div className="b-cta-row">
        <a href="#book" className="b-btn">
          {BOOK_CTA}
        </a>
      </div>
    </section>
  )
}
