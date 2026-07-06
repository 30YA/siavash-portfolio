import { Menu, Terminal } from "lucide-react";

import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { href: "#work", label: "work" },
  { href: "#projects", label: "projects" },
  { href: "#stack", label: "stack" },
  { href: "#contact", label: "contact" },
];

export function PortfolioHeader() {
  return (
    <header className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-card text-ring">
          <Terminal size={20} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">
            portfolio.init()
          </p>
          <p className="truncate font-semibold text-secondary-foreground">
            Siavash Aghazadeh
          </p>
        </div>
      </div>
      <div className="hidden items-center gap-2 md:flex">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          {navItems.map((item) => (
            <a
              className="rounded-md border border-transparent px-3 py-2 transition hover:border-border hover:bg-card hover:text-secondary-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
      <div className="flex shrink-0 items-center gap-2 md:hidden">
        <ThemeToggle />
        <Sheet>
          <SheetTrigger
            render={
              <Button
                aria-label="Open navigation"
                className="size-10 rounded-lg border-border bg-card text-secondary-foreground hover:border-ring/60 hover:bg-card"
                size="icon"
                variant="outline"
              />
            }
          >
            <Menu size={18} />
          </SheetTrigger>
          <SheetContent
            className="w-[min(18rem,calc(100vw-2rem))] border-border bg-popover p-0 text-popover-foreground"
            side="right"
          >
            <SheetHeader className="border-b border-border p-5">
              <SheetTitle className="text-secondary-foreground">
                portfolio.nav
              </SheetTitle>
            </SheetHeader>
            <nav className="grid gap-1 p-3 text-sm text-muted-foreground">
              {navItems.map((item) => (
                <SheetClose
                  key={item.href}
                  render={
                    <a
                      className="rounded-md border border-transparent px-3 py-3 transition hover:border-border hover:bg-card hover:text-secondary-foreground"
                      href={item.href}
                    />
                  }
                >
                  {item.label}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
