"use client";

import { createContext, use, useContext, useEffect, useState, type ReactNode } from "react";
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
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    setThemeState(readTheme());
  }, []);

  const setTheme = (next: Theme) => {
    applyTheme(next);
    setThemeState(next);
  };

  const toggleTheme = () => {
    setTheme(readTheme() === "light" ? "dark" : "light");
  };

  return <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function usePortfolioTheme() {
  const ctx = use(ThemeContext);
  if (!ctx) {
    throw new Error("usePortfolioTheme must be used within ThemeProvider");
  }
  return ctx;
}

export function ThemeToggle() {
  const ctx = useContext(ThemeContext);
  const [mounted, setMounted] = useState(false);
  const theme = ctx?.theme ?? "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <span className="theme-toggle" aria-hidden="true" />;
  }

  return (
    <AnimatedThemeToggler
      className="theme-toggle"
      theme={theme}
      onThemeChange={(next) => ctx?.setTheme(next)}
      duration={400}
      aria-label={theme === "light" ? "Use dark theme" : "Use light theme"}
      aria-pressed={theme === "light"}
    />
  );
}
