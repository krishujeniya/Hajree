# AI Handoff — Hajree Platform

## Deployment Status

1. **Frontend (Cloudflare Pages)**:
   - **Live URL**: `https://hajree.pages.dev`
   - **Stack**: Next.js 15 (App Router) static export → `frontend/out`
   - **Configured Variable**: `NEXT_PUBLIC_API_URL` → Worker API base URL

2. **Backend API (Cloudflare Worker)**:
   - **URL**: `https://hajree.krishujeniya.workers.dev` (worker name `hajree`, defined in `wrangler.jsonc`)
   - **Runtime**: Cloudflare Workers (TypeScript) with SQLite D1 & KV
   - **Configured Environment Variables**:
     - `ENVIRONMENT=production`
     - `ADMIN_USERNAME=admin`
     - `ADMIN_PASSWORD=<configured>`
     - `SECRET_KEY` / `JWT_SECRET=<configured>`

## Key Configuration Files
- `backend/worker.ts`: Cloudflare Worker handling authentication, database operations, lectures, and attendance.
- `wrangler.jsonc`: Cloudflare Worker configuration with D1 database and KV namespaces.
- `frontend/src/api/client.ts`: Typed API client; base URL from `NEXT_PUBLIC_API_URL` (default `https://hajree.krishujeniya.workers.dev`).
- `.github/workflows/deploy.yml`: CI-driven deploy of Pages frontend + Worker.

## Verification Checks
- **Frontend Build**: `cd frontend && npm ci && npm run build` → `frontend/out`
- **UI Audit**: `node scripts/audit-ui.mjs`
- **Worker Health**: `curl -s https://hajree.krishujeniya.workers.dev/health`

## Notes
- The FastAPI backend, Python tooling, Vite config, and the Pages Functions gateway have been removed. The Worker is the sole backend.
- `hajree.krishujeniya.workers.dev` is the live Worker URL (worker name `api` on account subdomain `hajree`); verified `GET /health` → 200. The frontend defaults to it via `NEXT_PUBLIC_API_URL`.
