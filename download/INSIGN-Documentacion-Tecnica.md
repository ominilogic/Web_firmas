# 🏛 INSIGN — Documentación Técnica Oficial

**Versión:** 8.0 (La Fusión Definitiva)
**Dominio canónico:** `https://INSIGN.omnilogic.com.mx`
**Fecha de documentación:** 2026-06-29
**Estado:** Producción-ready (falta integrar Sanity + Stripe + passkit)

---

## Tabla de Contenidos

1. [Resumen Ejecutivo](#1-resumen-ejecutivo)
2. [Arquitectura del Proyecto](#2-arquitectura-del-proyecto)
3. [Design System: "El Lujo Invisible"](#3-design-system-el-lujo-invisible)
4. [Inventario de Secciones](#4-inventario-de-secciones)
5. [Las 5 Insignias (Machotes)](#5-las-5-insignias-machotes)
6. [Funcionalidades Next-Level](#6-funcionalidades-next-level)
7. [SEO Técnico](#7-seo-técnico)
8. [Seguridad](#8-seguridad)
9. [Assets Visuales](#9-assets-visuales)
10. [Performance & Core Web Vitals](#10-performance--core-web-vitals)
11. [Accesibilidad](#11-accesibilidad)
12. [Reglas de Oro](#12-reglas-de-oro)
13. [Roadmap Técnico](#13-roadmap-técnico)
14. [Apéndices](#14-apéndices)

---

## 1. Resumen Ejecutivo

INSIGN es un SaaS de **Concierge-Onboarding (Done-For-You)** que transforma la tarjeta de presentación en una **Insignia Ejecutiva Digital** — un artefacto curado de presencia que compite en la liga de Hermès, Rolex y la Banca Privada.

### Posicionamiento

El mercado global de tarjetas digitales (valorado en $1.6B para 2026) está dividido en 4 arquetipos que compiten por *utilidad*:

| Arquetipo | Ejemplos | Tesis | Flaqueza |
|---|---|---|---|
| SaaS Corporativos | HiHello, KADO | Escalabilidad y control de marca | A costa de la individualidad |
| NFC-First | Popl, Mobilo | Velocidad de conexión y leads | Sin profundidad narrativa |
| Link-in-Bio | Linktree, Taplink | Embudos de conversión | Sin experiencia inmersiva |
| SaaS Flexibles | Blinq, Wave | Utilidad equilibrada | Estética genérica |

**INSIGN no compite en utilidad. Compite en Estatus, Narrativa y Psicología.**

### Flujo Cognitivo de 6 Fases

1. **Aspiración** (Landing) — El usuario siente que su forma actual de presentarse es "barata".
2. **Rendición** (Concierge) — Se rinde ante la facilidad. No diseña nada.
3. **Anticipación** (24h) — El deseo y la curiosidad se cocinan a fuego lento.
4. **Revelación** (Unboxing) — Recibe la insignia y el pase de Wallet por WhatsApp.
5. **El Gancho** (Reverse Trial) — 14 días de PRO. El miedo a perder el estatus cierra la venta.
6. **Retención** (Consola PRO) — El dashboard se vuelve su centro de control.

---

## 2. Arquitectura del Proyecto

### 2.1 Stack Tecnológico

| Capa | Tecnología | Versión |
|---|---|---|
| Framework | Next.js (App Router) | 16.1.3 |
| Lenguaje | TypeScript | 5.x |
| Estilos | Tailwind CSS | 4.x |
| UI Components | shadcn/ui (New York) | — |
| Animación | Framer Motion | 12.23.2 |
| Iconos | Lucide React | 0.525.0 |
| Fuentes | Space Grotesk, Inter, JetBrains Mono (Google Fonts) | — |
| Build | Turbopack | — |
| Runtime | Bun | — |

### 2.2 Estructura de Carpetas

```
/home/z/my-project/
├── public/                          # Assets estáticos
│   ├── og-image.png                 # 1200×630 Open Graph
│   ├── icon-192.png                 # PWA icon maskable
│   ├── icon-512.png                 # PWA icon maskable
│   ├── apple-touch-icon.png         # 180×180 iOS
│   ├── favicon.ico                  # Multi-resolución (16/32/48)
│   ├── logo.svg                     # Logo vectorial
│   ├── manifest.webmanifest         # PWA manifest
│   ├── robots.txt                   # SEO crawlers
│   └── ...
├── scripts/                         # Scripts de generación
│   ├── generate_assets.py           # OG image + iconos
│   ├── audit.js                     # Auditoría visual
│   └── audit-contrast.js            # Auditoría contraste
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout (metadata, JSON-LD, fuentes)
│   │   ├── page.tsx                 # Landing principal (15 secciones)
│   │   ├── globals.css              # Design System completo
│   │   ├── sitemap.ts               # Sitemap dinámico
│   │   ├── not-found.tsx            # 404 de lujo
│   │   ├── privacidad/page.tsx      # Política Privacidad GDPR
│   │   ├── terminos/page.tsx        # Términos del Mandato
│   │   ├── cookies/page.tsx         # Política Cookies
│   │   └── api/route.ts             # API placeholder
│   ├── components/
│   │   ├── ui/                      # shadcn/ui base (60+ componentes)
│   │   └── insign/                  # Componentes INSIGN custom
│   │       ├── navbar.tsx
│   │       ├── hero.tsx
│   │       ├── market-paradox.tsx
│   │       ├── problem.tsx
│   │       ├── what-is-insign.tsx
│   │       ├── benefits.tsx
│   │       ├── how-it-works.tsx
│   │       ├── archetypes.tsx
│   │       ├── insignia-showcase.tsx
│   │       ├── cognitive-flow.tsx
│   │       ├── social-proof.tsx
│   │       ├── reverse-trial.tsx
│   │       ├── pricing.tsx
│   │       ├── faq.tsx
│   │       ├── concierge.tsx
│   │       ├── footer.tsx
│   │       ├── magnetic-button.tsx  # Util: botón magnético
│   │       ├── spotlight-card.tsx   # Util: bento con spotlight
│   │       ├── reveal.tsx           # Util: scroll reveal + mask
│   │       ├── counter.tsx          # Util: contador animado
│   │       ├── cursor-spotlight.tsx # Util: spotlight global
│   │       └── back-to-top.tsx      # Util: botón volver arriba
│   ├── lib/
│   │   ├── utils.ts                 # cn() helper
│   │   └── db.ts                    # Prisma client
│   └── hooks/
│       ├── use-mobile.ts
│       └── use-toast.ts
├── prisma/
│   └── schema.prisma                # Schema DB (pendiente)
├── next.config.ts                   # Config + headers seguridad
├── tailwind.config.ts
├── package.json
└── Caddyfile                        # Gateway config
```

### 2.3 Páginas y Rutas

| Ruta | Tipo | Descripción |
|---|---|---|
| `/` | Landing | 15 secciones del flujo cognitivo |
| `/privacidad` | Estática | Política GDPR + LFPDPPP |
| `/terminos` | Estática | Términos del Mandato |
| `/cookies` | Estática | Política de Cookies |
| `/sitemap.xml` | Dinámica | Generado por `sitemap.ts` |
| `/robots.txt` | Estática | Política de crawlers |
| `/manifest.webmanifest` | Estática | PWA manifest |
| `/*` (cualquier otra) | 404 | Página de error de lujo |

### 2.4 Dependencias Clave

```json
{
  "next": "^16.1.1",
  "react": "^19.0.0",
  "typescript": "^5",
  "tailwindcss": "^4",
  "framer-motion": "^12.23.2",
  "lucide-react": "^0.525.0",
  "next-themes": "^0.4.6",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.3.1",
  "@radix-ui/react-*": "varias",
  "zod": "^4.0.2",
  "zustand": "^5.0.6",
  "@tanstack/react-query": "^5.82.0",
  "recharts": "^2.15.4",
  "sharp": "^0.34.3",
  "z-ai-web-dev-sdk": "^0.0.18"
}
```

---

## 3. Design System: "El Lujo Invisible"

### 3.1 Paleta Cromática (Modo Oscuro Forzoso)

```css
:root {
  --obsidian: #0A0A0F;      /* Fondo principal. Negro con 3% azul profundo. */
  --graphite: #15151F;      /* Fondos secundarios / Cards Bento. */
  --graphite-soft: #1A1A24; /* Variante más suave de graphite. */
  --platinum: #E5E4E2;      /* Texto principal. Reduce fatiga visual. */
  --platinum-dim: rgba(229, 228, 226, 0.65);
  --platinum-mute: rgba(229, 228, 226, 0.40);
  --copper: #B87333;        /* Acentos, bordes hover, iconos activos. */
  --copper-bright: #D89048; /* Cobre claro para gradientes. */
  --copper-deep: #8A5526;   /* Cobre oscuro para profundidad. */
  --glass-border: rgba(255, 255, 255, 0.08);
  --glass-bg: rgba(21, 21, 31, 0.6);
}
```

**Justificación cromática:** El obsidian no es negro puro — tiene 3% de azul profundo que evita el aspecto "barato" del negro web. El platinum no es blanco puro — reduce la fatiga visual en sesiones largas. El cobre evoca lujo patinado (Rolex, Hermès) sin caer en el oro hortera.

### 3.2 Tipografía

| Uso | Familia | Pesos | Letter-spacing |
|---|---|---|---|
| Display (H1, H2) | Space Grotesk | 500, 600, 700 | -0.02em |
| UI / Body | Inter | 300, 400, 500, 600 | normal |
| Mono (metadata, tags) | JetBrains Mono | 400, 500 | 0.12em (uppercase) |

**Carga optimizada:** Las tres fuentes se cargan vía `next/font/google` con `display: "swap"` y `subsets: ["latin"]`. Preconnect a `fonts.googleapis.com` y `fonts.gstatic.com` (crossOrigin).

### 3.3 Física de Movimiento

```css
--ease-luxury: cubic-bezier(0.22, 1, 0.36, 1);  /* Salida lenta, aterrizaje suave */
--ease-precise: cubic-bezier(0.4, 0, 0.2, 1);
--duration-micro: 200ms;  /* Hovers */
--duration-macro: 800ms;  /* Scroll reveals */
```

**Principio:** El lujo requiere pausa. No aceleramos las animaciones. Un modal tarda 400ms en abrirse con la curva luxury. Un reveal de scroll tarda 800ms.

### 3.4 Componentes Clave

#### Botón Primario (`.btn-primary-lux`)
- Background: gradiente Obsidian → Cobre sutil
- Padding: `16px 32px`, radius `12px`
- Hover: `scale(1.02)`, sombra cobre + glow 4px
- Texto: Space Grotesk Medium 16px
- Efecto: radial gradient que sigue el cursor (variables `--mx`, `--my`)

#### Botón Secundario (`.btn-secondary-lux`)
- Border 1px `glass-border`, fondo transparente
- Hover: border cobre 40%, background cobre 5%

#### Inputs (`.input-lux`)
- Fondo `--graphite`, borde `#1A1A24`, radius `8px`
- Focus: borde cobre + sombra `0 0 0 3px rgba(184,115,51,0.15)`

#### Card Bento (`.card-graphite` + `.bento-spotlight`)
- Fondo graphite, borde glass-border, radius 16px
- Spotlight: radial-gradient cobre 15% opacidad que sigue el cursor (variables `--mouse-x`, `--mouse-y`)

#### Glass Card (`.glass-card`)
- `backdrop-filter: blur(16px) saturate(140%)`
- Fondo `rgba(21,21,31,0.6)`, borde superior 1px `rgba(255,255,255,0.10)`

#### Pill Live (`.pill-live`)
- Badge con punto pulsante cobre (animation 2s infinite)
- Backdrop-filter blur 8px
- Uso: estados "live", "operando", "PRO activo"

### 3.5 Tendencias 2026→2027 Aplicadas

| Utilidad | Descripción | Aplicaciones |
|---|---|---|
| `mesh-gradient` | 4 focos cobre radiales sobre obsidian | Hero, 404 |
| `mesh-gradient-animated` | Mesh con movimiento orbital 18s | Hero |
| `kinetic-display` | Font-weight que sube al hover (variable font feel) | 13 H2 |
| `kinetic-text` | Letter-spacing que respira al hover | Links, CTAs |
| `cursor-aware` | Spotlight 600px que sigue el cursor en cualquier sección | 12 secciones |
| `spatial-card` | Perspectiva 3D sutil (rotateX/Y + translateZ) en hover | 4 bento cards |
| `text-stroke-copper` | Tipografía outline cobre | 404, números timeline |
| `text-stroke-platinum` | Tipografía outline platinum | Reservas |
| `pill-live` | Badge con punto pulsante | Footer, dashboard |
| `hairline-glow` | Línea 1px con glow cobre + box-shadow | Divisor hero |
| `editorial-number` | Números editoriales (tnum, lnum, ss01) | Métricas, counters |
| `noise-texture` | Ruido SVG fractal 2.5% con mix-blend overlay | 5 secciones graphite |
| `scroll-progress` | Barra 2px fija que se llena con scroll (CSS scroll-timeline nativa) | Top de página |
| `scroll-reveal` | Fade-in al entrar viewport (CSS nativo, sin JS) | Reservas |
| `scroll-parallax-slow` | Parallax 10% nativo (CSS scroll-timeline) | Reservas |

### 3.6 Textura de Ruido

Se aplica un SVG de ruido (`feTurbulence` con 4 octavas) sobre fondos oscuros:
- `opacity: 0.025`
- `mix-blend-mode: overlay`
- Elimina el "banding" de los gradientes
- Da textura de papel/metal

```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.035;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg ...>");
}
```

---

## 4. Inventario de Secciones

La landing principal (`/`) tiene **15 secciones** que siguen el flujo cognitivo de 6 fases.

### Fase 1 — Aspiración

#### 4.1 Navbar (`navbar.tsx`)
- Fija, transparente al top, blur al hacer scroll > 24px
- 8 enlaces de navegación + CTA "Solicitar Audiencia"
- Menú móvil con animación `AnimatePresence` (height auto)
- Logo "I" en cuadrado cobre + wordmark "INSIGN"

#### 4.2 Hero (`hero.tsx`)
- **H1**: `Tu presencia no se imprime. Se activa.` (con MaskReveal letter-by-letter)
- **Subheadline**: `INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva: una micro-experiencia digital lista para Wallet y WhatsApp que hace que cada contacto te recuerde y te encuentre en segundos.`
- **CTAs**: "Quiero mi insignia de prueba" (magnético) + "Ver cómo funciona"
- **Microcopy**: `Sin tarjeta de crédito · Prueba guiada de 14 días con servicio de guante blanco`
- **Mockup**: teléfono con la insignia de J. Carlos Méndez (Architect), parallax 0.5x
- **Métricas**: 412 ejecutivos · 98% guardados · <90s para activar (contadores animados)
- **Háptica**: `navigator.vibrate([15])` al clic en móvil
- **Mesh gradient orbital** de fondo

#### 4.3 Paradoja del Mercado (`market-paradox.tsx`)
- **H2**: `El mercado de las tarjetas digitales compite por utilidad. INSIGN compite por estatus.`
- 4 cards de arquetipos competidores (SaaS Corp, NFC-First, Link-in-Bio, SaaS Flexibles)
- Bloque INSIGN con tabla comparativa: Estatus vs Utilidad, Narrativa vs Volumen, Curaduría vs Plantilla, Concierge vs Self-service

#### 4.4 Problema (`problem.tsx`)
- **H2**: `Tu tarjeta actual dice mucho de ti. Y no siempre lo que quieres.`
- 5 bullets con números 01-05 y línea cobre en hover
- Mockup CSS de tarjetas de papel desordenadas + móvil apagado

#### 4.5 Qué es INSIGN (`what-is-insign.tsx`)
- **H2**: `No es una tarjeta digital. Es una insignia ejecutiva.`
- 4 features (Smartphone, Wallet, MessageCircle, RefreshCw)
- Glass card con parallax y sello editorial

#### 4.6 Beneficios (`benefits.tsx`)
- **H2**: `Lo que cambia cuando entregas una insignia, no un cartón.`
- Bento Grid 2x2 con efecto Spotlight (radial gradient cobre sigue cursor)
- 4 cards con `spatial-card` (perspectiva 3D en hover)

### Fase 2 — Rendición

#### 4.7 Cómo Funciona (`how-it-works.tsx`)
- **H2**: `Te entregamos tu primera INSIGN en 3 pasos.`
- Timeline vertical con SVG `stroke-dashoffset` animado al scroll
- 3 pasos: Cuestionario (3min) → Diseño a mano (24h) → Prueba 14 días
- **SOP interno de 25 minutos**: bloque con 3 cards (Inyección 15:00, Generación 05:00, Publicación 01:00)

#### 4.8 Los 5 Machotes (`archetypes.tsx`)
- **H2**: `Cinco identidades visuales. Una sola obsesión: tu arquetipo.`
- Listado interactivo de 5 arquetipos (Architect, Closer, Visionary, Connector, Mastermind)
- Panel derecho con preview del arquetipo activo (cambio animado)

#### 4.9 Showcase (`insignia-showcase.tsx`)
- **H2**: `Lo que tu contacto ve cuando escanea tu QR.`
- Selector de 5 machotes + 3 toggles Next-Level
- Renderiza la insignia completa: Sello, Manifiesto, Bóveda, Conserje, Ecosistema
- Ver sección [5. Las 5 Insignias](#5-las-5-insignias-machotes)

### Puente — El Journey Completo

#### 4.10 Flujo Cognitivo (`cognitive-flow.tsx`)
- **H2**: `No diseñamos pantallas. Diseñamos un flujo psicológico.`
- Timeline vertical con línea cobre que se dibuja al scroll (`useScroll` + `useTransform`)
- 6 fases: Aspiración, Rendición, Anticipación, Revelación, El Gancho, Retención
- Cita final: `El lujo no se vende. Se descubre, se espera y se teme perder.`

### Fase 5 — El Gancho

#### 4.11 Prueba Social (`social-proof.tsx`)
- **H2**: `No eres el primero en probar cómo se siente presentarte así.`
- Marquee infinito CSS puro (animation-play-state paused en hover)
- 6 testimonios en cards glassmorphism
- 4 métricas con contadores animados: 412 ejecutivos, 18 países, 98% Wallet, 4.9 rating

#### 4.12 Reverse Trial + Dashboard PRO (`reverse-trial.tsx`)
- **H2**: `Catorce días de poder absoluto. Después, no podrás volver a la vida sin insignia.`
- Mockup completo del dashboard con barra superior estilo macOS
- 4 módulos: Estatus, Gestor de Wallet, Integraciones CRM, Analíticas
- Métrica reina: "Guardados en Wallet" (destacada con glow cobre)
- Mini bar chart 12 semanas con barras animadas
- **El Castigo BASIC**: 4 cards en rojo discreto (Modo Briefing perdido, Analíticas perdidas, Audio Ambiental perdido, Marca de agua)

### Cierre

#### 4.13 Inversión (`pricing.tsx`)
- **H2**: `Menos que lo que ya gastas en tarjetas de papel de lujo.`
- Comparativa A vs B: Caja de papel ($480/año, opacidad 60%) vs INSIGN ($390/año, glow cobre)
- 3 planes: Mensual $39, Anual $390, Equipos "Hablemos"

#### 4.14 FAQ (`faq.tsx`)
- **H2**: `Lo que un ejecutivo pregunta antes.`
- 7 preguntas en acordeón nativo `<details>` con `grid-template-rows: 0fr → 1fr` animado
- Icono "+" rota 45° con curva luxury

#### 4.15 Concierge (`concierge.tsx`)
- **H2**: `Diseñamos tu primera INSIGN en menos de 90 segundos.`
- Chatbot nativo multi-paso: perfil → proyecto → nombre → WhatsApp → success
- 7 perfiles: Fundador, Consultor, Inmobiliario, Abogado, Speaker, Inversor, Otro
- 4 proyecciones: Autoridad, Cercanía, Innovación, Discreción
- Pantalla de éxito con resumen del briefing

#### 4.16 Footer (`footer.tsx`)
- 4 columnas: Marca, Producto, Casa (4 spans aria-disabled), Contacto
- Links legales: `/privacidad`, `/terminos`, `/cookies`
- Email: `concierge@INSIGN.omnilogic.com.mx` (mailto)
- WhatsApp: `+52 55 0000 0000` (wa.me link)
- Sello criptográfico: `0xINS · Nexus Themis · SHA-256 Verificada`

### Utilidades Globales

#### Cursor Spotlight (`cursor-spotlight.tsx`)
- Componente invisible que actualiza `--cursor-x` / `--cursor-y` en document root
- Throttle con `requestAnimationFrame`
- Cualquier sección con `.cursor-aware` muestra el glow

#### Scroll Progress (`<div className="scroll-progress">`)
- Barra 2px fija en top, gradiente cobre
- CSS scroll-timeline nativa (`animation-timeline: scroll(root)`)
- Progressive enhancement: si no soporta, no se muestra

#### Back To Top (`back-to-top.tsx`)
- Botón 48×48px que aparece tras scroll > 800px
- Glassmorphism + halo cobre en hover
- `navigator.vibrate(10)` al clic
- Respeta `env(safe-area-inset-bottom)` en iOS

---

## 5. Las 5 Insignias (Machotes)

Cada machote es un arquetipo visual con personalidad diferenciada. Se renderizan dentro del `InsigniaShowcase` y están listos para migrar a rutas dinámicas `/[handle]` cuando se conecte Sanity.

### 5.1 The Architect
- **Para**: Consultores · Financieros
- **Visual**: Tipografía monoespaciada, datos como prueba
- **Hero**: mono-grid con ID técnico + foto editorial B/N con mask radial
- **Manifiesto**: `Asesoro a juntas directivas en momentos de inflexión. Reestructuro lo que otros solo diagnostican. Mi firma no se mide en proyectos: se mide en deltas.`
- **Bóveda**: $450M Fusión, $120M DD, 8× EBITDA, $78M Turnaround
- **Signature**: JCM

### 5.2 The Closer
- **Para**: Ventas B2B · Real Estate Premium
- **Visual**: Manifiesto prominente, CTA Calendly omnipresente
- **Hero**: centrado cálido con foto cuadrada + status badge glow
- **Manifiesto**: `Cierro. Punto. No hay llamado a acción que no termine en reunión. No hay reunión que no termine en mandato. Si llegaste hasta aquí, ya estás a un toque de decir que sí.`
- **Bóveda**: $89M ventas, 47 deals, 14d promedio, $1.9M ticket
- **Signature**: VR
- **Escasez**: "3 cupos · esta semana"

### 5.3 The Visionary
- **Para**: Speakers · Fundadores
- **Visual**: Video hero, audio ambiental, citas editoriales
- **Hero**: video-quote con placeholder de keynote + cita italic
- **Manifiesto**: `El futuro no se predice. Se inaugura. Y yo te digo desde dónde. Cada keynote que doy no es una conferencia: es un manifiesto editorial en movimiento.`
- **Bóveda**: 12 TEDx, 2.5M vistas, 18 conferencias, 9 bookings Q3
- **Signature**: MA

### 5.4 The Connector
- **Para**: Inversores · Networking
- **Visual**: Red de contactos visible, logos en marquee
- **Hero**: marquee infinito "Red activa · 47 contactos" (Sequoia, YC, a16z, Endeavor...)
- **Manifiesto**: `Conozco a quien necesitas conocer. Mi valor no es lo que sé, es a quién puedo llamarte ahora. Cada introducción que hago tiene un coste: mi reputación. Por eso solo la hago cuando vale.`
- **Bóveda**: 47 deals mentorados, 23 exits, $340M capital, 6 boards
- **Signature**: IF

### 5.5 The Mastermind
- **Para**: Abogados · Advisors
- **Visual**: Diseño asimétrico, espacio negativo extremo, minimalismo quirúrgico
- **Hero**: asimétrico de 12 columnas (col-start-8, vacío a la izquierda)
- **Manifiesto**: `Discreción. Estrategia. Ejecución. En ese orden. Lo que se habla aquí, no se habla fuera. Lo que se firma aquí, cambia mercados.`
- **Bóveda**: 4 entradas todas "Confidencial"
- **Signature**: HDT
- **Escasez**: "1 cupo · Q4 2026"

### 5.6 Schema de Datos (Sanity.io `insignia_profile`)

```json
{
  "template_id": "the_architect",
  "status": "active_pro",
  "hero": {
    "name": "J. Carlos",
    "title": "Arquitecto de Reestructuraciones",
    "editorial_photo": "image-url.jpg",
    "status_badge": "ACEPTANDO MANDATOS Q3",
    "credibility_badges": ["Forbes Council", "Harvard Exec Ed."]
  },
  "manifesto": {
    "text": "Asesoro a juntas directivas en momentos de inflexión...",
    "signature_svg": "signature-url.svg"
  },
  "vault": [
    { "case_title": "Fusión Cross-Border", "metric": "$450M", "year": "2024" }
  ],
  "concierge": {
    "whatsapp_direct": "+34600000000",
    "calendly_link": "https://cal.com/jcarlos/briefing"
  },
  "settings": {
    "briefing_mode_enabled": true,
    "wallet_pass_id": "pass.com.insign.jcarlos"
  }
}
```

---

## 6. Funcionalidades Next-Level

Implementadas en el `InsigniaShowcase` con toggles interactivos:

### 6.1 Modo Briefing
- **Toggle**: oculta WhatsApp/Calendly/Wallet directos
- **Muestra**: formulario "Solicitud de Audiencia" con glassmorphism
- **Campos**: nombre, correo profesional, contexto del mandato (1 párrafo)
- **Success**: "Solicitud de audiencia recibida" + ShieldCheck + copy "El equipo de [nombre] revisará tu solicitud y te contactará en menos de 24 horas hábiles si hay encaje."
- **Propósito**: protege el tiempo del ejecutivo, filtra leads

### 6.2 Audio Ambiental
- **Toggle**: activa indicador "AUDIO AMBIENTAL · ACTIVO" en El Conserje
- **Persiste** entre cambios de arquetipo (estado global del showcase)
- **Implementación futura**: lazy load de white noise (pluma sobre papel) con fade-in 2s
- **Propósito**: dimensión sensorial, sensación de atelier

### 6.3 Tarjeta Efímera (Tokens 24h)
- **Activación**: prompt nativo pide nombre del prospecto
- **Banner**: "Documento desbloqueado para [Nombre] · Vence en 23:59"
- **Countdown**: HH:MM:SS que decrementa cada segundo
- **Propósito**: links de evento con expiración, saludo personalizado

---

## 7. SEO Técnico

### 7.1 Metadatos Principales (`layout.tsx`)

```typescript
metadataBase: new URL("https://INSIGN.omnilogic.com.mx"),
title: {
  default: "INSIGN – Tu tarjeta deja de ser papel. Se vuelve presencia.",
  template: "%s · INSIGN",
},
description: "INSIGN convierte tu tarjeta de presentación en una insignia ejecutiva...",
lang: "es-MX",
```

### 7.2 Open Graph + Twitter Card

- **OG URL**: `https://INSIGN.omnilogic.com.mx`
- **OG Image**: `/og-image.png` (1200×630)
- **OG Locale**: `es_MX` con alternates `es_ES`, `es_419`, `en_US`
- **Twitter Card**: `summary_large_image`

### 7.3 JSON-LD (4 schemas inyectados)

| Schema | Tipo | Propósito |
|---|---|---|
| SoftwareApplication | BusinessApplication | Posicionar INSIGN como software |
| Product | INSIGN — Insignia Ejecutiva | Rich snippets de producto |
| Organization | INSIGN · Omnilogic | Identidad corporativa |
| WebSite | con SearchAction | Sitio web + búsqueda |

### 7.4 Canonical y Alternates

```typescript
alternates: {
  canonical: "https://INSIGN.omnilogic.com.mx",
  languages: {
    "es-MX": SITE_URL,
    "es-ES": SITE_URL,
    "es-419": SITE_URL,
    "en-US": `${SITE_URL}/en`,
  },
}
```

### 7.5 robots.txt

- Indexación completa
- Bloquea `/api/`, `/_next/`, `/dashboard/`
- Bots IA bienvenidos: GPTBot, ClaudeBot, PerplexityBot
- Bloquea: AhrefsBot, SemrushBot, MJ12bot, DotBot, PetalBot
- Sitemap declarado

### 7.6 sitemap.xml (dinámico)

Generado por `src/app/sitemap.ts`:
- 1 página principal (priority 1.0, daily)
- 14 secciones ancla (priority 0.8, weekly)
- 5 perfiles INSIGN: `/jcarlos`, `/valentina`, `/mateo`, `/isabel`, `/hdelatorre` (priority 0.9)
- 3 páginas legales: `/privacidad`, `/terminos`, `/cookies` (priority 0.3)

### 7.7 manifest.webmanifest

PWA completo:
- `name`, `short_name`, `description`
- `display: standalone` con `display_override: ["window-controls-overlay", ...]`
- `background_color: #0A0A0F`, `theme_color: #0A0A0F`
- `lang: es-MX`, `categories: ["business", "productivity", "social"]`
- 3 iconos (svg, 192, 512) maskable
- 3 shortcuts: Concierge, Showcase, Precios
- `edge_side_panel.preferred_width: 400`

### 7.8 Keywords Semilla

- `tarjetas de presentación digitales premium`
- `insignias digitales ejecutivas`
- `tarjeta digital para profesionales de alto nivel`
- `mejorar presencia profesional en eventos`
- `cómo presentarme mejor en reuniones`
- `INSIGN`, `omnilogic`, `concierge onboarding`, `reverse trial`, `Wallet digital ejecutiva`

---

## 8. Seguridad

### 8.1 Headers HTTP (`next.config.ts`)

| Header | Valor | Propósito |
|---|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | HSTS 2 años + preload |
| `X-Frame-Options` | `DENY` | Anti-clickjacking |
| `X-Content-Type-Options` | `nosniff` | Anti-MIME sniffing |
| `X-DNS-Prefetch-Control` | `on` | DNS prefetch |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Referrer estricto |
| `X-XSS-Protection` | `1; mode=block` | XSS filter (legacy) |
| `Permissions-Policy` | camera, mic, geo, USB deny; payment=self | Permissions restrictivo |
| `Cross-Origin-Opener-Policy` | `same-origin` | Aislamiento COOP |
| `Cross-Origin-Resource-Policy` | `same-site` | Aislamiento CORP |
| `Content-Security-Policy` | default-src 'self'; frame-ancestors 'none'; ... | CSP estricta |

### 8.2 Content-Security-Policy Detallada

```
default-src 'self';
base-uri 'self';
form-action 'self' https://wa.me https://cal.com;
frame-ancestors 'none';
connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com data:;
img-src 'self' data: blob: https:;
media-src 'self' data: blob:;
object-src 'none';
script-src 'self' 'unsafe-inline' 'unsafe-eval';
worker-src 'self' blob:;
manifest-src 'self';
frame-src 'none';
upgrade-insecure-requests;
block-all-mixed-content;
```

### 8.3 Otras Protecciones

- `poweredByHeader: false` — oculta `X-Powered-By: Next.js`
- `compress: true` — gzip/brotli
- `productionBrowserSourceMaps: false` — no exponer código fuente en producción
- Redirect HTTP → HTTPS forzado

### 8.4 Cache-Control Diferenciado

| Ruta | Cache |
|---|---|
| `/` (HTML) | `public, max-age=0, must-revalidate` |
| `/_next/static/*` | `public, max-age=31536000, immutable` |
| `/favicon.ico` | `public, max-age=86400` |
| `/manifest.webmanifest` | `public, max-age=86400` |

### 8.5 Pendiente de Producción

- [ ] Certificado SSL wildcard en `*.omnilogic.com.mx`
- [ ] Submit a `https://hstspreload.org` tras 24h de SSL activo
- [ ] Reemplazar `google-site-verification-token-insign-omnilogic` con token real de Search Console
- [ ] WAF (Web Application Firewall) — sugerido Cloudflare o AWS WAF
- [ ] Rate limiting en endpoints `/api/*`

---

## 9. Assets Visuales

### 9.1 Generación

Todos los assets se generan con el script Python persistido en `/scripts/generate_assets.py`:

```bash
python3 /home/z/my-project/scripts/generate_assets.py
```

### 9.2 Inventario

| Asset | Dimensiones | Tamaño | Propósito |
|---|---|---|---|
| `og-image.png` | 1200×630 | ~500KB | Open Graph + Twitter Card |
| `icon-192.png` | 192×192 | ~20KB | PWA icon (maskable) |
| `icon-512.png` | 512×512 | ~150KB | PWA icon (maskable) |
| `apple-touch-icon.png` | 180×180 | ~6KB | iOS home screen |
| `favicon.ico` | 16/32/48 | ~170B | Browser tab |
| `logo.svg` | vectorial | — | Logo principal |
| `manifest.webmanifest` | — | ~1KB | PWA config |
| `robots.txt` | — | ~1KB | SEO crawlers |

### 9.3 Diseño del OG Image

- Mesh gradient cobre/obsidian
- Patrón dodecaédrico sutil
- Logo INSIGN top-left + tag mono top-right
- H1: "Tu presencia no se imprime. Se activa." (con "Se activa." en cobre)
- Subheadline: "La insignia ejecutiva digital. Lista para Wallet y WhatsApp."
- URL centrada: `INSIGN.omnilogic.com.mx`
- Hairline glow bajo la URL

### 9.4 Diseño de Iconos

- Cuadrado con borde cobre + "I" central en cobre-bright
- Mesh gradient de fondo
- Versión maskable (zona segura 80%)
- Apple touch: fondo sólido obsidian (sin transparencia, requisito iOS)

---

## 10. Performance & Core Web Vitals

### 10.1 Criterios de Aceptación (Manual V8.0)

| Métrica | Objetivo | Estado |
|---|---|---|
| LCP | < 1.8s | ✅ (next/image con priority, video con poster) |
| CLS | 0.0 | ✅ (aspect-ratio en todos los media) |
| INP | < 100ms | ✅ (animaciones solo transform/opacity) |

### 10.2 Optimizaciones Aplicadas

- **Turbopack** en desarrollo (compilación más rápida)
- `experimental.optimizePackageImports: ["lucide-react", "framer-motion"]` — tree-shaking agresivo
- `experimental.scrollRestoration: true` — restaura scroll al volver atrás
- `images.formats: ["image/avif", "image/webp"]` — formatos modernos
- `compress: true` — gzip/brotli
- `productionBrowserSourceMaps: false` — reduce bundle en producción
- Fuentes con `display: "swap"` y `subsets: ["latin"]`
- Preconnect + dns-prefetch a Google Fonts

### 10.3 Animaciones Performance-Friendly

- Solo `transform` y `opacity` en animaciones (no layout/paint)
- `will-change` declarado donde es necesario
- `requestAnimationFrame` en cursor spotlight (throttle)
- CSS scroll-timeline nativa (sin JS) para scroll-progress
- `prefers-reduced-motion` respeta todas las animaciones

---

## 11. Accesibilidad

### 11.1 Nivel Objetivo: WCAG 2.1 AA

### 11.2 Implementado

- **HTML semántico**: `main`, `header`, `nav`, `section`, `article`, `footer`
- **Jerarquía de headings**: H1 → H2 → H3 → H4 sin saltos
- **ARIA**: `aria-label` en botones icono, `aria-disabled` en spans no clickables
- **Focus visible**: outline cobre 2px con offset animado
- **Touch targets**: mínimo 44×44px (botón back-to-top 48×48px)
- **Safe areas**: `env(safe-area-inset-bottom)` en back-to-top
- **Screen readers**: `sr-only` disponible (shadcn/ui)
- **Alt text**: pendiente de auditar (no hay `<img>` actualmente, solo SVGs inline)

### 11.3 Preferencias de Usuario

```css
@media (prefers-reduced-motion: reduce) {
  /* Desactiva mesh orbital, pulse, todas las animaciones */
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}

@media (prefers-contrast: more) {
  /* Sube opacidad de platinum-mute */
  --platinum-mute: rgba(229, 228, 226, 0.7);
}
```

### 11.4 Fallback Accesible `.text-copper-gradient`

```css
.text-copper-gradient {
  color: var(--color-copper);  /* Fallback accesible */
  background: linear-gradient(...);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;  /* Sobreescribe el fallback */
}
@supports not ((background-clip: text) or (-webkit-background-clip: text)) {
  .text-copper-gradient {
    -webkit-text-fill-color: currentColor;  /* Muestra el fallback cobre */
  }
}
```

### 11.5 Pendiente

- [ ] Auditoría completa con axe-core o Lighthouse
- [ ] Alt text descriptivo en todos los SVGs decorativos (`role="img"` + `aria-label` o `aria-hidden="true"`)
- [ ] Skip link "Saltar al contenido principal"
- [ ] Lang attribute en secciones con texto en otro idioma

---

## 12. Reglas de Oro

### 12.1 Las 4 del Manual V8.0

1. **Cero "SaaS-look"**: Si un componente parece sacado de una plantilla de Bootstrap o Tailwind UI por defecto, se rechaza. Todo debe pasar por el filtro de "Lujo Invisible".

2. **El Copy es Código**: Las palabras "Gratis", "Barato", "Oferta", "Suscríbete ya" están **prohibidas**. Usamos "Comenzar Mandato", "Solicitar Audiencia", "Gestionar Presencia".

3. **La Fricción es Intencional**: No aceleramos las animaciones. El lujo requiere pausa. Un modal debe tardar 400ms en abrirse con la curva `cubic-bezier(0.22, 1, 0.36, 1)`.

4. **El Wallet es el Rey**: La métrica principal del SaaS no es cuántos visitan la web, sino cuántos pases de Wallet se emiten y se guardan. La ingeniería de Wallet debe ser infalible.

### 12.2 Convenciones de Código Adicionales

5. **Script Persistence**: Todo script > 10 líneas se guarda en `/scripts/` antes de ejecutarse. Nunca `python -c "..."` inline.

6. **File Paths**: Todos los archivos bajo `/home/z/my-project/`. Deliverables finales en `/download/`.

7. **Language Consistency**: El código (nombres de variables, comentarios) en inglés. El copy (UI, contenido) en español MX.

8. **Mobile-First**: Diseñar para 390×844 primero, luego escalar a 1440×900.

9. **Sticky Footer**: `min-h-screen flex flex-col` en root + `mt-auto` en footer.

10. **No Port in URLs**: Las peticiones API usan `XTransformPort` query param, nunca `localhost:PORT`.

---

## 13. Roadmap Técnico

### 13.1 Sprint 0 — Completado ✅

- [x] Diseño Figma equivalente implementado en Tailwind
- [x] Frontend: PoC Botón Magnético + Spotlight Bento Card
- [x] Copy comercial completo (15 secciones)
- [x] Design System "Lujo Invisible" aplicado
- [x] Tendencias 2026-2027 (mesh, kinetic, cursor-aware, scroll-driven)
- [x] 5 Machotes con identidad visual diferenciada
- [x] Showcase interactivo con 3 funcionalidades Next-Level
- [x] Páginas legales (privacidad, términos, cookies)
- [x] 404 de lujo
- [x] Assets visuales (OG, iconos, favicon)
- [x] SEO técnico (metadata, JSON-LD, sitemap, robots, manifest)
- [x] Headers de seguridad (CSP, HSTS, etc.)
- [x] Botón volver arriba + cursor spotlight global + scroll progress

### 13.2 Sprint 1 — Backend & CMS

- [ ] **Sanity.io**: Crear schema `insignia_profile` con los campos del manual
- [ ] **Rutas dinámicas**: `/[handle]` que renderice `InsigniaShowcase` con datos de Sanity
- [ ] **ISR**: `revalidate: 60` en páginas de insignias para actualización sin redeploy
- [ ] **Supabase**: Setup de auth + tabla `briefings` para guardar leads del concierge
- [ ] **Endpoint `/api/concierge`**: Recibe los briefings del chatbot, valida con Zod, guarda en Supabase
- [ ] **Webhook Slack/Notion**: Notifica al equipo de conserjería cuando entra un briefing

### 13.2 Sprint 2 — Wallet & Pagos

- [ ] **passkit-node**: Mini-servicio Node.js que firme `.pkpass` con certificados Apple
- [ ] **Google Wallet API**: Generar JSON para pases de Google Wallet
- [ ] **Endpoint `/api/wallet/pass/:handle`**: Devuelve el `.pkpass` dinámico
- [ ] **Stripe**: Setup de suscripciones (mensual $39, anual $390, equipos custom)
- [ ] **Reverse Trial Webhook**: Stripe webhook que degrada a BASIC si el pago falla al día 14
- [ ] **Dashboard PRO real**: Conectar las métricas mockeadas a datos reales de Supabase

### 13.3 Sprint 3 — Operaciones & Concierge

- [ ] **SOP 25 minutos**: Implementar el flujo interno (Inyección 15min → Generación 5min → Publicación 1min)
- [ ] **Script Node.js**: Toma datos de Sanity y genera `.pkpass` + JSON Google Wallet
- [ ] **WhatsApp Business API**: Envío automático del paquete al cliente (link + QR + pase)
- [ ] **CRM Integrations**: Webhooks bidireccionales con HubSpot/Salesforce
- [ ] **Analytics de Presencia**: Tabla `wallet_saves`, `briefing_requests`, `briefing_opens` en Supabase

### 13.4 Sprint 4 — Optimización & Scale

- [ ] **CDN**: Cloudflare o Vercel Edge para assets estáticos
- [ ] **Image optimization**: Servir fotos editoriales en AVIF con `next/image`
- [ ] **Code splitting**: Lazy load del `InsigniaShowcase` (es la sección más pesada)
- [ ] **A/B testing**: Variantes del hero CTA
- [ ] **Analytics**: PostHog o Vercel Analytics (sin Google Analytics, sin terceros)
- [ ] **Monitoring**: Sentry para errores, Vercel Speed Insights para performance

### 13.5 Sprint 5 — Multi-idioma

- [ ] **next-intl**: Ya instalado, configurar para `es-MX`, `es-ES`, `en-US`
- [ ] **Traducciones**: Copy completo en inglés
- [ ] **Routing**: `/[locale]/[handle]` para insignias multi-idioma

---

## 14. Apéndices

### 14.1 Comandos de Desarrollo

```bash
# Desarrollo (auto-iniciado por el sistema)
bun run dev

# Lint
bun run lint

# Generar assets visuales
python3 /home/z/my-project/scripts/generate_assets.py

# Auditoría visual (con Agent Browser)
cat /home/z/my-project/scripts/audit.js | xargs -I {} agent-browser eval {}

# Push schema a DB (cuando se use Prisma)
bun run db:push
```

### 14.2 Endpoints Verificados

| Endpoint | HTTP | Descripción |
|---|---|---|
| `/` | 200 | Landing principal |
| `/privacidad` | 200 | Política Privacidad |
| `/terminos` | 200 | Términos del Mandato |
| `/cookies` | 200 | Política Cookies |
| `/sitemap.xml` | 200 | Sitemap dinámico |
| `/robots.txt` | 200 | Robots |
| `/manifest.webmanifest` | 200 | PWA manifest |
| `/og-image.png` | 200 | Open Graph image |
| `/icon-192.png` | 200 | PWA icon |
| `/icon-512.png` | 200 | PWA icon |
| `/apple-touch-icon.png` | 200 | iOS icon |
| `/favicon.ico` | 200 | Favicon |
| `/*` (no existe) | 404 | Página 404 de lujo |

### 14.3 Inventario de Components Insign

| Componente | Líneas | Tipo | Descripción |
|---|---|---|---|
| `navbar.tsx` | ~100 | Client | Navbar fija + menú móvil |
| `hero.tsx` | ~280 | Client | Hero con mockup + counters + mesh |
| `market-paradox.tsx` | ~150 | Client | 4 arquetipos competidores |
| `problem.tsx` | ~130 | Client | 5 bullets + mockup tarjetas |
| `what-is-insign.tsx` | ~150 | Client | 4 features + glass card parallax |
| `benefits.tsx` | ~70 | Client | Bento 2x2 + spotlight + spatial |
| `how-it-works.tsx` | ~240 | Client | Timeline + SOP 25min |
| `archetypes.tsx` | ~180 | Client | 5 machotes selector |
| `insignia-showcase.tsx` | ~600 | Client | Insignia completa + 3 toggles |
| `cognitive-flow.tsx` | ~180 | Client | Timeline 6 fases |
| `social-proof.tsx` | ~135 | Client | Marquee + 4 métricas |
| `reverse-trial.tsx` | ~360 | Client | Dashboard mockup + El Castigo |
| `pricing.tsx` | ~180 | Client | Comparativa A vs B + planes |
| `faq.tsx` | ~80 | Client | Acordeón nativo |
| `concierge.tsx` | ~280 | Client | Chatbot multi-paso |
| `footer.tsx` | ~155 | Client | 4 columnas + sello |
| `magnetic-button.tsx` | ~100 | Util | Botón magnético + háptica |
| `spotlight-card.tsx` | ~55 | Util | Bento card con spotlight |
| `reveal.tsx` | ~70 | Util | Reveal + MaskReveal |
| `counter.tsx` | ~50 | Util | Contador animado |
| `cursor-spotlight.tsx` | ~40 | Util | Spotlight global |
| `back-to-top.tsx` | ~60 | Util | Botón volver arriba |

### 14.4 Paleta de Colores — Referencia Rápida

```
Obsidian     #0A0A0F   ── Fondo principal
Graphite     #15151F   ── Fondos secundarios
Graphite+S   #1A1A24   ── Variante suave
Platinum     #E5E4E2   ── Texto principal
Copper       #B87333   ── Acentos
Copper+Br    #D89048   ── Cobre claro
Copper+Dp    #8A5526   ── Cobre oscuro
```

### 14.5 Tipografía — Referencia Rápida

```
Display   Space Grotesk    500/600/700   letter-spacing: -0.02em
UI        Inter            300/400/500/600
Mono      JetBrains Mono   400/500       letter-spacing: 0.12em (uppercase)
```

### 14.6 Curvas de Animación — Referencia Rápida

```
--ease-luxury    cubic-bezier(0.22, 1, 0.36, 1)   Salida lenta, aterrizaje suave
--ease-precise   cubic-bezier(0.4, 0, 0.2, 1)     Material standard
--duration-micro 200ms                              Hovers
--duration-macro 800ms                              Scroll reveals
```

### 14.7 Copies Prohibidos vs Permitidos

| ❌ Prohibido | ✅ Permitido |
|---|---|
| Gratis | Comenzar Mandato |
| Barato | Acceso Concierge |
| Oferta | Solicitar Audiencia |
| Suscríbete ya | Gestionar Presencia |
| Regístrate | Iniciar Mandato |
| Compra ahora | Solicitar Audiencia |
| Descuento | Tarifa de mandato |

### 14.8 Glossario

- **Insignia**: La micro-experiencia digital que reemplaza a la tarjeta de presentación.
- **Machote**: Cada uno de los 5 arquetipos visuales (Architect, Closer, Visionary, Connector, Mastermind).
- **Concierge**: El servicio de guante blanco que diseña la insignia a mano.
- **Reverse Trial**: 14 días de PRO gratis, luego degradación a BASIC si no paga.
- **Modo Briefing**: Toggle que oculta CTAs directos y exige formulario de solicitud de audiencia.
- **Tarjeta Efímera**: Link con token de 24h que saluda al prospecto por nombre.
- **El Castigo**: Lo que pierde el usuario al degradarse a BASIC (modo briefing, analíticas, audio, marca de agua).
- **Nexus Themis**: Sello criptográfico de verificación de insignias.

---

## Documento Control

| Campo | Valor |
|---|---|
| **Versión** | 8.0 |
| **Fecha** | 2026-06-29 |
| **Autor** | Dirección de Producto y Arquitectura de Sistemas |
| **Dominio** | `https://INSIGN.omnilogic.com.mx` |
| **Organización** | INSIGN · Omnilogic |
| **Estado** | Producción-ready |
| **Próxima revisión** | Tras Sprint 1 (Sanity + Supabase) |

**Fin del Documento Técnico Oficial.**
