"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Navbar } from "@/components/insign/navbar";
import { Footer } from "@/components/insign/footer";
import { MagneticButton } from "@/components/insign/magnetic-button";
import { MaskReveal } from "@/components/insign/reveal";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex flex-col mesh-gradient-animated">
      <Navbar />
      <div className="flex-1 relative flex items-center justify-center pt-32 pb-20 px-6">
        {/* Glow ambiental */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-copper/8 blur-[140px]" />
        </div>

        {/* Patrón dodecaédrico */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'><g fill='none' stroke='%23B87333' stroke-width='0.4'><polygon points='90,15 145,55 130,125 50,125 35,55'/><polygon points='90,15 145,55 90,80 35,55'/><polygon points='35,55 90,80 50,125'/><polygon points='145,55 90,80 130,125'/></g></svg>\")",
          }}
        />

        <div className="relative z-10 max-w-[820px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/30 bg-copper/5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
            <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright">
              Error 404 · Insignia no encontrada
            </span>
          </motion.div>

          {/* Número 404 editorial con stroke */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="font-display font-semibold text-[12rem] sm:text-[16rem] lg:text-[20rem] leading-[0.85] tracking-[-0.05em] text-stroke-copper mb-6"
          >
            404
          </motion.h1>

          <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight text-balance mb-6 kinetic-display">
            <MaskReveal>Esta insignia no existe.</MaskReveal>
            <MaskReveal delay={0.1}>
              <span className="text-platinum/40">O aún no fue emitida.</span>
            </MaskReveal>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="text-lg text-platinum/65 leading-relaxed max-w-[560px] mx-auto mb-10"
          >
            El enlace que seguiste apunta a un perfil que no está activo, fue
            retirado, o simplemente nunca existió. Si crees que deberíamos
            emitir esta insignia, háznoslo saber.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton href="/" variant="primary">
              <Home size={16} /> Volver al inicio
            </MagneticButton>
            <MagneticButton href="/#concierge" variant="secondary">
              <Search size={16} /> Solicitar audiencia
            </MagneticButton>
          </motion.div>

          {/* Sello criptográfico */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex items-center justify-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-copper/60" />
            <span className="font-mono-lux text-[9px] uppercase tracking-[0.25em] text-platinum/30">
              0x404 · Nexus Themis · Insignia no verificada
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-copper/60" />
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
