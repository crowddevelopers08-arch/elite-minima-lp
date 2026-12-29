"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ClipboardList, Microscope, Pause, Pill, Play, ScanLine, Scissors, Stethoscope } from "lucide-react"
import { APPROACH, TREATMENTS } from "./content"

const ICONS = [Stethoscope, ScanLine, Microscope, Pill, Scissors, ClipboardList]

/** When the section pins. Keep in step with the same query in breast.css. */
const PIN_QUERY = "(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)"
const AUTO_MS = 3500

/**
 * Section 4: the six diagnostic and treatment cards, in one row.
 *
 * Desktop: the section is made taller than the screen by exactly the row's
 * overflow and its content is sticky, so scrolling down holds it in place and
 * moves the row sideways, then releases the page after the last card.
 *
 * Phones, tablets and very short windows: a swipeable carousel, one card at a
 * time, that advances by itself while it is on screen.
 */
export default function BreastTreatments() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const [visible, setVisible] = useState(false)

  // Desktop: vertical scroll drives the row.
  useEffect(() => {
    const section = sectionRef.current!
    const view = viewRef.current!
    const track = trackRef.current!
    const mq = window.matchMedia(PIN_QUERY)
    let travel = 0

    const move = () => {
      if (!mq.matches) return
      const x = Math.max(0, Math.min(travel, -section.getBoundingClientRect().top))
      track.style.transform = `translate3d(${-x}px,0,0)`
    }
    const measure = () => {
      if (mq.matches) {
        view.scrollLeft = 0
        travel = Math.max(0, track.scrollWidth - view.clientWidth)
        section.style.height = `calc(100vh + ${travel}px)`
        move()
      } else {
        section.style.height = ""
        track.style.transform = ""
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(view)
    ro.observe(track) // its width changes if the stylesheet lands after this runs
    mq.addEventListener("change", measure)
    window.addEventListener("scroll", move, { passive: true })
    return () => {
      ro.disconnect()
      mq.removeEventListener("change", measure)
      window.removeEventListener("scroll", move)
    }
  }, [])

  // Autoplay only while the carousel is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    io.observe(viewRef.current!)
    return () => io.disconnect()
  }, [])

  const go = (i: number) => {
    const view = viewRef.current!
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    view.scrollTo({ left: i * view.clientWidth, behavior: reduced ? "auto" : "smooth" })
  }

  // Depends on `at`, so a swipe restarts the wait rather than being cut short.
  useEffect(() => {
    if (!playing || held || !visible) return
    if (window.matchMedia(PIN_QUERY).matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = setTimeout(() => go((at + 1) % TREATMENTS.length), AUTO_MS)
    return () => clearTimeout(t)
  }, [at, playing, held, visible])

  return (
    <section ref={sectionRef} id="treatments" className="b-approach" aria-labelledby="breast-approach-title">
      <div className="b-pin">
        <div className="b-wrap">
          <div className="b-center">
            <p className="b-eyebrow">{APPROACH.eyebrow}</p>
            <h2 id="breast-approach-title" className="b-h2">
              {APPROACH.title} <em>{APPROACH.titleEm}</em>
            </h2>
            <p className="b-lead">{APPROACH.lead}</p>
          </div>
        </div>

        <div
          ref={viewRef}
          className="b-row-view"
          onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          onTouchStart={() => setHeld(true)}
          onTouchEnd={() => setHeld(false)}
          onTouchCancel={() => setHeld(false)}
        >
          <div ref={trackRef} className="b-row">
            {TREATMENTS.map((t, i) => {
              const Icon = ICONS[i]
              return (
                <div key={t.title} className="b-row-item">
                  <article className="b-card6">
                    <Image src={t.img} alt="" width={800} height={600} />
                    <div className="b-card6-body">
                      <span className="b-icon">
                        <Icon size={26} aria-hidden />
                      </span>
                      <h3>{t.title}</h3>
                      <p>{t.desc}</p>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </div>

        <div className="b-row-nav">
          <div className="b-dots">
            {TREATMENTS.map((t, i) => (
              <button key={t.title} type="button" aria-current={i === at} aria-label={`Show ${t.title}`} onClick={() => go(i)}>
                <span />
              </button>
            ))}
          </div>
          <button type="button" className="b-row-play" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          </button>
        </div>

        <div className="b-cta-row">
          <a href="#book" className="b-btn">
            {APPROACH.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
