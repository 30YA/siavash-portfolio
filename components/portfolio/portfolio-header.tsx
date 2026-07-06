import { Terminal } from "lucide-react";

import { ThemeToggle } from "@/components/portfolio/theme-toggle";

const navItems = [
  { href: "#work", label: "work" },
  { href: "#projects", label: "projects" },
  { href: "#stack", label: "stack" },
  { href: "#contact", label: "contact" },
];

export function PortfolioHeader() {
  return (
    <header className="mb-8 flex flex-col gap-4 border-b border-[var(--portfolio-border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--portfolio-border)] bg-[var(--portfolio-card)] text-[var(--portfolio-accent)]">
          <Terminal size={20} />
        </span>
        <div>
          <p className="text-sm text-[var(--portfolio-muted)]">portfolio.init()</p>
          <p className="font-semibold text-[var(--portfolio-strong)]">
            Siavash Aghazadeh
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <nav className="flex flex-wrap gap-2 text-sm text-[var(--portfolio-muted)]">
          {navItems.map((item) => (
            <a className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
