"use client";

import { MonitorCog, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const storageKey = "siavash-portfolio-theme";

type Theme = "dark" | "light";

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }

  const savedTheme = window.localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => getPreferredTheme());

  useEffect(() => {
    document.documentElement.dataset.portfolioTheme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    window.localStorage.setItem(storageKey, nextTheme);
    document.documentElement.dataset.portfolioTheme = nextTheme;
  }

  return (
    <Button
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="theme-toggle"
      onClick={toggleTheme}
      suppressHydrationWarning
      type="button"
      variant="outline"
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">
          {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
        </span>
      </span>
      <span className="hidden text-xs font-semibold sm:inline">
        {theme === "dark" ? "dark" : "light"}
      </span>
      <MonitorCog className="hidden text-[var(--portfolio-muted)] md:block" size={15} />
    </Button>
  );
}
