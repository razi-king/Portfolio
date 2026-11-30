'use client'

import { useRef, useState } from 'react'
import { BASE_PATH } from '@/lib/content'

/** "One trip" explainer: Mumbai → Dubai → Palm Jumeirah, with the Go behind each step. Loads only when played. */
export default function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const play = () => {
    setStarted(true)
    const v = ref.current
    if (!v) return
    v.controls = true
    void v.play().catch(() => {})
  }

  return (
    <figure className="intro-video hud" data-reveal>
      <div className="iv-frame">
        <video
          ref={ref}
          src={`${BASE_PATH}/video/one-trip.mp4`}
          poster={`${BASE_PATH}/video/one-trip-poster.jpg`}
          preload="none"
          playsInline
          onPlay={() => setStarted(true)}
          aria-label="Video: one trip from Mumbai to Palm Jumeirah, and the Go services behind each step"
        />
        {!started && (
          <button type="button" className="iv-play" onClick={play} aria-label="Play the 1 minute 32 second video">
            <span className="iv-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
            </span>
            <span className="iv-label">
              <b>Watch the 90-second version</b>
              <small>1:32 · sound on</small>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span className="iv-kick">One trip · every backend call behind it</span>
        Mumbai → Dubai → Palm Jumeirah: parallel fare search, the stale-fare fix, ticketing, and the transfer booking engine, explained by me as the trip happens.
      </figcaption>
    </figure>
  )
}
