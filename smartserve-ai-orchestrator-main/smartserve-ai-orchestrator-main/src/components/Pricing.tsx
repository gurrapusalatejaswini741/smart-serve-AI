const plans = [
  {
    name: "Hobby",
    price: "Free",
    desc: "For prototyping and side projects.",
    features: ["10K requests/mo", "Public models", "Community Discord"],
    cta: "Start free",
  },
  {
    name: "Scale",
    price: "$49",
    suffix: "/mo",
    desc: "For production teams shipping AI features.",
    features: [
      "5M requests/mo",
      "Custom routing rules",
      "Bring your own models",
      "Cost & latency dashboards",
    ],
    cta: "Start trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "VPC, audit logs, SLAs.",
    features: ["Unlimited", "On-prem deployment", "SOC 2 Type II", "Dedicated support"],
    cta: "Talk to us",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <div className="text-xs uppercase tracking-widest text-primary">Pricing</div>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Pay for routes, not regret.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-6 ${
                p.highlight
                  ? "border-primary/50 bg-card glow"
                  : "border-border bg-card/60"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-6 rounded-full bg-gradient-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Most popular
                </div>
              )}
              <div className="font-display text-lg font-semibold">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold">{p.price}</span>
                {p.suffix && <span className="text-sm text-muted-foreground">{p.suffix}</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`mt-6 w-full rounded-md px-4 py-2.5 text-sm font-semibold transition ${
                  p.highlight
                    ? "bg-gradient-primary text-primary-foreground hover:opacity-90"
                    : "border border-border bg-background/50 text-foreground hover:bg-background"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
