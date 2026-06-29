import type { MetadataRoute } from "next";

const SITE_URL = "https://INSIGN.omnilogic.com.mx";

/**
 * Sitemap dinámico.
 * Genera /sitemap.xml con todas las secciones ancla de la landing
 * más los perfiles de los 5 machotes (que próximamente serán /[handle]).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Anclas de la landing principal
  const sections = [
    "",
    "#paradoja",
    "#problema",
    "#insign",
    "#beneficios",
    "#flujo",
    "#machotes",
    "#showcase",
    "#flujo-cognitivo",
    "#prueba-social",
    "#reverse-trial",
    "#inversion",
    "#faq",
    "#concierge",
  ];

  return [
    // Página principal (prioridad máxima)
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    // Secciones ancla (priority media, semanal)
    ...sections.slice(1).map((s) => ({
      url: `${SITE_URL}/${s}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    // Perfiles INSIGN (próximamente rutas /handle dinámicas)
    {
      url: `${SITE_URL}/jcarlos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/valentina`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/mateo`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/isabel`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/hdelatorre`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // Páginas legales
    {
      url: `${SITE_URL}/privacidad`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terminos`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
