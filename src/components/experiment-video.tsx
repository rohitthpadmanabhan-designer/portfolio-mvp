"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"

type ExperimentVideoProps = {
  src: string
  mobileSrc?: string
  uncropped?: boolean
  label: string
}

const MOBILE_MEDIA_QUERY = "(max-width: 720px)"

function subscribeMobileQuery(onStoreChange: () => void) {
  const query = window.matchMedia(MOBILE_MEDIA_QUERY)
  query.addEventListener("change", onStoreChange)
  return () => query.removeEventListener("change", onStoreChange)
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches
}

function getServerSnapshot() {
  return false
}

export function ExperimentVideo({ src, mobileSrc, uncropped = false, label }: ExperimentVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const isMobile = useSyncExternalStore(subscribeMobileQuery, getMobileSnapshot, getServerSnapshot)
  const activeSrc = mobileSrc && isMobile ? mobileSrc : src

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
  }, [activeSrc])

  return (
    <video
      ref={ref}
      className={uncropped ? "experiments-feature-video is-uncropped" : "experiments-feature-video"}
      aria-label={label}
      src={activeSrc}
      muted
      loop
      playsInline
      preload="metadata"
      autoPlay
    />
  )
}
