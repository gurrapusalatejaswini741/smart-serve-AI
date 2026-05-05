export function Nav() {
  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="relative h-7 w-7">
            <div className="absolute inset-0 rounded-md bg-gradient-primary glow" />
            <div className="absolute inset-[3px] rounded-[5px] bg-background flex items-center justify-center">
              <span className="text-[10px] font-bold text-gradient mono">SS</span>
            </div>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">
            SmartServe<span className="text-primary">.ai</span>
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex text-sm text-muted-foreground">
          <a href="#how" className="hover:text-foreground transition">How it works</a>
          <a href="#demo" className="hover:text-foreground transition">Live demo</a>
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
        </div>
        <a
          href="#demo"
          className="inline-flex items-center gap-2 rounded-md bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Try the router
          <span aria-hidden>→</span>
        </a>
      </div>
    </nav>
  );
}
