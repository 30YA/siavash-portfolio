import { ArrowUpRight, Layers3 } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { projects } from "@/lib/portfolio-data";

export function ProjectsSection() {
  return (
    <section className="py-14 sm:py-16" id="projects">
      <SectionHeading kicker="selected commits" title="Project highlights" />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            className="portfolio-card reveal-card group p-5 transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--portfolio-accent)_60%,transparent)]"
            key={project.name}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--portfolio-border)] bg-[var(--portfolio-elevated)] text-[var(--portfolio-accent)]">
                <Layers3 size={19} />
              </div>
              <span className="rounded-md border border-[var(--portfolio-border)] px-2 py-1 text-xs text-[var(--portfolio-muted)]">
                {project.tag}
              </span>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-[var(--portfolio-strong)]">
              {project.name}
            </h3>
            <p className="mt-3 min-h-16 text-sm leading-7 text-[var(--portfolio-muted)]">
              {project.body}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--portfolio-border)] pt-4 text-sm">
              <span className="text-[var(--portfolio-accent)]">
                {project.signal}
              </span>
              <ArrowUpRight
                className="text-[var(--portfolio-muted)] transition group-hover:text-[var(--portfolio-accent)]"
                size={17}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
