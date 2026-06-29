"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Wallet, MessageCircle, ShieldCheck } from "lucide-react";
import { MagneticButton } from "./magnetic-button";
import { MaskReveal } from "./reveal";
import { Counter } from "./counter";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(heroRef, { once: true, margin: "-100px" });

  // Parallax sutil del mockup del teléfono
  const { scrollYProgress } = useScroll({
    target: phoneRef,
    offset: ["start end", "end start"],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [4, -4]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-screen pt-28 lg:pt-32 pb-20 overflow-hidden mesh-gradient-animated cursor-aware"
    >
      {/* Glow ambiental */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-copper/8 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-copper/6 blur-[120px]" />
      </div>

      {/* Patrón dodecaédrico sutil */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'><g fill='none' stroke='%23B87333' stroke-width='0.4'><polygon points='90,15 145,55 130,125 50,125 35,55'/><polygon points='90,15 145,55 90,80 35,55'/><polygon points='35,55 90,80 50,125'/><polygon points='145,55 90,80 130,125'/></g></svg>\")",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 z-10">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          {/* ── Columna izquierda: copy ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="mono-tag">Dossier · Edición 2026</span>
              <span className="text-platinum/30 text-xs font-mono-lux">/</span>
              <span className="text-xs font-mono-lux text-platinum/40 uppercase tracking-widest">
                Insignia Ejecutiva
              </span>
            </motion.div>

            <h1 className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[0.95] tracking-[-0.03em] text-balance">
              <MaskReveal delay={0.1}>Tu presencia no</MaskReveal>
              <MaskReveal delay={0.2}>
                se imprime.{" "}
                <span className="text-copper-gradient">Se activa.</span>
              </MaskReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="mt-8 text-lg lg:text-xl text-platinum/70 leading-relaxed max-w-[560px] text-pretty"
            >
              INSIGN convierte tu tarjeta de presentación en una{" "}
              <span className="text-platinum">insignia ejecutiva</span>: una
              micro-experiencia digital lista para Wallet y WhatsApp que hace que
              cada contacto te recuerde y te encuentre en segundos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#concierge" variant="primary">
                Quiero mi insignia de prueba
              </MagneticButton>
              <MagneticButton href="#flujo" variant="secondary">
                Ver cómo funciona
              </MagneticButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-6 text-sm font-mono-lux text-platinum/40"
            >
              Sin tarjeta de crédito · Prueba guiada de 14 días con servicio de
              guante blanco
            </motion.p>

            {/* Métricas de prueba social en el hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
              className="mt-14 grid grid-cols-3 gap-6 lg:gap-10 max-w-[560px]"
            >
              {[
                { v: 412, l: "Ejecutivos activos", prefix: "", suffix: "" },
                { v: 98, l: "Guardados en Wallet", prefix: "", suffix: "%" },
                { v: 90, l: "Para activarla", prefix: "<", suffix: "s" },
              ].map((m) => (
                <div key={m.l}>
                  <div className="font-display text-3xl lg:text-4xl font-semibold text-platinum editorial-number">
                    <Counter value={m.v} prefix={m.prefix} suffix={m.suffix} />
                  </div>
                  <div className="text-xs font-mono-lux uppercase tracking-wider text-platinum/45 mt-1">
                    {m.l}
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.05 }}
              className="mt-4 text-[11px] font-mono-lux uppercase tracking-widest text-platinum/35"
            >
              Datos de pilotos INSIGN 2026 · Activaciones concierge verificadas
            </motion.p>
          </div>

          {/* ── Columna derecha: mockup del teléfono con la insignia ── */}
          <div ref={phoneRef} className="relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              style={{ y: phoneY, rotate: phoneRotate }}
              className="relative"
            >
              {/* Marco del teléfono */}
              <div className="relative w-[300px] sm:w-[340px] aspect-[9/19] rounded-[44px] bg-graphite border border-white/[0.08] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
                <div className="absolute inset-3 rounded-[34px] overflow-hidden bg-obsidian">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-graphite rounded-b-2xl z-20" />

                  {/* Contenido: insignia */}
                  <div className="relative h-full flex flex-col p-6 pt-12">
                    {/* Top metadata */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-md border border-copper/40 grid place-items-center">
                          <span className="font-display font-semibold text-copper text-sm">I</span>
                        </div>
                        <span className="font-mono-lux text-[10px] text-platinum/50 uppercase tracking-wider">
                          Insignia Activa
                        </span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-copper glow-copper" />
                    </div>

                    {/* Foto + status */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="relative mx-auto mb-4"
                    >
                      <div className="w-32 h-32 rounded-2xl overflow-hidden border border-copper/30 relative">
                        <div
                          className="absolute inset-0 bg-gradient-to-br from-copper/30 via-graphite to-obsidian"
                          style={{
                            backgroundImage:
                              "linear-gradient(135deg, rgba(184,115,51,0.4) 0%, rgba(21,21,31,1) 60%, rgba(10,10,15,1) 100%)",
                          }}
                        />
                        {/* Silueta editorial */}
                        <svg
                          viewBox="0 0 200 200"
                          className="absolute inset-0 w-full h-full opacity-40"
                        >
                          <defs>
                            <radialGradient id="silh" cx="50%" cy="35%">
                              <stop offset="0%" stopColor="#E5E4E2" stopOpacity="0.6" />
                              <stop offset="100%" stopColor="#E5E4E2" stopOpacity="0" />
                            </radialGradient>
                          </defs>
                          <circle cx="100" cy="70" r="32" fill="url(#silh)" />
                          <ellipse cx="100" cy="180" rx="70" ry="50" fill="url(#silh)" />
                        </svg>
                      </div>
                    </motion.div>

                    {/* Nombre y cargo */}
                    <div className="text-center mb-5">
                      <div className="font-display text-xl font-semibold text-platinum tracking-tight">
                        J. Carlos Méndez
                      </div>
                      <div className="text-xs text-platinum/55 mt-1">
                        Arquitecto de Reestructuraciones
                      </div>
                    </div>

                    {/* Status badge */}
                    <div className="mx-auto mb-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/30 bg-copper/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                      <span className="font-mono-lux text-[9px] uppercase tracking-wider text-copper-bright">
                        Aceptando mandatos Q3
                      </span>
                    </div>

                    {/* CTAs */}
                    <div className="space-y-2 mt-auto">
                      <button className="w-full py-3 rounded-xl bg-gradient-to-r from-copper/20 to-graphite border border-copper/40 text-platinum text-sm font-display font-medium flex items-center justify-center gap-2">
                        <Wallet size={15} /> Guardar en Wallet
                      </button>
                      <button className="w-full py-3 rounded-xl border border-white/[0.08] bg-graphite/50 text-platinum/85 text-sm font-display font-medium flex items-center justify-center gap-2">
                        <MessageCircle size={15} /> Iniciar conversación
                      </button>
                    </div>

                    {/* Sello */}
                    <div className="flex items-center justify-center gap-1.5 mt-4 pt-4 border-t border-white/[0.06]">
                      <ShieldCheck size={11} className="text-copper/60" />
                      <span className="font-mono-lux text-[9px] text-platinum/40 uppercase tracking-wider">
                        Verificada · Nexus Themis
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Halo detrás */}
              <div className="absolute -inset-10 -z-10 bg-copper/8 blur-[80px] rounded-full" />
            </motion.div>

            {/* Card flotante de "guardado en wallet" */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
              className="absolute -left-4 lg:-left-12 bottom-12 glass-card rounded-2xl p-4 max-w-[200px] hidden sm:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-copper/15 border border-copper/30 grid place-items-center">
                  <Wallet size={14} className="text-copper" />
                </div>
                <div>
                  <div className="text-xs font-display font-medium text-platinum">Guardado en Wallet</div>
                  <div className="text-[10px] font-mono-lux text-platinum/40">Hace 3 segundos</div>
                </div>
              </div>
              <div className="text-[11px] text-platinum/55 leading-snug">
                Tu contacto te encuentra con dos toques, sin buscar tarjetas perdidas.
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hairline glow divisor */}
        <div className="hairline-glow mt-20 max-w-[800px] mx-auto" />

        {/* Indicador de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        >
          <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
            Continuar
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} className="text-copper" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
