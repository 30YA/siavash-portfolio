import { GitBranch, Link, Mail, Sparkles } from "lucide-react";

import { ContributionGrid } from "@/components/portfolio/contribution-grid";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { metrics } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const profileSnippet = `const siavash = {
  role: "Front-end Developer",
  tools: ["React", "Next.js", "TypeScript"],
  strengths: [
    "performance",
    "design systems",
    "clean architecture"
  ],
  shipping: true
};`;

export function HeroSection() {
  return (
    <section className="grid min-h-[calc(100vh-116px)] gap-8 pb-14 sm:pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
      <div className="w-full">
        <Badge className="reveal-card mb-6 gap-2 border-[color-mix(in_srgb,var(--portfolio-accent)_45%,transparent)] bg-[var(--portfolio-card)] px-3 py-2 text-[var(--portfolio-accent)] shadow-lg shadow-emerald-950/10">
          <Sparkles size={14} />
          Front-end Developer based in Tehran
        </Badge>
        <h1 className="reveal-card max-w-4xl text-[clamp(2.3rem,9vw,4.8rem)] font-bold leading-[1.05] text-[var(--portfolio-strong)]">
          Building fast, scalable interfaces with a clean developer pulse.
        </h1>
        <p className="reveal-card mt-6 max-w-2xl text-base leading-8 text-[var(--portfolio-muted)] sm:text-lg">
          I turn product complexity into crisp React and Next.js experiences:
          onboarding flows, dashboards, design systems, fintech journeys and
          performance-focused commerce UI.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metrics.map((metric) => (
            <Card
              className="portfolio-card reveal-card"
              key={metric.label}
            >
              <CardContent className="p-4">
                <p className="text-xl font-semibold text-[var(--portfolio-strong)]">
                  {metric.value}
                </p>
                <p className="mt-2 text-[11px] uppercase leading-5 tracking-[0.18em] text-[var(--portfolio-muted)]">
                  {metric.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-lg border-[color-mix(in_srgb,var(--portfolio-accent)_82%,transparent)] bg-[var(--portfolio-accent-strong)] text-white hover:-translate-y-0.5 hover:bg-[var(--portfolio-accent)]"
            )}
            href="mailto:siavash.aghazadeh@gmail.com"
          >
            <Mail size={16} />
            Hire me
          </a>
          <a
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-lg border-[var(--portfolio-border)] bg-[var(--portfolio-card)] text-[var(--portfolio-text)] hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--portfolio-accent)_60%,transparent)] hover:bg-[var(--portfolio-card)] hover:text-[var(--portfolio-strong)]"
            )}
            href="https://github.com/YA"
            rel="noreferrer"
            target="_blank"
          >
            <GitBranch size={16} />
            GitHub
          </a>
          <a
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-lg border-[var(--portfolio-border)] bg-[var(--portfolio-card)] text-[var(--portfolio-text)] hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--portfolio-accent)_60%,transparent)] hover:bg-[var(--portfolio-card)] hover:text-[var(--portfolio-strong)]"
            )}
            href="https://linkedin.com/in/siavash-aghazadeh"
            rel="noreferrer"
            target="_blank"
          >
            <Link size={16} />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="mt-4 w-full lg:mt-0">
        <Card className="portfolio-card reveal-card overflow-hidden shadow-2xl shadow-emerald-950/20">
          <CardHeader className="flex-row items-center gap-2 border-b border-[var(--portfolio-border)] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff7b72]" />
            <span className="h-3 w-3 rounded-full bg-[#d29922]" />
            <span className="h-3 w-3 rounded-full bg-[#3fb950]" />
            <span className="ml-3 text-xs text-[var(--portfolio-muted)]">
              profile.ts
            </span>
          </CardHeader>
          <CardContent className="p-0">
            <pre className="overflow-x-auto p-4 text-[13px] leading-7 text-[var(--portfolio-text)] sm:p-5 sm:text-sm">
              <code>{profileSnippet}</code>
            </pre>
          </CardContent>
        </Card>
      </div>

      <div className="w-full lg:col-span-2">
        <ContributionGrid />
      </div>
    </section>
  );
}
