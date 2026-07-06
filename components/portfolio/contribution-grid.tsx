import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { contributionWeeks } from "@/lib/portfolio-data";

const legendLevels = [0, 1, 2, 3, 4];

export function ContributionGrid() {
  return (
    <Card className="portfolio-card contribution-card reveal-card p-3 shadow-2xl shadow-emerald-950/20 sm:p-4">
      <CardHeader className="mb-4 flex-row flex-wrap items-center justify-between gap-2 border-b border-[var(--portfolio-border)] p-0 pb-3 text-xs text-[var(--portfolio-muted)]">
        <span className="min-w-0 max-w-full truncate">
          siavash@portfolio:~/contributions
        </span>
        <span className="text-[var(--portfolio-accent)]">1,247 commits</span>
      </CardHeader>
      <CardContent className="p-0">
        <div className="contribution-scroll" aria-label="Contribution activity grid">
          <div className="contribution-matrix">
            {contributionWeeks.map((week, weekIndex) => (
              <div className="grid grid-rows-7 gap-[var(--contribution-gap)]" key={weekIndex}>
                {week.map((level, dayIndex) => (
                  <span
                    aria-label={`Contribution level ${level}`}
                    className="contribution-cell"
                    data-level={level}
                    key={`${weekIndex}-${dayIndex}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-[11px] text-[var(--portfolio-muted)]">
          <span>Less</span>
          <div className="flex gap-1">
            {legendLevels.map((level) => (
              <span
                className="h-3 w-3 rounded-[3px] border border-black/20"
                data-level={level}
                key={level}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
}
