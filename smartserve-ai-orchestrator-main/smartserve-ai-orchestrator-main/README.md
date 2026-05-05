# SmartServe.ai

> An intelligent traffic cop for every AI request.

SmartServe is a self-correcting router that sits between your application and your AI models. Instead of sending every request to the same expensive heavy model, it inspects each request — prompt length, urgency, network health — and routes it to the cheapest model likely to succeed. It escalates on low confidence, falls back on failure, and recalibrates itself every 10 requests.

This repo contains the **marketing site + an interactive live simulator** of the routing engine.

---

## ✨ What's inside

- **Landing page** — hero, how-it-works, features, pricing
- **Live router demo** (`/#demo`) — a fully simulated workload streams through the router in real time, showing every decision, escalation, fallback, and recalibration
- **Routing engine** (`src/lib/router-engine.ts`) — pure TypeScript implementation of the SmartServe decision logic

### The 5 routing steps

| # | Step | What happens |
|---|---|---|
| 01 | **Inspect** | Profile prompt length, urgency, network latency |
| 02 | **Decide** | Pick the cheapest tier likely to succeed |
| 03 | **Escalate** | Low-confidence cheap responses retry on the heavy model |
| 04 | **Fallback** | Heavy model fails → route to next-best tier |
| 05 | **Recalibrate** | Every 10 requests, thresholds drift toward optimum |

---

## 🛠 Tech stack

- **TanStack Start** (React 19 + Vite 7, SSR-ready)
- **Tailwind CSS v4** with a custom oklch design system
- **TypeScript** (strict)
- File-based routing in `src/routes/`

---

## 🚀 Getting started

```bash
# install
bun install

# run dev server
bun dev

# build
bun run build
```

Open <http://localhost:5173>.

---

## 📁 Project structure

```
src/
├── routes/
│   ├── __root.tsx        # html shell, fonts, meta
│   └── index.tsx         # landing page composition
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── RouterDemo.tsx    # the live simulator UI
│   ├── Features.tsx
│   ├── Pricing.tsx
│   └── Footer.tsx
├── lib/
│   └── router-engine.ts  # pure routing logic + simulation
└── styles.css            # design tokens (oklch)
```

---

## 🎨 Design system

All colors are defined as semantic `oklch` tokens in `src/styles.css`. Domain-specific tokens:

- `--cheap` — green, for the lightweight model tier
- `--heavy` — purple, for the powerful model tier
- `--warn` — amber, for protective mode / escalations
- `--success` — green, for healthy state

Never use raw color classes (`text-white`, `bg-black`) in components — always use semantic tokens.

---

## 🧠 The routing engine

`src/lib/router-engine.ts` exports a pure function:

```ts
runRequest(state: RouterState, prompt?): { event, state }
```

It's stateless from the caller's perspective — pass in the previous state, get back the next state and the event that just happened. Easy to test, easy to swap into a real backend later.

To wire this to real models, replace the `simulateNetwork` and confidence-scoring sections with calls to your actual provider (e.g. the Lovable AI Gateway).

---

## 📝 License

MIT
