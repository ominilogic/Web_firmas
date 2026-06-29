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
  Cookie,
  ShieldCheck,
  Settings,
  Globe,
  Mail,
} from "lucide-react";

const sections = [
  { id: "que-son", number: "01", title: "Qué son las cookies", iconName: "Cookie" },
  { id: "tipos", number: "02", title: "Tipos que usamos", iconName: "FileText" },
  { id: "tabla", number: "03", title: "Tabla de cookies", iconName: "Settings" },
  { id: "esenciales", number: "04", title: "Cookies esenciales", iconName: "ShieldCheck" },
  { id: "analiticas", number: "05", title: "Cookies analíticas", iconName: "Settings" },
  { id: "terceros", number: "06", title: "Cookies de terceros", iconName: "Globe" },
  { id: "gestion", number: "07", title: "Gestión y configuración", iconName: "Settings" },
  { id: "actualizaciones", number: "08", title: "Actualizaciones", iconName: "FileText" },
  { id: "contacto", number: "09", title: "Contacto", iconName: "Mail" },
];

export default function CookiesPage() {
  return (
    <LegalLayout
      title="Política de"
      titleAccent="Cookies"
      badge="Sin tracking · v1.0"
      description="INSIGN · Omnilogic usa el mínimo de cookies posible para garantizar el funcionamiento del servicio. No vendemos datos a terceros ni usamos cookies publicitarias."
      slug="cookies"
      meta={{
        version: "v1.0 · 2026-06-29",
        lastUpdate: "29 jun 2026",
        jurisdiction: "UE · México",
        nextReview: "jun 2027",
      }}
      sections={sections}
    >
      <LegalSectionBlock
        id="que-son"
        number="01"
        title="Qué son las cookies"
        icon={Cookie}
      >
        <LegalP>
          Las cookies son pequeños archivos de texto que un sitio web descarga
          en tu navegador o dispositivo cuando lo visitas. Permiten al sitio
          recordar información sobre tu visita, como tus preferencias o tu
          sesión de autenticación.
        </LegalP>
        <LegalCallout type="info" title="Nuestro principio rector">
          <LegalStrong>El mínimo necesario.</LegalStrong> Si una cookie no es
          estrictamente imprescindible para que el Servicio funcione o no aporta
          valor al usuario, no la usamos.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="tipos"
        number="02"
        title="Tipos de cookies que usamos"
        icon={FileText}
      >
        <LegalP>
          Solo usamos dos categorías de cookies:
        </LegalP>
        <LegalUL>
          <LegalLI>
            <LegalStrong>Cookies esenciales:</LegalStrong> necesarias para la
            sesión, autenticación y preferencia de tema. No requieren
            consentimiento según el artículo 22.2 de la LSSI (España).
          </LegalLI>
          <LegalLI>
            <LegalStrong>Cookies analíticas anónimas:</LegalStrong> de primera
            parte (sin Google Analytics ni terceros). Los datos son agregados y
            no identifican al visitante.
          </LegalLI>
        </LegalUL>
        <LegalCallout type="important" title="Lo que NO usamos">
          <LegalUL>
            <LegalLI>No cookies publicitarias ni de retargeting.</LegalLI>
            <LegalLI>No cookies de redes sociales (Facebook Pixel, etc.).</LegalLI>
            <LegalLI>No Google Analytics ni Firebase Analytics.</LegalLI>
            <LegalLI>No cookies de tracking cross-site.</LegalLI>
            <LegalLI>No fingerprinting activo.</LegalLI>
          </LegalUL>
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="tabla"
        number="03"
        title="Tabla completa de cookies"
        icon={Settings}
      >
        <LegalP>
          A continuación, el detalle de cada cookie que INSIGN puede instalar
          en tu navegador:
        </LegalP>
        <LegalTable
          headers={["Nombre", "Tipo", "Duración", "Propósito", "¿Consentimiento?"]}
          rows={[
            ["insign_session", "Esencial", "Sesión", "Mantener sesión iniciada", "No necesario"],
            ["insign_theme", "Esencial", "1 año", "Recordar tema oscuro", "No necesario"],
            ["insign_locale", "Esencial", "1 año", "Idioma preferido", "No necesario"],
            ["insign_csrf", "Esencial", "Sesión", "Protección CSRF en formularios", "No necesario"],
            ["insign_anon_id", "Analítica", "30 días", "Identificador aleatorio no vinculante", "Opt-out"],
            ["insign_last_visit", "Analítica", "30 días", "Timestamp última visita", "Opt-out"],
            ["__Host-next-auth.csrf-token", "Esencial", "Sesión", "NextAuth.js CSRF", "No necesario"],
            ["__Secure-next-auth.session-token", "Esencial", "7 días", "NextAuth.js sesión", "No necesario"],
          ]}
        />
        <LegalP>
          Todas las cookies de INSIGN son de{" "}
          <LegalStrong>primera parte</LegalStrong> (dominio INSIGN.omnilogic.com.mx).
          No usamos cookies de terceros.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="esenciales"
        number="04"
        title="Cookies esenciales"
        icon={ShieldCheck}
      >
        <LegalP>
          Estas cookies son técnicamente necesarias para que el Servicio
          funcione. No se pueden desactivar sin romper funcionalidades
          básicas (autenticación, seguridad, preferencias).
        </LegalP>
        <LegalH3>4.1 Sesión y autenticación</LegalH3>
        <LegalP>
          <LegalStrong>insign_session</LegalStrong> y los tokens de NextAuth.js
          permiten mantener tu sesión iniciada en el Dashboard PRO. Si las
          bloqueas, deberás iniciar sesión en cada página.
        </LegalP>

        <LegalH3>4.2 Preferencias</LegalH3>
        <LegalP>
          <LegalStrong>insign_theme</LegalStrong> recuerda que prefieres el modo
          oscuro forzoso (default de INSIGN). <LegalStrong>insign_locale</LegalStrong>{" "}
          recuerda tu idioma preferido (es-MX, es-ES, en-US).
        </LegalP>

        <LegalH3>4.3 Seguridad</LegalH3>
        <LegalP>
          <LegalStrong>insign_csrf</LegalStrong> y los tokens CSRF de NextAuth
          previenen ataques de falsificación de petición en sitios cruzados. Si
          los bloqueas, los formularios (como el del concierge) dejarán de
          funcionar.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="analiticas"
        number="05"
        title="Cookies analíticas anónimas"
        icon={Settings}
      >
        <LegalP>
          Usamos analytics de <LegalStrong>primera parte</LegalStrong> (sin
          Google Analytics ni terceros) para medir:
        </LegalP>
        <LegalUL>
          <LegalLI>Guardados en Wallet (la métrica reina del Servicio).</LegalLI>
          <LegalLI>Solicitudes de briefing enviadas.</LegalLI>
          <LegalLI>Aperturas de insignias en Modo Briefing.</LegalLI>
          <LegalLI>Rendimiento agregado (LCP, INP, CLS).</LegalLI>
        </LegalUL>
        <LegalP>
          Los datos son <LegalStrong>agregados y anónimos</LegalStrong>. El
          identificador <LegalStrong>insign_anon_id</LegalStrong> es una cadena
          aleatoria no vinculada a tu identidad, IP ni correo.
        </LegalP>
        <LegalCallout type="info" title="Opt-out">
          Puedes optar por salir en cualquier momento activando el toggle "Do
          Not Track" en tu navegador o borrando las cookies de INSIGN. No
          afectará al funcionamiento del Servicio.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="terceros"
        number="06"
        title="Cookies de terceros"
        icon={Globe}
      >
        <LegalP>
          <LegalStrong>No usamos cookies de terceros</LegalStrong> para
          publicidad, retargeting ni tracking cross-site.
        </LegalP>
        <LegalH3>6.1 Integraciones externas</LegalH3>
        <LegalP>
          Las únicas integraciones externas en INSIGN son:
        </LegalP>
        <LegalTable
          headers={["Servicio", "Cuándo", "Cookies que pueden setear"]}
          rows={[
            ["Stripe", "Al pagar suscripción", "Stripe setea cookies propias (no controladas por INSIGN)"],
            ["WhatsApp", "Al clic en link wa.me", "Meta setea cookies al abrir la app"],
            ["Calendly", "Al clic en link cal.com", "Calendly setea cookies de sesión"],
            ["Google Fonts", "Al cargar la página", "Google puede registrar IP del visitante"],
          ]}
        />
        <LegalCallout type="warning" title="Fuera de nuestro control">
          Cuando haces clic en un enlace externo (WhatsApp, Calendly), sales del
          Servicio y esos terceros pueden instalar sus propias cookies según sus
          políticas. Recomendamos revisarlas.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="gestion"
        number="07"
        title="Gestión y configuración"
        icon={Settings}
      >
        <LegalP>
          Puedes gestionar las cookies desde las preferencias de tu navegador:
        </LegalP>
        <LegalTable
          headers={["Navegador", "Dónde configurar"]}
          rows={[
            ["Chrome", "Configuración → Privacidad y seguridad → Cookies"],
            ["Safari", "Preferencias → Privacidad → Cookies y datos de sitios"],
            ["Firefox", "Ajustes → Privacidad y seguridad → Cookies"],
            ["Edge", "Configuración → Cookies y permisos del sitio"],
            ["Brave", "Escudo → Configuración de cookies"],
          ]}
        />
        <LegalCallout type="important" title="Si desactivas las esenciales">
          Si bloqueas las cookies esenciales (sesión, CSRF), el Dashboard PRO no
          funcionará correctamente: no podrás iniciar sesión, los formularios
          fallarán y el concierge no podrá procesar tu solicitud.
        </LegalCallout>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="actualizaciones"
        number="08"
        title="Actualizaciones de esta política"
        icon={FileText}
      >
        <LegalP>
          Si añadimos, modificamos o eliminamos cookies, actualizaremos esta
          política y la fecha de "Última actualización" al inicio del documento.
          Para cambios materiales (por ejemplo, empezar a usar Google
          Analytics), notificaremos con 30 días de antelación.
        </LegalP>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="contacto"
        number="09"
        title="Contacto"
        icon={Mail}
      >
        <LegalP>
          Para cualquier duda sobre cookies:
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
        </LegalUL>
      </LegalSectionBlock>
    </LegalLayout>
  );
}
