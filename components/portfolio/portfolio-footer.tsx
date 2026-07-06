export function PortfolioFooter() {
  return (
    <footer className="border-t border-[var(--portfolio-border)] py-8 text-sm text-[var(--portfolio-muted)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>Designed as a developer portfolio for Siavash Aghazadeh.</p>
        <p className="text-[var(--portfolio-accent)]">
          npm run build --production
        </p>
      </div>
    </footer>
  );
}
