import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-lux",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "INSIGN – Tu tarjeta deja de ser papel. Se vuelve presencia.",
  description:
    "INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva: una micro-experiencia digital lista para Wallet y WhatsApp que hace que cada contacto te recuerde y te encuentre en segundos.",
  keywords: [
    "tarjetas de presentación digitales premium",
    "insignias digitales ejecutivas",
    "tarjeta digital para profesionales de alto nivel",
    "mejorar presencia profesional en eventos",
    "cómo presentarme mejor en reuniones",
  ],
  authors: [{ name: "INSIGN" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "INSIGN – Tu tarjeta deja de ser papel. Se vuelve presencia.",
    description:
      "INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva: una micro-experiencia digital lista para Wallet y WhatsApp.",
    url: "https://insign.co/",
    siteName: "INSIGN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "INSIGN – Tu tarjeta deja de ser papel. Se vuelve presencia.",
    description:
      "INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva: una micro-experiencia digital lista para Wallet y WhatsApp.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "INSIGN",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  description:
    "INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva: una micro-experiencia digital lista para Wallet y WhatsApp.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Prueba guiada de 14 días con servicio de guante blanco.",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "412",
  },
};

const productLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "INSIGN — Insignia Ejecutiva Digital",
  brand: { "@type": "Brand", name: "INSIGN" },
  description:
    "Micro-experiencia digital que condensa tu marca, tus datos clave y tus acciones en una escena impecable que se abre, se guarda y se recuerda en segundos.",
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    price: "0",
    availability: "https://schema.org/InStock",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-obsidian text-platinum`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
