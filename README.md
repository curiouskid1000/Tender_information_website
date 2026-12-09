# PulseGrid — Full-Stack SaaS Landing Page & Dashboard

A modern full-stack SaaS application built with:

- **Frontend:** Next.js (App Router) + Tailwind CSS (`frontend/`)
- **Backend:** Node.js + Express REST API (`backend/`)
- **Database:** PostgreSQL 16 via Docker (`docker-compose.yml`)
- **Migrations & Seeding:** Supabase CLI (`supabase/config.toml`, `supabase/migrations/`, `supabase/seed.sql`)

## Project Structure

```text
saas-fullstack-app/
├── docker-compose.yml          # Standalone postgres:16-alpine container
├── package.json                # Root workspace scripts (db, migrations, dev)
├── supabase/
│   ├── config.toml             # Supabase CLI project config
│   ├── migrations/             # Versioned SQL migrations
│   └── seed.sql                # Idempotent sample SaaS projects & logs
├── backend/
│   ├── src/
│   │   ├── index.js            # Express app entry point
│   │   ├── db.js               # pg connection pool
│   │   └── routes/             # /api/health, /api/projects, /api/activities
│   └── package.json
└── frontend/
    ├── src/
    │   ├── app/page.js         # Modern SaaS landing page
    │   ├── app/dashboard/      # Interactive SaaS dashboard
    │   ├── components/         # Navbar & PricingSection
    │   └── lib/api.js          # Backend API client
    └── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Start Docker Postgres & apply Supabase CLI migrations

```bash
npm run db:up
npm run db:migrate
npm run db:seed
```

### 3. Start both Next.js frontend and Node.js backend

```bash
npm run dev
```

- **Landing Page:** http://localhost:3000
- **Dashboard:** http://localhost:3000/dashboard
- **Backend API Health:** http://localhost:4000/api/health
