# Copilot & Agent Instructions for Hajree

- Maintain `main` as the sole permanent branch.
- Author commits as `Krish Ujeniya <100012208+krishujeniya@users.noreply.github.com>`.
- Frontend is Next.js 15 (App Router, static export) in `frontend/` — deploy output is `frontend/out` to Cloudflare Pages.
- Backend is the Cloudflare Worker in `backend/worker.ts` (configured by `wrangler.jsonc`) — the sole API; no Python/FastAPI code remains.
- Deploy to Cloudflare via `.github/workflows/deploy.yml`.
