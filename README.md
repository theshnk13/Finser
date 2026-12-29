# FINSER — Multi-Service Discovery and Enquiry Platform

**FINSER** · *Your Trusted Service Partner* · *Services by Ravi*

A production-oriented Next.js web application for discovering insurance, credit cards, property
and additional financial services, and submitting structured enquiries for assistance by Ravi.

> **Scope of Version 1:** Service discovery, informational guidance and private enquiry handling
> only. No live financial products, premiums, interest rates, bank offers, approvals, active
> property listings, payments or regulated transactions are provided. All sample records are
> clearly labelled demonstration content.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Backend | Next.js server-side API routes, Zod validation |
| Database | PostgreSQL, Prisma ORM 6 |
| Testing | Vitest (unit + integration), Playwright (E2E) |
| Deployment | Vercel-compatible, multi-stage Docker, Docker Compose, GitHub Actions CI |

## Prerequisites

- Node.js 20.9+ (22 recommended)
- npm 11 (lockfile-based installs)
- PostgreSQL 16 for local database work (or Docker Compose)

## Exact Commands

```bash
# 1. Dependency installation (from lockfile)
npm ci

# 2. Environment configuration
cp .env.example .env
# Edit .env and set DATABASE_URL and APP_URL

# 3. Database setup and migration execution
npx prisma generate
npx prisma migrate deploy

# 4. Local development
npm run dev

# 5. Unit testing
npm run test:unit

# 6. Integration testing (requires migrated DATABASE_URL)
npm run test:integration

# 7. End-to-end testing (requires production build and DATABASE_URL)
npm run build
npm run test:e2e

# 8. All Vitest suites
npm test

# 9. Static checks
npm run lint
npm run typecheck

# 10. Production build and start
npm run build
npm run start

# 11. Docker image build
docker build -t finser-platform:1.0.0 .

# 12. Container startup (application + PostgreSQL + migrations)
docker compose up --build -d
docker compose ps
docker compose down
```

## Project Structure (Next.js single-folder source of truth)

```
Finser13/ (this directory)
├── public/
│   ├── images/finser-hero.svg
│   ├── icons/finser-mark.svg
│   ├── branding/            # SVG/PNG logos, compact/dark/icon variants, favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/                 # App Router pages and API routes
│   ├── components/          # layout, ui, services, forms
│   ├── config/              # site and service catalog configuration
│   ├── data/                # informational and demonstration content
│   ├── lib/                 # validation, search, env helpers
│   ├── server/              # Prisma client, rate limiter, enquiry service
│   ├── styles/tokens.css    # light/dark design tokens
│   └── types/               # shared types
├── prisma/                  # schema and SQL migrations
├── tests/                   # unit, integration, e2e
├── scripts/                 # brand asset generator, container entrypoint
├── docs/                    # architecture, deployment, testing, test report
├── finser.html              # static single-file landing deliverable (separate from Next app)
├── preview/                 # static preview copy of finser.html
├── .github/workflows/ci.yml
├── Dockerfile
├── compose.yaml
└── package.json
```

> **Note:** This is a Next.js application (not a flat static `index.html/assets/pages` site).
> The recommended static-folder layout in generic checklists does not apply here; flattening it
> would break App Router, API routes, and build/runtime behavior. Deployment is handled via
> Next.js hosting (Vercel) or Docker/Node hosting.

## Branding

Original FINSER monogram: a shield (protection), a roofline forming the F upper arm (property)
and an emerald rising tip (financial growth). All assets are vector-generated from committed path
data so rendering is consistent and sharp at every size. Regenerate with `npm run brand:build`.

- `public/branding/finser-logo.svg` / `finser-logo-dark.svg` — primary horizontal logos
- `public/branding/finser-logo-compact.svg` / `finser-logo-compact-dark.svg` — header logos
- `public/branding/finser-icon.svg` / `finser-icon-dark.svg` — icon-only logos
- `public/branding/finser-logo.png`, `finser-logo-dark.png`, `finser-logo-compact.png`, `finser-icon.png`
- `public/branding/favicon.ico`, `public/icons/finser-mark.svg`

## Security and Privacy Highlights

- Zod validation on both client and server with length limits and required consent.
- Private PostgreSQL persistence only; no public read endpoint for enquiries (`GET` → 405).
- Idempotency key prevents duplicate rows; per-IP rate limiting and honeypot reduce abuse.
- Generic error responses; no environment details, credentials or personal data in errors or logs.
- Security headers configured in `next.config.ts`; HTTPS/HSTS in production.
- Optional public contact details appear only when configured via `NEXT_PUBLIC_CONTACT_*` variables.

## Documentation

- [Architecture](docs/architecture.md)
- [Deployment](docs/deployment.md)
- [Testing](docs/testing.md)
- [Test Execution Report](docs/test-report.md)
