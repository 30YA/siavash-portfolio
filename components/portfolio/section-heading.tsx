type SectionHeadingProps = {
  kicker: string;
  title: string;
};

export function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <div className="mb-7 flex items-end justify-between gap-5">
      <div className="min-w-0">
        <p className="mb-2 text-xs uppercase tracking-[0.28em] text-ring">
          {kicker}
        </p>
        <h2 className="text-2xl font-semibold text-secondary-foreground sm:text-3xl">
          {title}
        </h2>
      </div>
      <div className="hidden h-px flex-1 bg-linear-to-r from-border to-transparent sm:block" />
    </div>
  );
}
