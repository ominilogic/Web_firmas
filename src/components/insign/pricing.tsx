"use client";

import { useMemo, useState } from "react";
import { Reveal, MaskReveal } from "./reveal";
import { Check, X } from "lucide-react";

const leftColumn = [
  "Caja de 1.000 tarjetas impresas en papel de lujo",
  "Datos congelados en el momento de la impresión",
  "Reparto manual, foto borrosa o cajón olvidado",
  "Reimpresión completa ante cualquier cambio",
  "Sin trazabilidad: no sabes quién te guardó",
  "Coste recurrente cada 6–12 meses",
];

const rightColumn = [
  "Una insignia ejecutiva activa para siempre",
  "Datos vivos: actualizables desde la nube en segundos",
  "Guardado en Apple y Google Wallet de tu contacto",
  "Cambias de puesto o logo sin reimprimir nada",
  "Métricas reales: guardados, aperturas, solicitudes",
  "Pago único o suscripción, sin sorpresas ni setup",
];

export function Pricing() {
  const [boxes, setBoxes] = useState(1);
  const paperCost = boxes * 480;
  const annualCost = 390;
  const yearlySavings = useMemo(() => Math.max(paperCost - annualCost, 0), [paperCost]);

  return (
    <section
      id="inversion"
      className="relative py-28 lg:py-40 bg-graphite overflow-hidden cursor-aware noise-texture"
    >
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[760px] mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">07 · Inversión</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>Menos que lo que ya gastas</MaskReveal>
            <MaskReveal delay={0.1}>
              en <span className="text-copper-gradient">tarjetas de papel</span> de lujo.
            </MaskReveal>
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg text-platinum/65 leading-relaxed max-w-[640px]">
              El costo anual es similar a lo que ya pagas por un millar de
              tarjetas de papel de lujo, pero con actualización constante y
              presencia real en los teléfonos de tu gente.
            </p>
          </Reveal>
        </div>

        {/* Comparativa A vs B */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Lado A: tarjetas físicas (opacidad 50%) */}
          <Reveal>
            <div className="relative h-full p-8 lg:p-10 rounded-2xl border border-white/[0.06] bg-obsidian/40 opacity-60 hover:opacity-75 transition-opacity duration-700">
              <div className="absolute top-6 right-6 font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                Estado actual
              </div>
              <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-3">
                / Opción A
              </div>
              <h3 className="font-display text-3xl font-medium text-platinum/70 mb-2">
                Caja de papel
              </h3>
              <div className="font-display text-4xl font-semibold text-platinum/60 mb-8">
                $480 <span className="text-base font-mono-lux text-platinum/40">/ año</span>
              </div>

              <div className="space-y-3">
                {leftColumn.map((l) => (
                  <div key={l} className="flex items-start gap-3">
                    <span className="shrink-0 w-5 h-5 rounded-full border border-platinum/20 grid place-items-center mt-0.5">
                      <X size={12} className="text-platinum/40" />
                    </span>
                    <span className="text-platinum/55">{l}</span>
                  </div>
                ))}
              </div>

              {/* Mockup de tarjetas dispersas */}
              <div className="mt-10 pt-8 border-t border-white/[0.05]">
                <div className="flex gap-2 flex-wrap">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-20 h-12 rounded bg-platinum/10 border border-platinum/5"
                      style={{ transform: `rotate(${(i - 2) * 5}deg)` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Lado B: INSIGN (100%, brillante) */}
          <Reveal delay={0.15}>
            <div className="relative h-full p-8 lg:p-10 rounded-2xl border border-copper/40 bg-gradient-to-br from-copper/10 via-graphite to-obsidian glow-copper overflow-hidden">
              <div className="absolute top-6 right-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-copper/15 border border-copper/30">
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                <span className="font-mono-lux text-[9px] uppercase tracking-widest text-copper-bright">
                  Recomendado
                </span>
              </div>

              <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper mb-3">
                / Opción B
              </div>
              <h3 className="font-display text-3xl font-medium text-platinum mb-2">
                INSIGN · Insignia
              </h3>
              <div className="font-display text-4xl font-semibold text-platinum mb-2">
                $390 <span className="text-base font-mono-lux text-platinum/50">/ año</span>
              </div>
              <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/70 mb-8">
                o $39 / mes · sin setup oculto
              </div>

              <div className="space-y-3">
                {rightColumn.map((r) => (
                  <div key={r} className="flex items-start gap-3">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-copper/20 border border-copper/40 grid place-items-center mt-0.5">
                      <Check size={12} className="text-copper" />
                    </span>
                    <span className="text-platinum/85">{r}</span>
                  </div>
                ))}
              </div>

              {/* Mockup insignia brillante */}
              <div className="mt-10 pt-8 border-t border-copper/15">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-20 rounded-lg bg-gradient-to-br from-copper/30 to-obsidian border border-copper/40 grid place-items-center">
                    <div className="w-6 h-6 rounded-md bg-copper/30 border border-copper/50" />
                  </div>
                  <div className="flex-1">
                    <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/70">
                      Insignia activa
                    </div>
                    <div className="text-platinum text-sm font-display font-medium mt-1">
                      +398 guardados en Wallet
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Planes row */}
        <Reveal delay={0.2}>
          <div className="mt-12 grid sm:grid-cols-3 gap-4 lg:gap-6">
            {[
              {
                t: "Plan mensual",
                d: "Para probar con calma. Sin permanencia.",
                p: "$39/mes",
              },
              {
                t: "Plan anual",
                d: "Para quienes saben que esto ya es parte de su marca.",
                p: "$390/año",
                highlight: true,
              },
              {
                t: "Equipos",
                d: "Para firmas con varios ejecutivos. Concierge dedicado.",
                p: "Hablemos",
              },
            ].map((p) => (
              <div
                key={p.t}
                className={`p-6 rounded-2xl border transition-colors ${
                  p.highlight
                    ? "border-copper/40 bg-copper/5"
                    : "border-white/[0.06] bg-graphite/50 hover:border-white/[0.12]"
                }`}
              >
                <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/70 mb-2">
                  {p.t}
                </div>
                <div className="font-display text-2xl font-semibold text-platinum mb-2">
                  {p.p}
                </div>
                <p className="text-sm text-platinum/55 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8 rounded-3xl border border-white/[0.08] bg-obsidian/35 p-6 lg:p-8">
            <div className="grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:items-center">
              <div>
                <p className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/70 mb-3">
                  Calculadora rápida
                </p>
                <h3 className="font-display text-2xl lg:text-3xl font-medium text-platinum tracking-tight">
                  Personaliza el ancla contra tu gasto real en papel.
                </h3>
                <p className="mt-3 text-platinum/60 leading-relaxed">
                  Ajusta cuántas cajas premium de 1.000 tarjetas imprimes al año.
                  La comparación usa el coste de referencia mostrado en esta sección.
                </p>
              </div>

              <div className="rounded-2xl border border-copper/25 bg-copper/5 p-5">
                <label
                  htmlFor="paper-boxes"
                  className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/45"
                >
                  Cajas premium al año
                </label>
                <div className="mt-4 flex items-center gap-4">
                  <input
                    id="paper-boxes"
                    type="range"
                    min={1}
                    max={6}
                    value={boxes}
                    onChange={(event) => setBoxes(Number(event.target.value))}
                    className="w-full accent-copper"
                  />
                  <span className="w-12 text-right font-display text-3xl font-semibold text-platinum editorial-number">
                    {boxes}
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/[0.06] bg-graphite/50 p-4">
                    <div className="font-mono-lux text-[9px] uppercase tracking-widest text-platinum/40">
                      Papel estimado
                    </div>
                    <div className="mt-2 font-display text-2xl font-semibold text-platinum">
                      ${paperCost}
                    </div>
                  </div>
                  <div className="rounded-xl border border-copper/30 bg-copper/10 p-4">
                    <div className="font-mono-lux text-[9px] uppercase tracking-widest text-copper/70">
                      Ahorro potencial
                    </div>
                    <div className="mt-2 font-display text-2xl font-semibold text-platinum">
                      ${yearlySavings}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
