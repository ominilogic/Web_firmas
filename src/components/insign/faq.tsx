"use client";

import { Reveal, MaskReveal } from "./reveal";

const faqs = [
  {
    q: "¿Necesito saber de diseño para tener una insignia impecable?",
    a: "No. El servicio es de guante blanco: respondes 5–7 preguntas en menos de 3 minutos y nuestro equipo diseña tu insignia a mano. Tú apruebas o pides ajustes; nosotros ejecutamos. En menos de 24 horas tienes tu enlace, tu QR y tus pases de Wallet listos para usar.",
  },
  {
    q: "¿Funciona igual en iPhone y en Android?",
    a: "Sí. La insignia se abre en cualquier navegador moderno sin instalar nada. El guardado en Apple Wallet es nativo en iOS y el pase de Google Wallet se emite por separado para Android. En ambos casos, tu contacto te encuentra con dos toques desde su pantalla de inicio.",
  },
  {
    q: "¿Qué pasa después de los 14 días de prueba?",
    a: "Si decides quedarte, activamos tu cuenta PRO (mensual o anual, tú eliges). Si no, dejamos tu insignia en modo básico con tu enlace y QR activos, sin coste. No hay penalización, no hay 'cancela antes de'. La decisión es tuya y la tomamos en positivo.",
  },
  {
    q: "¿Puedo gestionar insignias para todo mi equipo?",
    a: "Sí. El plan equipos incluye consola centralizada, plantillas por arquetipo (The Architect, The Closer, The Visionary, The Connector, The Mastermind), métricas agregadas y concierge dedicado. Cada ejecutivo mantiene su identidad individual, pero la marca común se administra desde un solo lugar.",
  },
  {
    q: "¿Cómo se actualiza mi insignia si cambio de puesto o teléfono?",
    a: "Desde tu dashboard PRO editas los campos que quieras (cargo, teléfono, foto, manifiesto) y guardas. El cambio se propaga instantáneamente a todos los contactos que ya te guardaron en Wallet: no tienen que hacer nada. Lo que antes eran 1.000 tarjetas obsoletas ahora es un clic.",
  },
  {
    q: "¿Las insignias funcionan en eventos sin conexión a internet?",
    a: "El primer contacto requiere conexión (un escaneo QR o toque NFC abre la insignia desde la nube). Una vez guardada en Wallet, la insignia queda disponible offline en el teléfono del contacto, con tu foto, datos y CTAs principales. La_actualización_sí requiere que vuelva a abrir la insignia online.",
  },
  {
    q: "¿Mis datos están seguros? ¿Cumplís con GDPR?",
    a: "Cumplimos con GDPR y alojamos los datos en la UE. Nunca vendemos ni compartimos tu información. Las insignias efímeras con token de 24h se borran automáticamente del servidor al expirar. Puedes solicitar la exportación o el borrado completo de tu cuenta en cualquier momento.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-28 lg:py-40 overflow-hidden cursor-aware">
      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
          {/* Izquierda: título */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="flex items-center gap-3 mb-6">
              <span className="mono-tag">08 · Dudas</span>
            </div>
            <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
              <MaskReveal>Lo que un ejecutivo</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="text-copper-gradient">pregunta</span> antes.
              </MaskReveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 text-platinum/55 leading-relaxed">
                Si queda algo fuera de esta lista, escríbenos desde el cierre
                conversacional. Te respondemos por WhatsApp en menos de 4 horas
                hábiles.
              </p>
            </Reveal>
          </div>

          {/* Derecha: acordeón */}
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <details className="faq-lux card-graphite px-6 lg:px-8 group">
                  <summary className="flex items-start justify-between gap-6 py-6">
                    <div className="flex items-start gap-4">
                      <span className="font-mono-lux text-xs text-copper/60 pt-1">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-lg lg:text-xl font-medium text-platinum tracking-tight leading-snug pt-0.5">
                        {f.q}
                      </h3>
                    </div>
                    <span className="faq-icon shrink-0 mt-1.5 text-copper text-2xl font-light leading-none">
                      +
                    </span>
                  </summary>
                  <div className="faq-content">
                    <div>
                      <p className="pb-6 pl-10 text-platinum/60 leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
