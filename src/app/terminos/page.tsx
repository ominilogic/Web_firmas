"use client";

import {
  LegalLayout,
  LegalSectionBlock,
  LegalP,
  LegalStrong,
  LegalLink,
  LegalH3,
  LegalUL,
  LegalLI,
  LegalCallout,
  LegalTable,
} from "@/components/insign/legal-layout";
import {
  FileText,
  Repeat,
  CreditCard,
  Shield,
  Brain,
  Ban,
  Scale,
  AlertTriangle,
  Mail,
} from "lucide-react";

const sections = [
  { id: "aceptacion", number: "01", title: "Aceptación de los términos", iconName: "FileText" },
  { id: "definiciones", number: "02", title: "Definiciones", iconName: "FileText" },
  { id: "reverse-trial", number: "03", title: "Reverse Trial y degradación BASIC", iconName: "Repeat" },
  { id: "planes", number: "04", title: "Planes y facturación", iconName: "CreditCard" },
  { id: "sla", number: "05", title: "Acuerdo de nivel de servicio (SLA)", iconName: "Shield" },
  { id: "uso", number: "06", title: "Uso aceptable", iconName: "Ban" },
  { id: "ip", number: "07", title: "Propiedad intelectual", iconName: "Brain" },
  { id: "responsabilidad", number: "08", title: "Limitación de responsabilidad", iconName: "AlertTriangle" },
  { id: "cancelacion", number: "09", title: "Cancelación y reembolsos", iconName: "CreditCard" },
  { id: "ley", number: "10", title: "Ley aplicable y jurisdicción", iconName: "Scale" },
  { id: "cambios", number: "11", title: "Cambios en los términos", iconName: "FileText" },
  { id: "contacto", number: "12", title: "Contacto", iconName: "Mail" },
];

