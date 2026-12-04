# Contributing to Hajree

Thank you for your interest in contributing to Hajree!

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/Hajree.git`
3. Create a feature branch: `git checkout -b feature/amazing-feature`
4. Make your changes
5. Commit with a conventional message
6. Push and open a Pull Request

## Development Setup

Frontend (Next.js 15, App Router, static export):

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

Backend API (Cloudflare Worker, optional for local API work):

```bash
wrangler dev       # from repo root; requires wrangler login
```

Point the frontend at a local worker with `NEXT_PUBLIC_API_URL=http://localhost:8787` in `frontend/.env.local`.

## Project Structure

```
backend/worker.ts     # Cloudflare Worker API (auth, D1, KV, attendance)
frontend/src/
├── api/           # Typed API client
├── app/           # App Router pages (/ , /login, /register, /app)
├── components/    # Shared UI components
├── context/       # Auth & Toast providers
├── marketing/     # Public landing page
├── types/         # Shared TypeScript contracts
└── views/         # Admin / Faculty / Student portals
wrangler.jsonc     # Worker bindings & vars
```

## Coding Standards

- TypeScript strict mode; keep types honest — no `any` without justification
- Follow existing Tailwind/design-token conventions (`bg-card`, `border-border`, etc.)
- No `transition-all`; use the shared `apple-*` timing utilities
- Validate all API-boundary inputs; never log secrets or PII

## Testing & Verification

```bash
cd frontend && npm run build     # TypeScript + production build
node scripts/audit-ui.mjs        # View registration & a11y guardrails
```

## Pull Request Process

1. Update documentation if you change functionality
2. Pass CI (`npm run build` + `audit-ui.mjs`)
3. Request review

### PR Title Format

```
type(scope): description

feat(auth): add password reset
fix(attendance): correct export threshold
```
