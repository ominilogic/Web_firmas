import { Navbar } from "@/components/insign/navbar";
import { Footer } from "@/components/insign/footer";
import { Reveal, MaskReveal } from "@/components/insign/reveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de INSIGN · Omnilogic. Cumplimiento GDPR, alojamiento en la UE y derechos del interesado.",
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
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
            <MaskReveal>Política de</MaskReveal>
            <MaskReveal delay={0.1}>
              <span className="text-copper-gradient">Privacidad</span>
            </MaskReveal>
          </h1>

          <Reveal>
            <div className="prose prose-invert max-w-none space-y-6 text-platinum/70 leading-relaxed">
              <p>
                INSIGN · Omnilogic respeta tu privacidad. Esta política describe
                cómo recogemos, usamos y protegemos los datos personales de los
                usuarios de <strong>INSIGN.omnilogic.com.mx</strong>, en
                cumplimiento del Reglamento General de Protección de Datos (GDPR
                UE 2016/679) y de la Ley Federal de Protección de Datos
                Personales en Posesión de los Particulares (México).
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                1. Datos que recogemos
              </h2>
              <p>
                Cuando solicitas una insignia a través del concierge, recogemos
                tu nombre, perfil profesional, teléfono (WhatsApp), correo
                electrónico y la información de marca que nos entregues para el
                diseño. Cuando visitas una insignia pública, registramos
                métricas anónimas (guardados en Wallet, solicitudes de
                audiencia) sin identificar al visitante.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                2. Alojamiento y transferencias
              </h2>
              <p>
                Los datos se alojan en servidores ubicados en la Unión Europea.
                No transferimos datos personales a terceros sin consentimiento,
                salvo proveedores estrictamente necesarios (Stripe para pagos,
                Supabase para autenticación) bajo cláusulas contractuales tipo
                GDPR.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                3. Tus derechos
              </h2>
              <p>
                Puedes ejercer en cualquier momento tus derechos de acceso,
                rectificación, supresión, portabilidad y oposición escribiendo a{" "}
                <a
                  href="mailto:privacy@INSIGN.omnilogic.com.mx"
                  className="text-copper hover:text-copper-bright transition-colors"
                >
                  privacy@INSIGN.omnilogic.com.mx
                </a>
                . Respondemos en un plazo máximo de 30 días hábiles.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                4. Retención
              </h2>
              <p>
                Conservamos tus datos mientras mantengas una cuenta activa. Al
                cancelar, los datos personales se eliminan en un plazo de 90
                días, salvo obligaciones legales de retención contable o
                fiscal.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                5. Tarjetas efímeras
              </h2>
              <p>
                Los enlaces con token de 24h (tarjeta efímera) expiran
                automáticamente y el token se borra del servidor al vencer. No
                conservamos el nombre del prospecto más allá del periodo
                indicado.
              </p>

              <div className="mt-12 pt-8 border-t border-white/[0.06] flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                  Próxima revisión: junio 2027 · SOC 2 Type II auditada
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
