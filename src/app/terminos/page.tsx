import { Navbar } from "@/components/insign/navbar";
import { Footer } from "@/components/insign/footer";
import { Reveal, MaskReveal } from "@/components/insign/reveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos de Servicio",
  description:
    "Términos de servicio de INSIGN · Omnilogic. Plan PRO, reverse trial, degradación BASIC y política de uso aceptable.",
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <main className="relative min-h-screen flex flex-col mesh-gradient">
      <Navbar />
      <div className="flex-1 pt-32 pb-20">
        <div className="max-w-[820px] mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">/ Legal</span>
            <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
              v1.0 · 2026-06-29
            </span>
          </div>
          <h1 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] mb-8">
            <MaskReveal>Términos del</MaskReveal>
            <MaskReveal delay={0.1}>
              <span className="text-copper-gradient">Mandato</span>
            </MaskReveal>
          </h1>

          <Reveal>
            <div className="space-y-6 text-platinum/70 leading-relaxed">
              <p>
                Al usar INSIGN aceptas estos términos. INSIGN es un servicio de
                concierge-onboarding para profesionales: diseñamos, alojamos y
                actualizamos tu insignia ejecutiva digital a cambio de una
                suscripción mensual o anual.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                1. Reverse Trial
              </h2>
              <p>
                Recibes 14 días de acceso PRO sin coste. Al final del periodo,
                Stripe intenta cobrar la suscripción. Si el pago falla, tu
                cuenta se degrada automáticamente a BASIC: la insignia sigue
                activa pero pierde el modo briefing, las analíticas, el audio
                ambiental y aparece una marca de agua "Emitida en Plan Basic".
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                2. Planes y facturación
              </h2>
              <p>
                Plan mensual: $39 USD/mes. Plan anual: $390 USD/año. Plan
                equipos: tarifa personalizada. No hay coste de setup oculto.
                Puedes cancelar en cualquier momento desde tu dashboard o
                escribiendo a concierge.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                3. Uso aceptable
              </h2>
              <p>
                No está permitido usar INSIGN para representar identidades
                falsas, datos profesionales inventados o actividades ilegales.
                Nos reservamos el derecho de desactivar insignias que
                incumplan esta regla sin reembolso.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                4. Propiedad intelectual
              </h2>
              <p>
                Eres responsable de tener los derechos sobre la foto, manifiesto
                y casos que entregues al estudio. INSIGN retiene la propiedad
                del design system, los 5 machotes y la tecnología subyacente.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                5. Cancelación
              </h2>
              <p>
                Puedes cancelar en cualquier momento. Al cancelar, tu insignia
                permanece activa hasta el fin del periodo facturado y luego se
                desactiva. Los datos personales se eliminan en 90 días.
              </p>

              <div className="mt-12 pt-8 border-t border-white/[0.06] flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                  Jurisdicción: México · España · Resolución ante CONDABIL o AEPD
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <Footer />
    </main>
  );
}
