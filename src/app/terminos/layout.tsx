import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos del Mandato",
  description:
    "Términos de servicio de INSIGN · Omnilogic. Plan PRO, reverse trial, degradación BASIC, SLA, propiedad intelectual, limitación de responsabilidad y ley aplicable.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://INSIGN.omnilogic.com.mx/terminos",
  },
};

export default function TerminosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
