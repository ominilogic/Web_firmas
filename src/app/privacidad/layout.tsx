import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de INSIGN · Omnilogic. Cumplimiento GDPR, LFPDPPP, alojamiento en la UE, derechos del interesado y lista de subprocesadores.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://INSIGN.omnilogic.com.mx/privacidad",
  },
};

export default function PrivacidadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
