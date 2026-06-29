import { Navbar } from "@/components/insign/navbar";
import { Footer } from "@/components/insign/footer";
import { Reveal, MaskReveal } from "@/components/insign/reveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Política de cookies de INSIGN · Omnilogic. Sin cookies de terceros, solo cookies técnicas esenciales y analytics anónimo opt-out.",
  robots: { index: true, follow: true },
};

export default function CookiesPage() {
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
              <span className="text-copper-gradient">Cookies</span>
            </MaskReveal>
          </h1>

          <Reveal>
            <div className="space-y-6 text-platinum/70 leading-relaxed">
              <p>
                INSIGN · Omnilogic usa el mínimo de cookies posible para
                garantizar el funcionamiento del servicio. No vendemos datos a
                terceros ni usamos cookies publicitarias.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                1. Cookies esenciales
              </h2>
              <p>
                Necesarias para la sesión, autenticación y preferencia de tema.
                No requieren consentimiento según el artículo 22.2 de la LSSI
                (España) y similares. Se instalan automáticamente al cargar el
                sitio.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                2. Cookies analíticas anónimas
              </h2>
              <p>
                Usamos analytics de primera parte (sin Google Analytics ni
                terceros) para medir guardados en Wallet y aperturas de
                insignias. Los datos son agregados y no identifican al
                visitante. Puedes optar por salir en cualquier momento desde
                la configuración de tu navegador.
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                3. Cookies de terceros
              </h2>
              <p>
                No usamos cookies de terceros para publicidad, retargeting ni
                tracking cross-site. Las únicas integraciones externas son
                Stripe (pagos, sin cookies de tracking) y los enlaces salientes
                a WhatsApp / Calendly (que sí pueden setear sus propias
                cookies al hacer clic en ellos, fuera de nuestro control).
              </p>

              <h2 className="font-display text-2xl text-platinum font-semibold mt-10 mb-4">
                4. Gestión
              </h2>
              <p>
                Puedes bloquear o eliminar cookies desde las preferencias de tu
                navegador. Si desactivas las cookies esenciales, el dashboard
                PRO no funcionará correctamente.
              </p>

              <div className="mt-12 pt-8 border-t border-white/[0.06] flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                  Sin banner de consentimiento · Sin tracking intrusivo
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
