# Wassim Nasr — Cybersecurity Engineering Portfolio

Personal engineering portfolio showcasing security operations (SOC/SIEM), network defense, security automation (SOAR), application security testing, and full-stack software development.

## Stack

- React 19 + TypeScript + Vite 7
- React Router v7
- Tailwind CSS v3 with Midnight Navy × Electric Blue CSS custom properties
- Framer Motion (`reducedMotion="user"`)
- Lucide React icons
- Interactive React + SVG architecture diagrams and Engineering Map
- React Hook Form + Zod validation + Express `/api/contact` with honeypot & rate limiting

## Local Development

```bash
npm install
npm run dev
```

Runs the Express + Vite server on `http://0.0.0.0:3000`.

## Production Build

```bash
npm run build
npm start
```

## Optional Contact Form Relay

Copy `.env.example` to `.env` and populate server-side EmailJS variables (`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`) to enable outbound email delivery without exposing secrets in the browser.

## Routes

- `/` — Editorial homepage (Hero, Engineering Identity, Selected Projects, Interactive Engineering Map, Skills, Experience & Education, Final CTA)
- `/projects` — Filterable case-study index
- `/projects/soar-analyst-console`
- `/projects/soc-monitoring-lab`
- `/projects/secure-network-infrastructure`
- `/projects/web-application-security`
- `/projects/full-stack-development`
- `/about` — Background, target PFE roles, education, verification policy
- `/resume` — Structured printable CV + real PDF/Markdown downloads
- `/contact` — Validated, spam-protected, rate-limited contact form
