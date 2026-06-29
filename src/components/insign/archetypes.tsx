"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Ruler, Target, Eye, Network, Brain, Check } from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";
import { cn } from "@/lib/utils";

const archetypes = [
  {
    id: "architect",
    n: "01",
    name: "The Architect",
    for: "Consultores · Financieros",
    icon: Ruler,
    desc: "Enfoque en datos, métricas y tipografía monoespaciada. Cada número es una prueba. Cada claim, una cita.",
    accent: "Exactitud",
    sample: {
      title: "Cifra reina",
      metric: "$450M",
      caption: "Fusión Cross-Border · 2024",
    },
  },
  {
    id: "closer",
    n: "02",
    name: "The Closer",
    for: "Ventas B2B · Real Estate",
    icon: Target,
    desc: "Manifiesto prominente, CTA de Calendly omnipresente, botones magnéticos agresivos. Conversión sobre contemplación.",
    accent: "Cierre",
    sample: {
      title: "Escasez",
      metric: "3 cupos",
      caption: "Calendario · Q3 2026",
    },
  },
  {
    id: "visionary",
    n: "03",
    name: "The Visionary",
    for: "Speakers · Fundadores",
    icon: Eye,
    desc: "Video hero, audio ambiental activable, citas en gran formato. La insignia como manifiesto editorial en movimiento.",
    accent: "Visión",
    sample: {
      title: "Cita",
      metric: '"El futuro no se predice. Se inaugura."',
      caption: "Keynote · TEDx Madrid",
    },
  },
  {
    id: "connector",
    n: "04",
    name: "The Connector",
    for: "Inversores · Networking",
    icon: Network,
    desc: "Red de contactos visible, logos en marquee infinito. La prueba social no es un complemento: es la portada.",
    accent: "Red",
    sample: {
      title: "Portfolio",
      metric: "47 deals",
      caption: "Mentor · advisory board",
    },
  },
  {
    id: "mastermind",
    n: "05",
    name: "The Mastermind",
    for: "Abogados · Advisors",
    icon: Brain,
    desc: "Diseño asimétrico, espacio negativo extremo, minimalismo quirúrgico. La autoridad se demuestra con vacío, no con ruido.",
    accent: "Discreción",
    sample: {
      title: "Mandato",
      metric: "Confidencial",
      caption: "Bajo NDA · 2024–2026",
    },
  },
];

export function Archetypes() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section
      id="machotes"
      ref={ref}
      className="relative py-28 lg:py-40 overflow-hidden cursor-aware"
    >
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[860px] mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">Los 5 Machotes · Arquetipos</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>Cinco identidades visuales.</MaskReveal>
            <MaskReveal delay={0.1}>
              Una sola <span className="text-copper-gradient">obsesión</span>: tu
              arquetipo.
            </MaskReveal>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg text-platinum/65 leading-relaxed max-w-[680px]">
              Tu insignia no se diseña desde cero. Se calibra sobre uno de cinco
              arquetipos curados por nuestro estudio. El concierge identifica el
              tuyo en el briefing y lo activa en menos de 25 minutos.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-start">
          {/* Lista de arquetipos */}
          <div className="space-y-2">
            {archetypes.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06}>
                <button
                  onClick={() => setActive(i)}
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border transition-all duration-500 group",
                    active === i
                      ? "border-copper/40 bg-copper/5"
                      : "border-white/[0.05] bg-graphite/40 hover:border-white/[0.1]"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "shrink-0 w-11 h-11 rounded-xl border grid place-items-center transition-colors",
                        active === i
                          ? "bg-copper/15 border-copper/40"
                          : "bg-graphite-soft border-white/[0.06] group-hover:border-copper/20"
                      )}
                    >
                      <a.icon
                        size={18}
                        className={cn(
                          "transition-colors",
                          active === i ? "text-copper" : "text-platinum/50"
                        )}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/60">
                          0{i + 1}
                        </span>
                        <h3
                          className={cn(
                            "font-display text-lg font-medium tracking-tight transition-colors",
                            active === i ? "text-platinum" : "text-platinum/80"
                          )}
                        >
                          {a.name}
                        </h3>
                      </div>
                      <div className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40 mt-0.5">
                        {a.for}
                      </div>
                    </div>
                    {active === i && (
                      <motion.div
                        layoutId="archetype-marker"
                        className="shrink-0 w-6 h-6 rounded-full bg-copper/20 border border-copper/40 grid place-items-center"
                      >
                        <Check size={12} className="text-copper" />
                      </motion.div>
                    )}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Preview del arquetipo activo */}
          <Reveal delay={0.1}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="sticky top-28"
            >
              <div className="relative rounded-3xl border border-copper/30 bg-gradient-to-br from-graphite to-obsidian p-8 lg:p-10 overflow-hidden glow-copper min-h-[480px]">
                {/* Halo */}
                <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-copper/8 blur-[100px] pointer-events-none" />

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper">
                    {archetypes[active].n} · {archetypes[active].accent}
                  </div>
                  <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                    / Machote activo
                  </div>
                </div>

                {/* Big name */}
                <h3 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-platinum mb-3">
                  {archetypes[active].name}
                </h3>
                <div className="font-mono-lux text-[11px] uppercase tracking-wider text-copper/70 mb-6">
                  {archetypes[active].for}
                </div>

                <p className="text-platinum/65 leading-relaxed mb-8">
                  {archetypes[active].desc}
                </p>

                <div className="divider-copper mb-8" />

                {/* Sample del arquetipo */}
                <div className="p-5 rounded-xl bg-obsidian/50 border border-white/[0.05]">
                  <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-3">
                    {archetypes[active].sample.title}
                  </div>
                  <div
                    className={cn(
                      "font-display font-semibold mb-2",
                      active === 2 ? "text-xl italic" : "text-3xl"
                    )}
                  >
                    <span className="text-copper-gradient">
                      {archetypes[active].sample.metric}
                    </span>
                  </div>
                  <div className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/45">
                    {archetypes[active].sample.caption}
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 pt-6 border-t border-white/[0.05] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                    <span className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40">
                      Curado por el estudio
                    </span>
                  </div>
                  <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/50">
                    INSIGN · PRO
                  </span>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
