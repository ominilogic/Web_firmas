"use client";

import { SpotlightCard } from "./spotlight-card";
import { Reveal, MaskReveal } from "./reveal";
import { Sparkles, Zap, Search, TrendingDown } from "lucide-react";
import { MagneticButton } from "./magnetic-button";

const benefits = [
  {
    icon: Sparkles,
    title: "Tu imagen se siente a la altura.",
    body: "Tus contactos perciben coherencia entre lo que dices que haces y cómo te presentas. La primera impresión deja de ser un punto ciego y se vuelve una ventaja controlada.",
    span: "lg:col-span-1",
  },
  {
    icon: Zap,
    title: "Tu networking fluye sin fricción.",
    body: "Muestras tu insignia, escanean, te guardan y sigues con la conversación. Cero dictados de número, cero aplicaciones que instalar, cero momentos incómodos.",
    span: "lg:col-span-1",
  },
  {
    icon: Search,
    title: "Te encuentran después, no solo ese día.",
    body: "Al guardarte en Wallet, tu contacto te ubica con dos toques, sin buscar tarjetas perdidas en el fondo de un cajón. Tu estatus perdura en el sitio donde más miran: su pantalla.",
    span: "lg:col-span-1",
  },
  {
    icon: TrendingDown,
    title: "Dejas de tirar dinero en reimpresiones.",
    body: "Cambias puesto o logo y tu insignia se actualiza desde la nube. Lo que antes eran cajas de cartón obsoletas se convierte en un enlace que vive y se mantiene al día.",
    span: "lg:col-span-1",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="relative py-28 lg:py-40 overflow-hidden cursor-aware">
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-[760px] mb-16 lg:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">04 · Beneficios</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>Lo que cambia cuando</MaskReveal>
            <MaskReveal delay={0.1}>
              entregas una <span className="text-copper-gradient">insignia</span>,
            </MaskReveal>
            <MaskReveal delay={0.2}>no un cartón.</MaskReveal>
          </h2>
        </div>

        {/* Bento Grid 2x2 con efecto spotlight */}
        <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
          {benefits.map((b, i) => (
            <SpotlightCard key={b.title} index={i} className={b.span}>
              <div className="flex items-start gap-5 mb-6">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-copper/10 border border-copper/25 grid place-items-center">
                  <b.icon size={20} className="text-copper" strokeWidth={1.5} />
                </div>
                <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35 pt-3">
                  0{i + 1} / 04
                </div>
              </div>

              <h3 className="font-display text-2xl lg:text-3xl font-medium text-platinum tracking-tight leading-tight mb-4">
                {b.title}
              </h3>
              <p className="text-platinum/55 leading-relaxed">{b.body}</p>

              {/* Detalle cobre en hover */}
              <div className="mt-6 pt-6 border-t border-white/[0.04] flex items-center justify-between">
                <span className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/30">
                  Insight
                </span>
                <span className="text-copper/50 text-xs font-mono-lux group-hover:text-copper transition-colors">
                  INSIGN · PRO
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 lg:mt-12 rounded-3xl border border-copper/25 bg-copper/5 px-6 py-6 lg:px-8 lg:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/70 mb-2">
                Prueba guiada · Sin tarjeta de crédito
              </p>
              <h3 className="font-display text-2xl lg:text-3xl font-medium text-platinum tracking-tight">
                Si ya lo ves claro, no necesitas terminar toda la página.
              </h3>
              <p className="mt-2 text-platinum/60 leading-relaxed max-w-[680px]">
                El concierge recopila tu perfil en menos de 90 segundos y el
                estudio prepara tu primera insignia en menos de 24 horas.
              </p>
            </div>
            <MagneticButton href="#concierge" variant="primary" className="shrink-0">
              Crear mi insignia de prueba
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
