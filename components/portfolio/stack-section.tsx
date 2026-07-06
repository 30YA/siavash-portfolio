import { Braces, Code2, MapPin } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { skills } from "@/lib/portfolio-data";

export function StackSection() {
  return (
    <section
      className="grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]"
      id="stack"
    >
      <div>
        <SectionHeading kicker="package.json" title="Stack and values" />
        <div className="portfolio-card reveal-card p-5">
          <div className="mb-5 flex items-center gap-3 text-[var(--portfolio-strong)]">
            <Code2 className="text-[var(--portfolio-accent)]" size={20} />
            <span>Modern frontend with product instincts</span>
          </div>
          <p className="text-sm leading-7 text-[var(--portfolio-muted)]">
            Hands-on with React, Next.js, TypeScript and scalable UI
            architecture. Focused on SSR, SSG, frontend performance metrics,
            maintainable code and collaboration with backend teams.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-[var(--portfolio-muted)]">
            <MapPin size={16} />
            Tehran, Iran
          </div>
        </div>
      </div>
      <div className="portfolio-card reveal-card p-5">
        <div className="mb-5 flex items-center gap-3 text-[var(--portfolio-strong)]">
          <Braces className="text-[var(--portfolio-accent)]" size={20} />
          <span>Skills registry</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span className="skill-pill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
