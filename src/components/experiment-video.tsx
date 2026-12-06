"use client"

import { useEffect, useRef } from "react"

type ExperimentVideoProps = {
  src: string
  label: string
}

export function ExperimentVideo({ src, label }: ExperimentVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const syncPlayback = () => {
      if (motionQuery.matches) {
        video.pause()
        video.currentTime = 0
        return
      }

      void video.play().catch(() => {
        // Autoplay can be blocked; keep the first frame visible.
      })
    }

    syncPlayback()
    motionQuery.addEventListener("change", syncPlayback)
    return () => motionQuery.removeEventListener("change", syncPlayback)
  }, [])

  return (
    <video
      ref={ref}
      className="experiments-feature-video"
      aria-label={label}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      autoPlay
    />
  )
}
