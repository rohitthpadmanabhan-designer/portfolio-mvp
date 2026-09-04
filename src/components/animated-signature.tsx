"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedSignature() {
  const root = useRef<HTMLDivElement>(null); const [svg, setSvg] = useState(""); const [visible, setVisible] = useState(false);
  useEffect(() => { fetch("/assets/about/signature.svg").then(r => r.text()).then(setSvg); }, []);
  useEffect(() => {
    if (!svg || !root.current) return; const paths = [...root.current.querySelectorAll<SVGPathElement>("path")]; const lengths = paths.map(path => path.getTotalLength()); const total = lengths.reduce((a, b) => a + b, 0); let cursor = 0;
    paths.forEach((path, i) => { const duration = Math.max(420, 3400 * lengths[i] / total); path.setAttribute("pathLength", "1"); path.style.setProperty("--signature-path-duration", `${duration}ms`); path.style.setProperty("--signature-path-delay", `${cursor}ms`); cursor += duration * .82; });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const frame = requestAnimationFrame(() => setVisible(true)); return () => cancelAnimationFrame(frame); }
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: .65 }); observer.observe(root.current); return () => observer.disconnect();
  }, [svg]);
  return <div ref={root} className={`animated-signature ${visible ? "is-visible" : ""}`} role="img" aria-label="Rohitth's signature" dangerouslySetInnerHTML={{ __html: svg }} />;
}
