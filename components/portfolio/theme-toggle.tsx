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
      className="h-10 rounded-lg border-border bg-card px-2.5 text-secondary-foreground hover:-translate-y-0.5 hover:border-ring/60 hover:bg-card"
      onClick={toggleTheme}
      suppressHydrationWarning
      type="button"
      variant="outline"
    >
      <span className="relative inline-flex h-5 w-10 items-center rounded-full bg-ring/20 p-0.5">
        <span className="[html[data-portfolio-theme=light]_&]:translate-x-5 grid h-4 w-4 place-items-center rounded-full bg-background text-ring transition-transform">
          {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
        </span>
      </span>
      <span className="hidden text-xs font-semibold sm:inline">
        {theme === "dark" ? "dark" : "light"}
      </span>
      <MonitorCog className="hidden text-muted-foreground md:block" size={15} />
    </Button>
  );
}
