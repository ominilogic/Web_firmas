import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Política de cookies de INSIGN · Omnilogic. Sin cookies de terceros, solo cookies técnicas esenciales y analytics anónimo opt-out. Tabla de cookies categorizada.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://INSIGN.omnilogic.com.mx/cookies",
  },
};

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
