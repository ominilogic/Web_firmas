"use client";

import { useEffect, useState, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  Clock,
  ChevronRight,
  Database,
  Globe,
  UserCheck,
  Trash2,
  ShieldAlert,
  Mail,
  Repeat,
  CreditCard,
  Shield,
  Brain,
  Ban,
  Scale,
  AlertTriangle,
  Cookie,
  Settings,
  Printer,
  Home,
  type LucideIcon,
} from "lucide-react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { BackToTop } from "./back-to-top";
import { Reveal, MaskReveal } from "./reveal";

/** Mapper de nombres de icono a componente. Evita pasar funciones como props. */
const ICON_MAP: Record<string, LucideIcon> = {
  FileText,
  Database,
  Globe,
  UserCheck,
  Clock,
  Trash2,
  ShieldAlert,
  Mail,
  ShieldCheck,
  Repeat,
  CreditCard,
  Shield,
  Brain,
  Ban,
  Scale,
  AlertTriangle,
  Cookie,
  Settings,
  ChevronRight,
};

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  /** Nombre del icono Lucide (sin prefijo). Se resuelve internamente. */
  iconName?: string;
}

interface LegalLayoutProps {
  title: string;
  titleAccent: string;
  badge: string;
  description: string;
  /** Slug corto para breadcrumbs y JSON-LD. Ej: "privacidad". */
  slug: string;
  meta: {
    version: string;
    lastUpdate: string;
    jurisdiction: string;
    nextReview: string;
  };
  sections: LegalSection[];
  children: ReactNode;
}

/**
 * Layout premium para páginas legales.
 * Aplica todas las tendencias 2026-2027:
 * - Mesh gradient orbital
 * - Cursor-aware spotlight
 * - Noise texture
 * - TOC sticky con scroll-spy (resalta sección activa)
 * - Pill-live "Documento vigente"
 * - Sello criptográfico Nexus Themis Legal
 * - Hairline glow dividers
 * - Animaciones de entrada ricas
 */
