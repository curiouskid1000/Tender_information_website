import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Container,
  Database,
  GitBranch,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import PricingSection from '@/components/PricingSection';

const FEATURES = [
  {
    icon: Zap,
    title: 'Real-Time Workspace Telemetry',
    description:
      'Monitor active initiatives, recurring revenue, and completion velocity directly from PostgreSQL.',
    accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    icon: Database,
    title: 'Supabase CLI Schema Migrations',
    description:
      'Versioned SQL migrations and idempotent seed scripts managed cleanly via Supabase CLI.',
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: Container,
    title: 'Dockerized Postgres 16',
    description:
      'Reproducible local database container with persistent volumes and health checks out of the box.',
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: Server,
    title: 'Dedicated Node.js + Express API',
    description:
      'Clean REST endpoints with parameterized pg queries, transactional audit logging, and Helmet security.',
    accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'Transactional Audit Trail',
    description:
      'Every project creation, status change, and deletion automatically writes to activity_logs.',
    accent: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  },
  {
    icon: GitBranch,
    title: 'GitHub-Ready Monorepo',
    description:
      'Structured frontend, backend, Docker, and Supabase folders pre-configured for CI/CD and team workflows.',
    accent: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-grid-pattern">
          <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center">
            <div className="h-[420px] w-[780px] rounded-full bg-indigo-600/20 blur-[130px]" />
          </div>

          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Next.js + Express + Docker Postgres + Supabase CLI
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.1]">
                Ship your SaaS operations with{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                  full-stack clarity
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                PulseGrid pairs a high-craft Next.js frontend with a dedicated Node.js REST API,
                Dockerized PostgreSQL 16 storage, and versioned Supabase CLI migrations.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-400 transition-all"
                >
                  Open Live Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-all"
                >
                  Explore Stack
                </a>
              </div>
            </div>

            {/* Mocked Interactive Preview Card */}
            <div className="mt-16 rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-2xl shadow-black/60 backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">pulsegrid.local/dashboard</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Postgres Connected
                </span>
              </div>

              <div className="grid gap-4 p-5 sm:grid-cols-4">
                {[
                  { label: 'Active MRR', value: '$5,680', delta: '+14.2%' },
                  { label: 'Active Projects', value: '3', delta: 'Live in DB' },
                  { label: 'Completed', value: '1', delta: 'SOC2 Ready' },
                  { label: 'API Latency', value: '12ms', delta: 'Express + pg' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-white">{stat.value}</span>
                      <span className="text-xs font-medium text-emerald-400">{stat.delta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 border-t border-slate-800/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Built for Production
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Everything you need to launch and operate a modern SaaS
              </h2>
              <p className="mt-3 text-slate-400">
                Clean separation between your React UI, Node.js API layer, and containerized database.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-700 transition-colors"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="py-24 border-t border-slate-800/80 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Full-Stack Architecture
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                  Decoupled services, unified developer workflow
                </h2>
                <p className="mt-4 text-slate-400 leading-relaxed">
                  Your Next.js frontend communicates with an Express REST API over JSON, while
                  Supabase CLI manages declarative SQL migrations directly against your Dockerized
                  PostgreSQL 16 instance.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      step: '01',
                      name: 'frontend/ — Next.js App Router + Tailwind',
                      detail: 'Landing page at / and real-time CRUD workspace at /dashboard.',
                    },
                    {
                      step: '02',
                      name: 'backend/ — Node.js + Express + pg',
                      detail: 'REST API on port 4000 with health checks, KPIs, and activity logging.',
                    },
                    {
                      step: '03',
                      name: 'docker-compose.yml + supabase/',
                      detail: 'postgres:16-alpine container + Supabase CLI schema migrations & seed SQL.',
                    },
                  ].map((row) => (
                    <div
                      key={row.step}
                      className="flex gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                    >
                      <span className="font-mono text-xs font-bold text-indigo-400 mt-0.5">
                        {row.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white">{row.name}</h3>
                        <p className="mt-1 text-xs text-slate-400">{row.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 font-mono text-xs text-slate-300 shadow-xl">
                <div className="flex items-center gap-2 text-slate-400 pb-4 border-b border-slate-800">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  <span>Quickstart Commands</span>
                </div>
                <pre className="mt-4 overflow-x-auto leading-6 text-slate-200">
                  <code>{`# 1. Start Docker Postgres
npm run db:up

# 2. Push Supabase CLI migrations
npm run db:migrate

# 3. Seed sample SaaS projects
npm run db:seed

# 4. Run Next.js + Express API together
npm run dev`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        <PricingSection />
      </main>

      <footer className="border-t border-slate-800/80 py-10">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-400" />
            <span>PulseGrid SaaS Starter</span>
          </div>
          <p>Next.js · Node.js Express · Docker Postgres · Supabase CLI</p>
        </div>
      </footer>
    </div>
  );
}
