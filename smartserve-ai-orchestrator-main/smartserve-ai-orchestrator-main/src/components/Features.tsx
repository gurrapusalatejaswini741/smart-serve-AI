const features = [
  {
    title: "Adaptive routing",
    body: "Rules that learn. Thresholds drift toward the cost/quality optimum your traffic actually exhibits.",
    icon: "◇",
  },
  {
    title: "Confidence-based escalation",
    body: "Don't ship 'meh' answers. Low-confidence cheap responses are silently retried on the heavy model.",
    icon: "↑",
  },
  {
    title: "Graceful fallback",
    body: "Heavy model crashes or rate-limits? SmartServe routes around it. Your users never see the error.",
    icon: "⤳",
  },
  {
    title: "Network-aware",
    body: "Detects degraded latency in real time and enters protective mode — favoring fast tiers automatically.",
    icon: "≋",
  },
  {
    title: "Cost telemetry",
    body: "Per-request cost vs. naive baseline, cumulative savings, model mix. Stream to your existing dashboards.",
    icon: "$",
  },
  {
    title: "Drop-in proxy",
    body: "Compatible with the OpenAI chat completions schema. Point your SDK at SmartServe and you're done.",
    icon: "⌘",
  },
];

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 max-w-2xl">
        <div className="text-xs uppercase tracking-widest text-primary">Features</div>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
          Built for production AI workloads.
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition hover:border-primary/40"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-lg font-bold text-primary-foreground">
              {f.icon}
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition group-hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
