import Image from "next/image"
import { CalendarDays, HeartHandshake, MapPin, Ribbon, ShieldCheck } from "lucide-react"
import BreastPhones from "./BreastPhones"
import { BOOK_CTA, HERO, HERO_TRUST, USPS } from "./content"

const TRUST_ICONS = [ShieldCheck, Ribbon, HeartHandshake]

/** Section 1: the arched portrait hero, with the USP card overlapping its base. */
export default function BreastHero() {
  const [role, city] = HERO.eyebrow.split(", ")
  return (
    <>
      <section className="b-hero" aria-labelledby="breast-title">
        <div aria-hidden className="b-hero-ring" />
        <div className="b-hero-media">
          <Image className="b-hero-img" src={HERO.cutout} alt={HERO.photoAlt} width={1536} height={1024} priority />
        </div>
        <div aria-hidden className="b-hero-blob" />
        <div className="b-wrap b-hero-inner">
          <div className="b-hero-copy">
            <p className="b-role">
              <strong>{role}</strong>
              <span className="sr-only">, </span>
              <span className="b-role-city">
                <MapPin size={17} aria-hidden />
                {city}
              </span>
            </p>
            <h1 id="breast-title" className="b-h1">
              <span className="b-h1-lead">{HERO.title}</span>{" "}
              <span className="b-name">
                {HERO.titleName} <em>{HERO.titleEm}</em>
              </span>
            </h1>
            <p className="b-hero-lead">{HERO.lead}</p>
            <a href="#book" className="b-btn">
              {BOOK_CTA}
              <CalendarDays size={18} aria-hidden />
            </a>
            <ul className="b-trust">
              {HERO_TRUST.map((label, i) => {
                const Icon = TRUST_ICONS[i]
                return (
                  <li key={label}>
                    <span>
                      <Icon size={18} aria-hidden />
                    </span>
                    <span>{label}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <svg className="b-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
          <path d="M0 100 L0 38 C 380 112 980 104 1440 0 L1440 100 Z" />
        </svg>
      </section>

      <div className="b-usps">
        <dl>
          {USPS.map((u) => (
            <div key={u.label}>
              <dt>{u.label}</dt>
              <dd>{u.value}</dd>
            </div>
          ))}
          <div>
            <dt>Call</dt>
            <dd className="b-call">
              <BreastPhones section="hero" />
            </dd>
          </div>
        </dl>
      </div>
    </>
  )
}
