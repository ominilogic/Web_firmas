"use client";

import { Reveal, MaskReveal } from "./reveal";
import { Counter } from "./counter";

const testimonials = [
  {
    quote:
      "La primera vez que mostré mi insignia, la reacción fue 'ok, esto ya es otro nivel'.",
    author: "Fundador B2B",
    role: "SaaS · Serie A",
  },
  {
    quote:
      "Reemplacé 200 tarjetas impresas por una insignia. Mis contactos me guardan en 5 segundos y me escriben esa misma semana.",
    author: "Directora Comercial",
    role: "Real Estate Premium",
  },
  {
    quote:
      "El modo briefing es brutal. Filtra a quien realmente quiere hablar conmigo antes de la primera llamada.",
    author: "Advisor",
    role: "M&A · Cross-border",
  },
  {
    quote:
      "Pasé de dictar mi WhatsApp en eventos a enseñar la insignia. La conversación no se rompe, fluye.",
    author: "Consultor",
    role: "Estrategia corporativa",
  },
  {
    quote:
      "Actualizar la insignia cuando cambié de cargo tomó 30 segundos. Mis 200 contactos lo vieron al instante.",
    author: "Partner",
    role: "Big Four",
  },
  {
    quote:
      "El sello 'Insignia Verificada · Nexus Themis' abre puertas que una tarjeta física jamás abrió.",
    author: "Inversor ángel",
    role: "Fintech LATAM",
  },
];

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="marquee-card w-[360px] sm:w-[420px] shrink-0 mx-3">
      <div className="card-graphite p-8 h-full group transition-transform duration-500 hover:scale-[1.03] hover:border-copper/30">
        <svg
          className="w-8 h-8 text-copper/40 mb-4"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <p className="text-platinum/90 leading-relaxed text-lg font-display font-medium tracking-tight">
          "{t.quote}"
        </p>
        <div className="mt-6 pt-6 border-t border-white/[0.05] flex items-center justify-between">
          <div>
            <div className="text-platinum font-medium">{t.author}</div>
            <div className="font-mono-lux text-[10px] uppercase tracking-wider text-platinum/40 mt-0.5">
              {t.role}
            </div>
          </div>
          <span className="font-mono-lux text-[10px] text-copper/50">VERIFICADO</span>
        </div>
      </div>
    </div>
  );
}

export function SocialProof() {
  // Duplicamos para loop infinito sin salto
  const doubled = [...testimonials, ...testimonials];

  return (
    <section
      id="prueba-social"
      className="relative py-28 lg:py-36 overflow-hidden"
    >
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 mb-16 lg:mb-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="mono-tag">06 · Prueba Social</span>
        </div>
        <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display max-w-[900px]">
          <MaskReveal>
            No eres el primero en probar
          </MaskReveal>
          <MaskReveal delay={0.1}>
            cómo se siente <span className="text-copper-gradient">presentarte así.</span>
          </MaskReveal>
        </h2>
      </div>

      {/* Marquee infinito */}
      <div className="marquee-container relative">
        {/* Fade laterales */}
        <div className="absolute left-0 top-0 bottom-0 w-32 lg:w-64 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 lg:w-64 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none" />

        <div className="marquee-track py-4">
          {doubled.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 mt-16 lg:mt-20">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
            {[
              { v: 412, l: "Ejecutivos activos", prefix: "", suffix: "", decimals: 0 },
              { v: 18, l: "Países", prefix: "", suffix: "", decimals: 0 },
              { v: 98, l: "Guardados en Wallet", prefix: "", suffix: "%", decimals: 0 },
              { v: 4.9, l: "Rating medio", prefix: "", suffix: "", decimals: 1 },
            ].map((m) => (
              <div key={m.l} className="bg-graphite p-8 text-center">
                <div className="font-display text-4xl lg:text-5xl font-semibold text-platinum editorial-number">
                  <Counter
                    value={m.v}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals}
                  />
                </div>
                <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mt-2">
                  {m.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
