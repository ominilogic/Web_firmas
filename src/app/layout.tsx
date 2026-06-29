import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import "./theme-overrides.css";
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

const SITE_URL = "https://INSIGN.omnilogic.com.mx";
const SITE_NAME = "INSIGN";
const SITE_TITLE =
  "INSIGN – Tu tarjeta deja de ser papel. Se vuelve presencia.";
const SITE_DESCRIPTION =
  "INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva: una micro-experiencia digital lista para Wallet y WhatsApp que hace que cada contacto te recuerde y te encuentre en segundos.";
const SITE_IMAGE = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · INSIGN`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "INSIGN Studio",
  keywords: [
    "tarjetas de presentación digitales premium",
    "insignias digitales ejecutivas",
    "tarjeta digital para profesionales de alto nivel",
    "mejorar presencia profesional en eventos",
    "cómo presentarme mejor en reuniones",
    "INSIGN",
    "omnilogic",
    "concierge onboarding",
    "reverse trial",
    "Wallet digital ejecutiva",
  ],
  authors: [{ name: "INSIGN", url: SITE_URL }],
  creator: "INSIGN Studio",
  publisher: "Omnilogic",
  category: "Business",
  classification: "Business Application · SaaS · Concierge",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "es-MX": SITE_URL,
      "es-ES": SITE_URL,
      "es-419": SITE_URL,
      "en-US": `${SITE_URL}/en`,
    },
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "es_MX",
    alternateLocale: ["es_ES", "es_419", "en_US"],
    images: [
      {
        url: SITE_IMAGE,
        width: 1200,
        height: 630,
        alt: "INSIGN — Insignia Ejecutiva Digital",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@INSIGN",
    creator: "@INSIGN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-token-insign-omnilogic",
  },
  other: {
    "theme-color": "#0A0A0F",
    "color-scheme": "dark",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "INSIGN",
    "mobile-web-app-capable": "yes",
    "application-name": "INSIGN",
    "msapplication-TileColor": "#0A0A0F",
    "msapplication-tap-highlight": "no",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "INSIGN",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  description: SITE_DESCRIPTION,
  publisher: {
    "@type": "Organization",
    name: "Omnilogic",
    url: "https://omnilogic.com.mx",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    description: "Prueba guiada de 14 días con servicio de guante blanco.",
    url: SITE_URL,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "412",
    bestRating: "5",
    worstRating: "1",
  },
};

const productLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "INSIGN — Insignia Ejecutiva Digital",
  brand: { "@type": "Brand", name: "INSIGN" },
  url: SITE_URL,
  description:
    "Micro-experiencia digital que condensa tu marca, tus datos clave y tus acciones en una escena impecable que se abre, se guarda y se recuerda en segundos.",
  category: "Business Cards · Digital Identity",
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    price: "0",
    availability: "https://schema.org/InStock",
    url: SITE_URL,
  },
  review: {
    "@type": "Review",
    reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    author: { "@type": "Person", name: "J. Carlos Méndez" },
  },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "INSIGN",
  legalName: "INSIGN · Omnilogic",
  url: SITE_URL,
  parentOrganization: {
    "@type": "Organization",
    name: "Omnilogic",
    url: "https://omnilogic.com.mx",
  },
  logo: `${SITE_URL}/logo.svg`,
  description: SITE_DESCRIPTION,
  foundingDate: "2026",
  sameAs: [
    "https://www.linkedin.com/company/insign",
    "https://twitter.com/INSIGN",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Concierge",
    email: "concierge@INSIGN.omnilogic.com.mx",
    availableLanguage: ["Spanish", "English"],
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "INSIGN",
  url: SITE_URL,
  inLanguage: ["es-MX", "es-ES", "en-US"],
  publisher: { "@type": "Organization", name: "Omnilogic" },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/?s={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        {/* Script anti-flash: aplica el tema antes del primer paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t||t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-obsidian text-platinum`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
