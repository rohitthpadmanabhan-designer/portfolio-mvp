"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { navigation } from "@/data/navigation";
import { motionSpring } from "@/lib/motion";

function DockItem({ item, active, mouseX }: { item: (typeof navigation)[number]; active: boolean; mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, value => { const bounds = ref.current?.getBoundingClientRect(); return bounds ? value - bounds.x - bounds.width / 2 : Number.POSITIVE_INFINITY; });
  const size = useSpring(useTransform(distance, [-150, 0, 150], [40, 80, 40]), motionSpring.dockMagnify);
  const iconSize = useSpring(useTransform(distance, [-150, 0, 150], [20, 40, 20]), motionSpring.dockMagnify);
  const icon = <motion.img src={item.icon} alt="" width="20" height="20" style={{ width: iconSize, height: iconSize }} />;
  const common = { className: "icon-button", "data-active": active || undefined, "aria-label": item.label, style: { width: size, height: size }, whileTap: reduce ? undefined : { scale: .96 }, transition: motionSpring.press };
  const trigger = "href" in item && item.href ? <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={item.href} aria-current={active ? "page" : undefined} {...common}>{icon}</motion.a> : <motion.button ref={ref as React.Ref<HTMLButtonElement>} type="button" {...common}>{icon}</motion.button>;
  return <Tooltip><TooltipTrigger render={trigger} /><TooltipContent side="top" sideOffset={6} className="dock-tooltip">{item.label}</TooltipContent></Tooltip>;
}

export function Dock() {
  const pathname = usePathname(); const mouseX = useMotionValue(Number.POSITIVE_INFINITY); const reduce = useReducedMotion();
  return <nav className="dock" aria-label="Primary navigation" onMouseMove={event => { if (!reduce) mouseX.set(event.clientX); }} onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}>
    {navigation.map(item => { const href = "href" in item ? item.href : undefined; const active = !!href && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)); return <DockItem key={item.label} item={item} active={active} mouseX={mouseX} />; })}
    <span className="dock-divider-item" aria-hidden="true"><img className="dock-divider" src="/assets/dock-divider.svg" alt="" /></span>
    <button className="ask-ro" type="button"><span>Ask Ro</span><img src="/assets/sparkle.svg" alt="" width="20" height="20" /></button>
  </nav>;
}
