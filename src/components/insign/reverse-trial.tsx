"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Wallet,
  CalendarClock,
  ShieldAlert,
  TrendingUp,
  Mic,
  MessageSquare,
  Bell,
  RefreshCw,
  Zap,
  Lock,
} from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";

const proMetrics = [
  { icon: Wallet, label: "Guardados en Wallet", value: "398", trend: "+12 esta semana", highlight: true },
  { icon: MessageSquare, label: "Solicitudes de Briefing", value: "23", trend: "+4 hoy" },
  { icon: TrendingUp, label: "Aperturas en Modo Briefing", value: "147", trend: "+18% vs Q1" },
];

const basicLoss = [
  { icon: Lock, label: "Modo Briefing", desc: "Oculto. El formulario de solicitud de audiencia se desactiva." },
  { icon: TrendingUp, label: "Analíticas de Presencia", desc: "Sin métricas. No sabes quién te guardó ni quién te abrió." },
  { icon: Mic, label: "Audio Ambiental", desc: "Desactivado. La insignia pierde su dimensión sensorial." },
  { icon: ShieldAlert, label: "Marca de agua", desc: "Aparece sutil: 'Emitida en Plan Basic' bajo tu nombre." },
];

export function ReverseTrial() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="reverse-trial"
      ref={ref}
      className="relative py-28 lg:py-40 bg-graphite overflow-hidden"
    >
      {/* Glow ambiental */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-copper/6 blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-copper/8 blur-[120px]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-[860px] mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">Reverse Trial · La Consola</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance">
            <MaskReveal>Catorce días de poder absoluto.</MaskReveal>
            <MaskReveal delay={0.1}>
              Después, <span className="text-copper-gradient">no podrás volver</span>
            </MaskReveal>
            <MaskReveal delay={0.2}>a la vida sin insignia.</MaskReveal>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg text-platinum/65 leading-relaxed max-w-[680px]">
              El día 0 recibes tu INSIGN en modo PRO gratis. El día 14, Stripe
              intenta cobrar la suscripción. Si no sigue, tu cuenta se degrada a
              BASIC — la insignia sigue activa, pero pierde lo que la hacía
              irrenunciable. La aversión a la pérdida cierra la venta.
            </p>
          </Reveal>
        </div>

        {/* Dashboard PRO preview */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-white/[0.08] bg-obsidian overflow-hidden">
            {/* Top bar del dashboard */}
            <div className="flex items-center justify-between px-6 lg:px-8 py-4 border-b border-white/[0.06] bg-graphite/40">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <div className="hidden sm:block ml-4 font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35">
                  app.insign.co / dashboard
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/30 bg-copper/5">
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright">
                  PRO · Renueva en 42 días
                </span>
              </div>
            </div>

            <div className="p-6 lg:p-8 grid lg:grid-cols-[1fr_1.4fr] gap-6">
              {/* Módulo 1: Estatus + acciones */}
              <div className="space-y-4">
                <div className="card-graphite p-6">
                  <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-3">
                    / Estatus de cuenta
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-copper/30 to-graphite border border-copper/40 grid place-items-center">
                      <Zap size={16} className="text-copper" />
                    </div>
                    <div>
                      <div className="font-display text-2xl font-semibold text-platinum">
                        Plan PRO
                      </div>
                      <div className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40">
                        Activo · Renueva 14-Ago-2026
                      </div>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-graphite-soft overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "68%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-copper-bright to-copper"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2 font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40">
                    <span>Día 1 / 14</span>
                    <span>Reverse trial activo</span>
                  </div>
                </div>

                <div className="card-graphite p-6">
                  <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-3">
                    / Gestor de Wallet
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-12 rounded-md bg-gradient-to-br from-copper/30 to-obsidian border border-copper/40 grid place-items-center perspective-1000">
                      <div className="w-6 h-6 rounded-sm bg-copper/30 border border-copper/50" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-copper glow-copper" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-display font-medium text-platinum">
                        Pase · v3
                      </div>
                      <div className="font-mono-lux text-[10px] text-platinum/40 mt-0.5">
                        Emitido 12-Jun · 398 guardados
                      </div>
                    </div>
                  </div>
                  <button className="mt-4 w-full py-2.5 rounded-lg border border-copper/30 bg-copper/5 text-copper font-mono-lux text-[10px] uppercase tracking-wider hover:bg-copper/15 transition-colors flex items-center justify-center gap-2">
                    <RefreshCw size={12} /> Emitir nuevo pase
                  </button>
                </div>

                <div className="card-graphite p-6">
                  <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-3">
                    / Integraciones CRM
                  </div>
                  {[
                    { name: "HubSpot", on: true },
                    { name: "Salesforce", on: false },
                    { name: "Webhook custom", on: true },
                  ].map((it) => (
                    <div key={it.name} className="flex items-center justify-between py-2">
                      <span className="text-sm text-platinum/70">{it.name}</span>
                      <div
                        className={`relative w-9 h-5 rounded-full transition-colors ${
                          it.on ? "bg-copper/40" : "bg-graphite-soft"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${
                            it.on
                              ? "left-4 bg-copper glow-copper"
                              : "left-0.5 bg-platinum/40"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Módulo 2: Analíticas de Presencia */}
              <div className="space-y-4">
                <div className="card-graphite p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-1">
                        / Analíticas de Presencia
                      </div>
                      <h3 className="font-display text-xl font-medium text-platinum">
                        Lo que de verdad importa
                      </h3>
                    </div>
                    <Bell size={16} className="text-copper/50" />
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {proMetrics.map((m, i) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                        className={`p-4 rounded-xl border ${
                          m.highlight
                            ? "border-copper/40 bg-copper/5 glow-copper"
                            : "border-white/[0.05] bg-graphite/40"
                        }`}
                      >
                        <m.icon
                          size={16}
                          className={m.highlight ? "text-copper" : "text-platinum/50"}
                          strokeWidth={1.5}
                        />
                        <div className="font-display text-2xl lg:text-3xl font-semibold text-platinum mt-3">
                          {m.value}
                        </div>
                        <div className="font-mono-lux text-[9px] uppercase tracking-wider text-platinum/40 mt-1 leading-tight">
                          {m.label}
                        </div>
                        <div className="font-mono-lux text-[9px] uppercase tracking-wider text-copper/60 mt-2">
                          {m.trend}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mini gráfico de barras */}
                  <div className="pt-4 border-t border-white/[0.04]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40">
                        Guardados por semana · 12s
                      </span>
                      <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper">
                        +218% YTD
                      </span>
                    </div>
                    <div className="flex items-end gap-1.5 h-20">
                      {[35, 48, 42, 60, 55, 72, 68, 80, 76, 92, 88, 100].map(
                        (h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.6,
                              delay: 0.4 + i * 0.05,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex-1 rounded-t bg-gradient-to-t from-copper-deep/40 via-copper/60 to-copper-bright"
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="card-graphite p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-copper/15 border border-copper/30 grid place-items-center">
                      <CalendarClock size={14} className="text-copper" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-medium text-platinum">
                        Briefings solicitados · 7 días
                      </div>
                      <div className="font-mono-lux text-[10px] text-platinum/40">
                        4 nuevos · 2 confirmados · 1 pendiente
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {[
                      ["Martes 10:30", "M&A · Cross-border", "Confirmado"],
                      ["Miércoles 16:00", "Real Estate · Marbella", "Pendiente"],
                    ].map(([time, title, status]) => (
                      <div
                        key={time}
                        className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-graphite-soft/50 border border-white/[0.03]"
                      >
                        <div>
                          <div className="text-sm text-platinum/80">{title}</div>
                          <div className="font-mono-lux text-[10px] text-platinum/40">
                            {time}
                          </div>
                        </div>
                        <span
                          className={`font-mono-lux text-[9px] uppercase tracking-wider px-2 py-1 rounded ${
                            status === "Confirmado"
                              ? "bg-copper/10 text-copper border border-copper/30"
                              : "bg-white/[0.04] text-platinum/50 border border-white/[0.06]"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* El Castigo BASIC */}
        <div className="mt-16 lg:mt-20">
          <Reveal>
            <div className="text-center max-w-[640px] mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 mb-4">
                <ShieldAlert size={12} className="text-red-400/80" />
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-red-400/80">
                  El castigo · Día 15 sin pago
                </span>
              </div>
              <h3 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-balance">
                La insignia no se borra.{" "}
                <span className="text-platinum/40">
                  Solo pierde lo que la hacía tuya.
                </span>
              </h3>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {basicLoss.map((l, i) => (
              <Reveal key={l.label} delay={i * 0.08}>
                <div className="card-graphite p-6 h-full opacity-70 hover:opacity-100 transition-opacity duration-500 border-red-500/10">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-red-500/5 border border-red-500/15 grid place-items-center">
                      <l.icon size={16} className="text-red-400/70" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono-lux text-[10px] uppercase tracking-widest text-red-400/50">
                      Perdido
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-medium text-platinum mb-2">
                    {l.label}
                  </h4>
                  <p className="text-sm text-platinum/50 leading-relaxed">
                    {l.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10 text-center">
              <p className="font-mono-lux text-[11px] uppercase tracking-widest text-platinum/40">
                La aversión a la pérdida cierra la venta. No promocionamos PRO —
                solo dejamos que eches de menos lo que tenías.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
