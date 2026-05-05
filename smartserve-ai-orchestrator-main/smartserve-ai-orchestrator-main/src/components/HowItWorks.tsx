const steps = [
  {
    n: "01",
    title: "Inspect",
    body: "Each request is profiled — prompt length, urgency, current network latency, and recent error rate.",
  },
  {
    n: "02",
    title: "Decide",
    body: "Rule engine + learned thresholds pick the cheapest tier likely to succeed for this exact request.",
  },
  {
    n: "03",
    title: "Escalate",
    body: "If the cheap model returns low confidence, SmartServe automatically retries with the heavy model.",
  },
  {
    n: "04",
    title: "Fallback",
    body: "If a model errors or times out, traffic falls through to the next-best tier — your app never sees the failure.",
  },
  {
    n: "05",
    title: "Recalibrate",
    body: "Every 10 requests, thresholds drift toward optimum based on observed cost, latency, and confidence.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-primary">How it works</div>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Five decisions per request.
            <br />
            <span className="text-gradient">All in under 40ms.</span>
          </h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <li
              key={s.n}
              className="group relative rounded-xl border border-border bg-background/40 p-5 transition hover:border-primary/40 hover:bg-card"
            >
              <div className="mono text-xs text-primary">{s.n}</div>
              <div className="mt-3 font-display text-lg font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
