import { Navbar } from "@/components/insign/navbar";
import { Hero } from "@/components/insign/hero";
import { Problem } from "@/components/insign/problem";
import { WhatIsInsign } from "@/components/insign/what-is-insign";
import { Benefits } from "@/components/insign/benefits";
import { HowItWorks } from "@/components/insign/how-it-works";
import { SocialProof } from "@/components/insign/social-proof";
import { Pricing } from "@/components/insign/pricing";
import { FAQ } from "@/components/insign/faq";
import { Concierge } from "@/components/insign/concierge";
import { Footer } from "@/components/insign/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Hero />
        <Problem />
        <WhatIsInsign />
        <Benefits />
        <HowItWorks />
        <SocialProof />
        <Pricing />
        <FAQ />
        <Concierge />
      </div>
      <Footer />
    </main>
  );
}
