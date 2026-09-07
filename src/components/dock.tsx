"use client"

import { usePathname } from "next/navigation"
import { FloatingDock } from "@/components/ui/floating-dock"
import { navigation } from "@/data/navigation"

export function Dock() {
  const pathname = usePathname()

  return (
    <FloatingDock
      items={navigation.map((item) => {
        const href = "href" in item ? item.href : undefined
        return {
          title: item.label,
          href,
          active: Boolean(
            href && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)),
          ),
          icon: <img src={item.icon} alt="" className="h-full w-full" draggable={false} />,
        }
      })}
    />
  )
}
