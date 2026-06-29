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
  Database,
  Globe,
  UserCheck,
  Clock,
  Trash2,
  ShieldAlert,
  Mail,
} from "lucide-react";

const sections = [
  { id: "responsable", number: "01", title: "Responsable del tratamiento", iconName: "FileText" },
  { id: "datos", number: "02", title: "Datos que recogemos", iconName: "Database" },
  { id: "fines", number: "03", title: "Fines del tratamiento", iconName: "UserCheck" },
  { id: "base-legal", number: "04", title: "Base legal", iconName: "ShieldAlert" },
  { id: "alojamiento", number: "05", title: "Alojamiento y transferencias", iconName: "Globe" },
  { id: "subprocesadores", number: "06", title: "Subprocesadores", iconName: "Database" },
  { id: "derechos", number: "07", title: "Tus derechos", iconName: "UserCheck" },
  { id: "retencion", number: "08", title: "Retención y supresión", iconName: "Clock" },
  { id: "efimeras", number: "09", title: "Tarjetas efímeras", iconName: "Trash2" },
  { id: "medidas", number: "10", title: "Medidas de seguridad", iconName: "ShieldAlert" },
  { id: "cambios", number: "11", title: "Cambios en esta política", iconName: "FileText" },
  { id: "contacto", number: "12", title: "Contacto", iconName: "Mail" },
];