export function LegalLayout({
  title,
  titleAccent,
  badge,
  description,
  slug,
  meta,
  sections,
  children,
}: LegalLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || "");

  // Scroll-spy: detecta qué sección está en viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Inyectar JSON-LD (WebPage + BreadcrumbList) en client
  useEffect(() => {
    const SITE_URL = "https://INSIGN.omnilogic.com.mx";
    const fullTitle = `${title} ${titleAccent}`;
    const pageUrl = `${SITE_URL}/${slug}`;

    const webPageLd = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: fullTitle,
      description: description.substring(0, 160),
      url: pageUrl,
      inLanguage: "es-MX",
      isPartOf: {
        "@type": "WebSite",
        name: "INSIGN",
        url: SITE_URL,
      },
      dateModified: "2026-06-29",
      datePublished: "2026-06-29",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Legal",
            item: `${SITE_URL}/#faq`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: fullTitle,
            item: pageUrl,
          },
        ],
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = `ld-legal-${slug}`;
    script.textContent = JSON.stringify(webPageLd);

    // Evitar duplicados
    const existing = document.getElementById(`ld-legal-${slug}`);
    if (existing) existing.remove();
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById(`ld-legal-${slug}`);
      if (s) s.remove();
    };
  }, [title, titleAccent, description, slug]);

  const handleTocClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col mesh-gradient-animated">
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />

      <div className="flex-1 relative pt-32 pb-20 cursor-aware noise-texture">
        {/* Glow ambiental */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-copper/5 blur-[140px]" />
        </div>

        {/* Patrón dodecaédrico */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'><g fill='none' stroke='%23B87333' stroke-width='0.4'><polygon points='90,15 145,55 130,125 50,125 35,55'/><polygon points='90,15 145,55 90,80 35,55'/><polygon points='35,55 90,80 50,125'/><polygon points='145,55 90,80 130,125'/></g></svg>\")",
          }}
        />

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 z-10">
          {/* ── Breadcrumbs ── */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono-lux uppercase tracking-widest text-platinum/40">
              <li>
                <a href="/" className="hover:text-copper transition-colors flex items-center gap-1.5">
                  <Home size={11} />
                  <span>Inicio</span>
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={11} className="text-platinum/20" />
              </li>
              <li>
                <span className="text-platinum/50">Legal</span>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={11} className="text-platinum/20" />
              </li>
              <li>
                <span className="text-copper">{title} {titleAccent}</span>
              </li>
            </ol>
          </nav>

          {/* ── Header ── */}
          <div className="max-w-[820px] mb-16 lg:mb-20">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="mono-tag">/ Legal</span>
              <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
                {badge}
              </span>
              <div className="pill-live ml-auto sm:ml-0">
                <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright">
                  Documento vigente
                </span>
              </div>
            </div>

            <h1 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance mb-6 kinetic-display">
              <MaskReveal>{title}</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="text-copper-gradient">{titleAccent}</span>
              </MaskReveal>
            </h1>

            <p className="text-lg lg:text-xl text-platinum/65 leading-relaxed max-w-[680px]">
              {description}
            </p>

            {/* Meta cards */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
              {[
                { label: "Versión", value: meta.version, icon: FileText },
                { label: "Última actualización", value: meta.lastUpdate, icon: Clock },
                { label: "Jurisdicción", value: meta.jurisdiction, icon: ShieldCheck },
                { label: "Próxima revisión", value: meta.nextReview, icon: ChevronRight },
              ].map((m) => (
                <Reveal key={m.label}>
                  <div className="bg-graphite p-4 lg:p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <m.icon size={12} className="text-copper/60" />
                      <span className="font-mono-lux text-[9px] uppercase tracking-widest text-platinum/40">
                        {m.label}
                      </span>
                    </div>
                    <div className="text-sm text-platinum/85 font-medium leading-snug">
                      {m.value}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="hairline-glow mt-10" />
          </div>

          {/* ── Layout 2 columnas: TOC + Contenido ── */}
          <div className="grid lg:grid-cols-[260px_1fr] gap-12 lg:gap-16">
            {/* TOC sticky con scroll-spy */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-4">
                  / Índice
                </div>
                <nav className="space-y-1">
                  {sections.map((s) => {
                    const TocIcon = s.iconName ? ICON_MAP[s.iconName] : null;
                    return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={(e) => handleTocClick(e, s.id)}
                      className={`group flex items-start gap-3 py-2 px-3 rounded-lg text-sm transition-all duration-300 ${
                        activeSection === s.id
                          ? "bg-copper/10 border-l-2 border-copper text-platinum"
                          : "border-l-2 border-transparent text-platinum/55 hover:text-platinum hover:bg-white/[0.02]"
                      }`}
                    >
                      <span
                        className={`font-mono-lux text-[10px] uppercase tracking-wider pt-0.5 shrink-0 ${
                          activeSection === s.id
                            ? "text-copper"
                            : "text-platinum/30 group-hover:text-copper/60"
                        }`}
                      >
                        {s.number}
                      </span>
                      {TocIcon && (
                        <TocIcon
                          size={12}
                          strokeWidth={1.5}
                          className={`shrink-0 mt-0.5 ${
                            activeSection === s.id
                              ? "text-copper"
                              : "text-platinum/30 group-hover:text-copper/60"
                          }`}
                        />
                      )}
                      <span className="leading-snug">{s.title}</span>
                    </a>
                    );
                  })}
                </nav>

                {/* Sello criptográfico legal */}
                <div className="mt-10 p-4 rounded-xl border border-copper/20 bg-copper/5">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck size={12} className="text-copper" />
                    <span className="font-mono-lux text-[9px] uppercase tracking-widest text-copper-bright">
                      Documento verificado
                    </span>
                  </div>
                  <div className="font-mono-lux text-[10px] text-platinum/50 leading-relaxed">
                    Nexus Themis Legal
                    <br />
                    SHA-256 · {meta.version}
                  </div>
                </div>
              </div>
            </aside>

            {/* Contenido principal */}
            <div className="min-w-0">
              <article className="space-y-0">
                {children}
              </article>

              {/* Cierre del documento */}
              <div className="mt-20 pt-10 border-t border-white/[0.06]">
                <div className="hairline-glow mb-10" />
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                    <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/45">
                      Fin del documento · {meta.version}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => {
                        if (typeof navigator !== "undefined" && "vibrate" in navigator) {
                          navigator.vibrate(10);
                        }
                        window.print();
                      }}
                      className="inline-flex items-center gap-2 text-platinum/60 hover:text-copper transition-colors font-mono-lux text-[10px] uppercase tracking-widest group"
                      aria-label="Imprimir o guardar como PDF"
                    >
                      <Printer size={12} className="group-hover:scale-110 transition-transform" />
                      <span>Imprimir / PDF</span>
                    </button>
                    <a
                      href="/"
                      className="text-copper font-mono-lux text-[10px] uppercase tracking-widest hover:text-copper-bright transition-colors"
                    >
                      Volver al inicio →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <BackToTop />
    </main>
  );
}

/* =========================================================
   Subcomponentes para usar dentro del contenido legal
   ========================================================= */

interface LegalSectionBlockProps {
  id: string;
  number: string;
  title: string;
  /** Nombre del icono Lucide. Se resuelve internamente vía ICON_MAP. */
  iconName?: string;
  children: ReactNode;
}

/** Bloque de sección legal con número, título e icono. */
export function LegalSectionBlock({
  id,
  number,
  title,
  iconName,
  children,
}: LegalSectionBlockProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = iconName ? ICON_MAP[iconName] : null;

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 py-10 lg:py-14 border-t border-white/[0.05] first:border-t-0 first:pt-0"
    >
      <div className="flex items-start gap-4 mb-6">
        <span className="font-display text-2xl lg:text-3xl font-semibold text-copper/25 leading-none pt-1">
          {number}
        </span>
        {Icon && (
          <div className="shrink-0 w-9 h-9 rounded-lg bg-graphite border border-copper/20 grid place-items-center">
            <Icon size={15} className="text-copper" strokeWidth={1.5} />
          </div>
        )}
        <h2 className="font-display text-2xl lg:text-3xl font-medium text-platinum tracking-tight leading-tight pt-0.5 kinetic-display">
          {title}
        </h2>
      </div>
      <div className="pl-0 lg:pl-[52px] space-y-4 text-platinum/70 leading-relaxed">
        {children}
      </div>
    </motion.section>
  );
}

/** Párrafo con tipografía legible. */
export function LegalP({ children }: { children: ReactNode }) {
  return <p className="leading-relaxed">{children}</p>;
}

/** Highlight para términos clave. */
export function LegalStrong({ children }: { children: ReactNode }) {
  return <strong className="text-platinum font-medium">{children}</strong>;
}

/** Link externo/interno con estilo cobre. */
export function LegalLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-copper hover:text-copper-bright transition-colors underline decoration-copper/30 hover:decoration-copper underline-offset-4"
    >
      {children}
    </a>
  );
}

