import { Navbar } from "@/components/insign/navbar";
import { Hero } from "@/components/insign/hero";
import { MarketParadox } from "@/components/insign/market-paradox";
import { Problem } from "@/components/insign/problem";
import { WhatIsInsign } from "@/components/insign/what-is-insign";
import { Benefits } from "@/components/insign/benefits";
import { HowItWorks } from "@/components/insign/how-it-works";
import { Archetypes } from "@/components/insign/archetypes";
import { InsigniaShowcase } from "@/components/insign/insignia-showcase";
import { CognitiveFlow } from "@/components/insign/cognitive-flow";
import { SocialProof } from "@/components/insign/social-proof";
import { ReverseTrial } from "@/components/insign/reverse-trial";
import { Pricing } from "@/components/insign/pricing";
import { FAQ } from "@/components/insign/faq";
import { Concierge } from "@/components/insign/concierge";
import { Footer } from "@/components/insign/footer";
import { CursorSpotlight } from "@/components/insign/cursor-spotlight";
import { BackToTop } from "@/components/insign/back-to-top";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col mesh-gradient">
      {/* Cursor spotlight global (no renderiza nada visible) */}
      <CursorSpotlight />

      {/* Scroll progress bar nativa (CSS scroll-timeline, progressive enhancement) */}
      <div className="scroll-progress" aria-hidden="true" />

      <Navbar />
      <div className="flex-1 relative">
        {/* Fase 1 — Aspiración */}
        <Hero />
        <MarketParadox />
        <Problem />
        <WhatIsInsign />
        <Benefits />

        {/* Fase 2 — Rendición (cómo se entrega) */}
        <HowItWorks />
        <Archetypes />
        <InsigniaShowcase />

        {/* Puente — El journey completo */}
        <CognitiveFlow />

        {/* Fase 5 — El Gancho (Reverse Trial) */}
        <SocialProof />
        <ReverseTrial />

        {/* Cierre */}
        <Pricing />
        <FAQ />
        <Concierge />
      </div>
      <Footer />
      <BackToTop />
    </main>
  );
}
