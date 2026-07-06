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
    <section className="flex flex-col gap-8 md:flex-row lg:items-center">
      <div className="w-full">
        <Badge className="reveal-card mb-6 max-w-full gap-2 whitespace-normal border-ring/45 bg-card px-3 py-2 text-left text-ring shadow-lg shadow-emerald-950/10">
          <Sparkles size={14} />
          <span className="min-w-0">Front-end Developer based in Tehran</span>
        </Badge>
        <h1 className="reveal-card max-w-4xl text-[clamp(2rem,3.5vw,4.8rem)] font-bold leading-[1.08] text-secondary-foreground">
          Building fast, scalable interfaces with a clean developer pulse.
        </h1>
        <p className="reveal-card mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          I turn product complexity into crisp React and Next.js experiences:
          onboarding flows, dashboards, design systems, fintech journeys and
          performance-focused commerce UI.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
          {metrics.map((metric) => (
            <Card className="portfolio-card reveal-card" key={metric.label}>
              <CardContent className="p-3 sm:p-4">
                <p className="truncate text-lg font-semibold text-secondary-foreground sm:text-xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-[10px] uppercase leading-4 tracking-[0.08em] text-muted-foreground sm:text-[11px] sm:leading-5 sm:tracking-[0.18em]">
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
              "h-11 w-full sm:w-auto rounded-lg text-white",
            )}
            href="mailto:siavash.aghazadeh@gmail.com"
          >
            <Mail size={16} />
            Hire me
          </a>
          <a
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 w-auto rounded-lg border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-ring/60 hover:bg-card hover:text-secondary-foreground",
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
              "h-11 w-auto rounded-lg border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-ring/60 hover:bg-card hover:text-secondary-foreground",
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

      <div className="flex shrink-0 flex-col gap-8">
        <div className="mt-4 w-full lg:mt-0">
          <Card className="portfolio-card reveal-card overflow-hidden shadow-2xl shadow-emerald-950/20">
            <CardHeader className="flex-row items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff7b72]" />
              <span className="h-3 w-3 rounded-full bg-[#d29922]" />
              <span className="h-3 w-3 rounded-full bg-[#3fb950]" />
              <span className="ml-3 text-xs text-muted-foreground">
                profile.ts
              </span>
            </CardHeader>
            <CardContent className="p-0">
              <pre className="overflow-x-auto p-4 text-[13px] leading-7 text-foreground sm:p-5 sm:text-sm">
                <code>{profileSnippet}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
        <div className="w-full lg:col-span-2">
          <ContributionGrid />
        </div>
      </div>
    </section>
  );
}
