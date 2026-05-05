import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { RouterDemo } from "@/components/RouterDemo";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SmartServe.ai — Intelligent AI request router" },
      {
        name: "description",
        content:
          "SmartServe routes every AI request to the cheapest model that will succeed. Self-correcting, network-aware, with automatic escalation and fallback.",
      },
      { property: "og:title", content: "SmartServe.ai — Intelligent AI request router" },
      {
        property: "og:description",
        content:
          "Cut inference costs up to 73% with self-correcting model routing, confidence-based escalation, and graceful fallback.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <HowItWorks />
      <RouterDemo />
      <Features />
      <Pricing />
      <Footer />
    </main>
  );
}
