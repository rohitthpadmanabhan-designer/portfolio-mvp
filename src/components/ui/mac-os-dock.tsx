"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

export interface DockApp {
  id: string;
  name: string;
  icon: string;
}

interface MacOSDockProps {
  apps: DockApp[];
  onAppClick: (appId: string) => void;
  className?: string;
}

interface DockConfig {
  baseIconSize: number;
  maxScale: number;
  effectWidth: number;
}

function getResponsiveConfig(): DockConfig {
  if (typeof window === "undefined") {
    return { baseIconSize: 48, maxScale: 1.45, effectWidth: 220 };
  }

  const smallerDimension = Math.min(window.innerWidth, window.innerHeight);

  if (smallerDimension < 480) {
    return { baseIconSize: 40, maxScale: 1.28, effectWidth: smallerDimension * 0.55 };
  }

  if (smallerDimension < 768) {
    return { baseIconSize: 44, maxScale: 1.4, effectWidth: 200 };
  }

  return { baseIconSize: 48, maxScale: 1.55, effectWidth: 220 };
}

function targetScales(mouseX: number | null, count: number, config: DockConfig) {
  const { baseIconSize, maxScale, effectWidth } = config;
  const spacing = Math.max(12, baseIconSize * 0.28);

  if (mouseX === null) return Array.from({ length: count }, () => 1);

  return Array.from({ length: count }, (_, index) => {
    const center = index * (baseIconSize + spacing) + baseIconSize / 2;
    const minX = mouseX - effectWidth / 2;
    const maxX = mouseX + effectWidth / 2;

    if (center < minX || center > maxX) return 1;

    const theta = ((center - minX) / effectWidth) * 2 * Math.PI;
    const scaleFactor = (1 - Math.cos(Math.min(Math.max(theta, 0), 2 * Math.PI))) / 2;
    return 1 + scaleFactor * (maxScale - 1);
  });
}

function positionsFor(scales: number[], baseIconSize: number) {
  const spacing = Math.max(12, baseIconSize * 0.28);
  let currentX = 0;

  return scales.map((scale) => {
    const scaledWidth = baseIconSize * scale;
    const centerX = currentX + scaledWidth / 2;
    currentX += scaledWidth + spacing;
    return centerX;
  });
}

export function MacOSDock({ apps, onAppClick, className = "" }: MacOSDockProps) {
  const dockRef = useRef<HTMLDivElement>(null);
  const mouseXRef = useRef<number | null>(null);
  const kickRef = useRef<() => void>(() => {});
  const scalesRef = useRef<number[]>(apps.map(() => 1));
  const [config, setConfig] = useState<DockConfig>(getResponsiveConfig);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scales, setScales] = useState<number[]>(() => apps.map(() => 1));

  const { baseIconSize } = config;
  const spacing = Math.max(12, baseIconSize * 0.28);
  const padding = Math.max(8, baseIconSize * 0.12);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const handleResize = () => setConfig(getResponsiveConfig());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let currentScales = scales;
  if (currentScales.length !== apps.length) {
    currentScales = apps.map(() => 1);
    setScales(currentScales);
  }

  const positions = positionsFor(currentScales, baseIconSize);

  useEffect(() => {
    if (reducedMotion) return;

    let frame = 0;
    let running = false;

    const tick = () => {
      const nextScales = targetScales(mouseXRef.current, apps.length, config);
      const current =
        scalesRef.current.length === apps.length
          ? scalesRef.current
          : Array.from({ length: apps.length }, () => 1);
      const lerp = mouseXRef.current === null ? 0.18 : 0.22;
      const lerped = current.map((scale, index) => scale + (nextScales[index] - scale) * lerp);
      const moving = lerped.some((scale, index) => Math.abs(scale - nextScales[index]) > 0.002);

      scalesRef.current = lerped;
      setScales(lerped);

      if (moving || mouseXRef.current !== null) {
        frame = requestAnimationFrame(tick);
        return;
      }

      running = false;
    };

    kickRef.current = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    kickRef.current();
    return () => {
      cancelAnimationFrame(frame);
      kickRef.current = () => {};
    };
  }, [apps.length, config, reducedMotion]);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !dockRef.current) return;
      const rect = dockRef.current.getBoundingClientRect();
      mouseXRef.current = event.clientX - rect.left - padding;
      kickRef.current();
    },
    [padding, reducedMotion],
  );

  const handleMouseLeave = useCallback(() => {
    mouseXRef.current = null;
    kickRef.current();
  }, []);

  const contentWidth =
    positions.length > 0
      ? Math.max(...positions.map((position, index) => position + (baseIconSize * scales[index]) / 2))
      : apps.length * (baseIconSize + spacing) - spacing;

  return (
    <div
      ref={dockRef}
      className={`story-stack-dock ${className}`.trim()}
      style={{ width: reducedMotion ? undefined : contentWidth + padding * 2, padding }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={reducedMotion ? "story-stack-dock-row" : "story-stack-dock-stage"}
        style={reducedMotion ? undefined : { height: baseIconSize }}
      >
        {apps.map((app, index) => {
          const scale = reducedMotion ? 1 : scales[index] ?? 1;
          const position = positions[index] ?? 0;
          const size = baseIconSize * scale;

          return (
            <button
              key={app.id}
              type="button"
              className="story-stack-dock-app"
              aria-label={app.name}
              onClick={() => onAppClick(app.id)}
              style={
                reducedMotion
                  ? { width: baseIconSize, height: baseIconSize }
                  : {
                      left: position - size / 2,
                      width: size,
                      height: size,
                      zIndex: Math.round(scale * 10),
                    }
              }
            >
              <img src={app.icon} alt="" width={size} height={size} draggable={false} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default MacOSDock;
