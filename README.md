# 🏛 INSIGN — Insignia Ejecutiva Digital

> **Tu tarjeta deja de ser papel. Se vuelve presencia.**

INSIGN es un SaaS de **Concierge-Onboarding (Done-For-You)** que transforma la tarjeta de presentación en una insignia ejecutiva digital: un artefacto curado de presencia que compite en la liga de Hermès, Rolex y la Banca Privada.

**Dominio canónico:** [https://INSIGN.omnilogic.com.mx](https://INSIGN.omnilogic.com.mx)

---

## ✨ Características

### Landing Page (15 secciones)
- **Hero** con mesh gradient orbital, mockup de insignia, contadores animados, botón magnético
- **Paradoja del Mercado** — 4 arquetipos competidores vs posicionamiento INSIGN
- **Problema, Qué es INSIGN, Beneficios** (Bento Grid 2x2 con spotlight cursor-aware)
- **Cómo funciona** — Timeline + SOP interno de 25 minutos
- **Los 5 Machotes** — Architect, Closer, Visionary, Connector, Mastermind
- **Showcase** — Micro-landing completa del producto final con 3 funcionalidades Next-Level
- **Flujo Cognitivo de 6 Fases** — Aspiración → Rendición → Anticipación → Revelación → Gancho → Retención
- **Prueba Social** — Marquee infinito + métricas con contadores
- **Reverse Trial + Dashboard PRO** — Preview del panel con métrica reina (Guardados en Wallet)
- **Inversión, FAQ (acordeón nativo), Concierge (chatbot multi-paso)**

### Páginas Legales (3)
- `/privacidad` — Política GDPR + LFPDPPP (12 secciones, tabla de subprocesadores)
- `/terminos` — Términos del Mandato (12 secciones, SLA, reverse trial)
- `/cookies` — Política de Cookies (9 secciones, tabla completa de cookies)
- Todas con TOC sticky scroll-spy, breadcrumbs, botón imprimir, JSON-LD WebPage

### Página 404 de Lujo
- Mesh gradient + "404" editorial con text-stroke cobre
- CTAs magnéticos + sello criptográfico

### Design System "El Lujo Invisible"
- **Paleta**: Obsidian, Graphite, Platinum, Copper (con modo Light/Dark)
- **Tipografía**: Space Grotesk (display), Inter (UI), JetBrains Mono (metadata)
- **Movimiento**: Curva `cubic-bezier(0.22, 1, 0.36, 1)` (luxury ease)
- **Tendencias 2026-2027**: Mesh gradients, kinetic typography, cursor spotlight global, scroll-driven animations nativas, spatial depth, editorial numbers, pill-live

### Dark / Light Mode
- **Default**: Light (marfil cálido, papel algodón Hermès)
- **Alternativa**: Dark (obsidian clásico del manual V8.0)
- Toggle premium con animación + háptica
- Persistencia vía `next-themes` + script anti-flash

### SEO & Seguridad
- 4 JSON-LD schemas (SoftwareApplication, Product, Organization, WebSite)
- Sitemap dinámico + robots.txt con política granular
- PWA manifest completo con shortcuts
- 8 headers de seguridad (CSP estricta, HSTS preload, X-Frame-Options DENY, etc.)
- OG image 1200×630 + iconos PWA (192, 512, apple-touch, favicon multi-resolución)

---

## 🛠 Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Lenguaje | TypeScript 5 |
| Estilos | Tailwind CSS 4 |
| UI Components | shadcn/ui (New York) + Lucide Icons |
| Animación | Framer Motion 12 |
| Temas | next-themes |
| Fuentes | Space Grotesk, Inter, JetBrains Mono |
| Runtime | Bun |

---

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+ o Bun 1.0+
- npm/pnpm/bun

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/insign.git
cd insign

# Instalar dependencias
bun install
# o
npm install

# Copiar variables de entorno
cp .env.example .env

# Iniciar servidor de desarrollo
bun run dev
# o
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Scripts disponibles

```bash
bun run dev      # Servidor de desarrollo (puerto 3000)
bun run build    # Build de producción
bun run start    # Servidor de producción
bun run lint     # ESLint
bun run db:push  # Push schema Prisma a DB
bun run db:generate  # Generar Prisma Client
```

---

## 📁 Estructura del Proyecto

```
insign/
├── public/                    # Assets estáticos
│   ├── og-image.png           # 1200×630 Open Graph
│   ├── icon-192.png           # PWA icon maskable
│   ├── icon-512.png           # PWA icon maskable
│   ├── apple-touch-icon.png   # 180×180 iOS
│   ├── favicon.ico            # Multi-resolución (16/24/32/48)
│   ├── logo.svg               # Logo vectorial
│   ├── manifest.webmanifest   # PWA manifest
│   └── robots.txt             # SEO crawlers
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (metadata, JSON-LD, fuentes, ThemeProvider)
│   │   ├── page.tsx           # Landing principal (15 secciones)
│   │   ├── globals.css        # Design System completo
│   │   ├── theme-overrides.css# Overrides de tema (light/dark)
│   │   ├── sitemap.ts         # Sitemap dinámico
│   │   ├── not-found.tsx      # 404 de lujo
│   │   ├── privacidad/        # Política de Privacidad
│   │   ├── terminos/          # Términos del Mandato
│   │   └── cookies/           # Política de Cookies
│   ├── components/
│   │   ├── ui/                # shadcn/ui base
│   │   └── insign/            # Componentes INSIGN custom (22 archivos)
│   ├── lib/                   # Utils (cn, db)
│   └── hooks/                 # Custom hooks
├── docs/
│   └── INSIGN-Documentacion-Tecnica.md  # Documentación técnica completa
├── scripts/                   # Scripts de generación y auditoría
│   ├── generate_assets.py     # OG image + iconos
│   ├── fix_favicon.py         # Favicon multi-resolución
│   ├── audit.js               # Auditoría visual
│   ├── audit-assets.js        # Auditoría de assets
│   ├── audit-contrast.js      # Auditoría de contraste
│   └── audit-contrast-light.js# Auditoría contraste light mode
├── prisma/                    # Schema Prisma
├── .env.example               # Variables de entorno (ejemplo)
├── next.config.ts             # Config + headers de seguridad
├── tailwind.config.ts
└── package.json
```

---

## 🎨 Design System

### Paleta Cromática

| Token | Light | Dark |
|---|---|---|
| `--color-obsidian` | `#F5F1EA` (marfil) | `#0A0A0F` (obsidian) |
| `--color-graphite` | `#EAE4DA` | `#15151F` |
| `--color-platinum` | `#1A1A1F` | `#E5E4E2` |
| `--color-copper` | `#8A5526` | `#B87333` |
| `--color-copper-bright` | `#B87333` | `#D89048` |

### Tipografía

| Uso | Familia | Pesos |
|---|---|---|
| Display (H1, H2) | Space Grotesk | 500, 600, 700 |
| UI / Body | Inter | 300, 400, 500, 600 |
| Mono (metadata) | JetBrains Mono | 400, 500 |

### Movimiento

```css
--ease-luxury: cubic-bezier(0.22, 1, 0.36, 1);
--duration-micro: 200ms;  /* Hovers */
--duration-macro: 800ms;  /* Scroll reveals */
```

---

## 🌐 SEO

- **Title**: `INSIGN – Tu tarjeta deja de ser papel. Se vuelve presencia.`
- **Description**: Optimizada para conversión
- **JSON-LD**: 4 schemas (SoftwareApplication, Product, Organization, WebSite)
- **Sitemap**: Dinámico con 22 URLs
- **Robots**: Indexación completa, bots IA bienvenidos
- **OG Image**: 1200×630 con mesh gradient + branding

---

## 🔒 Seguridad

| Header | Valor |
|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | camera/mic/geo/USB deny |
| `Content-Security-Policy` | Estricta, frame-ancestors 'none' |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Cross-Origin-Resource-Policy` | `same-site` |

---

## 📚 Documentación

- [Documentación Técnica Completa](docs/INSIGN-Documentacion-Tecnica.md) — 1,027 líneas, 14 secciones

---

## 🗺 Roadmap

- [x] Sprint 0 — Landing completa + design system + SEO + seguridad
- [ ] Sprint 1 — Sanity CMS + rutas dinámicas `/[handle]` + Supabase auth
- [ ] Sprint 2 — passkit-node (`.pkpass`) + Stripe reverse trial
- [ ] Sprint 3 — SOP 25min automatizado + WhatsApp Business API
- [ ] Sprint 4 — CDN + image optimization + A/B testing
- [ ] Sprint 5 — Multi-idioma (next-intl)

---

## 📄 Licencia

Propietaria — © 2026 INSIGN · Omnilogic. Todos los derechos reservados.

---

## 👥 Organización

**INSIGN · Omnilogic**
- Dominio: [INSIGN.omnilogic.com.mx](https://INSIGN.omnilogic.com.mx)
- Concierge: concierge@INSIGN.omnilogic.com.mx
- WhatsApp: +52 55 0000 0000
- Ubicaciones: CDMX · Madrid · NYC

---

**Construido con obsidian, platinum y cobre.**