/** Sub-heading dentro de una sección. */
export function LegalH3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display text-lg font-medium text-platinum mt-8 mb-3">
      {children}
    </h3>
  );
}

/** Lista no ordenada con estilo cobre. */
export function LegalUL({ children }: { children: ReactNode }) {
  return <ul className="space-y-2 pl-1">{children}</ul>;
}

export function LegalLI({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-copper/60 mt-2.5" />
      <span>{children}</span>
    </li>
  );
}

/** Callout destacado (info, warning, important). */
export function LegalCallout({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "warning" | "important";
  title: string;
  children: ReactNode;
}) {
  const styles = {
    info: {
      border: "border-copper/20",
      bg: "bg-copper/5",
      icon: ShieldCheck,
      iconColor: "text-copper",
      label: "Información",
    },
    warning: {
      border: "border-amber-500/20",
      bg: "bg-amber-500/5",
      icon: ShieldCheck,
      iconColor: "text-amber-400",
      label: "Atención",
    },
    important: {
      border: "border-copper/40",
      bg: "bg-copper/10",
      icon: ShieldCheck,
      iconColor: "text-copper-bright",
      label: "Importante",
    },
  }[type];

  return (
    <div className={`my-6 p-5 rounded-xl border ${styles.border} ${styles.bg}`}>
      <div className="flex items-center gap-2 mb-2">
        <styles.icon size={14} className={styles.iconColor} />
        <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/70">
          {title}
        </span>
      </div>
      <div className="text-sm text-platinum/75 leading-relaxed">{children}</div>
    </div>
  );
}

/** Tabla simple para cookies, subprocesadores, etc. */
export function LegalTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/[0.06]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-graphite-soft">
            {headers.map((h, i) => (
              <th
                key={i}
                className="text-left px-4 py-3 font-mono-lux text-[10px] uppercase tracking-widest text-copper/70 border-b border-white/[0.06]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-white/[0.04] last:border-b-0 hover:bg-graphite/40 transition-colors"
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 ${
                    j === 0
                      ? "text-platinum font-medium"
                      : "text-platinum/65"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