export default function PrivacidadPage() {
  return (
    <LegalLayout
      title="Política de"
      titleAccent="Privacidad"
      badge="GDPR · LFPDPPP · v1.0"
      description="INSIGN · Omnilogic respeta tu privacidad. Esta política describe cómo recogemos, usamos y protegemos tus datos personales, en cumplimiento del Reglamento General de Protección de Datos (GDPR UE 2016/679) y de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México)."
      slug="privacidad"
      meta={{
        version: "v1.0 · 2026-06-29",
        lastUpdate: "29 jun 2026",
        jurisdiction: "UE · México",
        nextReview: "jun 2027",
      }}
      sections={sections}
    >
      <LegalSectionBlock
        id="responsable"
        number="01"
        title="Responsable del tratamiento"
        icon={FileText}
      >
        <LegalP>
          El responsable del tratamiento de tus datos personales es{" "}
          <LegalStrong>INSIGN · Omnilogic</LegalStrong>, con domicilio fiscal en
          Ciudad de México, México, y representación legal en la Unión Europea
          a través de su sede operativa en Madrid, España.
        </LegalP>
        <LegalP>
          Datos de contacto del Delegado de Protección de Datos (DPO):
        </LegalP>
        <LegalUL>
          <LegalLI>
            Correo:{" "}
            <LegalLink href="mailto:dpo@INSIGN.omnilogic.com.mx">
              dpo@INSIGN.omnilogic.com.mx
            </LegalLink>
          </LegalLI>
          <LegalLI>
            Dirección postal: Av. Reforma 000, CDMX 06600, México
          </LegalLI>
          <LegalLI>
            Horario de atención: lunes a viernes, 09:00–18:00 (CET/CST)
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="datos"
        number="02"
        title="Datos que recogemos"
        icon={Database}
      >
        <LegalH3>2.1 Cuando solicitas una insignia (cliente)</LegalH3>
        <LegalP>
          Cuando interactúas con el concierge para diseñar tu insignia, recogemos:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Datos de identidad y contacto:</LegalStrong> nombre,
            apellido, correo electrónico, teléfono (WhatsApp).
          </LegalLI>
          <LegalLI>
            <LegalStrong>Datos profesionales:</LegalStrong> cargo, empresa,
            sector, biografía, foto editorial, casos de la bóveda, enlaces a
            redes sociales y Calendly.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Datos de facturación:</LegalStrong> nombre fiscal, RFC
            o CIF, dirección fiscal, datos de pago procesados por Stripe (no
            almacenamos el número de tarjeta en nuestros servidores).
          </LegalLI>
          <LegalLI>
            <LegalStrong>Datos de uso:</LegalStrong> métricas anónimas de
            guardados en Wallet, solicitudes de briefing y aperturas de tu
            insignia.
          </LegalLI>
        </LegalUL>

        <LegalH3>2.2 Cuando visitas una insignia pública (visitante)</LegalH3>
        <LegalP>
          Cuando escaneas el QR de una insignia, registramos métricas{" "}
          <LegalStrong>anónimas</LegalStrong>: el evento de "guardado en Wallet"
          o "solicitud de audiencia", sin identificar al visitante. No usamos
          cookies de tracking ni identificadores persistentes en visitantes no
          autenticados.
        </LegalP>

        <LegalH3>2.3 Cuando rellenas el formulario de Modo Briefing</LegalH3>
        <LegalP>
          Si el ejecutivo tiene activado el Modo Briefing, el visitante debe
          rellenar un formulario con: nombre, correo profesional y contexto del
          mandato. Estos datos se transmiten al ejecutivo y se almacenan en
          Supabase (UE) durante 90 días para fines de seguimiento.
        </LegalP>

        <LegalCallout type="info" title="Tarjetas efímeras">
          Los enlaces con token de 24h recogen temporalmente el nombre del
          prospecto. Ver sección 09 para detalle de retención.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="fines"
        number="03"
        title="Fines del tratamiento"
        icon={UserCheck}
      >
        <LegalP>
          Tratamos tus datos personales exclusivamente para los siguientes fines:
        </LegalP>
        <LegalTable
          headers={["Finalidad", "Datos tratados", "¿Necesario?"]}
          rows={[
            [
              "Diseñar y publicar tu insignia ejecutiva",
              "Identidad, profesionales, foto",
              "Sí (contrato)",
            ],
            [
              "Facturación y gestión de suscripción",
              "Fiscales, pago (vía Stripe)",
              "Sí (contrato)",
            ],
            [
              "Soporte al cliente y concierge",
              "Identidad, contacto, metadatos",
              "Sí (contrato)",
            ],
            [
              "Mejora del producto y analítica",
              "Datos de uso agregados",
              "No (consentimiento)",
            ],
            [
              "Comunicaciones comerciales",
              "Correo electrónico",
              "No (consentimiento)",
            ],
            [
              "Cumplimiento legal y prevención de fraude",
              "Logs, IP, identificadores",
              "Sí (obligación legal)",
            ],
          ]}
        />
      </LegalSectionBlock>

      <LegalSectionBlock
        id="base-legal"
        number="04"
        title="Base legal del tratamiento"
        icon={ShieldAlert}
      >
        <LegalP>
          Conforme al artículo 6 del GDPR, las bases legales que aplicamos son:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Ejecución de un contrato (6.1.b):</LegalStrong> para
            diseñar, publicar y mantener tu insignia, así como procesar pagos.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Cumplimiento de obligaciones legales (6.1.c):</LegalStrong>{" "}
            para emitir y conservar facturas, cumplir requerimientos fiscales y
            responder a autoridades competentes.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Interés legítimo (6.1.f):</LegalStrong> para mejorar el
            producto, prevenir fraude y garantizar la seguridad del servicio.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Consentimiento (6.1.a):</LegalStrong> para
            comunicaciones comerciales y analítica no estrictamente necesaria.
            Puedes retirarlo en cualquier momento.
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="alojamiento"
        number="05"
        title="Alojamiento y transferencias internacionales"
        icon={Globe}
      >
        <LegalP>
          Los datos personales se alojan en servidores ubicados en la{" "}
          <LegalStrong>Unión Europea</LegalStrong> (Francia e Irlanda) a través
          de Supabase, y en Estados Unidos exclusivamente para los datos
          procesados por Stripe (pagos), bajo cláusulas contractuales tipo
          aprobadas por la Comisión Europea.
        </LegalP>
        <LegalCallout type="important" title="Sin transferencias a terceros países">
          No transferimos datos personales a países terceros sin garantías
          adecuadas. Cualquier transferencia futura requerirá decisión de
          adecuación, cláusulas contractuales tipo o reglas corporativas
          vinculantes.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="subprocesadores"
        number="06"
        title="Subprocesadores"
        icon={Database}
      >
        <LegalP>
          Trabajamos con los siguientes subprocesadores, todos bajo contrato de
          tratamiento de datos conforme al artículo 28 del GDPR:
        </LegalP>
        <LegalTable
          headers={["Proveedor", "Servicio", "Sede", "Datos tratados"]}
          rows={[
            ["Supabase", "Auth + DB PostgreSQL", "UE (Francia/Irlanda)", "Identidad, perfil, métricas"],
            ["Stripe", "Pagos y facturación", "EE.UU. + UE", "Datos fiscales y de pago"],
            ["Sanity.io", "CMS de insignias", "UE (Frankfurt)", "Contenido de la insignia"],
            ["Google Fonts", "Tipografías web", "EE.UU. (CDN global)", "IP del visitante (anónima)"],
            ["Cloudflare", "CDN + WAF", "Global", "IP, headers HTTP"],
            ["Vercel", "Hosting Next.js", "Global (Edge)", "Logs de acceso"],
            ["WhatsApp Business", "Mensajería concierge", "Meta (EE.UU.)", "Teléfono, mensajes"],
          ]}
        />
        <LegalP>
          Lista actualizada al {`29 de junio de 2026`}. Cualquier cambio será
          notificado con 30 días de antelación vía correo electrónico y publicada
          en esta página.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="derechos"
        number="07"
        title="Tus derechos como interesado"
        icon={UserCheck}
      >
        <LegalP>
          Conforme a los artículos 15 a 22 del GDPR y a la LFPDPPP mexicana,
          puedes ejercer en cualquier momento los siguientes derechos:
        </LegalP>
        <LegalTable
          headers={["Derecho", "Qué significa", "Artículo GDPR"]}
          rows={[
            ["Acceso", "Saber qué datos tuyos tenemos", "Art. 15"],
            ["Rectificación", "Corregir datos inexactos o incompletos", "Art. 16"],
            ["Supresión", "Solicitar el borrado de tus datos", "Art. 17"],
            ["Limitación", "Congelar el tratamiento temporalmente", "Art. 18"],
            ["Portabilidad", "Recibir tus datos en formato estructurado", "Art. 20"],
            ["Oposición", "Oponerte al tratamiento por interés legítimo", "Art. 21"],
            ["Decisiones automatizadas", "No ser objeto de decisiones sin humano", "Art. 22"],
          ]}
        />
        <LegalP>
          Para ejercerlos, escribe a{" "}
          <LegalLink href="mailto:dpo@INSIGN.omnilogic.com.mx">
            dpo@INSIGN.omnilogic.com.mx
          </LegalLink>{" "}
          indicando el derecho que quieres ejercer y adjuntando copia de un
          documento de identidad. Respondemos en un plazo máximo de{" "}
          <LegalStrong>30 días hábiles</LegalStrong>.
        </LegalP>
        <LegalCallout type="warning" title="Vía de reclamación">
          Si consideras que no hemos atendido correctamente tu solicitud,
          puedes presentar una reclamación ante la AEPD (España) o el INAI
          (México). No es obligatorio recurrir primero a nosotros, pero lo
          recomendamos para agilizar la resolución.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="retencion"
        number="08"
        title="Retención y supresión de datos"
        icon={Clock}
      >
        <LegalP>
          Conservamos tus datos mientras mantengas una cuenta activa. Los
          plazos de retención aplicables son:
        </LegalP>
        <LegalTable
          headers={["Tipo de dato", "Período de retención"]}
          rows={[
            ["Cuenta activa PRO/BASIC", "Mientras dure la suscripción"],
            ["Tras cancelación", "90 días, luego supresión completa"],
            ["Datos fiscales y facturas", "6 años (obligación legal)"],
            ["Logs de seguridad", "12 meses"],
            ["Solicitudes de briefing", "90 días"],
            ["Métricas anónimas agregadas", "Indefinido (sin identificación)"],
          ]}
        />
        <LegalP>
          La supresión se realiza de forma segura mediante borrado criptográfico
          de las copias de respaldo en un plazo máximo de 60 días adicionales
          tras la cancelación.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="efimeras"
        number="09"
        title="Tarjetas efímeras (tokens de 24h)"
        icon={Trash2}
      >
        <LegalP>
          Cuando un cliente INSIGN genera un enlace efímero para un prospecto
          concreto (por ejemplo, para un evento privado), el sistema:
        </LegalP>
        <LegalUL>
          <LegalLI>
            Crea un token criptográfico aleatorio de 256 bits asociado al
            nombre del prospecto.
          </LegalLI>
          <LegalLI>
            Muestra un banner personalizado:{" "}
            <LegalStrong>
              "Documento desbloqueado para [Nombre] · Vence en 23:59"
            </LegalStrong>
            .
          </LegalLI>
          <LegalLI>
            Elimina automáticamente el token del servidor a las 24 horas.
          </LegalLI>
          <LegalLI>
            No conserva el nombre del prospecto más allá del período indicado.
          </LegalLI>
        </LegalUL>
        <LegalCallout type="info" title="Sin trazabilidad del prospecto">
          El visitante de una tarjeta efímera no queda identificado en
          analíticas. Solo el cliente INSIGN conoce el nombre que asignó al
          generar el enlace.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="medidas"
        number="10"
        title="Medidas de seguridad técnicas y organizativas"
        icon={ShieldAlert}
      >
        <LegalP>
          Aplicamos medidas técnicas y organizativas apropiadas al riesgo:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Cifrado en tránsito:</LegalStrong> TLS 1.3 obligatorio
            (HSTS preload, 2 años).
          </LegalLI>
          <LegalLI>
            <LegalStrong>Cifrado en reposo:</LegalStrong> AES-256 en bases de
            datos y backups.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Strict CSP:</LegalStrong> frame-ancestors 'none',
            upgrade-insecure-requests, sin mixed content.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Aislamiento:</LegalStrong> COOP same-origin + CORP
            same-site.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Acceso:</LegalStrong> 2FA obligatorio para todo el
            equipo, principio de mínimo privilegio.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Auditoría:</LegalStrong> SOC 2 Type II anual,
            pentest trimestral.
          </LegalLI>
          <LegalLI>
            <LegalStrong>Resiliencia:</LegalStrong> backups diarios en 3 zonas
            de disponibilidad, RPO 1h, RTO 4h.
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="cambios"
        number="11"
        title="Cambios en esta política"
        icon={FileText}
      >
        <LegalP>
          Podemos actualizar esta política para reflejar cambios legales,
          técnicos o de servicio. Cuando el cambio sea material, lo
          notificaremos por correo electrónico a los usuarios activos con al
          menos 30 días de antelación a su entrada en vigor. La fecha de
          "Última actualización" al inicio de este documento indica la versión
          vigente.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="contacto"
        number="12"
        title="Contacto"
        icon={Mail}
      >
        <LegalP>
          Para cualquier duda, solicitud o reclamación relacionada con esta
          política de privacidad:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>DPO:</LegalStrong>{" "}
            <LegalLink href="mailto:dpo@INSIGN.omnilogic.com.mx">
              dpo@INSIGN.omnilogic.com.mx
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
          <LegalLI>
            <LegalStrong>Postal:</LegalStrong> Av. Reforma 000, CDMX 06600, México
          </LegalLI>
        </LegalUL>
      </LegalSectionBlock>
    </LegalLayout>
  );
}
