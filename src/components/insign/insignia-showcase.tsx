"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Wallet,
  MessageCircle,
  Calendar,
  Lock,
  Volume2,
  VolumeX,
  ShieldCheck,
  Send,
  Ruler,
  Target,
  Eye,
  Network,
  Brain,
  Clock,
} from "lucide-react";
import { Reveal, MaskReveal } from "./reveal";
import { cn } from "@/lib/utils";

/* =========================================================
   5 MACHOTES — DATA (Schema insignia_profile del manual)
   ========================================================= */
type InsigniaData = {
  id: string;
  n: string;
  name: string;
  for: string;
  icon: typeof Ruler;
  visual: string;
  hero: {
    name: string;
    title: string;
    status_badge: string;
    credibility: string[];
  };
  manifesto: string;
  signature: string;
  vault: { case_title: string; metric: string; year: string }[];
  concierge: {
    whatsapp: string;
    calendly: string;
    calendly_scarcity: string;
  };
  // Estilo visual del machote
  style: {
    hero_layout: "mono-grid" | "centered-warm" | "video-quote" | "logos-marquee" | "asymmetric-void";
    manifesto_weight: "data" | "aggressive" | "editorial" | "soft" | "minimal";
    accent_label: string;
  };
};

const INSIGNIAS: InsigniaData[] = [
  {
    id: "architect",
    n: "01",
    name: "The Architect",
    for: "Consultores · Financieros",
    icon: Ruler,
    visual: "Tipografía monoespaciada, datos como prueba",
    hero: {
      name: "J. Carlos Méndez",
      title: "Arquitecto de Reestructuraciones",
      status_badge: "ACEPTANDO MANDATOS Q3",
      credibility: ["Forbes Council", "Harvard Exec Ed."],
    },
    manifesto:
      "Asesoro a juntas directivas en momentos de inflexión. Reestructuro lo que otros solo diagnostican. Mi firma no se mide en proyectos: se mide en deltas.",
    signature: "JCM",
    vault: [
      { case_title: "Fusión Cross-Border", metric: "$450M", year: "2024" },
      { case_title: "Due Diligence Industrial", metric: "$120M", year: "2023" },
      { case_title: "Optimización EBITDA", metric: "8×", year: "2022" },
      { case_title: "Turnaround Hotelero", metric: "$78M", year: "2021" },
    ],
    concierge: {
      whatsapp: "+34 600 000 000",
      calendly: "cal.com/jcarlos/briefing",
      calendly_scarcity: "3 cupos · Q3 2026",
    },
    style: {
      hero_layout: "mono-grid",
      manifesto_weight: "data",
      accent_label: "Exactitud",
    },
  },
  {
    id: "closer",
    n: "02",
    name: "The Closer",
    for: "Ventas B2B · Real Estate Premium",
    icon: Target,
    visual: "Manifiesto prominente, CTA Calendly omnipresente",
    hero: {
      name: "Valentina Rivas",
      title: "Closer · Real Estate Premium",
      status_badge: "DISPONIBLE PARA 3 MANDATOS Q3",
      credibility: ["Top 1% Christie's", "Forbes 30under30"],
    },
    manifesto:
      "Cierro. Punto. No hay llamado a acción que no termine en reunión. No hay reunión que no termine en mandato. Si llegaste hasta aquí, ya estás a un toque de decir que sí.",
    signature: "VR",
    vault: [
      { case_title: "Ventas cerradas YTD", metric: "$89M", year: "2024" },
      { case_title: "Deals firmados", metric: "47", year: "2024" },
      { case_title: "Promedio de cierre", metric: "14d", year: "2024" },
      { case_title: "Ticket medio", metric: "$1.9M", year: "2024" },
    ],
    concierge: {
      whatsapp: "+34 600 000 001",
      calendly: "cal.com/valentina/call",
      calendly_scarcity: "3 cupos · esta semana",
    },
    style: {
      hero_layout: "centered-warm",
      manifesto_weight: "aggressive",
      accent_label: "Cierre",
    },
  },
  {
    id: "visionary",
    n: "03",
    name: "The Visionary",
    for: "Speakers · Fundadores",
    icon: Eye,
    visual: "Video hero, audio ambiental, citas editoriales",
    hero: {
      name: "Mateo Alarcón",
      title: "Speaker · Fundador",
      status_badge: "KEYNOTE EN PREPARACIÓN · TEDx Madrid",
      credibility: ["TEDx Speaker", "Wired LATAM"],
    },
    manifesto:
      "El futuro no se predice. Se inaugura. Y yo te digo desde dónde. Cada keynote que doy no es una conferencia: es un manifiesto editorial en movimiento.",
    signature: "MA",
    vault: [
      { case_title: "Keynotes TEDx", metric: "12", year: "2024" },
      { case_title: "Vistas acumuladas", metric: "2.5M", year: "2024" },
      { case_title: "Conferencias privadas", metric: "18", year: "2024" },
      { case_title: "Bookings confirmados Q3", metric: "9", year: "2024" },
    ],
    concierge: {
      whatsapp: "+34 600 000 002",
      calendly: "cal.com/mateo/keynote",
      calendly_scarcity: "2 fechas · Q3 2026",
    },
    style: {
      hero_layout: "video-quote",
      manifesto_weight: "editorial",
      accent_label: "Visión",
    },
  },
  {
    id: "connector",
    n: "04",
    name: "The Connector",
    for: "Inversores · Networking",
    icon: Network,
    visual: "Red de contactos visible, logos en marquee",
    hero: {
      name: "Isabel Ferrer",
      title: "Inversora · Board Member",
      status_badge: "ABIERTA A MANDATOS ADVISORY Q4",
      credibility: ["Sequoia Scout", "Endeavor Mentor"],
    },
    manifesto:
      "Conozco a quien necesitas conocer. Mi valor no es lo que sé, es a quién puedo llamarte ahora. Cada introducción que hago tiene un coste: mi reputación. Por eso solo la hago cuando vale.",
    signature: "IF",
    vault: [
      { case_title: "Deals mentorados", metric: "47", year: "2024" },
      { case_title: "Exits acompañados", metric: "23", year: "2024" },
      { case_title: "Capital movido", metric: "$340M", year: "2024" },
      { case_title: "Boards activos", metric: "6", year: "2024" },
    ],
    concierge: {
      whatsapp: "+34 600 000 003",
      calendly: "cal.com/isabel/intro",
      calendly_scarcity: "5 cupos · Q4 2026",
    },
    style: {
      hero_layout: "logos-marquee",
      manifesto_weight: "soft",
      accent_label: "Red",
    },
  },
  {
    id: "mastermind",
    n: "05",
    name: "The Mastermind",
    for: "Abogados · Advisors",
    icon: Brain,
    visual: "Diseño asimétrico, espacio negativo extremo",
    hero: {
      name: "H. De la Torre",
      title: "Socio · M&A Cross-Border",
      status_badge: "CONSULTA BAJO NDA",
      credibility: ["Chambers LatAm", "Magic Circle"],
    },
    manifesto:
      "Discreción. Estrategia. Ejecución. En ese orden. Lo que se habla aquí, no se habla fuera. Lo que se firma aquí, cambia mercados.",
    signature: "HDT",
    vault: [
      { case_title: "Mandato activo", metric: "Confidencial", year: "2024–2026" },
      { case_title: "Mandato anterior", metric: "Confidencial", year: "2022–2024" },
      { case_title: "Pro bono", metric: "1 / año", year: "—" },
      { case_title: "Disponibilidad", metric: "Cerrada Q3", year: "2026" },
    ],
    concierge: {
      whatsapp: "Bajo solicitud",
      calendly: "cal.com/hdt/consulta",
      calendly_scarcity: "1 cupo · Q4 2026",
    },
    style: {
      hero_layout: "asymmetric-void",
      manifesto_weight: "minimal",
      accent_label: "Discreción",
    },
  },
];

