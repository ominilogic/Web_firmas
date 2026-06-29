"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Sparkles,
  HandHeart,
  Hourglass,
  Gift,
  Anchor,
  LayoutDashboard,
} from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";

const phases = [
  {
    n: "01",
    icon: Sparkles,
    name: "Aspiración",
    place: "La Landing",
    desc: "El usuario siente que su forma actual de presentarse es barata y friccional. Abre el bucle del deseo.",
    color: "from-copper/20 to-graphite",
  },
  {
    n: "02",
    icon: HandHeart,
    name: "Rendición",
    place: "El Concierge",
    desc: "Se rinde ante la facilidad. No diseña nada. Solo entrega su esencia en un chat de 90 segundos.",
    color: "from-copper/15 to-graphite",
  },
  {
    n: "03",
    icon: Hourglass,
    name: "Anticipación",
    place: "La Espera · 24h",
    desc: "Veinticuatro horas donde el deseo y la curiosidad se cocinan a fuego lento. Lujo = paciencia.",
    color: "from-copper/12 to-graphite",
  },
  {
    n: "04",
    icon: Gift,
    name: "Revelación",
    place: "El Unboxing",
    desc: "Recibe la insignia y el pase de Wallet por WhatsApp. El clímax emocional del proceso.",
    color: "from-copper/20 to-graphite",
  },
  {
    n: "05",
    icon: Anchor,
    name: "El Gancho",
    place: "Reverse Trial · 14 días",
    desc: "Catorce días de poder absoluto en PRO. El miedo a perder el estatus lo lleva a introducir su tarjeta.",
    color: "from-copper/25 to-graphite",
  },
  {
    n: "06",
    icon: LayoutDashboard,
    name: "Retención",
    place: "La Consola PRO",
    desc: "El dashboard se vuelve su centro de control de relaciones públicas. No puede volver a vivir sin él.",
    color: "from-copper/30 to-graphite",
  },
];

export function CognitiveFlow() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="flujo-cognitivo"
      ref={ref}
      className="relative py-28 lg:py-40 bg-graphite overflow-hidden cursor-aware noise-texture"
    >
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[860px] mb-20 lg:mb-28">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">Journey · Las 6 Fases</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>No diseñamos pantallas.</MaskReveal>
            <MaskReveal delay={0.1}>
              Diseñamos un{" "}
              <span className="text-copper-gradient">flujo psicológico.</span>
            </MaskReveal>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg text-platinum/65 leading-relaxed max-w-[680px]">
              Seis fases que manipulan — éticamente — la percepción de valor y la
              aversión a la pérdida del profesional high-ticket. Cada una está
              construida para un solo objetivo: que el estatus recién descubierto
              sea impensable de soltar.
            </p>
          </Reveal>
        </div>

        {/* Línea timeline vertical con 6 fases */}
        <div className="relative">
          {/* Línea base */}
          <div className="hidden lg:block absolute left-[8.5%] top-0 bottom-0 w-px bg-white/[0.06]" />
          {/* Línea progresiva cobre */}
          <motion.div
            style={{ height: lineHeight }}
            className="hidden lg:block absolute left-[8.5%] top-0 w-px bg-gradient-to-b from-copper-bright via-copper to-copper-deep glow-copper"
          />

          <div className="space-y-6 lg:space-y-0">
            {phases.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08}>
                <div className="lg:grid lg:grid-cols-[8.5%_91.5%] lg:items-center relative">
                  {/* Nodo */}
                  <div className="hidden lg:flex justify-center">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                        delay: i * 0.1,
                      }}
                      className="w-12 h-12 rounded-full bg-graphite border border-copper/40 grid place-items-center glow-copper"
                    >
                      <p.icon size={18} className="text-copper" strokeWidth={1.5} />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div className="lg:pl-12 lg:py-6">
                    <div className="card-graphite bento-spotlight p-6 lg:p-8 group hover:border-copper/30 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="font-display text-3xl font-semibold text-copper/20">
                            {p.n}
                          </span>
                          <div>
                            <h3 className="font-display text-xl lg:text-2xl font-medium text-platinum tracking-tight">
                              {p.name}
                            </h3>
                            <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/70 mt-0.5">
                              {p.place}
                            </div>
                          </div>
                        </div>
                        <div className="lg:hidden">
                          <div className="w-10 h-10 rounded-full bg-graphite-soft border border-copper/40 grid place-items-center">
                            <p.icon size={16} className="text-copper" strokeWidth={1.5} />
                          </div>
                        </div>
                      </div>
                      <p className="text-platinum/60 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Nota final */}
        <Reveal delay={0.2}>
          <div className="mt-16 lg:mt-20 flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 rounded-2xl border border-copper/20 bg-copper/5">
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright shrink-0">
              / Principio rector
            </div>
            <p className="text-platinum/70 leading-relaxed">
              <span className="text-platinum">"El lujo no se vende. Se descubre, se espera y se teme perder."</span>
              <span className="text-platinum/40"> — Manual INSIGN v8.0</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
