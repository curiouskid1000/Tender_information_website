'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Starter',
    monthly: 29,
    annual: 24,
    description: 'For indie founders shipping fast with Next.js & Postgres.',
    features: [
      'Up to 5 active workspaces',
      'Local Docker Postgres + Supabase CLI',
      'REST API & live health telemetry',
      'Community support',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    monthly: 99,
    annual: 79,
    description: 'For growing product teams scaling revenue and customer portals.',
    features: [
      'Unlimited projects & initiatives',
      'Automated activity audit trail',
      'Role-ready PostgreSQL migrations',
      'Priority engineering support',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    monthly: 249,
    annual: 199,
    description: 'Dedicated throughput, compliance packs, and custom SLAs.',
    features: [
      'Dedicated Postgres clusters',
      'SOC2 audit log retention',
      'Custom webhook & billing pipelines',
      '99.99% uptime guarantee',
    ],
    highlighted: false,
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Simple Pricing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Predictable plans that scale with your workspace
          </h2>
          <p className="mt-3 text-slate-400">
            Start locally with Docker &amp; Supabase CLI, then deploy to production whenever you&apos;re ready.
          </p>

          <div className="mt-8 inline-flex items-center rounded-xl border border-slate-800 bg-slate-900 p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
                !annual ? 'bg-indigo-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-all ${
                annual ? 'bg-indigo-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual <span className="ml-1 text-xs text-emerald-300">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                  plan.highlighted
                    ? 'border-indigo-500/70 bg-gradient-to-b from-indigo-950/50 to-slate-900/90 shadow-xl shadow-indigo-500/10'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-3 py-0.5 text-xs font-bold text-slate-950">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-400 min-h-[40px]">{plan.description}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">${price}</span>
                  <span className="text-sm text-slate-400">/month</span>
                </div>

                <ul className="mt-8 space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/dashboard"
                  className={`mt-8 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? 'bg-indigo-500 text-white hover:bg-indigo-400 shadow-lg shadow-indigo-500/25'
                      : 'border border-slate-700 bg-slate-800/80 text-white hover:bg-slate-800'
                  }`}
                >
                  Launch in Dashboard
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
