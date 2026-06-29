"use client";

import { Reveal } from "./reveal";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-obsidian overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 lg:gap-16 mb-16">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 rounded-md border border-copper/40 grid place-items-center">
                <span className="font-display font-semibold text-copper text-xl leading-none">I</span>
                <div className="absolute inset-0 bg-copper/10" />
              </div>
              <span className="font-display font-semibold tracking-tight text-platinum text-xl">
                INSIGN
              </span>
            </div>
            <p className="text-platinum/55 leading-relaxed max-w-[320px]">
              La insignia ejecutiva para profesionales que entienden que la
              primera impresión ya no se imprime. Se activa.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/25 bg-copper/5">
              <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
              <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
                Edición 2026 · Operando
              </span>
            </div>
          </div>

          {/* Producto */}
          <div>
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-5">
              / Producto
            </div>
            <ul className="space-y-3">
              {[
                ["La insignia", "#insign"],
                ["Beneficios", "#beneficios"],
                ["Flujo concierge", "#flujo"],
                ["Inversión", "#inversion"],
              ].map(([l, h]) => (
                <li key={h}>
                  <a
                    href={h}
                    className="text-platinum/65 hover:text-platinum transition-colors text-sm"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compañía */}
          <div>
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-5">
              / Casa
            </div>
            <ul className="space-y-3">
              {["Manifiesto", "Estudio", "Prensa", "Carreras"].map((l) => (
                <li key={l}>
                  <span
                    aria-disabled="true"
                    role="link"
                    tabIndex={0}
                    title="Próximamente"
                    className="text-platinum/40 text-sm cursor-not-allowed flex items-center gap-1.5 group"
                  >
                    {l}
                    <span className="font-mono-lux text-[9px] uppercase tracking-wider text-copper/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      · próximamente
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-5">
              / Contacto
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:concierge@INSIGN.omnilogic.com.mx"
                  className="text-platinum/65 hover:text-platinum transition-colors"
                >
                  concierge@INSIGN.omnilogic.com.mx
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/525500000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-platinum/65 hover:text-platinum transition-colors"
                >
                  +52 55 0000 0000
                </a>
              </li>
              <li className="text-platinum/65">CDMX · Madrid · NYC</li>
            </ul>
            <a
              href="#concierge"
              className="mt-6 inline-block text-copper font-mono-lux text-[10px] uppercase tracking-widest hover:text-copper-bright transition-colors"
            >
              Solicitar audiencia →
            </a>
          </div>
        </div>

        <Reveal>
          <div className="pt-10 border-t border-white/[0.05] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8">
              <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35">
                © 2026 INSIGN · Omnilogic
              </span>
              <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35">
                Insignia verificada · Emitida por Nexus Themis
              </span>
              <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35">
                GDPR · SOC 2 Type II
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="/privacidad" className="text-platinum/40 hover:text-platinum transition-colors text-xs">
                Privacidad
              </a>
              <a href="/terminos" className="text-platinum/40 hover:text-platinum transition-colors text-xs">
                Términos
              </a>
              <a href="/cookies" className="text-platinum/40 hover:text-platinum transition-colors text-xs">
                Cookies
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Sello criptográfico final */}
      <div className="border-t border-white/[0.04] py-4">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-copper/60" />
          <span className="font-mono-lux text-[9px] uppercase tracking-[0.25em] text-platinum/30">
            0xINS · Nexus Themis · SHA-256 Verificada
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-copper/60" />
        </div>
      </div>
    </footer>
  );
}
