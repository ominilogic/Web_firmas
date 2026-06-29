"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Nfc, Link2, Wrench, Crown, ArrowRight } from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";

const competitors = [
  {
    icon: Building2,
    name: "SaaS Corporativos",
    examples: "HiHello · KADO",
    thesis: "Escalabilidad y control de marca",
    flaw: "A costa de la individualidad",
  },
  {
    icon: Nfc,
    name: "NFC-First",
    examples: "Popl · Mobilo",
    thesis: "Velocidad de conexión y leads en eventos",
    flaw: "Sin profundidad narrativa",
  },
  {
    icon: Link2,
    name: "Link-in-Bio",
    examples: "Linktree · Taplink",
    thesis: "Embudos de conversión y monetización",
    flaw: "Sin experiencia inmersiva",
  },
  {
    icon: Wrench,
    name: "SaaS Flexibles",
    examples: "Blinq · Wave",
    thesis: "Utilidad equilibrada",
    flaw: "Estética genérica",
  },
];

export function MarketParadox() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="paradoja"
      ref={ref}
      className="relative py-28 lg:py-40 overflow-hidden cursor-aware"
    >
      {/* Glow ambiental */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-copper/6 blur-[120px]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[860px] mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">01.5 · La Paradoja del Mercado</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>El mercado de las tarjetas digitales</MaskReveal>
            <MaskReveal delay={0.1}>
              compite por <span className="text-platinum/40">utilidad</span>.
            </MaskReveal>
            <MaskReveal delay={0.2}>
              INSIGN compite por <span className="text-copper-gradient">estatus</span>.
            </MaskReveal>
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-8 text-lg text-platinum/65 leading-relaxed max-w-[680px]">
              Un mercado de <span className="text-platinum">$1.6B en 2026</span>{" "}
              dividido en cuatro arquetipos. Todos persiguen la misma métrica:
              hacer más útil una tarjeta. Ninguno pregunta lo que de verdad
              importa: <span className="text-platinum">¿qué dice de ti cuando la entregas?</span>
            </p>
          </Reveal>
        </div>

        {/* Grid 4 arquetipos competidores */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12 lg:mb-16">
          {competitors.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <div className="card-graphite p-6 h-full opacity-65 hover:opacity-85 transition-opacity duration-500">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-graphite-soft border border-white/[0.08] grid place-items-center">
                    <c.icon size={18} className="text-platinum/50" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/30">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium text-platinum mb-1">
                  {c.name}
                </h3>
                <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/60 mb-4">
                  {c.examples}
                </div>
                <div className="space-y-2 text-sm">
                  <div className="text-platinum/55 leading-snug">{c.thesis}</div>
                  <div className="pt-2 border-t border-white/[0.04] text-platinum/35 text-xs leading-snug">
                    {c.flaw}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Flecha de separación */}
        <Reveal>
          <div className="flex items-center justify-center my-10 lg:my-14">
            <div className="flex items-center gap-4">
              <div className="h-px w-16 lg:w-32 bg-gradient-to-r from-transparent to-copper/40" />
              <div className="flex flex-col items-center gap-2">
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper">
                  Nosotros
                </span>
                <ArrowRight size={20} className="text-copper rotate-90" />
              </div>
              <div className="h-px w-16 lg:w-32 bg-gradient-to-l from-transparent to-copper/40" />
            </div>
          </div>
        </Reveal>

        {/* INSIGN posicionamiento */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-copper/40 bg-gradient-to-br from-copper/10 via-graphite to-obsidian p-8 lg:p-14 overflow-hidden glow-copper">
            {/* Halo */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-copper/10 blur-[100px] pointer-events-none" />

            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center relative">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/40 bg-copper/10 mb-6">
                  <Crown size={12} className="text-copper" />
                  <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright">
                    Posición INSIGN
                  </span>
                </div>
                <h3 className="font-display text-3xl lg:text-4xl xl:text-5xl font-semibold tracking-tight leading-[1.05] text-balance mb-6">
                  No somos una herramienta{" "}
                  <span className="text-platinum/50">DIY</span>.
                  <br />
                  Somos un SaaS de{" "}
                  <span className="text-copper-gradient">Concierge-Onboarding</span>.
                </h3>
                <p className="text-platinum/65 leading-relaxed text-lg max-w-[540px]">
                  Transformamos la tarjeta de presentación en una insignia
                  ejecutiva digital: un artefacto curado de presencia que
                  compite en la liga de Hermès, Rolex y la Banca Privada. Done-For-You,
                  no Done-By-Yourself.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Estatus", "Utilidad"],
                  ["Narrativa", "Volumen"],
                  ["Curaduría", "Plantilla"],
                  ["Concierge", "Self-service"],
                ].map(([a, b]) => (
                  <div
                    key={a}
                    className="p-4 rounded-xl bg-obsidian/40 border border-white/[0.05]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-copper" />
                      <span className="font-display text-sm font-medium text-platinum">
                        {a}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 opacity-50">
                      <span className="w-1.5 h-1.5 rounded-full bg-platinum/30" />
                      <span className="font-display text-sm text-platinum/40 line-through">
                        {b}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
