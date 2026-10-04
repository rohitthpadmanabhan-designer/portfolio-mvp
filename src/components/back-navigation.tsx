"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motionSpring } from "@/lib/motion";

const EDGE = 36;
const THRESHOLD = 64;

function fallbackPath(pathname: string) {
  if (pathname.startsWith("/work/") && pathname !== "/work") return "/work";
  if (pathname !== "/") return "/";
  return null;
}

export function BackNavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const stack = useRef<string[]>([]);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const [canBack, setCanBack] = useState(() => fallbackPath(pathname) !== null);
  const x = useMotionValue(0);

  const updateCanBack = useCallback((path: string) => {
    setCanBack(stack.current.length > 1 || fallbackPath(path) !== null);
  }, []);

  useEffect(() => {
    const paths = stack.current;
    const last = paths.at(-1);
    const previous = paths.at(-2);
    if (last === pathname) {
      updateCanBack(pathname);
      return;
    }
    if (previous === pathname) {
      paths.pop();
    } else {
      paths.push(pathname);
    }
    updateCanBack(pathname);
  }, [pathname, updateCanBack]);

  const back = useCallback(() => {
    if (stack.current.length > 1) {
      router.back();
      return;
    }
    const next = fallbackPath(pathname);
    if (next) router.push(next);
  }, [pathname, router]);

  useEffect(() => {
    if (!canBack) {
      x.set(0);
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (event.clientX > EDGE) return;
      start.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    };

    const onPointerMove = (event: PointerEvent) => {
      const origin = start.current;
      if (!origin || event.pointerId !== origin.id) return;
      const dx = event.clientX - origin.x;
      const dy = event.clientY - origin.y;
      if (Math.abs(dy) > Math.abs(dx) + 12) {
        start.current = null;
        void animate(x, 0, motionSpring.press);
        return;
      }
      if (dx < 0) return;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        x.set(Math.min(dx, 120));
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      const origin = start.current;
      if (!origin || event.pointerId !== origin.id) return;
      const dx = event.clientX - origin.x;
      start.current = null;
      if (dx >= THRESHOLD) {
        void animate(x, 0, motionSpring.press);
        back();
        return;
      }
      void animate(x, 0, motionSpring.press);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [back, canBack, x]);

  if (!canBack) return children;

  return (
    <motion.div className="back-swipe-frame" style={{ x }}>
      {children}
    </motion.div>
  );
}
