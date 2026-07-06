export function PortfolioFooter() {
  return (
    <footer className="border-t border-border py-8 text-sm text-muted-foreground">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>Designed as a developer portfolio for Siavash Aghazadeh.</p>
        <p className="break-all text-ring">npm run build --production</p>
      </div>
    </footer>
  );
}
