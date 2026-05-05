// SmartServe routing simulation engine

export type ModelTier = "cheap" | "heavy";
export type RouteEvent = {
  id: number;
  prompt: string;
  promptLen: number;
  urgency: "low" | "normal" | "high";
  networkMs: number;
  decided: ModelTier;
  reason: string;
  confidence: number; // 0..1
  escalated: boolean;
  fallback: boolean;
  finalTier: ModelTier;
  latencyMs: number;
  costCents: number;
  ts: number;
};

export type RouterState = {
  cheapThreshold: number; // prompt length threshold
  confidenceFloor: number; // below = escalate
  protectiveMode: boolean;
  recentNetwork: number[]; // rolling
  totalRequests: number;
  recalibrations: number;
};

export const initialState: RouterState = {
  cheapThreshold: 240,
  confidenceFloor: 0.7,
  protectiveMode: false,
  recentNetwork: [],
  totalRequests: 0,
  recalibrations: 0,
};

const SAMPLE_PROMPTS = [
  { p: "Translate 'good morning' to Japanese", u: "low" as const },
  { p: "Summarize this 3-sentence email reply for me", u: "normal" as const },
  { p: "What is 12 * 47?", u: "low" as const },
  { p: "Generate a detailed multi-step migration plan for moving a Postgres 12 cluster with 4TB of data to Postgres 16 with zero downtime, including replication topology, cutover strategy, and rollback procedures.", u: "high" as const },
  { p: "Classify the sentiment: 'I love this product!'", u: "low" as const },
  { p: "Write a concise tweet about TypeScript generics", u: "normal" as const },
  { p: "Explain the architectural tradeoffs between event sourcing and CRUD for a multi-tenant SaaS billing system handling 100M events/day, including consistency, auditability, and developer ergonomics.", u: "high" as const },
  { p: "What's the capital of France?", u: "low" as const },
  { p: "Draft a 2-paragraph customer apology email", u: "normal" as const },
  { p: "Refactor this 400-line legacy controller into clean hexagonal architecture, extracting domain entities, use cases, and adapters.", u: "high" as const },
];

export function nextSamplePrompt(i: number) {
  return SAMPLE_PROMPTS[i % SAMPLE_PROMPTS.length];
}

function simulateNetwork(state: RouterState): number {
  // Slowly drift; occasional spikes
  const base = 80 + Math.random() * 60;
  const spike = Math.random() < 0.15 ? 200 + Math.random() * 250 : 0;
  return Math.round(base + spike + (state.protectiveMode ? -20 : 0));
}

function decide(
  promptLen: number,
  urgency: RouteEvent["urgency"],
  networkMs: number,
  state: RouterState,
): { tier: ModelTier; reason: string; confidence: number } {
  const reasons: string[] = [];
  let tier: ModelTier = "cheap";

  if (promptLen > state.cheapThreshold) {
    tier = "heavy";
    reasons.push(`prompt ${promptLen}ch > threshold ${state.cheapThreshold}`);
  } else {
    reasons.push(`prompt ${promptLen}ch within budget`);
  }

  if (urgency === "high" && !state.protectiveMode) {
    tier = "heavy";
    reasons.push("urgency=high");
  }

  if (state.protectiveMode && urgency !== "high") {
    tier = "cheap";
    reasons.push("protective mode → prefer cheap");
  }

  // Confidence proxy: shorter & simpler = more confident on cheap
  const lenScore = Math.max(0, 1 - promptLen / 600);
  const netPenalty = networkMs > 250 ? 0.15 : 0;
  let confidence = tier === "cheap" ? 0.55 + lenScore * 0.4 - netPenalty : 0.85 + Math.random() * 0.1;
  confidence = Math.max(0.2, Math.min(0.99, confidence));

  return { tier, reason: reasons.join(" · "), confidence };
}

export function runRequest(
  state: RouterState,
  promptOverride?: { p: string; u: RouteEvent["urgency"] },
): { event: RouteEvent; state: RouterState } {
  const sample = promptOverride ?? nextSamplePrompt(state.totalRequests);
  const promptLen = sample.p.length;
  const networkMs = simulateNetwork(state);

  // Update rolling network window
  const recentNetwork = [...state.recentNetwork, networkMs].slice(-8);
  const avgNet = recentNetwork.reduce((a, b) => a + b, 0) / recentNetwork.length;
  const protectiveMode = avgNet > 220;

  const stateForDecision: RouterState = { ...state, recentNetwork, protectiveMode };
  const { tier, reason, confidence } = decide(promptLen, sample.u, networkMs, stateForDecision);

  // Escalation
  let finalTier = tier;
  let escalated = false;
  if (tier === "cheap" && confidence < state.confidenceFloor) {
    finalTier = "heavy";
    escalated = true;
  }

  // Fallback (rare heavy crash)
  let fallback = false;
  if (finalTier === "heavy" && Math.random() < 0.06) {
    finalTier = "cheap";
    fallback = true;
  }

  const latencyMs = Math.round(
    networkMs + (finalTier === "cheap" ? 90 + Math.random() * 60 : 380 + Math.random() * 220),
  );
  const costCents = finalTier === "cheap" ? 0.04 : 0.62;

  const totalRequests = state.totalRequests + 1;

  // Recalibrate every 10
  let cheapThreshold = state.cheapThreshold;
  let confidenceFloor = state.confidenceFloor;
  let recalibrations = state.recalibrations;
  if (totalRequests % 10 === 0) {
    // small drift toward optimum
    cheapThreshold = Math.round(cheapThreshold + (Math.random() * 30 - 12));
    confidenceFloor = Math.max(0.55, Math.min(0.85, confidenceFloor + (Math.random() * 0.08 - 0.04)));
    recalibrations += 1;
  }

  const event: RouteEvent = {
    id: totalRequests,
    prompt: sample.p,
    promptLen,
    urgency: sample.u,
    networkMs,
    decided: tier,
    reason,
    confidence,
    escalated,
    fallback,
    finalTier,
    latencyMs,
    costCents,
    ts: Date.now(),
  };

  return {
    event,
    state: {
      cheapThreshold,
      confidenceFloor,
      protectiveMode,
      recentNetwork,
      totalRequests,
      recalibrations,
    },
  };
}
