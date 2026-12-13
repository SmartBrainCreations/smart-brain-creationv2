"use client"

import { useEffect, useState } from "react"

export function LoadingScreen({ leaving = false, onComplete }: { leaving?: boolean; onComplete?: () => void }) {
  const [videoFailed, setVideoFailed] = useState(false)

  return (
    <div className={`loading-screen${leaving ? " is-leaving" : ""}`}>
      <span className="sr-only" role="status">Loading Smart Brain Creations</span>
      <img className="loading-fallback" src="/images/smart-brain-logo.png" alt="" width="160" height="72" />
      {!videoFailed && (
        <video
          className="loading-video"
          src="/images/logo-animation-sbc.mp4"
          autoPlay
          muted
          playsInline
          loop={!onComplete}
          onEnded={onComplete}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

export function InitialLoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fallbackTimer = window.setTimeout(() => setLeaving(true), reducedMotion ? 650 : 12000)
    return () => window.clearTimeout(fallbackTimer)
  }, [])

  useEffect(() => {
    if (!leaving) return
    const removeTimer = window.setTimeout(() => setVisible(false), 400)
    return () => window.clearTimeout(removeTimer)
  }, [leaving])

  return visible ? <LoadingScreen leaving={leaving} onComplete={() => setLeaving(true)} /> : null
}
