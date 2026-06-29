"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, MaskReveal } from "./reveal";

const bullets = [
  {
    title: "Te ves menos actualizado de lo que realmente eres.",
    detail:
      "Una tarjeta genérica o un vCard en blanco transmite que tu forma de trabajar también lo es. La primera impresión ya no está a tu favor antes de hablar de lo que sabes.",
  },
  {
    title: "Tus tarjetas terminan en un cajón, una foto borrosa o la basura.",
    detail:
      "El 88% de las tarjetas físicas se descartan en menos de una semana. Lo que parecía un contacto cálido se vuelve un número perdido en una agenda que nadie abre.",
  },
  {
    title: "Rompes la conversación para dictar datos o pedir el WhatsApp.",
    detail:
      "La fricción manual mata el momentum. Mientras escribes tu número en el teléfono del otro, la conversación ya se enfrió y la oportunidad también.",
  },
  {
    title: "No sabes quién realmente te guardó después de un evento.",
    detail:
      "Repartes 40 tarjetas en una conferencia y no tienes ni idea de cuántas terminaron en una agenda real. Operas a ciegas sobre tu propio networking.",
  },
  {
    title: "Cada cambio de puesto o teléfono significa reimprimir todo.",
    detail:
      "Un ascenso, una mudanza o un nuevo logo convierten tu caja de tarjetas en residuo. Pagas por estatus caducado en lugar de estatus actualizado.",
  },
];

export function Problem() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="problema"
      ref={ref}
      className="relative py-28 lg:py-36 bg-graphite overflow-hidden"
    >
      {/* Patrón dodecaédrico al 10% */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'><g fill='none' stroke='%23B87333' stroke-width='0.4'><polygon points='90,15 145,55 130,125 50,125 35,55'/><polygon points='90,15 145,55 90,80 35,55'/><polygon points='35,55 90,80 50,125'/><polygon points='145,55 90,80 130,125'/></g></svg>\")",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
          {/* ── Izquierda: título + intro + imagen ── */}
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-6">
              <span className="mono-tag">02 · El Dolor</span>
            </div>
            <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
              <MaskReveal>Tu tarjeta actual dice</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="text-platinum/40">mucho de ti.</span>
              </MaskReveal>
              <MaskReveal delay={0.2}>
                Y no siempre lo que quieres.
              </MaskReveal>
            </h2>

            <Reveal delay={0.3} className="mt-8">
              <p className="text-lg text-platinum/65 leading-relaxed max-w-[480px]">
                Si vendes servicios de alto valor, presentarte con una tarjeta
                genérica o pidiendo el WhatsApp a mano te está restando puntos
                antes de hablar de lo que realmente sabes hacer.
              </p>
            </Reveal>

            <Reveal delay={0.4} className="mt-10">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.06]">
                {/* Escena: mesa con tarjetas desordenadas + móvil apagado */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #1A1A24 0%, #15151F 50%, #0A0A0F 100%)",
                  }}
                />
                {/* Tarjetas de papel dispersas (simuladas en CSS) */}
                {[
                  { x: "10%", y: "55%", r: -18, o: 0.55 },
                  { x: "30%", y: "45%", r: 8, o: 0.65 },
                  { x: "55%", y: "60%", r: -5, o: 0.45 },
                  { x: "75%", y: "50%", r: 22, o: 0.5 },
                  { x: "45%", y: "70%", r: 12, o: 0.4 },
                ].map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: c.o, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                    style={{
                      position: "absolute",
                      left: c.x,
                      top: c.y,
                      width: "16%",
                      aspectRatio: "9/5",
                      background:
                        "linear-gradient(135deg, rgba(229,228,226,0.7), rgba(229,228,226,0.45))",
                      transform: `rotate(${c.r}deg)`,
                      borderRadius: "4px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                    }}
                  >
                    <div className="h-full p-2 flex flex-col gap-1">
                      <div className="h-1 bg-platinum/40 w-3/4 rounded-sm" />
                      <div className="h-0.5 bg-platinum/30 w-1/2 rounded-sm mt-1" />
                      <div className="h-0.5 bg-platinum/30 w-2/3 rounded-sm" />
                    </div>
                  </motion.div>
                ))}
                {/* Móvil apagado */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="absolute right-8 bottom-6 w-[18%] aspect-[9/19] rounded-[12px] bg-obsidian border border-white/10"
                >
                  <div className="absolute inset-1 rounded-[8px] bg-obsidian" />
                </motion.div>
                {/* Tinte cálido */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(184,115,51,0.08), transparent 60%)",
                  }}
                />
              </div>
            </Reveal>
          </div>

          {/* ── Derecha: bullets ── */}
          <div className="space-y-px">
            {bullets.map((b, i) => (
              <Reveal key={i} delay={i * 0.08} as="div">
                <div className="group relative py-8 lg:py-10 border-t border-white/[0.06] last:border-b transition-colors hover:border-copper/30">
                  <div className="grid grid-cols-[auto_1fr] gap-6">
                    <div className="font-mono-lux text-xs text-copper/70 pt-1">
                      0{i + 1}
                    </div>
                    <div>
                      <h3 className="font-display text-xl lg:text-2xl font-medium text-platinum tracking-tight">
                        {b.title}
                      </h3>
                      <p className="mt-3 text-platinum/55 leading-relaxed max-w-[520px]">
                        {b.detail}
                      </p>
                    </div>
                  </div>
                  {/* Línea cobre en hover */}
                  <div className="absolute left-0 top-0 h-px w-0 bg-copper transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
