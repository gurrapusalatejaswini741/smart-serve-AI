import { useEffect, useRef, useState } from "react";
import { initialState, runRequest, type RouteEvent, type RouterState } from "@/lib/router-engine";

export function RouterDemo() {
  const [state, setState] = useState<RouterState>(initialState);
  const [events, setEvents] = useState<RouteEvent[]>([]);
  const [auto, setAuto] = useState(true);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      const { event, state: next } = runRequest(stateRef.current);
      setState(next);
      setEvents((e) => [event, ...e].slice(0, 30));
    }, 1400);
    return () => clearInterval(id);
  }, [auto]);

  const fire = () => {
    const { event, state: next } = runRequest(stateRef.current);
    setState(next);
    setEvents((e) => [event, ...e].slice(0, 30));
  };

  const cheapCount = events.filter((e) => e.finalTier === "cheap").length;
  const heavyCount = events.filter((e) => e.finalTier === "heavy").length;
  const totalCost = events.reduce((s, e) => s + e.costCents, 0);
  const naiveCost = events.length * 0.62;
  const savings = naiveCost > 0 ? Math.round(((naiveCost - totalCost) / naiveCost) * 100) : 0;
  const avgLatency = events.length
    ? Math.round(events.reduce((s, e) => s + e.latencyMs, 0) / events.length)
    : 0;

  return (
    <section id="demo" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10 max-w-2xl">
        <div className="text-xs uppercase tracking-widest text-primary">Live router</div>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
          Watch it think in real time.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Simulated workload streaming through the SmartServe router. Every decision is shown —
          escalations, fallbacks, network shifts, and recalibrations.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Control + state panel */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card/60 p-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="flex items-center justify-between">
              <div className="font-display text-sm uppercase tracking-wider text-muted-foreground">
                Router state
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${
                  state.protectiveMode
                    ? "bg-warn/10 text-warn"
                    : "bg-success/10 text-success"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current pulse-dot" />
                {state.protectiveMode ? "Protective mode" : "Normal"}
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <Row k="Cheap threshold" v={`${state.cheapThreshold} chars`} />
              <Row k="Confidence floor" v={state.confidenceFloor.toFixed(2)} />
              <Row
                k="Avg network"
                v={`${
                  state.recentNetwork.length
                    ? Math.round(
                        state.recentNetwork.reduce((a, b) => a + b, 0) /
                          state.recentNetwork.length,
                      )
                    : 0
                } ms`}
              />
              <Row k="Recalibrations" v={state.recalibrations.toString()} />
              <Row k="Total requests" v={state.totalRequests.toString()} />
            </dl>
            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setAuto((a) => !a)}
                className="flex-1 rounded-md border border-border bg-background/50 px-3 py-2 text-sm font-medium hover:bg-background"
              >
                {auto ? "⏸ Pause" : "▶ Resume"}
              </button>
              <button
                onClick={fire}
                className="flex-1 rounded-md bg-gradient-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Send 1 request
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Metric label="Cheap routed" value={cheapCount} accent="cheap" />
            <Metric label="Heavy routed" value={heavyCount} accent="heavy" />
            <Metric label="Avg latency" value={`${avgLatency}ms`} />
            <Metric label="Cost saved" value={`${savings}%`} highlight />
          </div>
        </div>

        {/* Stream */}
        <div className="rounded-2xl border border-border bg-card/60 p-2" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-success pulse-dot" />
              Decision stream
            </div>
            <div className="mono text-xs text-muted-foreground">
              ${(totalCost / 100).toFixed(4)} spent · ${(naiveCost / 100).toFixed(4)} naive
            </div>
          </div>
          <div className="max-h-[520px] overflow-y-auto px-2 py-2">
            {events.length === 0 ? (
              <div className="px-4 py-16 text-center text-sm text-muted-foreground">
                Waiting for first request…
              </div>
            ) : (
              <ul className="space-y-2">
                {events.map((e) => (
                  <EventRow key={e.id} e={e} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="mono text-foreground">{v}</dd>
    </div>
  );
}

function Metric({
  label,
  value,
  accent,
  highlight,
}: {
  label: string;
  value: string | number;
  accent?: "cheap" | "heavy";
  highlight?: boolean;
}) {
  const color = accent === "cheap" ? "text-cheap" : accent === "heavy" ? "text-heavy" : "text-foreground";
  return (
    <div className={`rounded-xl border border-border bg-card/60 p-4 ${highlight ? "glow" : ""}`}>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={`mt-1 font-display text-2xl font-bold ${highlight ? "text-gradient" : color}`}>
        {value}
      </div>
    </div>
  );
}

function EventRow({ e }: { e: RouteEvent }) {
  const tierColor = e.finalTier === "cheap" ? "bg-cheap/15 text-cheap border-cheap/30" : "bg-heavy/15 text-heavy border-heavy/30";
  return (
    <li className="fade-up rounded-lg border border-border bg-background/40 p-3 text-sm">
      <div className="flex items-start gap-3">
        <div className="mono text-xs text-muted-foreground pt-0.5 w-8">#{e.id}</div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-foreground">{e.prompt}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className={`mono rounded border px-1.5 py-0.5 ${tierColor}`}>
              {e.finalTier === "cheap" ? "▸ cheap-7B" : "▸ heavy-405B"}
            </span>
            <span className="mono rounded border border-border bg-background/50 px-1.5 py-0.5 text-muted-foreground">
              {e.promptLen}ch
            </span>
            <span className="mono rounded border border-border bg-background/50 px-1.5 py-0.5 text-muted-foreground">
              net {e.networkMs}ms
            </span>
            <span className="mono rounded border border-border bg-background/50 px-1.5 py-0.5 text-muted-foreground">
              conf {(e.confidence * 100).toFixed(0)}%
            </span>
            {e.escalated && (
              <span className="mono rounded border border-warn/30 bg-warn/15 px-1.5 py-0.5 text-warn">
                ↑ escalated
              </span>
            )}
            {e.fallback && (
              <span className="mono rounded border border-destructive/30 bg-destructive/15 px-1.5 py-0.5 text-destructive">
                ↓ fallback
              </span>
            )}
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">{e.reason}</div>
        </div>
        <div className="text-right">
          <div className="mono text-xs text-foreground">{e.latencyMs}ms</div>
          <div className="mono text-[10px] text-muted-foreground">${(e.costCents / 100).toFixed(4)}</div>
        </div>
      </div>
    </li>
  );
}
