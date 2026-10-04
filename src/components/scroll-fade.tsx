"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function ScrollFade() {
  const pathname = usePathname();
  const fadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = fadeRef.current;
    if (!node) return;

    let frame = 0;
    let visible = false;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const page = document.documentElement;
        const next = scrollY > 12 && scrollY + innerHeight < page.scrollHeight - 12;
        if (next === visible) return;
        visible = next;
        node.classList.toggle("is-visible", next);
      });
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [pathname]);

  return <div ref={fadeRef} className="scroll-fade" aria-hidden="true" />;
}
