"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { Play, Volume2, VolumeX } from "lucide-react"

const VIDEO_SRC = "https://res.cloudinary.com/m5fcfwt7/video/upload/v1798630823/eliteminma_1.mp4"

export default function BreastVideos() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  const play = useCallback(() => {
    const v = ref.current
    if (!v) return
    v.play()
    setPlaying(true)
  }, [])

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
    <section className="b-wrap b-anchor" style={{ paddingTop: 56, paddingBottom: 56 }}>
      <div className="b-center">
        <p className="b-eyebrow">Doctor Explains</p>
        <h2 className="b-h2">
          Understanding <em>Breast Care</em>
        </h2>
        <p className="b-lead">
          Our specialist explains the evaluation, treatment options and what to expect — watch this short video before your consultation.
        </p>
      </div>

      <div className="mx-auto" style={{ maxWidth: 320 }}>
        <div
          className="group relative overflow-hidden bg-black"
          style={{ aspectRatio: "9/16", borderRadius: 20, border: "1px solid var(--b-line)" }}
        >
          <video
            ref={ref}
            src={VIDEO_SRC}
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
      </div>
    </section>
  )
}
