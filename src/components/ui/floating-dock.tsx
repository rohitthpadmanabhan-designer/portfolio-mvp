"use client"

import { cn } from "@/lib/utils"
import {
  type MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react"
import Link from "next/link"
import { useRef, type ReactNode } from "react"

const MAGNIFY_SPRING = { mass: 0.1, stiffness: 150, damping: 12 }

export type FloatingDockItem = {
  title: string
  icon: ReactNode
  href?: string
  active?: boolean
}

export function FloatingDock({
  items,
  desktopClassName,
}: {
  items: FloatingDockItem[]
  desktopClassName?: string
  mobileClassName?: string
}) {
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY)

  return (
    <motion.nav
      aria-label="Primary navigation"
      onMouseMove={(event) => mouseX.set(event.clientX)}
      onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
      className={cn("dock", desktopClassName)}
    >
      {items.map((item) => (
        <IconContainer mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.nav>
  )
}

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  active,
}: FloatingDockItem & { mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null)
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40])
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40])
  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [20, 40, 20])
  const heightTransformIcon = useTransform(distance, [-150, 0, 150], [20, 40, 20])

  const width = useSpring(widthTransform, MAGNIFY_SPRING)
  const height = useSpring(heightTransform, MAGNIFY_SPRING)
  const widthIcon = useSpring(widthTransformIcon, MAGNIFY_SPRING)
  const heightIcon = useSpring(heightTransformIcon, MAGNIFY_SPRING)

  const tile = (
    <motion.div
      ref={ref}
      style={{ width, height }}
      data-active={active || undefined}
      className="dock-tile"
    >
      <motion.div
        style={{ width: widthIcon, height: heightIcon }}
        className="dock-tile-icon"
      >
        {icon}
      </motion.div>
      <span className="dock-tooltip">{title}</span>
    </motion.div>
  )

  if (href) {
    return (
      <Link
        href={href}
        aria-label={title}
        aria-current={active ? "page" : undefined}
        className="dock-item"
      >
        {tile}
      </Link>
    )
  }

  return (
    <button
      type="button"
      aria-label={`${title} (coming soon)`}
      aria-disabled="true"
      className="dock-item"
      onClick={(event) => event.preventDefault()}
    >
      {tile}
    </button>
  )
}
