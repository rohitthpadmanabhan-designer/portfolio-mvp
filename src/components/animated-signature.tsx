"use client";

import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const DRAW_MS = 3400;
const HOLD_MS = 2200;
const FADE_MS = 450;
const GAP_MS = 1800;

function wait(ms: number, signal: { cancelled: boolean }) {
  return new Promise<void>((resolve) => {
    const id = window.setTimeout(resolve, ms);
    if (signal.cancelled) {
      window.clearTimeout(id);
      resolve();
    }
  });
}

export function AnimatedSignature() {
  const [svg, setSvg] = useState("");
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { amount: 0.65 });
  const reduce = useReducedMotion();

  useEffect(() => {
    fetch("/assets/about/signature.svg")
      .then((response) => response.text())
      .then(setSvg);
  }, []);

  useEffect(() => {
    if (!svg || !scope.current) return;

    const paths = Array.from(scope.current.querySelectorAll("path")).filter(
      (node): node is SVGPathElement => node instanceof SVGPathElement,
    );
    if (paths.length === 0) return;

    paths.forEach((path) => path.setAttribute("pathLength", "1"));

    if (reduce) {
      void animate(paths, { pathLength: 1, fillOpacity: 1, opacity: 1 }, { duration: 0 });
      return;
    }

    if (!inView) {
      void animate(paths, { pathLength: 0, fillOpacity: 0, opacity: 0 }, { duration: 0 });
      return;
    }

    const signal = { cancelled: false };
    const lengths = paths.map((path) => path.getTotalLength());
    const total = lengths.reduce((sum, length) => sum + length, 0);

    async function loop() {
      while (!signal.cancelled) {
        await animate(paths, { pathLength: 0, fillOpacity: 0, opacity: 0 }, { duration: 0 });
        if (signal.cancelled) return;

        for (let index = 0; index < paths.length; index += 1) {
          if (signal.cancelled) return;
          const duration = Math.max(0.42, (DRAW_MS / 1000) * (lengths[index] / total));
          await animate(
            paths[index],
            { pathLength: 1, opacity: 1, fillOpacity: [0, 0, 1] },
            { duration, ease: [0.37, 0, 0.63, 1] },
          );
        }

        await wait(HOLD_MS, signal);
        if (signal.cancelled) return;

        await animate(paths, { opacity: 0, fillOpacity: 0 }, { duration: FADE_MS / 1000, ease: [0.4, 0, 1, 1] });
        await wait(GAP_MS, signal);
      }
    }

    void loop();

    return () => {
      signal.cancelled = true;
    };
  }, [animate, inView, reduce, scope, svg]);

  return (
    <div
      ref={scope}
      className="animated-signature"
      role="img"
      aria-label="Rohitth's signature"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
