export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success pulse-dot" />
            Self-correcting AI router · v1.0
          </div>
          <h1 className="fade-up mt-6 font-display text-5xl font-bold tracking-tighter md:text-7xl" style={{ animationDelay: "60ms" }}>
            <span className="text-gradient">An intelligent traffic cop</span>
            <br />
            <span className="text-foreground">for every AI request.</span>
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl" style={{ animationDelay: "120ms" }}>
            SmartServe inspects every prompt — length, urgency, network health — and routes it
            to the cheapest model that will succeed. It escalates on low confidence, falls back
            on failure, and recalibrates itself every 10 requests.
          </p>
          <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "180ms" }}>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground glow transition hover:scale-[1.02]"
            >
              Run the live router
              <span aria-hidden>→</span>
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-5 py-3 text-sm font-medium text-foreground transition hover:bg-card"
            >
              See how it works
            </a>
          </div>

          <div className="fade-up mt-14 grid grid-cols-3 gap-4 md:gap-8" style={{ animationDelay: "240ms" }}>
            <Stat value="73%" label="avg cost reduction" />
            <Stat value="99.97%" label="effective uptime" />
            <Stat value="<40ms" label="routing overhead" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-card/40 p-5 text-left">
      <div className="font-display text-3xl font-bold text-gradient md:text-4xl">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
