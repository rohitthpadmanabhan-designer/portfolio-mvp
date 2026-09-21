"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function ScrollFade() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const page = document.documentElement;
        setVisible(scrollY > 12 && scrollY + innerHeight < page.scrollHeight - 12);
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

  return <div className={`scroll-fade ${visible ? "is-visible" : ""}`} aria-hidden="true" />;
}
