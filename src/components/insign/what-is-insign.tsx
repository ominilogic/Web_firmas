"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Wallet, MessageCircle, RefreshCw } from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";

const features = [
  {
    icon: Smartphone,
    label: "Se abre desde tu móvil",
    detail: "Un toque NFC o un escaneo QR y la insignia se despliega en menos de 2 segundos. Sin app, sin fricción, sin bajar nada.",
  },
  {
    icon: Wallet,
    label: "Se guarda en Apple y Google Wallet",
    detail: "Tu contacto te añade al Wallet en un gesto. A partir de ahí vives en su teléfono, no en un cajón.",
  },
  {
    icon: MessageCircle,
    label: "Se comparte por WhatsApp",
    detail: "Si el contexto pide un mensaje, lo envías desde la propia insignia con tu presentación ya hecha.",
  },
  {
    icon: RefreshCw,
    label: "Se actualiza sin volver a imprimir",
    detail: "Cambiaste de puesto, de teléfono o de logo. Tu insignia se actualiza desde la nube y todos tus contactos lo ven al instante.",
  },
];

export function WhatIsInsign() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const phoneRef = useRef<HTMLDivElement>(null);

  // Parallax sutil 0.5x
  const { scrollYProgress } = useScroll({
    target: phoneRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="insign"
      ref={ref}
      className="relative py-28 lg:py-40 overflow-hidden cursor-aware"
    >
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[820px]">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">03 · Qué es INSIGN</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>No es una tarjeta digital.</MaskReveal>
            <MaskReveal delay={0.1}>
              Es una{" "}
              <span className="text-copper-gradient">insignia ejecutiva.</span>
            </MaskReveal>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg lg:text-xl text-platinum/65 leading-relaxed max-w-[640px]">
              INSIGN es una micro-experiencia digital que condensa tu marca, tus
              datos clave y tus acciones en una escena impecable que se abre, se
              guarda y se recuerda en segundos.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-24 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center">
          {/* ── Izquierda: mockup glassmorphism con parallax ── */}
          <div ref={phoneRef} className="relative">
            <motion.div
              style={{ y }}
              className="relative mx-auto w-full max-w-[400px]"
            >
              <div className="glass-card rounded-3xl p-8 lg:p-10 relative">
                {/* Glow interno */}
                <div className="absolute -inset-4 -z-10 bg-copper/10 blur-[60px] rounded-full" />

                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-copper glow-copper" />
                    <span className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/50">
                      Insignia · v6.0
                    </span>
                  </div>
                  <span className="font-mono-lux text-[10px] text-copper/60">
                    #JC-2026
                  </span>
                </div>

                {/* Avatar editorial */}
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(184,115,51,0.4) 0%, rgba(21,21,31,1) 65%, rgba(10,10,15,1) 100%)",
                    }}
                  />
                  <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-50">
                    <defs>
                      <radialGradient id="silh2" cx="50%" cy="35%">
                        <stop offset="0%" stopColor="#E5E4E2" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#E5E4E2" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle cx="100" cy="70" r="32" fill="url(#silh2)" />
                    <ellipse cx="100" cy="180" rx="70" ry="50" fill="url(#silh2)" />
                  </svg>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-graphite border border-copper/40 grid place-items-center">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                  </div>
                </div>

                <div className="text-center">
                  <div className="font-display text-2xl font-semibold tracking-tight text-platinum">
                    J. Carlos Méndez
                  </div>
                  <div className="text-sm text-platinum/55 mt-1">
                    Arquitecto de Reestructuraciones
                  </div>
                  <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full border border-copper/25 bg-copper/5">
                    <span className="font-mono-lux text-[9px] uppercase tracking-wider text-copper-bright">
                      Aceptando mandatos Q3
                    </span>
                  </div>
                </div>

                <div className="divider-copper my-6" />

                <div className="grid grid-cols-3 gap-3">
                  {["Forbes", "Harvard", "TechCrunch"].map((c) => (
                    <div
                      key={c}
                      className="text-center font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40"
                    >
                      {c}
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2">
                  <button className="w-full py-3 rounded-xl bg-gradient-to-r from-copper/20 to-graphite border border-copper/40 text-platinum text-sm font-display font-medium flex items-center justify-center gap-2">
                    <Wallet size={15} /> Guardar en Wallet
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Derecha: 4 bullets ── */}
          <div className="space-y-2">
            {features.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.1}>
                <div className="group flex gap-5 p-5 rounded-2xl hover:bg-graphite/50 transition-colors duration-500 border border-transparent hover:border-white/[0.05]">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-graphite border border-copper/20 grid place-items-center group-hover:border-copper/40 group-hover:bg-copper/5 transition-colors">
                    <f.icon size={20} className="text-copper" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg lg:text-xl font-medium text-platinum tracking-tight">
                      {f.label}
                    </h3>
                    <p className="mt-1.5 text-platinum/55 leading-relaxed">
                      {f.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
