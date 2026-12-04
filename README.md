<div align="center">

<img src="assets/logo.png" alt="Hajree Logo" width="128" height="128" />

# Hajree
### Biometric Attendance Management Platform

[![GitHub repo](https://img.shields.io/badge/GitHub-krishujeniya%2FHajree-indigo.svg)](https://github.com/krishujeniya/Hajree)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000.svg?logo=next.js&logoColor=white)](https://nextjs.org)
[![Cloudflare](https://img.shields.io/badge/Cloudflare-Workers%20%26%20Pages-F38020.svg?logo=cloudflare&logoColor=white)](https://cloudflare.com)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

**An open-source attendance management platform with faculty-reviewed facial matching, manual roll call, reports, and role-based portals.**

[Features](#-features) • [Live Deployments](#-live-deployments) • [Site & App](#-site--application) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [API Guide](#-api-endpoints)

</div>

---

## 🚀 Live Deployments

- **Frontend (Cloudflare Pages)**: [https://hajree.pages.dev](https://hajree.pages.dev)
- **Backend API (Cloudflare Worker)**: `https://hajree.krishujeniya.workers.dev` — the `hajree` worker defined in [`wrangler.jsonc`](wrangler.jsonc). The exact hostname depends on your Cloudflare account subdomain; override it for the frontend via `NEXT_PUBLIC_API_URL`.

---

## ✨ Features

### 🔐 Three Role-Based SaaS Portals
- **Admin Portal**: User account lifecycle management, course & subject allocation, student roster enrollment, and engine health diagnostics.
- **Faculty Portal**: Real-time classroom attendance tracking via live webcam or group photo, interactive match verification chips, manual attendance sheet matrix, low-attendance defaulter (<75%) identification, and automated email alerts.
- **Student Portal**: Real-time personal attendance percentage with radial visual gauge, examination eligibility badge, course-wise breakdowns, chronological lecture logs, and self-service biometric face profile training.

### 🤖 Assisted Biometric Face Recognition
- **DeepFace SFace CNN**: High-accuracy, fast cosine distance matching against enrolled face vector embeddings.
- **Group Capture**: Take attendance for an entire classroom from a single wide-angle photo or live webcam snapshot.
- **Anti-Spoofing Configuration**: Optional; **disabled by default**. Do not assume spoof resistance without explicitly enabling, validating, and testing the feature in your deployment.
- **Vector Indexing**: Embedded vectors stored and loaded into memory for sub-second recognition.

### 📊 Reports & Automated Notifications
- **One-Click Export**: Download official attendance records in print-ready PDF format or tabular CSV spreadsheets.
- **Automated Defaulter Alerts**: Background task email dispatcher alerting students who drop below the required 75% attendance threshold.

---

## 🌐 Site & Application

Hajree ships a dedicated product-facing home page as the front door to the application. It uses original light-themed art direction, a decorative particle canvas, a three-step classroom journey, role selectors, a faculty-review concept preview, open-source setup instructions, and an accessible FAQ. The preview is illustrative, **not a real biometric result**.

| Route | Purpose |
| --- | --- |
| `/` | Public project landing page |
| `/login` | Sign-in flow |
| `/register` | Student self-registration |
| `/app` | Role-based Admin, Faculty, and Student workspace |

The product site does not modify the API or recognition code. Facial recognition requires faculty verification, appropriate consent, and a manual alternative for people who cannot or do not wish to enroll a face profile.

Design and quality documents:
- [Design system and effects coverage](docs/DESIGN_SYSTEM.md)
- [Confirmed product inventory](docs/PRODUCT_INVENTORY.md)
- [QA report and unrun checks](docs/QA_REPORT.md)
- [Updated quick start](docs/QUICK_START.md)

---

## 🚀 Quick Start

### 1. Frontend (Next.js)

```bash
# Clone the repository
git clone https://github.com/krishujeniya/Hajree.git
cd Hajree/frontend

# Install dependencies and start the dev server
npm install
npm run dev
```

The app runs at `http://localhost:3000`. Set `NEXT_PUBLIC_API_URL` (see `frontend/.env.example`) to point at your API worker — defaults to the production worker URL.

### 2. Backend API (Cloudflare Worker)

```bash
# From the repo root — requires wrangler and Cloudflare credentials
wrangler dev      # local worker with D1/KV bindings
wrangler deploy   # deploy to hajree.krishujeniya.workers.dev
```

The worker (`backend/worker.ts`) serves auth, users, subjects, lectures, attendance, and recognition endpoints backed by Cloudflare D1 and KV. See [`wrangler.jsonc`](wrangler.jsonc) for bindings and secrets.

### 3. Demo Credentials (worker-seeded)

- **Admin**: `admin` / `admin`
- **Faculty**: `teacher` / `teacher`
- **Student**: `student` / `student`

> Configure real credentials via worker secrets/vars before any real deployment.

---

## 🛠️ Architecture

```
Hajree/
├── backend/
│   └── worker.ts             # Cloudflare Worker API (auth, D1, KV, attendance)
├── frontend/                 # Next.js 15 app (static export → Cloudflare Pages)
│   ├── src/
│   │   ├── api/              # Typed API client with JWT token management
│   │   ├── app/              # App Router pages: /, /login, /register, /app
│   │   ├── components/       # Shared UI components
│   │   ├── context/          # Auth and Toast providers
│   │   ├── marketing/        # Public landing page
│   │   ├── types/            # Shared TypeScript contracts
│   │   └── views/            # Admin, Faculty, and Student portals
│   ├── public/               # Static assets, robots.txt, sitemap.xml
│   └── package.json
├── wrangler.jsonc            # Worker config: name "api", D1, KV, vars
├── Makefile                  # dev / build / worker-dev / worker-deploy
└── .github/workflows/        # CI (Next.js build) + deploy (Pages + Worker)
```

---

## 🌐 API Endpoints

All endpoints are served by the Cloudflare Worker at the configured `NEXT_PUBLIC_API_URL` base (paths shown without the `/api` prefix; the worker accepts both forms):

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/login` | Authenticate user & issue JWT token |
| `POST` | `/auth/register` | Student self-registration |
| `GET` | `/auth/me` | Fetch active authenticated profile |
| `GET` | `/users` | List users with role & search filters (Admin) |
| `POST` | `/users/{id}/face-images` | Upload facial training photo |
| `GET` | `/subjects` | List academic subjects & rosters |
| `POST` | `/recognition` | Class photo biometric recognition |
| `GET` | `/attendance/dashboard` | Subject attendance stats & defaulters |
| `GET` | `/attendance/me` | Student personal attendance report |
| `GET` | `/attendance/subjects/{id}/export.csv` | Export CSV spreadsheet |
| `GET` | `/health`, `/meta` | Service health & metadata |

---

## 🧪 Verification

```bash
# UI audit + TypeScript + Next.js production build (what CI runs)
cd frontend && npm ci && node ../scripts/audit-ui.mjs && npm run build

# Static export output for Cloudflare Pages
# → frontend/out/
```

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
