"use client"

import { cn } from "@/lib/utils"
import { motionSpring } from "@/lib/motion"
import {
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode } from "react"

const MAGNIFY = 2

export type FloatingDockItem = {
  title: string
  icon: ReactNode
  href?: string
  active?: boolean
}

function useDockMagnify() {
  const reduce = useReducedMotion()
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)")
    const update = () => setFinePointer(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return Boolean(finePointer && !reduce)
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
  const magnify = useDockMagnify()

  return (
    <motion.nav
      aria-label="Primary navigation"
      onMouseMove={magnify ? (event) => mouseX.set(event.clientX) : undefined}
      onMouseLeave={magnify ? () => mouseX.set(Number.POSITIVE_INFINITY) : undefined}
      data-slot="dock"
      className={cn("dock", desktopClassName)}
    >
      {items.map((item) =>
        magnify ? (
          <MagnifyIcon mouseX={mouseX} key={item.title} {...item} />
        ) : (
          <StaticIcon key={item.title} {...item} />
        ),
      )}
    </motion.nav>
  )
}

function StaticIcon({ title, icon, href, active }: FloatingDockItem) {
  return (
    <DockLink title={title} href={href} active={active}>
      <div data-active={active || undefined} className="dock-tile">
        <div className="dock-tile-icon">{icon}</div>
        <span className="dock-tooltip">{title}</span>
      </div>
    </DockLink>
  )
}

function MagnifyIcon({
  mouseX,
  title,
  icon,
  href,
  active,
}: FloatingDockItem & { mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null)
  const spring = {
    mass: motionSpring.dockMagnify.mass,
    stiffness: motionSpring.dockMagnify.stiffness,
    damping: motionSpring.dockMagnify.damping,
  }

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return value - bounds.x - bounds.width / 2
  })
  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 40 * MAGNIFY, 40])
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 40 * MAGNIFY, 40])
  const iconTransform = useTransform(distance, [-150, 0, 150], [20, 20 * MAGNIFY, 20])
  const width = useSpring(widthTransform, spring)
  const height = useSpring(heightTransform, spring)
  const iconSize = useSpring(iconTransform, spring)

  return (
    <DockLink title={title} href={href} active={active}>
      <motion.div
        ref={ref}
        style={{ width, height }}
        data-active={active || undefined}
        className="dock-tile"
      >
        <motion.div style={{ width: iconSize, height: iconSize }} className="dock-tile-icon">
          {icon}
        </motion.div>
        <span className="dock-tooltip">{title}</span>
      </motion.div>
    </DockLink>
  )
}

function DockLink({
  title,
  href,
  active,
  children,
}: {
  title: string
  href?: string
  active?: boolean
  children: ReactNode
}) {
  if (href) {
    return (
      <Link
        href={href}
        aria-label={title}
        aria-current={active ? "page" : undefined}
        className="dock-item"
      >
        {children}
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
      {children}
    </button>
  )
}
