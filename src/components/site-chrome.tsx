"use client"

import { usePathname } from "next/navigation"
import { Dock } from "@/components/dock"
import { ScrollFade } from "@/components/scroll-fade"

export function SiteChrome() {
  const pathname = usePathname()
  if (pathname.startsWith("/studio") || pathname.startsWith("/admin")) return null
  return (
    <>
      <ScrollFade />
      <Dock />
    </>
  )
}
