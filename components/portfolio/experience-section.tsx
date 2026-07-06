import { SectionHeading } from "@/components/portfolio/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/lib/portfolio-data";

export function ExperienceSection() {
  return (
    <section className="py-14 sm:py-16" id="work">
      <SectionHeading kicker="git log --experience" title="Work that shipped" />
      <div className="space-y-5">
        {experience.map((item) => (
          <Card
            className="portfolio-card reveal-card group p-5 transition duration-300 hover:border-ring/60"
            key={item.company}
          >
            <CardContent className="grid gap-5 p-0 lg:grid-cols-[0.9fr_1.5fr]">
              <div>
                <p className="text-sm text-ring">{item.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-secondary-foreground">
                  {item.role}
                </h3>
                <p className="mt-2 text-muted-foreground">{item.company}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <Badge
                      className="border-border bg-secondary px-2.5 py-1 font-normal text-muted-foreground"
                      variant="outline"
                      key={tech}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              <ul className="space-y-3 text-sm leading-7 text-foreground">
                {item.points.map((point) => (
                  <li className="flex gap-3" key={point}>
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-ring" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
