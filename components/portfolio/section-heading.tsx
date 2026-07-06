type SectionHeadingProps = {
  kicker: string;
  title: string;
};

export function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <div className="mb-7 flex items-end justify-between gap-5">
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">
          {kicker}
        </p>
        <h2 className="text-2xl font-semibold text-[var(--portfolio-strong)] sm:text-3xl">
          {title}
        </h2>
      </div>
      <div className="hidden h-px flex-1 bg-gradient-to-r from-[var(--portfolio-border)] to-transparent sm:block" />
    </div>
  );
}
