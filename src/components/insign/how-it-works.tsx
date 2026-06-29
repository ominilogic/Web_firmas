"use client";

import { motion, useInView, useScroll } from "framer-motion";
import { useRef } from "react";
import { ClipboardList, PenTool, CalendarCheck } from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";

const steps = [
  {
    n: "01",
    icon: ClipboardList,
    title: "Respondes un breve cuestionario.",
    body: "Te hacemos 5–7 preguntas sobre tu marca, tu industria y qué quieres proyectar. Tardas menos de 3 minutos. No necesitamos briefings de 40 páginas: necesitamos tu esencia.",
    detail: "Tiempo estimado: 3 minutos",
  },
  {
    n: "02",
    icon: PenTool,
    title: "Diseñamos tu insignia a mano.",
    body: "Nuestro equipo arma tu insignia con tu foto editorial, tu manifiesto y tu bóveda de casos. En menos de 24 horas, te enviamos tu enlace, tu QR y tus accesos a Wallet por WhatsApp.",
    detail: "Entrega en < 24 horas por WhatsApp",
  },
  {
    n: "03",
    icon: CalendarCheck,
    title: "La usas 14 días en tus eventos reales.",
    body: "La llevas a tus reuniones, conferencias y cenas. Ves cómo reaccionan tus contactos. Al final del periodo, decides si quieres conservarla en modo PRO o dejarla en básico.",
    detail: "Prueba de guante blanco · 14 días",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  return (
    <section
      id="flujo"
      ref={ref}
      className="relative py-28 lg:py-40 bg-graphite overflow-hidden cursor-aware noise-texture"
    >
      {/* Patrón sutil */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'><g fill='none' stroke='%23B87333' stroke-width='0.3'><circle cx='120' cy='120' r='80'/><circle cx='120' cy='120' r='50'/><circle cx='120' cy='120' r='20'/></g></svg>\")",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[820px] mb-20 lg:mb-28">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">05 · Flujo Concierge</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>Te entregamos tu primera</MaskReveal>
            <MaskReveal delay={0.1}>
              <span className="text-copper-gradient">INSIGN</span> en 3 pasos.
            </MaskReveal>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg lg:text-xl text-platinum/65 leading-relaxed max-w-[640px]">
              Sin aprender otra plataforma. Empiezas con una experiencia de
              guante blanco: nosotros armamos tu insignia, tú la pruebas en tus
              eventos y luego decides si la quieres como parte fija de tu marca.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          {/* Línea SVG (desktop) */}
          <div className="hidden lg:block absolute left-[16.66%] top-0 bottom-0 w-px">
            <svg
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 2 1000"
              fill="none"
            >
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="1000"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="1000"
                stroke="url(#copperGrad)"
                strokeWidth="2"
                className="timeline-progress"
                style={{
                  strokeDasharray: 1000,
                  strokeDashoffset: 1000 - (inView ? 1000 : 0) * scrollYProgress.get(),
                }}
              />
              <defs>
                <linearGradient id="copperGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D89048" />
                  <stop offset="100%" stopColor="#8A5526" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Pasos */}
          <div className="lg:col-start-2 space-y-12 lg:space-y-20">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.15}>
                <div className="relative">
                  {/* Nodo */}
                  <div className="hidden lg:flex absolute -left-[calc(33.33%+12px)] top-2 w-6 h-6 rounded-full bg-graphite border border-copper/40 items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-copper glow-copper" />
                  </div>

                  <div className="flex items-start gap-5 mb-5">
                    <div className="font-display text-5xl lg:text-6xl font-semibold text-copper/20 leading-none text-stroke-copper">
                      {s.n}
                    </div>
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-graphite-soft border border-copper/25 grid place-items-center mt-1">
                      <s.icon size={20} className="text-copper" strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl lg:text-3xl font-medium text-platinum tracking-tight leading-tight mb-4">
                    {s.title}
                  </h3>
                  <p className="text-platinum/55 leading-relaxed max-w-[560px] text-lg">
                    {s.body}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-copper/5 border border-copper/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-copper" />
                    <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
                      {s.detail}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* SOP interno de 25 minutos — transparencia operativa */}
        <Reveal delay={0.1}>
          <div className="mt-24 lg:mt-32 relative rounded-3xl border border-white/[0.06] bg-graphite/40 p-8 lg:p-12 overflow-hidden">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-copper/5 blur-[100px] pointer-events-none" />

            <div className="relative grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 items-start">
              <div>
                <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper mb-3">
                  / SOP interno · El reloj del estudio
                </div>
                <h3 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-balance mb-4">
                  Lo que ocurre en nuestro lado,
                  <span className="text-copper-gradient"> minuto a minuto.</span>
                </h3>
                <p className="text-platinum/55 leading-relaxed">
                  Mientras tú vives tu día, el estudio ejecuta una coreografía
                  de 25 minutos que entrega lujo a escala. Sin reuniones. Sin
                  ida y vuelta. Sin plantillas vacías.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
                {[
                  {
                    t: "15:00",
                    label: "Inyección",
                    desc: "Sube foto editorial (preset B/N alto contraste), pega el manifiesto redactado, ajusta los 3 casos de la Bóveda en Sanity.",
                  },
                  {
                    t: "05:00",
                    label: "Generación",
                    desc: "Script de Node.js toma los datos de Sanity y genera el .pkpass (Apple) + el JSON para Google Wallet.",
                  },
                  {
                    t: "01:00",
                    label: "Publicación",
                    desc: "Clic en Publish. Next.js hace revalidatePath. El concierge envía el paquete por WhatsApp al cliente.",
                  },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    className="bg-graphite p-5 lg:p-6"
                  >
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="font-display text-3xl lg:text-4xl font-semibold text-copper-gradient">
                        {s.t}
                      </span>
                      <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35">
                        min
                      </span>
                    </div>
                    <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper mb-2">
                      Fase 0{i + 1}
                    </div>
                    <div className="font-display text-base font-medium text-platinum mb-2">
                      {s.label}
                    </div>
                    <p className="text-xs text-platinum/50 leading-relaxed">
                      {s.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                Total: 21 minutos operativos + 4 minutos de QA
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright">
                  SLA del estudio · &lt; 24h entrega completa
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
