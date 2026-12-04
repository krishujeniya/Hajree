# Contributing to Hajree

- Maintain `main` as the sole permanent branch.
- Author commits as `Krish Ujeniya <100012208+krishujeniya@users.noreply.github.com>`.
- Frontend: Next.js 15 in `frontend/` (`npm install`, `npm run dev`, `npm run build` → `frontend/out`).
- Backend: Cloudflare Worker in `backend/worker.ts` via `wrangler dev` / `wrangler deploy`.
- Verify with `node scripts/audit-ui.mjs` and `cd frontend && npm run build` before pushing.
