# Hajree — Quick Start

Hajree is a Next.js frontend backed by a Cloudflare Worker API. The older Python/FastAPI sources have been removed; the Worker (`backend/worker.ts`) is the sole backend.

## Local setup

Frontend:

```bash
git clone https://github.com/krishujeniya/Hajree.git
cd Hajree/frontend
npm install
npm run dev
```

Open http://localhost:3000 for the public product site. Use **Open Hajree** to sign in, or **Student registration** to create a student account when registration is enabled. The authenticated workspace is also available at `/app`.

Backend worker (optional, for local API development):

```bash
cd Hajree
wrangler dev
```

Point the frontend at the local worker with `NEXT_PUBLIC_API_URL=http://localhost:8787` in `frontend/.env.local`.

## Production security checklist

- Configure strong `JWT_SECRET`/`SECRET_KEY`, `ADMIN_PASSWORD` via `wrangler secret put`; never commit them.
- Set `NEXT_PUBLIC_API_URL` to the production worker URL at build time.
- Review trusted origins, database backups and the retention/deletion policy for biometric data.
- Get appropriate consent for face enrollment and retain a non-biometric attendance option.
- Anti-spoofing is **disabled by default**; do not assume presentation-attack protection is active.
- Confirm faculty recognition results before finalizing attendance. Verify accuracy in your actual environment.

## Quality checks

```bash
cd frontend && npm run build
node scripts/audit-ui.mjs
```

See [README.md](../README.md), [Product Inventory](PRODUCT_INVENTORY.md), [Design System](DESIGN_SYSTEM.md), and [QA Report](QA_REPORT.md).
