# Deployment Guide — Hajree

> Operational Runbook for Production Deployment, Health Verification, and Rollbacks.

---

## 1. Architecture & Production Topology

**Application Type**: Attendance & Identity Verification Platform

### Declared Service Topology
- **`hajree` (Cloudflare Pages)**: Next.js static export (`frontend/out`) — `https://hajree.pages.dev`
- **`api` (Cloudflare Worker)**: TypeScript API (`edge/worker.ts`) with D1 database and KV namespace — `https://api.<account-subdomain>.workers.dev`

The frontend calls the Worker directly via `NEXT_PUBLIC_API_URL`. There is no API gateway layer.

---

## 2. Environment Configuration

### Frontend (Cloudflare Pages)
- `NEXT_PUBLIC_API_URL` — Worker API base URL (baked in at build time; set as a Pages build env var or `frontend/.env.local` for local builds)

### Worker (wrangler secrets/vars — see `wrangler.jsonc`)
- `JWT_SECRET` / `SECRET_KEY`
- `ADMIN_USERNAME`, `ADMIN_PASSWORD`
- `ENVIRONMENT`

Never commit plaintext credentials to Git.

---

## 3. Deployment Procedures

### Method A: CI/CD (Recommended)

Pushing to `main` runs `.github/workflows/ci.yml` (Next.js build + UI audit). On success, `.github/workflows/deploy.yml` deploys:
1. `frontend/out` → Cloudflare Pages project `hajree`
2. `edge/worker.ts` → Cloudflare Worker `api` (requires `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` repo secrets)

### Method B: Manual Deploy

```bash
# Frontend
git clone https://github.com/krishujeniya/Hajree.git
cd Hajree/frontend
npm ci && npm run build          # produces frontend/out
npx wrangler pages deploy out --project-name=hajree

# Worker (from repo root)
npx wrangler deploy
```

---

## 4. Health Check & Readiness Probes

```bash
curl -s https://api.<account-subdomain>.workers.dev/health
# Expected: {"status":"ok","version":"2.0.0","service":"hajree-edge-worker"}

curl -s https://hajree.pages.dev/   # frontend 200
```

---

## 5. Rollback Procedures

- **Frontend**: Cloudflare Pages → Deployments → rollback to previous deployment, or redeploy a previous git SHA.
- **Worker**: `npx wrangler rollback` (or `wrangler deployments list` / `wrangler rollback --version-id <id>`).

---

## 6. Pre-Flight & Post-Flight Quality Gates

- [ ] **Code Quality**: `node scripts/audit-ui.mjs` passes; `npm run build` clean.
- [ ] **Environment Validation**: `NEXT_PUBLIC_API_URL` points at the intended worker; worker secrets configured.
- [ ] **Safety & Probes**: `/health` returns `200 OK`; rollback target verified.
