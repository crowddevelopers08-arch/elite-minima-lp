"use client"

import { createContext, useContext, useRef, useEffect, useState, useCallback, type MutableRefObject } from "react"
import { Play, Volume2, VolumeX } from "lucide-react"
import { Reveal } from "../elite-minima/motion"

const VIDEOS = [
  "https://res.cloudinary.com/m5fcfwt7/video/upload/v1798628170/script_-_11_1.mp4",
  "https://res.cloudinary.com/m5fcfwt7/video/upload/v1798626469/script_13.mp4",
  "https://res.cloudinary.com/m5fcfwt7/video/upload/v1798627781/script_14F.mp4",
  "https://res.cloudinary.com/m5fcfwt7/video/upload/v1798627930/script_15_f.mp4",
]

const ActiveVideoCtx = createContext<MutableRefObject<HTMLVideoElement | null>>({ current: null })

function VideoCard({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const activeRef = useContext(ActiveVideoCtx)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  const play = useCallback(() => {
    const v = ref.current
    if (!v) return
    if (activeRef.current && activeRef.current !== v) {
      activeRef.current.pause()
    }
    activeRef.current = v
    v.play()
    setPlaying(true)
  }, [activeRef])

  const pause = useCallback(() => {
    ref.current?.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (ref.current?.paused) play()
    else pause()
  }, [play, pause])

  const toggleMute = useCallback(() => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onEnd = () => setPlaying(false)
    const onPause = () => setPlaying(false)
    v.addEventListener("ended", onEnd)
    v.addEventListener("pause", onPause)
    return () => {
      v.removeEventListener("ended", onEnd)
      v.removeEventListener("pause", onPause)
    }
  }, [])

  return (
    <div
      className="group relative w-[min(72vw,280px)] flex-none snap-center overflow-hidden border border-[var(--g-line)] bg-black lg:w-auto"
      style={{ aspectRatio: "9/16" }}
    >
      <video
        ref={ref}
        src={src}
        playsInline
        preload="metadata"
        muted
        className="h-full w-full object-cover"
        onClick={toggle}
      />

      {!playing && (
        <button
          aria-label="Play video"
          onClick={play}
          className="absolute inset-0 z-10 grid place-content-center bg-black/30 transition-colors duration-200 hover:bg-black/40"
        >
          <span className="grid h-14 w-14 place-content-center rounded-full border-2 border-white/80 bg-white/20 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
            <Play className="h-6 w-6 translate-x-0.5 text-white" fill="white" />
          </span>
        </button>
      )}

      {playing && (
        <button
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={toggleMute}
          className="absolute bottom-3 right-3 z-20 grid h-9 w-9 place-content-center rounded-full bg-black/50 backdrop-blur-sm transition-colors duration-200 hover:bg-black/70"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-white" />
          ) : (
            <Volume2 className="h-4 w-4 text-white" />
          )}
        </button>
      )}
    </div>
  )
}

export default function GynVideos() {
  const trackRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef<HTMLVideoElement | null>(null)
  const [dot, setDot] = useState(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const onScroll = () => {
      const scrollLeft = el.scrollLeft
      const childWidth = el.firstElementChild
        ? (el.firstElementChild as HTMLElement).offsetWidth
        : 1
      setDot(Math.round(scrollLeft / (childWidth + 16)))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <ActiveVideoCtx.Provider value={activeRef}>
      <section className="bg-[var(--g-base)] text-[var(--g-text)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
          <Reveal>
            <p className="g-eyebrow">Doctor Explains</p>
            <h2 className="mt-5">Understanding Gynecomastia</h2>
            <p className="mt-4 max-w-[52ch] text-[0.95rem] leading-relaxed text-[var(--g-dim)]">
              Our specialist explains the evaluation, surgical techniques and recovery — watch these short videos to know exactly what to expect before your consultation.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              ref={trackRef}
              className="mt-10 flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 scrollbar-hide"
            >
              {VIDEOS.map((v) => (
                <VideoCard key={v} src={v} />
              ))}
            </div>

            <div className="mt-4 flex justify-center gap-2 lg:hidden">
              {VIDEOS.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                    i === dot ? "bg-[var(--g-violet)]" : "bg-[var(--g-line)]"
                  }`}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </ActiveVideoCtx.Provider>
  )
}
