# TransMedex

A full-stack healthcare Revenue Cycle Management (RCM), medical billing, and certified coding web platform serving practices across all 50 US states.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Core Platform Capabilities](#core-platform-capabilities)
- [Design System & UX Architecture](#design-system--ux-architecture)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Local Development](#local-development)
- [Production Build & Deployment](#production-build--deployment)
- [API Reference](#api-reference)
- [Metadata & Indexing Architecture](#metadata--indexing-architecture)
- [Security & Performance Engineering](#security--performance-engineering)
- [Scripts Reference](#scripts-reference)
- [License](#license)

---

## Architectural Overview

TransMedex is structured as an npm-workspaces monorepo decoupling the React client application from the Express API microservice:

- **Client Application (`apps/web`):** React 18 + Vite 7 SPA styled with Tailwind CSS and Radix UI primitives. Features shared architectural layouts (`EMRPageLayout`, `ServicePageLayout`, `SpecialtyPageLayout`, `StatePageTemplate`, `WhoWeServeTemplate`), Schema.org JSON-LD injection, smooth inertia scrolling, and fixed enterprise navigation.
- **API Service (`apps/api`):** Express 5 backend responsible for practice consultation ingestion (`/hcgi/api/contact`), request validation, rate limiting, transactional SMTP dispatch via Nodemailer, and hardened Helmet HTTP security headers.

```text
                              ┌─────────────────────────────────┐
                              │       TransMedex Monorepo       │
                              └────────────────┬────────────────┘
                                               │
                      ┌────────────────────────┴────────────────────────┐
                      ▼                                                 ▼
        ┌───────────────────────────┐                     ┌───────────────────────────┐
        │   apps/web (Frontend)     │                     │    apps/api (Backend)     │
        ├───────────────────────────┤                     ├───────────────────────────┤
        │ • React 18 + Vite 7       │                     │ • Node.js 20+ + Express 5 │
        │ • Tailwind CSS + Radix UI │                     │ • Security (Helmet, CORS) │
        │ • 170+ Healthcare Routes  │  REST Inquiries     │ • Rate Limiting           │
        │ • Smooth Scroll & Fixed   │ ──────────────────> │ • SMTP Service            │
        │ • JSON-LD Schema Generator│   /hcgi/api/contact │ • Static File Server      │
        └───────────────────────────┘                     └───────────────────────────┘
```

---

## Core Platform Capabilities

- **All 50 US States Coverage (`/states`, `/states/[state]`):** Localized billing compliance, Medicare MAC jurisdictions, Medicaid programs, regional payers, and unique regional photography across 8 flagship state pages and 42 state profiles (`StateTemplate` + 5 layout archetypes in `StateLayouts.jsx`).
- **33+ EHR & PM Integrations (`/emr`, `/emr/[platform]`):** Searchable, filterable platform directory with 6 flagship deep-integration pages (`Epic`, `athenahealth`, `AdvancedMD`, `ICANotes`, `NextGen`, `CareCloud`) and 27 platform profiles (`EMRTemplate` + 5 layout archetypes in `EMRLayouts.jsx`).
- **Billing & RCM Services (`/services/[slug]`):** Dedicated workflows with 4 layout variants (`ServicePageLayout.jsx`) for Medical Billing, Revenue Cycle Management, Medical Coding, Laboratory Billing, Medical Billing Audits, Clearinghouse Services, MIPS Consulting, and Eligibility Verification.
- **Medical Specialties (`/specialties/[slug]`):** Tailored CPT/HCPCS/ICD-10 challenges, coding accuracy controls, and clinical workflows across 40+ specialties (`SpecialtyTemplate.jsx`).
- **Pricing, Case Studies, Knowledge Base & Legal:** Interactive Collection & Fee Estimator (`/pricing`), filterable Case Studies (`/resources/case-studies`), 36 AAPC-reviewed Blog guides with reading-time badges & sticky Table of Contents (`/resources/blog`), and dedicated HIPAA Privacy Policy (`/resources/privacy-policy`) and Terms of Service (`/resources/terms-of-service`).

---

## Design System & UX Architecture

- **60 / 30 / 10 Color Palette:**
  - **60% Neutral Canvas:** `#FAF9F6` warm ivory ground, `#FFFFFF` editorial cards, `#F1F3EF` warm stone contrast sections, `#E2E5E0` hairline borders.
  - **30% Structural Navy:** `#0B1F2E` primary slate-navy sections, hero panels, and footer (`#132B3D` elevated cards).
  - **10% Crisp Accent:** `#0284C7` (`#38BDF8` on dark surfaces) paired with `#059669` verified compliance indicators.
- **Typography:** `Fraunces` display headings (`h1`/`h2`), `Plus Jakarta Sans` UI/body text, and `JetBrains Mono` (`tabular-nums`) for RCM metrics and CPT code ranges.
- **Navigation & Scrolling:** Fixed two-tier top header (`Header.jsx`) with active route bars and keyboard-accessible mega-menus paired with smooth wheel/anchor scrolling (`ScrollToTop.jsx`) honoring `prefers-reduced-motion`.

---

## Technology Stack

### Frontend (`apps/web`)

| Technology | Purpose |
| :--- | :--- |
| **React 18.3** | Component-driven UI runtime |
| **Vite 7.3** | ESM development server and production bundler |
| **Tailwind CSS 3.4** | Design-token utility framework |
| **Radix UI Primitives** | Accessible headless dialogs, accordions, sheets, and menus |
| **React Router DOM 7** | Client-side routing and lazy chunk code-splitting |
| **Framer Motion 11** | Declarative transitions |
| **React Hook Form + Zod** | Validated contact & audit inquiry forms |
| **Lucide React** | Crisp SVG icon system |
| **React Helmet** | Dynamic `<head>` title, meta, canonical, and JSON-LD injection |

### Backend (`apps/api`)

| Technology | Purpose |
| :--- | :--- |
| **Node.js 20+** | Server runtime |
| **Express.js 5** | REST API and static asset server |
| **Helmet 8** | CSP, HSTS, X-Frame-Options, Referrer-Policy, and sniff protection |
| **Express Rate Limit 8** | IP throttling on API routes |
| **Nodemailer 10** | SMTP delivery for inquiry forms |
| **CORS & Morgan** | Origin control and structured HTTP request logging |

---

## Repository Structure

```text
Transmedex/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── middleware/        # Security, validation, rate-limit, and error middleware
│   │   │   ├── routes/            # /health and /contact route handlers
│   │   │   └── main.js            # Express app setup and static asset server
│   │   ├── .env.example           # Backend environment template
│   │   └── package.json
│   │
│   └── web/
│       ├── public/
│       │   ├── .well-known/       # RFC 9116 security.txt policy
│       │   ├── blog/              # Blog cover WebP imagery
│       │   ├── images/states/     # Regional landmark photography across US states/counties
│       │   ├── clinic-reception.jpg
│       │   ├── hero-image.webp
│       │   ├── gtag-init.js       # Externalized analytics init (strict CSP)
│       │   ├── robots.txt
│       │   └── sitemap.xml
│       ├── src/
│       │   ├── components/        # Header, Footer, SEOHead, ScrollToTop, EMR/State/Service Layouts
│       │   ├── data/              # seoConfig, emrPlatformsData, statesData, blogData, blogEnrichment, caseStudiesData
│       │   ├── pages/             # Route views (Home, Services, EHR, States, Specialties, Blog, Legal)
│       │   ├── App.jsx
│       │   └── index.css
│       ├── tools/                 # run-build.mjs, prerender.js, generate-llms.js
│       ├── index.html
│       ├── package.json
│       ├── vercel.json            # Vercel build config, SPA rewrites & edge security headers
│       └── vite.config.js
│
├── .gitignore
├── package.json                   # Root npm workspace scripts
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js:** `v20.x` or later
- **npm:** `v10.x` or later

### Installation

```bash
git clone https://github.com/hamzaiqbal35/Transmedex.git
cd Transmedex
npm install
```

### Environment Configuration

Create `apps/api/.env` from `apps/api/.env.example`:

```ini
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:3000

SMTP_HOST=smtp.your-mail-provider.com
SMTP_PORT=465
SMTP_USER=inquiries@transmedex.org
SMTP_PASS=your_secure_smtp_password
MAIL_FROM=info@transmedex.org
MAIL_TO=leads@transmedex.org
```

### Local Development

Runs both the Vite frontend (`localhost:3000`) and Express API (`localhost:3001`) concurrently:

```bash
npm run dev
```

- **Frontend Web App:** [http://localhost:3000](http://localhost:3000)
- **Backend API Health:** [http://localhost:3001/hcgi/api/health](http://localhost:3001/hcgi/api/health)

---

## Production Build & Deployment

### Building Locally

```bash
npm run build
```

This executes [run-build.mjs](./apps/web/tools/run-build.mjs) across three steps:
1. Generates `apps/web/public/llms.txt` (`generate-llms.js`).
2. Builds the Vite production bundle into `apps/web/dist/`.
3. Updates `sitemap.xml` and generates 173 static HTML route snapshots in CI/Vercel (`prerender.js`).

### Deploying to Vercel

Vercel deployment is configured via [apps/web/vercel.json](./apps/web/vercel.json) (with Vercel Root Directory set to `apps/web`):
- **Build Command:** `node tools/run-build.mjs`
- **Output Directory:** `dist` (resolved inside `apps/web/dist`)
- **Security Headers & Rewrites:** Automatically attaches strict CSP, HSTS (`max-age=31536000; includeSubDomains; preload`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` on all responses while rewriting SPA routes cleanly to `/index.html`.

### Running with Express in Production

```bash
npm start
```

Serves both `/hcgi/api/*` endpoints and static assets from `apps/web/dist/`.

---

## API Reference

All backend endpoints are mounted under `/hcgi/api`.

### `GET /hcgi/api/health`
Returns server status and uptime (`200 OK`).

### `POST /hcgi/api/contact`
Validates practice consultation inquiries (`name`, `email`, `phone`, `practiceName`, `specialty`, `monthlyBillingVolume`, `message`, honeypot & timing checks), rate-limited to **10 requests per 15 minutes per IP**, and sends email via SMTP.

---

## Metadata & Indexing Architecture

Managed through [seoConfig.js](./apps/web/src/data/seoConfig.js) and [SEOHead.jsx](./apps/web/src/components/SEOHead.jsx):

1. Unique per-route `<title>`, `<meta name="description">`, and `<link rel="canonical">` tags across all 170+ routes.
2. Open Graph (`og:*`), Twitter Card tags, and Schema.org JSON-LD (`MedicalBusiness`, `WebPage`, `Article`).
3. Crawl directives via [robots.txt](./apps/web/public/robots.txt) and auto-synced [sitemap.xml](./apps/web/public/sitemap.xml).
4. Analytics configured via externalized [gtag-init.js](./apps/web/public/gtag-init.js) (`G-8867X3YRQ5`).

---

## Security & Performance Engineering

- **Strict Content Security Policy (CSP):** Prohibits `'unsafe-inline'` and `'unsafe-eval'` in `script-src`, blocks `object-src` (`'none'`) and framing (`frame-ancestors 'none'`), and enforces `upgrade-insecure-requests`.
- **Defensive HTTP Headers:** Sets `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, and `Permissions-Policy`.
- **RFC 9116 Disclosure:** Security contact metadata served at `/.well-known/security.txt`.
- **Asset Hygiene:** Local WebP/JPEG regional and clinical media paired with `Express` rate limiting and sanitized error handling.

---

## Scripts Reference

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts `apps/web` (`:3000`) and `apps/api` (`:3001`) concurrently |
| `npm run build` | Builds frontend bundle into `dist/apps/web/` and generates sitemap/llms |
| `npm start` | Starts Express server serving `/hcgi/api/*` and `dist/apps/web/` |
| `npm run lint` | Runs ESLint across both `apps/web` and `apps/api` |

---

## License

Proprietary software belonging to TransMedex. All rights reserved.
