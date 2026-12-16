"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { Dock } from "@/components/dock"
import { ScrollFade } from "@/components/scroll-fade"
import { getAmbientPlayer } from "@/lib/ambient-audio"

export function SiteChrome() {
  const pathname = usePathname()
  const hideChrome = pathname.startsWith("/studio") || pathname.startsWith("/admin")
  const storyMode = pathname === "/story" || pathname.startsWith("/story/")

  useEffect(() => {
    const player = getAmbientPlayer()

    if (hideChrome) {
      player.pauseForBackground()
      return
    }

    player.prepareIfWanted()

    const onVisibility = () => {
      if (document.hidden) player.pauseForBackground()
      else player.resumeFromBackground()
    }

    document.addEventListener("visibilitychange", onVisibility)
    return () => document.removeEventListener("visibilitychange", onVisibility)
  }, [hideChrome])

  if (hideChrome) return null
  if (storyMode) return null
  return (
    <>
      <ScrollFade />
      <Dock />
    </>
  )
}
