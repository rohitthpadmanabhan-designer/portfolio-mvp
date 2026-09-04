"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };

export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [switching, setSwitching] = useState(false);
  useEffect(() => { const frame = requestAnimationFrame(() => setThemeState(document.documentElement.dataset.theme === "light" ? "light" : "dark")); return () => cancelAnimationFrame(frame); }, []);
  const applyTheme = (next: Theme) => {
    setThemeState(next); document.documentElement.dataset.theme = next; localStorage.setItem("portfolio-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#ffffff" : "#171717");
  };
  const setTheme = async (next: Theme) => {
    if (theme === next || switching) return;
    const doc = document as TransitionDocument;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !doc.startViewTransition) return applyTheme(next);
    setSwitching(true); try { await doc.startViewTransition(() => applyTheme(next)).finished; } finally { setSwitching(false); }
  };
  return <div className="theme-toggle" aria-label="Color theme">
    <button className={theme === "light" ? "selected" : ""} onClick={() => setTheme("light")} aria-label="Use light theme" aria-pressed={theme === "light"}><img src="/assets/sun.svg" alt="" width="20" height="20" /></button>
    <button className={theme === "dark" ? "selected" : ""} onClick={() => setTheme("dark")} aria-label="Use dark theme" aria-pressed={theme === "dark"}><img src="/assets/moon.svg" alt="" width="20" height="20" /></button>
  </div>;
}
