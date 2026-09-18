"use client";

import { createContext, use, useSyncExternalStore, type ReactNode } from "react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

type Theme = "dark" | "light";

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
} | null>(null);

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  document.documentElement.classList.toggle("dark", next !== "light");
  localStorage.setItem("portfolio-theme", next);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#ffffff" : "#171717");
  window.dispatchEvent(new Event("portfolio-theme-change"));
}

function subscribeToTheme(onStoreChange: () => void) {
  window.addEventListener("portfolio-theme-change", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("portfolio-theme-change", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, (): Theme => "dark");

  const setTheme = (next: Theme) => {
    applyTheme(next);
  };

  const toggleTheme = () => {
    setTheme(readTheme() === "light" ? "dark" : "light");
  };

  return <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function usePortfolioTheme() {
  const context = use(ThemeContext);

  if (!context) {
    throw new Error("usePortfolioTheme must be used within ThemeProvider");
  }

  return context;
}

export function ThemeToggle() {
  const ctx = usePortfolioTheme();
  const theme = ctx.theme;

  return (
    <AnimatedThemeToggler
      className="theme-toggle"
      theme={theme}
      onThemeChange={ctx.setTheme}
      duration={400}
      aria-label={theme === "light" ? "Use dark theme" : "Use light theme"}
      aria-pressed={theme === "light"}
    />
  );
}