/* =========================================================
   SHOWCASE
   ========================================================= */
export function InsigniaShowcase() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [briefingMode, setBriefingMode] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [ephemeral, setEphemeral] = useState(false);
  const [visitorName, setVisitorName] = useState("");
  const [ephemeralTime, setEphemeralTime] = useState(24 * 60 * 60); // 24h en segundos

  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Countdown efímero
  useEffect(() => {
    if (!ephemeral) return;
    const id = setInterval(() => {
      setEphemeralTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [ephemeral]);

  const formatCountdown = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const insignia = INSIGNIAS[active];

  return (
    <section
      id="showcase"
      ref={ref}
      className="relative py-28 lg:py-40 overflow-hidden cursor-aware"
    >
      {/* Glow ambiental */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-copper/5 blur-[140px]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-[860px] mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="mono-tag">El Producto Final · La Insignia</span>
          </div>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.02em] text-balance kinetic-display">
            <MaskReveal>Lo que tu contacto ve</MaskReveal>
            <MaskReveal delay={0.1}>
              cuando <span className="text-copper-gradient">escanea tu QR.</span>
            </MaskReveal>
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-8 text-lg text-platinum/65 leading-relaxed max-w-[680px]">
              La micro-experiencia completa. Seis secciones, cinco arquetipos, y
              tres funcionalidades next-level. Cambia entre machotes y activa las
              opciones para ver cómo se siente entregar una INSIGN.
            </p>
          </Reveal>
        </div>

        {/* Selector de machotes */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-8">
            {INSIGNIAS.map((a, i) => (
              <button
                key={a.id}
                onClick={() => setActive(i)}
                className={cn(
                  "group p-4 rounded-xl border transition-all duration-500 text-left",
                  active === i
                    ? "border-copper/40 bg-copper/5 glow-copper"
                    : "border-white/[0.05] bg-graphite/40 hover:border-white/[0.1]"
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <a.icon
                    size={14}
                    className={active === i ? "text-copper" : "text-platinum/50"}
                    strokeWidth={1.5}
                  />
                  <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/60">
                    {a.n}
                  </span>
                </div>
                <div
                  className={cn(
                    "font-display text-sm font-medium tracking-tight leading-tight",
                    active === i ? "text-platinum" : "text-platinum/70"
                  )}
                >
                  {a.name}
                </div>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Controles Next-Level */}
        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center gap-3 mb-10 p-4 rounded-2xl border border-white/[0.06] bg-graphite/40">
            <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mr-2">
              / Funcionalidades next-level
            </span>

            {/* Modo Briefing toggle */}
            <button
              onClick={() => setBriefingMode((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono-lux uppercase tracking-wider transition-all",
                briefingMode
                  ? "border-copper/40 bg-copper/10 text-copper"
                  : "border-white/[0.06] bg-graphite text-platinum/55 hover:text-platinum"
              )}
            >
              <Lock size={12} /> Modo Briefing {briefingMode ? "ON" : "OFF"}
            </button>

            {/* Audio Ambiental toggle */}
            <button
              onClick={() => setAudioOn((v) => !v)}
              className={cn(
                "inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono-lux uppercase tracking-wider transition-all",
                audioOn
                  ? "border-copper/40 bg-copper/10 text-copper"
                  : "border-white/[0.06] bg-graphite text-platinum/55 hover:text-platinum"
              )}
            >
              {audioOn ? <Volume2 size={12} /> : <VolumeX size={12} />} Audio Ambiental {audioOn ? "ON" : "OFF"}
            </button>

            {/* Tarjeta Efímera */}
            <button
              onClick={() => {
                if (!ephemeral) {
                  const name = prompt("Nombre del prospecto (simulación):", "Alejandra");
                  if (name) {
                    setVisitorName(name);
                    setEphemeral(true);
                    setEphemeralTime(24 * 60 * 60);
                  }
                } else {
                  setEphemeral(false);
                }
              }}
              className={cn(
                "inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono-lux uppercase tracking-wider transition-all",
                ephemeral
                  ? "border-copper/40 bg-copper/10 text-copper"
                  : "border-white/[0.06] bg-graphite text-platinum/55 hover:text-platinum"
              )}
            >
              <Clock size={12} /> Tarjeta Efímera {ephemeral ? "ON" : "OFF"}
            </button>

            {ephemeral && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-mono-lux text-[10px] uppercase tracking-widest text-copper-bright"
              >
                · Vence en {formatCountdown(ephemeralTime)}
              </motion.span>
            )}
          </div>
        </Reveal>

        {/* LA INSIGNIA — Micro-landing real */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-copper/25 bg-gradient-to-br from-graphite via-obsidian to-graphite overflow-hidden glow-copper">
            {/* Halo dinámico */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-copper/8 blur-[120px] pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={insignia.id + (briefingMode ? "-b" : "") + (ephemeral ? "-e" : "")}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* ═══ 1. EL SELLO (Hero) ═══ */}
                <Sello insignia={insignia} ephemeral={ephemeral} visitorName={visitorName} />

                {/* ═══ 2. EL MANIFIESTO ═══ */}
                <Manifiesto insignia={insignia} />

                {/* ═══ 3. LA BÓVEDA (Track Record) ═══ */}
                <Boveda insignia={insignia} />

                {/* ═══ 4. EL CONSERJE (CTAs) ═══ */}
                <Conserje
                  insignia={insignia}
                  briefingMode={briefingMode}
                  audioOn={audioOn}
                />

                {/* ═══ 5. EL ECOSISTEMA (Footer) ═══ */}
                <Ecosistema insignia={insignia} />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Nota técnica */}
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl border border-white/[0.05] bg-graphite/30">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
              <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/55">
                Cada perfil /jcarlos, /valentina, /mateo… se renderiza con su machote asignado desde Sanity.
              </span>
            </div>
            <span className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/60">
              Schema Person + ProfilePage inyectado por perfil
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   1. EL SELLO (Hero asimétrico)
   ========================================================= */
function Sello({
  insignia,
  ephemeral,
  visitorName,
}: {
  insignia: InsigniaData;
  ephemeral: boolean;
  visitorName: string;
}) {
  const layout = insignia.style.hero_layout;

  // Mastermind: asimétrico extremo
  if (layout === "asymmetric-void") {
    return (
      <div className="p-10 lg:p-20 min-h-[440px] flex flex-col justify-between">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="mono-tag mb-4">/ Sello</div>
            <h3 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-platinum leading-[1]">
              {insignia.hero.name}
            </h3>
            <div className="text-platinum/55 mt-2">{insignia.hero.title}</div>
            <div className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-full border border-copper/30 bg-copper/5">
              <span className="w-1 h-1 rounded-full bg-copper" />
              <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
                {insignia.hero.status_badge}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 mt-12">
          <div className="col-span-6 lg:col-span-3 lg:col-start-2">
            {insignia.hero.credibility.map((c) => (
              <div key={c} className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/35 py-1">
                · {c}
              </div>
            ))}
          </div>
        </div>

        {ephemeral && (
          <EphemeralBanner visitorName={visitorName} />
        )}
      </div>
    );
  }

  // Connector: logos marquee + foto pequeña
  if (layout === "logos-marquee") {
    return (
      <div className="p-8 lg:p-14">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="mono-tag mb-4">/ Sello</div>
            <h3 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight text-platinum">
              {insignia.hero.name}
            </h3>
            <div className="text-platinum/55 mt-2 mb-5">{insignia.hero.title}</div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/30 bg-copper/5">
              <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
              <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
                {insignia.hero.status_badge}
              </span>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              {insignia.hero.credibility.map((c) => (
                <div key={c} className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-graphite-soft/50 font-mono-lux text-[10px] uppercase tracking-widest text-platinum/55">
                  {c}
                </div>
              ))}
            </div>
          </div>

          {/* Marquee de "red" */}
          <div className="order-1 lg:order-2">
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper/60 mb-4">
              / Red activa · 47 contactos
            </div>
            <div className="marquee-container relative overflow-hidden rounded-2xl border border-white/[0.06] bg-graphite/40 p-4">
              <div className="marquee-track gap-2">
                {[...Array(2)].flatMap((_, dup) =>
                  ["Sequoia", "Y Combinator", "a16z", "Endeavor", "Founders Fund", "Index", "Greylock"].map((l, i) => (
                    <div
                      key={`${dup}-${i}`}
                      className="shrink-0 px-4 py-2 rounded-lg border border-white/[0.06] bg-obsidian/60 font-display text-sm font-medium text-platinum/65"
                    >
                      {l}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {ephemeral && <EphemeralBanner visitorName={visitorName} />}
      </div>
    );
  }

  // Visionary: video/quote hero
  if (layout === "video-quote") {
    return (
      <div className="p-8 lg:p-14">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-center">
          <div>
            <div className="mono-tag mb-4">/ Sello</div>
            <h3 className="font-display text-4xl lg:text-6xl font-semibold tracking-tight text-platinum leading-[1]">
              {insignia.hero.name}
            </h3>
            <div className="text-platinum/55 mt-3 mb-5 text-lg">{insignia.hero.title}</div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-copper/30 bg-copper/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
              <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
                {insignia.hero.status_badge}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {insignia.hero.credibility.map((c) => (
                <div key={c} className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-graphite-soft/50 font-mono-lux text-[10px] uppercase tracking-widest text-platinum/55">
                  {c}
                </div>
              ))}
            </div>
          </div>

          {/* Video / quote placeholder */}
          <div className="relative aspect-[4/3] rounded-2xl border border-copper/25 overflow-hidden bg-gradient-to-br from-copper/15 via-graphite to-obsidian">
            <div className="absolute inset-0 grid place-items-center p-8">
              <p className="font-display text-xl lg:text-2xl italic text-platinum/80 text-center leading-snug">
                "El futuro no se predice. Se inaugura."
              </p>
            </div>
            <div className="absolute bottom-3 right-3 font-mono-lux text-[10px] uppercase tracking-widest text-copper/60">
              · Keynote teaser
            </div>
          </div>
        </div>

        {ephemeral && <EphemeralBanner visitorName={visitorName} />}
      </div>
    );
  }

  // Closer: hero centrado cálido
  if (layout === "centered-warm") {
    return (
      <div className="p-10 lg:p-16 text-center">
        <div className="flex justify-center mb-5">
          <div className="mono-tag">/ Sello</div>
        </div>

        <div className="mx-auto w-32 h-32 lg:w-40 lg:h-40 rounded-2xl bg-gradient-to-br from-copper/30 via-graphite to-obsidian border border-copper/30 mb-6 overflow-hidden relative">
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-50">
            <defs>
              <radialGradient id="silh-closer" cx="50%" cy="35%">
                <stop offset="0%" stopColor="#E5E4E2" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#E5E4E2" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="70" r="32" fill="url(#silh-closer)" />
            <ellipse cx="100" cy="180" rx="70" ry="50" fill="url(#silh-closer)" />
          </svg>
        </div>

        <h3 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight text-platinum">
          {insignia.hero.name}
        </h3>
        <div className="text-platinum/55 mt-2 mb-5">{insignia.hero.title}</div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-copper/40 bg-copper/10 mb-6 glow-copper">
          <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
          <span className="font-mono-lux text-[11px] uppercase tracking-wider text-copper-bright">
            {insignia.hero.status_badge}
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {insignia.hero.credibility.map((c) => (
            <div key={c} className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-graphite-soft/50 font-mono-lux text-[10px] uppercase tracking-widest text-platinum/55">
              {c}
            </div>
          ))}
        </div>

        {ephemeral && <EphemeralBanner visitorName={visitorName} />}
      </div>
    );
  }

  // Architect: mono-grid por defecto
  return (
    <div className="p-8 lg:p-14">
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-12 items-start">
        <div>
          <div className="mono-tag mb-4">/ Sello</div>
          <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-2">
            ID: {insignia.id.toUpperCase()} · v6.0
          </div>
          <h3 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight text-platinum">
            {insignia.hero.name}
          </h3>
          <div className="font-mono-lux text-sm text-platinum/60 mt-2 mb-5">
            {insignia.hero.title}
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-copper/30 bg-copper/5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
            <span className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
              {insignia.hero.status_badge}
            </span>
          </div>
          <div className="space-y-1.5">
            {insignia.hero.credibility.map((c) => (
              <div key={c} className="font-mono-lux text-[11px] uppercase tracking-wider text-platinum/55 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-copper/50" />
                {c}
              </div>
            ))}
          </div>
        </div>

        {/* Foto editorial con mask radial */}
        <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl overflow-hidden border border-copper/15">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(184,115,51,0.25) 0%, rgba(21,21,31,1) 65%, rgba(10,10,15,1) 100%)",
              maskImage: "radial-gradient(circle at 50% 35%, black 0%, black 50%, transparent 90%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 35%, black 0%, black 50%, transparent 90%)",
            }}
          />
          {/* Silueta editorial */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-40">
            <defs>
              <radialGradient id="silh-architect" cx="50%" cy="35%">
                <stop offset="0%" stopColor="#E5E4E2" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#E5E4E2" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="70" r="32" fill="url(#silh-architect)" />
            <ellipse cx="100" cy="180" rx="70" ry="50" fill="url(#silh-architect)" />
          </svg>
          <div className="absolute bottom-3 left-3 font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
            · Editorial · B/N
          </div>
        </div>
      </div>

      {ephemeral && <EphemeralBanner visitorName={visitorName} />}
    </div>
  );
}

/* =========================================================
   2. EL MANIFIESTO
   ========================================================= */
function Manifiesto({ insignia }: { insignia: InsigniaData }) {
  const weight = insignia.style.manifesto_weight;
  const isMinimal = weight === "minimal";
  const isEditorial = weight === "editorial";
  const isAggressive = weight === "aggressive";

  return (
    <div
      className={cn(
        "relative px-8 lg:px-16 py-16 lg:py-24 border-t border-white/[0.05]",
        isMinimal && "py-24 lg:py-40"
      )}
    >
      <div className="max-w-[760px] mx-auto text-center">
        <div className="font-mono-lux text-[10px] uppercase tracking-widest text-copper mb-6">
          / Manifiesto
        </div>
        <p
          className={cn(
            "font-display tracking-tight leading-snug text-balance",
            isMinimal && "text-2xl lg:text-3xl font-light text-platinum/85",
            isEditorial && "text-3xl lg:text-4xl italic font-light text-platinum",
            isAggressive && "text-3xl lg:text-4xl font-medium text-platinum",
            !isMinimal && !isEditorial && !isAggressive && "text-2xl lg:text-3xl font-light text-platinum/90"
          )}
        >
          {insignia.manifesto}
        </p>

        {/* Firma SVG que se dibuja */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className={cn("flex justify-center", isMinimal ? "mt-16" : "mt-10")}
        >
          <svg
            width={140}
            height={50}
            viewBox="0 0 140 50"
            className="text-copper"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          >
            <motion.path
              d="M5 35 Q 20 5, 35 25 T 70 30 Q 90 35, 110 15 T 135 25"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.text
              x="70"
              y="48"
              textAnchor="middle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="font-mono-lux"
              style={{ fontSize: 8, letterSpacing: "0.2em", fill: "currentColor" }}
            >
              {insignia.signature}
            </motion.text>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

/* =========================================================
   3. LA BÓVEDA (Track Record)
   ========================================================= */
function Boveda({ insignia }: { insignia: InsigniaData }) {
  return (
    <div className="px-8 lg:px-14 py-14 lg:py-20 border-t border-white/[0.05]">
      <div className="flex items-center justify-between mb-8">
        <div className="mono-tag">/ La Bóveda · Track Record</div>
        <span className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
          {insignia.vault.length} expedientes
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {insignia.vault.map((v, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="card-graphite bento-spotlight p-5 group"
          >
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40 mb-3">
              0{i + 1} · {v.year}
            </div>
            <div className="font-display text-3xl lg:text-4xl font-semibold mb-2">
              <span className="text-copper-gradient">{v.metric}</span>
            </div>
            <div className="text-xs text-platinum/55 leading-snug">{v.case_title}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   4. EL CONSERJE (CTAs)
   ========================================================= */
function Conserje({
  insignia,
  briefingMode,
  audioOn,
}: {
  insignia: InsigniaData;
  briefingMode: boolean;
  audioOn: boolean;
}) {
  const [briefingSubmitted, setBriefingSubmitted] = useState(false);

  if (briefingMode) {
    return (
      <div className="px-8 lg:px-14 py-14 lg:py-20 border-t border-white/[0.05]">
        <div className="max-w-[640px] mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="mono-tag">/ El Conserje · Modo Briefing</div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-copper/30 bg-copper/5">
              <Lock size={10} className="text-copper" />
              <span className="font-mono-lux text-[9px] uppercase tracking-widest text-copper-bright">
                Acceso restringido
              </span>
            </span>
          </div>

          {briefingSubmitted ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-2xl p-8 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-copper/20 border border-copper/40 grid place-items-center mx-auto mb-4">
                <ShieldCheck size={20} className="text-copper" />
              </div>
              <h4 className="font-display text-2xl font-medium text-platinum mb-2">
                Solicitud de audiencia recibida
              </h4>
              <p className="text-sm text-platinum/55 leading-relaxed">
                El equipo de {insignia.hero.name} revisará tu solicitud y te
                contactará en menos de 24 horas hábiles si hay encaje.
              </p>
            </motion.div>
          ) : (
            <div className="glass-card rounded-2xl p-6 lg:p-8">
              <p className="text-platinum/65 leading-relaxed mb-6 text-sm">
                {insignia.hero.name} recibe muchas solicitudes. Para proteger su
                tiempo, el contacto directo está oculto. Cuéntanos brevemente tu
                caso y el equipo decidirá si hay encaice para una audiencia.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBriefingSubmitted(true);
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="input-lux w-full text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Tu correo profesional"
                  className="input-lux w-full text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Contexto del mandato (1 párrafo)"
                  className="input-lux w-full text-sm resize-none"
                />
                <button
                  type="submit"
                  className="btn-primary-lux w-full text-sm"
                >
                  Solicitar audiencia
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="px-8 lg:px-14 py-14 lg:py-20 border-t border-white/[0.05]">
      <div className="flex items-center justify-between mb-8">
        <div className="mono-tag">/ El Conserje</div>
        {audioOn && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-copper/30 bg-copper/5">
            <Volume2 size={10} className="text-copper animate-pulse" />
            <span className="font-mono-lux text-[9px] uppercase tracking-widest text-copper-bright">
              Audio ambiental · Activo
            </span>
          </span>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        {/* WhatsApp */}
        <a
          href={`https://wa.me/${insignia.concierge.whatsapp.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="card-graphite bento-spotlight p-6 group hover:border-copper/30 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-copper/10 border border-copper/25 grid place-items-center mb-4">
            <MessageCircle size={18} className="text-copper" strokeWidth={1.5} />
          </div>
          <h4 className="font-display text-lg font-medium text-platinum mb-1">
            WhatsApp directo
          </h4>
          <p className="text-xs text-platinum/50 mb-3">
            Mensaje pre-cargado con tu presentación lista.
          </p>
          <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/70">
            {insignia.concierge.whatsapp}
          </div>
        </a>

        {/* Calendly */}
        <a
          href={`https://${insignia.concierge.calendly}`}
          target="_blank"
          rel="noopener noreferrer"
          className="card-graphite bento-spotlight p-6 group hover:border-copper/30 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-copper/10 border border-copper/25 grid place-items-center mb-4">
            <Calendar size={18} className="text-copper" strokeWidth={1.5} />
          </div>
          <h4 className="font-display text-lg font-medium text-platinum mb-1">
            Agendar briefing
          </h4>
          <p className="text-xs text-platinum/50 mb-3">
            30 minutos. Sin compromiso. Decides después.
          </p>
          <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper-bright">
            {insignia.concierge.calendly_scarcity}
          </div>
        </a>

        {/* Wallet */}
        <button className="card-graphite bento-spotlight p-6 group hover:border-copper/30 transition-colors text-left">
          <div className="w-10 h-10 rounded-xl bg-copper/10 border border-copper/25 grid place-items-center mb-4">
            <Wallet size={18} className="text-copper" strokeWidth={1.5} />
          </div>
          <h4 className="font-display text-lg font-medium text-platinum mb-1">
            Guardar en Wallet
          </h4>
          <p className="text-xs text-platinum/50 mb-3">
            Apple y Google. Te encuentra con dos toques desde hoy.
          </p>
          <div className="font-mono-lux text-[10px] uppercase tracking-wider text-copper/70">
            .pkpass · JSON Google
          </div>
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   5. EL ECOSISTEMA (Footer)
   ========================================================= */
function Ecosistema({ insignia }: { insignia: InsigniaData }) {
  return (
    <div className="px-8 lg:px-14 py-8 lg:py-10 border-t border-white/[0.05] bg-obsidian/40">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md border border-copper/40 grid place-items-center">
            <span className="font-display font-semibold text-copper text-sm">I</span>
          </div>
          <div>
            <div className="font-display text-sm font-medium text-platinum">
              {insignia.hero.name}
            </div>
            <div className="font-mono-lux text-[10px] uppercase tracking-widest text-platinum/40">
              Insignia · {insignia.id} · v6.0
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-copper/25 bg-copper/5">
            <ShieldCheck size={11} className="text-copper" />
            <span className="font-mono-lux text-[9px] uppercase tracking-widest text-copper-bright">
              Insignia Verificada · Nexus Themis
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Banner efímero (token de 24h)
   ========================================================= */
function EphemeralBanner({ visitorName }: { visitorName: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6 mx-auto max-w-[560px] p-4 rounded-xl border border-copper/30 bg-copper/5 flex items-center gap-3"
    >
      <Clock size={16} className="text-copper shrink-0" />
      <div className="text-sm">
        <span className="text-platinum">Documento desbloqueado para {visitorName}</span>
        <span className="text-platinum/50"> · Vence en 23:59</span>
      </div>
    </motion.div>
  );
}
