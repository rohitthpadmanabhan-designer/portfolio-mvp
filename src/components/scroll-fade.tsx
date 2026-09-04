"use client";

import { useEffect, useState } from "react";

export function ScrollFade() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { let frame = 0; const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const page = document.documentElement; setVisible(scrollY > 12 && scrollY + innerHeight < page.scrollHeight - 12); }); }; update(); addEventListener("scroll", update, { passive: true }); addEventListener("resize", update); return () => { cancelAnimationFrame(frame); removeEventListener("scroll", update); removeEventListener("resize", update); }; }, []);
  return <div className={`scroll-fade ${visible ? "is-visible" : ""}`} aria-hidden="true" />;
}