export default function TerminosPage() {
  return (
    <LegalLayout
      title="Términos del"
      titleAccent="Mandato"
      badge="Servicio · v1.0"
      description="Al usar INSIGN aceptas estos términos. INSIGN es un servicio de concierge-onboarding para profesionales: diseñamos, alojamos y actualizamos tu insignia ejecutiva digital a cambio de una suscripción mensual o anual."
      slug="terminos"
      meta={{
        version: "v1.0 · 2026-06-29",
        lastUpdate: "29 jun 2026",
        jurisdiction: "México · España",
        nextReview: "dic 2026",
      }}
      sections={sections}
    >
      <LegalSectionBlock
        id="aceptacion"
        number="01"
        title="Aceptación de los términos"
        icon={FileText}
      >
        <LegalP>
          Al acceder o usar INSIGN (el <LegalStrong>"Servicio"</LegalStrong>),
          ya sea a través de{" "}
          <LegalLink href="https://INSIGN.omnilogic.com.mx" external>
            INSIGN.omnilogic.com.mx
          </LegalLink>{" "}
          o de cualquier insignia individual publicada bajo el dominio, aceptas
          quedar vinculado por estos Términos del Mandato y por nuestra
          Política de Privacidad.
        </LegalP>
        <LegalCallout type="important" title="Si no estás de acuerdo">
          Si no aceptas estos términos, no uses el Servicio. Cualquier uso
          previo a la aceptación se considerará como aceptación tácita de la
          versión vigente en ese momento.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="definiciones"
        number="02"
        title="Definiciones"
        icon={FileText}
      >
        <LegalTable
          headers={["Término", "Definición"]}
          rows={[
            ["INSIGN", "El Servicio de insignias ejecutivas digitales"],
            ["Omnilogic", "La empresa operadora del Servicio"],
            ["Cliente", "Usuario con cuenta PRO o BASIC activa"],
            ["Visitante", "Usuario que escanea o visita una insignia pública"],
            ["Insignia", "La micro-experiencia digital publicada bajo /handle"],
            ["Machote", "Cada uno de los 5 arquetipos visuales disponibles"],
            ["Concierge", "Servicio de diseño asistido por el equipo INSIGN"],
            ["Plan PRO", "Suscripción de pago con todas las funcionalidades"],
            ["Plan BASIC", "Cuenta degradada tras reverse trial sin pago"],
            ["Dashboard", "Panel de control del Cliente en app.insign.co"],
            ["Wallet", "Apple Wallet y Google Wallet donde se guarda el pase"],
          ]}
        />
      </LegalSectionBlock>

      <LegalSectionBlock
        id="reverse-trial"
        number="03"
        title="Reverse Trial y degradación BASIC"
        icon={Repeat}
      >
        <LegalH3>3.1 Funcionamiento del Reverse Trial</LegalH3>
        <LegalP>
          Al recibir tu primera insignia, activas un período de prueba de{" "}
          <LegalStrong>14 días naturales</LegalStrong> con todas las
          funcionalidades PRO sin coste. Durante este período:
        </LegalP>
        <LegalUL>
          <LegalLI>
            Tienes acceso completo a Modo Briefing, Analíticas de Presencia,
            Audio Ambiental y Gestor de Wallet.
          </LegalLI>
          <LegalLI>
            No se requiere tarjeta de crédito para activar la prueba.
          </LegalLI>
          <LegalLI>
            Al final del día 14, Stripe intenta cobrar la suscripción elegida.
          </LegalLI>
        </LegalUL>

        <LegalH3>3.2 Degradación a BASIC</LegalH3>
        <LegalP>
          Si el pago falla o no se configura antes del día 14, la cuenta se
          degrada automáticamente a <LegalStrong>Plan BASIC</LegalStrong>. La
          insignia NO se borra, pero pierde las siguientes funcionalidades:
        </LegalP>
        <LegalTable
          headers={["Funcionalidad", "PRO", "BASIC"]}
          rows={[
            ["Insignia activa (link + QR)", "✓", "✓"],
            ["Guardado en Apple/Google Wallet", "✓", "✓"],
            ["Modo Briefing", "✓", "✗"],
            ["Analíticas de Presencia", "✓", "✗"],
            ["Audio Ambiental", "✓", "✗"],
            ["Tarjetas efímeras", "✓", "✗"],
            ["Integraciones CRM (HubSpot/SF)", "✓", "✗"],
            ["Marca de agua 'Emitida en Plan Basic'", "Sin marca", "Visible"],
          ]}
        />
        <LegalCallout type="warning" title="Aversión a la pérdida">
          La degradación es intencional y refleja el modelo de negocio: no
          promocionamos PRO, simplemente dejamos que el Cliente eche de menos
          lo que tenía. La reactivación es inmediata tras el pago.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="planes"
        number="04"
        title="Planes y facturación"
        icon={CreditCard}
      >
        <LegalH3>4.1 Planes disponibles</LegalH3>
        <LegalTable
          headers={["Plan", "Precio", "Facturación", "Incluye"]}
          rows={[
            ["Mensual", "$39 USD/mes", "Mensual recurrente", "1 insignia PRO"],
            ["Anual", "$390 USD/año", "Anual recurrente (17% ahorro)", "1 insignia PRO + 1 mes gratis"],
            ["Equipos", "Desde $290 USD/mes", "Mensual o anual", "5+ insignias + concierge dedicado"],
            ["BASIC", "$0", "Sin coste", "Insignia con marca de agua, sin extras"],
          ]}
        />

        <LegalH3>4.2 Facturación</LegalH3>
        <LegalUL>
          <LegalLI>
            Los pagos se procesan a través de Stripe. No almacenamos datos de
            tarjetas en nuestros servidores.
          </LegalLI>
          <LegalLI>
            La factura se emite automáticamente al correo del Cliente en un
            plazo máximo de 24 horas tras el cobro.
          </LegalLI>
          <LegalLI>
            No hay coste de setup oculto. El precio publicado es el precio
            final.
          </LegalLI>
          <LegalLI>
            Los precios pueden cambiar con 30 días de antelación para clientes
            existentes. Clientes nuevos pagan el precio vigente al momento del
            alta.
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="sla"
        number="05"
        title="Acuerdo de nivel de servicio (SLA)"
        icon={Shield}
      >
        <LegalP>
          Para clientes del Plan Anual y Equipos, garantizamos:
        </LegalP>
        <LegalTable
          headers={["Métrica", "Objetivo", "Compensación si no se cumple"]}
          rows={[
            ["Disponibilidad mensual", "99.9%", "Crédito proporcional del 10%"],
            ["Tiempo de carga (LCP)", "< 1.8s", "—"],
            ["Respuesta del concierge", "< 4 horas hábiles", "Crédito de 1 día PRO"],
            ["Entrega de insignia nueva", "< 24 horas", "Crédito de 1 semana PRO"],
            ["Respuesta a incidencias críticas", "< 1 hora", "Crédito proporcional del 5%"],
          ]}
        />
        <LegalCallout type="info" title="Exclusiones del SLA">
          No aplican interrupciones causadas por: (i) el Cliente, (ii) terceros
          ajenos a INSIGN, (iii) fuerza mayor, (iv) mantenimiento programado
          notificado con 72h de antelación.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="uso"
        number="06"
        title="Uso aceptable"
        icon={Ban}
      >
        <LegalP>No está permitido usar INSIGN para:</LegalP>
        <LegalUL>
          <LegalLI>
            Representar identidades falsas o datos profesionales inventados.
          </LegalLI>
          <LegalLI>
            Actividades ilegales, fraude, blanqueo de capitales o evasión
            fiscal.
          </LegalLI>
          <LegalLI>
            Suplantar a otra persona o empresa sin autorización.
          </LegalLI>
          <LegalLI>
            Incluir contenido difamatorio, obsceno o que infrinja derechos de
            terceros (incluida la propiedad intelectual).
          </LegalLI>
          <LegalLI>
            Intentar acceder sin autorización a sistemas, datos o cuentas de
            otros Clientes.
          </LegalLI>
          <LegalLI>
            Hacer scraping, crawling o extracción masiva de insignias ajenas.
          </LegalLI>
          <LegalLI>
            Usar el Servicio para enviar spam, phishing o comunicaciones no
            solicitadas.
          </LegalLI>
        </LegalUL>
        <LegalCallout type="important" title="Consecuencias del incumplimiento">
          Nos reservamos el derecho de suspender o desactivar insignias que
          incumplan estas reglas <LegalStrong>sin previo aviso ni reembolso</LegalStrong>.
          En casos graves, denunciaremos a las autoridades competentes.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="ip"
        number="07"
        title="Propiedad intelectual"
        icon={Brain}
      >
        <LegalH3>7.1 Del Cliente</LegalH3>
        <LegalP>
          El Cliente es responsable de tener los derechos sobre la foto
          editorial, el manifiesto, los casos de la Bóveda y cualquier otro
          contenido que entregue al estudio. Conserva la propiedad de todos
          estos materiales.
        </LegalP>
        <LegalP>
          El Cliente concede a INSIGN una licencia no exclusiva, mundial y
          gratuita para alojar, mostrar y procesar dichos materiales
          exclusivamente para prestar el Servicio.
        </LegalP>

        <LegalH3>7.2 De INSIGN</LegalH3>
        <LegalP>
          INSIGN retiene la propiedad del design system, los 5 machotes
          (Architect, Closer, Visionary, Connector, Mastermind), la tecnología
          subyacente, el código, los algoritmos y la marca "INSIGN".
        </LegalP>
        <LegalP>
          Queda prohibido: (i) copiar o clonar el design system, (ii) usar la
          marca INSIGN sin autorización, (iii) reverse-engineering del Servicio,
          (iv) crear productos derivados sin licencia expresa.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="responsabilidad"
        number="08"
        title="Limitación de responsabilidad"
        icon={AlertTriangle}
      >
        <LegalP>
          En la máxima medida permitida por la ley:
        </LegalP>
        <LegalUL>
          <LegalLI>
            INSIGN no se hace responsable de daños indirectos, incidentales,
            consecuentes o pérdida de beneficios derivados del uso del Servicio.
          </LegalLI>
          <LegalLI>
            La responsabilidad total de INSIGN por cualquier reclamación se
            limita a la cantidad pagada por el Cliente en los{" "}
            <LegalStrong>12 meses anteriores</LegalStrong>.
          </LegalLI>
          <LegalLI>
            No garantizamos que el Servicio esté libre de errores o sea
            ininterrumpido.
          </LegalLI>
          <LegalLI>
            No nos hacemos responsables del contenido de las insignias de
            Clientes terceros; el Cliente es el único responsable.
          </LegalLI>
        </LegalUL>
        <LegalCallout type="warning" title="Exclusión de daños">
          En ningún caso INSIGN será responsable por: (i) pérdida de datos por
          causas ajenas, (ii) interrupciones de subprocesadores (Stripe,
          Supabase, etc.), (iii) fallas de Apple Wallet o Google Wallet.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="cancelacion"
        number="09"
        title="Cancelación y reembolsos"
        icon={CreditCard}
      >
        <LegalH3>9.1 Cancelación por el Cliente</LegalH3>
        <LegalP>
          El Cliente puede cancelar su suscripción en cualquier momento desde
          el Dashboard o escribiendo a{" "}
          <LegalLink href="mailto:concierge@INSIGN.omnilogic.com.mx">
            concierge@INSIGN.omnilogic.com.mx
          </LegalLink>
          . La cancelación surte efecto al final del período facturado.
        </LegalP>

        <LegalH3>9.2 Reembolsos</LegalH3>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Plan mensual:</LegalStrong> no se reembolsa el mes en
            curso, pero la cancelación impide el cobro del siguiente.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Plan anual:</LegalStrong> reembolso prorrateado por
            meses no consumidos si la cancelación se produce en los primeros 30
            días. Después de 30 días, no hay reembolso.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Reverse trial:</LegalStrong> al ser gratuito, no hay
            nada que reembolsar.
          </LegalLI>
        </LegalUL>

        <LegalH3>9.3 Cancelación por INSIGN</LegalH3>
        <LegalP>
          INSIGN puede suspender o cancelar una cuenta por: (i) incumplimiento
          del Uso Aceptable, (ii) impago recurrente, (iii) actividad fraudulenta.
          En caso de cancelación injustificada por nuestra parte, reembolsamos
          el 100% del período no consumido.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="ley"
        number="10"
        title="Ley aplicable y jurisdicción"
        icon={Scale}
      >
        <LegalP>
          Estos términos se rigen por:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Para Clientes en México:</LegalStrong> leyes federales
            de los Estados Unidos Mexicanos. Jurisdicción exclusiva de los
            tribunales de Ciudad de México.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Para Clientes en la UE:</LegalStrong> leyes del Reino
            de España. Jurisdicción exclusiva de los juzgados de Madrid.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Para Clientes en otras jurisdicciones:</LegalStrong>
            leyes de México. Resolución de disputas ante la Cámara de Comercio
            Internacional (ICC).
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="cambios"
        number="11"
        title="Cambios en los términos"
        icon={FileText}
      >
        <LegalP>
          Podemos modificar estos términos. Cuando el cambio sea material, lo
          notificaremos por correo con 30 días de antelación. Si no estás de
          acuerdo con los nuevos términos, puedes cancelar antes de que entren
          en vigor sin penalización.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="contacto"
        number="12"
        title="Contacto"
        icon={Mail}
      >
        <LegalP>
          Para cualquier duda sobre estos términos:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Legal:</LegalStrong>{" "}
            <LegalLink href="mailto:legal@INSIGN.omnilogic.com.mx">
              legal@INSIGN.omnilogic.com.mx
            </LegalLink>
          </LegalLI>
          <LegalLI>
            <LegalStrong>Concierge:</LegalStrong>{" "}
            <LegalLink href="mailto:concierge@INSIGN.omnilogic.com.mx">
              concierge@INSIGN.omnilogic.com.mx
            </LegalLink>
          </LegalLI>
          <LegalLI>
            <LegalStrong>WhatsApp:</LegalStrong>{" "}
            <LegalLink href="https://wa.me/525500000000" external>
              +52 55 0000 0000
            </LegalLink>
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>
    </LegalLayout>
  );
}
