"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { GOOGLE_REVIEW_FALLBACK_URL } from "../config"
import { STORIES, STORIES_COPY, type Story } from "./content"

/** Where a slide sits, by its distance from the current one. */
function place(offset: number): React.CSSProperties {
  const d = Math.min(Math.abs(offset), 3)
  const x = Math.sign(offset) * [0, 70, 112, 150][d]
  return {
    transform: `translate(calc(-50% + ${x}%), -50%) scale(${[1, 0.74, 0.56, 0.5][d]})`,
    opacity: [1, 0.92, 0.6, 0][d],
    zIndex: 5 - d,
    pointerEvents: d === 3 ? "none" : "auto",
  }
}

/** Section 8. The carousel appears once STORIES has entries; see content.ts. */
export default function BreastTestimonials() {
  return (
    <section className="b-stories" aria-labelledby="breast-stories-title">
      <div className="b-wrap">
        <div className="b-center" style={{ marginBottom: STORIES.length ? undefined : 32 }}>
          <p className="b-eyebrow">{STORIES_COPY.eyebrow}</p>
          <h2 id="breast-stories-title" className="b-h2">
            {STORIES_COPY.title} <em>{STORIES_COPY.titleEm}</em>
          </h2>
          <p className="b-lead">{STORIES_COPY.lead}</p>
        </div>
        {STORIES.length > 0 ? (
          <Carousel stories={STORIES} />
        ) : (
          <div style={{ textAlign: "center" }}>
            <a href={GOOGLE_REVIEW_FALLBACK_URL} target="_blank" rel="noopener noreferrer" className="b-btn">
              View Google Reviews
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

function Carousel({ stories }: { stories: Story[] }) {
  const [at, setAt] = useState(0)
  const [startX, setStartX] = useState<number | null>(null)
  const last = stories.length - 1
  const go = (n: number) => setAt(Math.max(0, Math.min(last, n)))

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={STORIES_COPY.eyebrow}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(at - 1)
        if (e.key === "ArrowRight") go(at + 1)
      }}
    >
      <div
        className="b-stage"
        onPointerDown={(e) => setStartX(e.clientX)}
        onPointerUp={(e) => {
          if (startX !== null && Math.abs(e.clientX - startX) > 40) go(at + (e.clientX < startX ? 1 : -1))
          setStartX(null)
        }}
      >
        {stories.map((s, i) => (
          <figure key={i} className={`b-slide ${s.videoUrl ? "b-slide-video" : ""}`} style={place(i - at)} aria-hidden={i !== at}>
            {s.poster && <img src={s.poster} alt="" draggable={false} />}
            {s.videoUrl && (
              <span className="b-play" aria-hidden>
                <Play size={26} fill="currentColor" />
              </span>
            )}
            {s.quote && <blockquote>{s.quote}</blockquote>}
            <figcaption>
              {s.name}
              <span>{s.source}</span>
            </figcaption>
            {i !== at && <button type="button" tabIndex={-1} className="b-slide-hit" aria-label={`Show ${s.name}`} onClick={() => go(i)} />}
            {i === at && s.videoUrl && (
              <a className="b-slide-hit" href={s.videoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Play video: ${s.name}`} />
            )}
          </figure>
        ))}
      </div>
      <div className="b-stories-nav">
        <button type="button" className="b-arrow" aria-label="Previous testimonial" disabled={at === 0} onClick={() => go(at - 1)}>
          <ChevronLeft size={20} aria-hidden />
        </button>
        <div className="b-dots">
          {stories.map((_, i) => (
            <button key={i} type="button" aria-current={i === at} aria-label={`Testimonial ${i + 1} of ${stories.length}`} onClick={() => go(i)}>
              <span />
            </button>
          ))}
        </div>
        <button type="button" className="b-arrow b-arrow-fill" aria-label="Next testimonial" disabled={at === last} onClick={() => go(at + 1)}>
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </div>
  )
}
