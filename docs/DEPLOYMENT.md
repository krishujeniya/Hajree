# Hajree Platform — Deployment Guide

Hajree deploys to **Cloudflare** only: Cloudflare Pages serves the Next.js static export, and a Cloudflare Worker (`backend/worker.ts`) serves the API with SQLite D1 and KV.

---

## 1. Cloudflare Native Deployment (Recommended)

### Overview of Cloudflare Components
- **Frontend**: Cloudflare Pages (`https://hajree.pages.dev`) serving the Next.js static export from `frontend/out`.
- **Backend API**: Cloudflare Worker `hajree` (`backend/worker.ts` & `wrangler.jsonc`) at `https://hajree.krishujeniya.workers.dev`, handling JWT auth, role RBAC, attendance registers, and lecture management on D1 + KV.

The frontend calls the Worker directly via `NEXT_PUBLIC_API_URL`; there is no gateway layer.

### Step 1: Deploy Worker & D1 Database
1. Install Wrangler CLI:
   ```bash
   npm install -g wrangler
   ```
2. Log in to your Cloudflare account:
   ```bash
   wrangler login
   ```
3. Initialize D1 Database (if not already created):
   ```bash
   wrangler d1 create shared-production-db
   ```
   *(Update the database ID in `wrangler.jsonc` if needed).*
4. Deploy the Worker:
   ```bash
   wrangler deploy
   ```

### Step 2: Configure Cloudflare Environment Variables & Secrets
In your Cloudflare dashboard (or via `wrangler secret put <KEY>`):

| Variable / Secret | Recommended Value | Purpose |
| :--- | :--- | :--- |
| `ENVIRONMENT` | `production` | Enables production security guardrails |
| `SECRET_KEY` / `JWT_SECRET` | *(Generate a 64-char random string)* | Secret for signing JWT access tokens |
| `ADMIN_USERNAME` | `admin` | Bootstrap administrator username |
| `ADMIN_PASSWORD` | *(strong password)* | Bootstrap administrator password |

### Step 3: Frontend Build & Deploy
```bash
cd frontend
npm ci
npm run build                                   # produces frontend/out
npx wrangler pages deploy out --project-name=hajree
```

Set `NEXT_PUBLIC_API_URL=https://hajree.krishujeniya.workers.dev` as a Pages build environment variable (or in `frontend/.env.local`) before building so the API base URL is baked into the static export.

### Step 4: Automated GitHub Actions Deployments
Configure GitHub repository secrets under **Settings** → **Secrets and variables** → **Actions**:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

When commits are pushed to `main`, `.github/workflows/ci.yml` builds the frontend and `.github/workflows/deploy.yml` deploys both the Pages site and the Worker.

---

## 2. Operational Endpoints

- **Health Check**: `/health` or `/healthz` on the worker
- **Readiness Probe**: `/health/ready`
- **Application Metadata**: `/meta`
